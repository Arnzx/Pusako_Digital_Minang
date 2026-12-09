"""Serve Pusako and receive contact messages using Python's standard library."""
import argparse
import json
import logging
import mimetypes
import re
import sqlite3
from contextlib import closing
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
PUBLIC_FILES = {"/": "index.html", "/index.html": "index.html", "/app.js": "app.js",
                "/content.js": "content.js", "/expanded-content.js": "expanded-content.js", "/minangkabau-update.js": "minangkabau-update.js", "/topic-expansion.js": "topic-expansion.js", "/culinary-expansion.js": "culinary-expansion.js", "/baraja-data.js": "baraja-data.js",
                "/dictionary-full.js": "dictionary-full.js", "/styles.css": "styles.css",
                "/assets/logo_rumah_gadang.png": "assets/logo_rumah_gadang.png"}
FIELD_LIMITS = {"nama": 120, "email": 254, "subjek": 180, "pesan": 5000}
EMAIL = re.compile(r"[^\s@]+@[^\s@]+\.[^\s@]+")
ASSET_PATH = re.compile(r"/assets/(?:[A-Za-z0-9_-]+/)*[A-Za-z0-9_-]+\.(?:jpg|jpeg|png|webp|svg|woff2)", re.IGNORECASE)


class PusakoHandler(BaseHTTPRequestHandler):
    def respond(self, status, body, content_type, head_only=False):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if not head_only:
            self.wfile.write(body)

    def json(self, status, payload):
        self.respond(status, json.dumps(payload).encode(), "application/json; charset=utf-8")

    def do_GET(self):
        self.serve_file()

    def do_HEAD(self):
        self.serve_file(head_only=True)

    def serve_file(self, head_only=False):
        path = urlsplit(self.path).path
        file = PUBLIC_FILES.get(path)
        if ASSET_PATH.fullmatch(path):
            file = path[1:]
        candidate = (ROOT / file).resolve() if file else None
        if not file or candidate is None or ROOT.resolve() not in candidate.parents or not candidate.is_file():
            self.respond(404, b"Halaman tidak ditemukan.", "text/plain; charset=utf-8", head_only)
            return
        content_type = mimetypes.guess_type(file)[0] or "application/octet-stream"
        if content_type.startswith("text/") or file.endswith(".js"):
            content_type += "; charset=utf-8"
        self.respond(200, candidate.read_bytes(), content_type, head_only)

    def do_POST(self):
        if urlsplit(self.path).path != "/api/kontak":
            self.json(404, {"error": "Layanan tidak ditemukan."})
            return
        if self.headers.get_content_type() != "application/json":
            self.json(415, {"error": "Format kiriman tidak didukung."})
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 65536:
                self.json(413, {"error": "Ukuran pesan tidak sesuai."})
                return
            payload = json.loads(self.rfile.read(length).decode("utf-8"))
            if not isinstance(payload, dict):
                raise ValueError
            values = {}
            for field, limit in FIELD_LIMITS.items():
                value = payload.get(field, "")
                if not isinstance(value, str) or len(value) > limit:
                    raise ValueError
                values[field] = value.strip()
                values[field].encode("utf-8")
            if not values["nama"] or not EMAIL.fullmatch(values["email"]) or not values["pesan"]:
                raise ValueError
        except (ValueError, UnicodeError):
            self.json(400, {"error": "Periksa nama lengkap, alamat email, dan isi pesan."})
            return
        try:
            with closing(sqlite3.connect(self.server.database)) as conn, conn:
                conn.execute(
                    "INSERT INTO messages (nama, email, subjek, pesan) "
                    "VALUES (:nama, :email, :subjek, :pesan)", values
                )
        except sqlite3.Error:
            logging.exception("Gagal menyimpan pesan kontak")
            self.json(503, {"error": "Penyimpanan pesan sedang terganggu. Silakan coba kembali."})
            return
        self.json(201, {"received": True})


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=3000)
    parser.add_argument("--database", type=Path, default=ROOT / "data" / "kontak.sqlite3")
    parser.add_argument("--lihat-pesan", action="store_true", help="Baca pesan melalui terminal server.")
    args = parser.parse_args()
    args.database.parent.mkdir(parents=True, exist_ok=True, mode=0o700)
    args.database.touch(exist_ok=True, mode=0o600)
    with closing(sqlite3.connect(args.database)) as conn, conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS messages (
                id INTEGER PRIMARY KEY, nama TEXT NOT NULL, email TEXT NOT NULL,
                subjek TEXT NOT NULL, pesan TEXT NOT NULL,
                diterima_utc TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
            )
        """)
        if args.lihat_pesan:
            conn.row_factory = sqlite3.Row
            messages = [dict(row) for row in conn.execute("SELECT * FROM messages ORDER BY id DESC")]
            print(json.dumps(messages, indent=2, ensure_ascii=True))
            return
    with ThreadingHTTPServer((args.host, args.port), PusakoHandler) as server:
        server.database = args.database
        print(f"Pusako tersedia di http://{args.host}:{args.port}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
