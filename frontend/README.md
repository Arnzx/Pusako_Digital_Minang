# PUSAKO DIGITAL MINANG
## Complete Cultural Knowledge Platform

PUSAKO DIGITAL MINANG merupakan ensiklopedia digital kebudayaan Minangkabau yang mengintegrasikan materi seni tari, seni musik, sastra lisan, adat, falsafah, kuliner, serta event dan festival. Pengembangan ini mempertahankan fondasi HTML, CSS, JavaScript, Python, dan SQLite dari website utama, sambil memperluas katalog, halaman detail, dokumentasi visual, serta audit konten.

## Menjalankan website

1. Ekstrak ZIP proyek.
2. Pastikan Python 3.9 atau lebih baru tersedia.
3. Buka terminal pada folder hasil ekstraksi yang berisi file `server.py`.
4. Jalankan server:

   ```bash
   python server.py
   ```

   Pada Windows, gunakan:

   ```powershell
   py server.py
   ```

5. Buka `http://localhost:3000` pada browser.

Server membuat folder `data/` dan basis data `data/kontak.sqlite3` secara otomatis ketika pertama kali dijalankan.

## Isi dan halaman

Website menyediakan 67 halaman detail budaya, kuliner, dan event yang dipetakan dalam `CONTENT-COVERAGE.md`. Baraja Minang kini memuat 30 materi belajar (10 per tingkat) dan 60 soal kuis (20 per tingkat). Materi berasal dari dokumen Word utama dan dokumen tambahan `minangkabau.docx` (64 halaman). Kategori utamanya meliputi:

- Seni tari: Tari Piring, Tari Pasambahan, Tari Payung, Tari Indang, dan Randai.
- Seni musik: Saluang, Bansi, Serunai, Pupuik Batang Padi, Talempong, Tambua Tasa, Gandang Tambua, Gandang Tasa, dan Rabab.
- Sastra dan pertunjukan lisan: Salawat Dulang, Kaba, Sijobang, Pantun Minangkabau, Pasambahan Adat, serta Mamangan dan Petatah-Petitih.
- Kuliner: Randang, Sate, Dendeng Balado, Gulai Tunjang, Lemang, Gulai Itiak Lado Ijau, Telur Barendo, Asam Padeh, dan Sala Lauak.
- Adat dan tradisi: Malam Bainai, Pernikahan Adat Minangkabau, Malamang, Makan Bajamba, dan Batagak Penghulu.
- Falsafah dan nilai: Alam Takambang Jadi Guru, Adat Basandi Syarak, Kato Nan Ampek, dan Raso Jo Pareso.
- Kriya dan wastra: Songket Pandai Sikek, Ukiran Rumah Gadang, Songket Silungkang, Sulaman Koto Gadang, dan Kerajinan Perak Koto Gadang.
- Arsitektur dan ruang budaya: Rumah Gadang, Rangkiang, Surau Minangkabau, dan Balairung.
- Sejarah dan persebaran: Kerajaan Pagaruyung serta Nagari dalam Sejarah dan Pemerintahan Minangkabau.
- Event dan festival: Pacu Jawi, Festival Randang, Festival Tabuik Pariaman, Makan Bajamba, dan Batagak Penghulu.

Halaman lama untuk Baraja Minang, mini quiz, kamus, pencarian, mode terang/gelap, formulir kontak, dan navigasi tetap dipertahankan.

## Kalender Event & Festival

Halaman Event & Festival dilengkapi kalender interaktif bulanan dengan navigasi bulan dan tahun, filter kategori, pencarian agenda, pilihan tanggal, serta daftar kegiatan terdekat. Tanggal yang ditandai hanya dimasukkan jika tersedia rujukan publik. Agenda 2026 yang tercatat meliputi Pesona Hoyak Tabuik Piaman, kegiatan budaya dan seni Sawahlunto, Sawahlunto Derby XIX, Festival Musik Mingguan Sawahlunto, serta Solok City Creative Festival. Tradisi yang jadwalnya mengikuti musim, musyawarah kaum, atau keputusan nagari ditampilkan pada kelompok terpisah dan tidak diberi tanggal fiktif. Rincian dan tautan sumber tercatat pada `KALENDER-EVENT.md`.

## Kebijakan dokumentasi visual

- Foto hanya dipasang setelah objek visual diperiksa dan dicocokkan dengan materi.
- Dokumentasi dari ZIP foto tambahan dan gambar tertanam dalam dokumen Word digunakan jika identitas visualnya dapat dipastikan.
- Foto yang identitas atau konteksnya belum pasti tidak dipaksakan ke halaman tertentu.
- Materi yang belum mempunyai dokumentasi sesuai menampilkan placeholder profesional, bukan foto generik.
- Setiap foto yang digunakan mempunyai alt text dan caption yang menjelaskan objek yang benar-benar tampak.
- Foto yang tampak tidak sesuai, berlabel AI-generated, atau tidak memiliki provenance yang dapat diverifikasi tidak dipakai sebagai dokumentasi budaya.
- Peta, foto, dan caption tidak mengarang lokasi, tanggal, tokoh, atau detail acara.

Lihat `IMAGE-MAPPING.md` untuk inventaris aset visual dari ZIP website utama, ZIP foto tambahan, dokumen Word utama, dan dokumen tambahan `minangkabau.docx`. File tersebut juga mencatat foto yang dikeluarkan atau masih memerlukan verifikasi.

## Audit kelengkapan materi

`CONTENT-COVERAGE.md` memetakan materi Word ke kategori, slug halaman, status integrasi, dan ketersediaan foto. Enam belas tabel nonkosong dari dokumen Word dipertahankan pada halaman Pacu Jawi, Festival Randang, Festival Tabuik, Alam Takambang Jadi Guru, Makan Bajamba, dan Batagak Penghulu. Tabel pertama dalam dokumen Word kosong.

Beberapa isu sumber ditandai secara terbuka, termasuk ketidakkonsistenan keterangan asal Tari Payung, potongan kalimat pada bagian Pernikahan Adat, serta variasi penamaan Gulai Itiak Lado Ijau/Lado Mudo. Lirik Dindin Badindin diringkas secara tematik, bukan ditampilkan secara penuh.

## Struktur proyek

```text
pusako-frontend-final/
├── index.html
├── styles.css
├── app.js
├── content.js
├── expanded-content.js
├── minangkabau-update.js  # tambahan materi dari minangkabau.docx
├── topic-expansion.js     # topik A-I dan penataan urutan katalog
├── culinary-expansion.js  # empat materi kuliner tambahan dan foto terkait
├── server.py
├── README.md
├── CONTENT-COVERAGE.md
├── DICTIONARY-EXTRACTION.md
├── IMAGE-MAPPING.md
├── PHOTO-CREDITS.md
├── assets/
│   ├── logo_rumah_gadang.png
│   ├── verified/       # dokumentasi visual yang dipetakan dan digunakan
│   └── review/         # aset yang belum lolos verifikasi visual
└── data/               # dibuat otomatis saat server berjalan
```

## Fitur utama

- Beranda editorial dengan dokumentasi Rumah Gadang yang tersedia dalam arsip foto.
- Katalog budaya dengan filter kategori dan pencarian topik.
- Halaman detail artikel dengan daftar isi, pembahasan terstruktur, foto utama, foto pendukung, caption, alt text, dan artikel terkait.
- Halaman kuliner dengan 13 koleksi hidangan, termasuk Soto Padang, Kalamai (Galamai), Kerupuk Sanjai, dan Karupuak Jangek; materi bahan, bumbu, teknik, serta langkah pembuatan mengikuti dokumen yang diberikan.
- Event dan Festival dengan halaman detail Pacu Jawi, Festival Randang, Festival Tabuik, Makan Bajamba, dan Batagak Penghulu.
- Baraja Minang dengan 30 materi bertingkat, kamus Indonesia–Minangkabau dari sumber 2013, indeks A–Z, pencarian padanan dan contoh, teks 497 halaman sumber, 68 kosakata pilihan, 14 ungkapan dan pepatah, kata tersimpan, pelafalan sintetis browser, progres belajar, serta 60 soal kuis pada tiga tingkat.
- Pencarian global dengan pintasan `Ctrl + K`.
- Mode terang dan gelap dengan preferensi tema yang disimpan di browser.
- Formulir kontak melalui `POST /api/kontak` dan penyimpanan SQLite.
- Layout responsif untuk desktop, tablet, dan smartphone.

## Pengujian

Pemeriksaan paket mencakup:

- Validasi sintaks JavaScript dengan `node --check`.
- Validasi sintaks Python dengan `python -m py_compile server.py`.
- Pemeriksaan seluruh referensi aset yang digunakan.
- Pemeriksaan HTTP untuk halaman, skrip, stylesheet, dan aset visual.
- Uji endpoint kontak dengan basis data SQLite sementara.
- Uji penolakan path traversal pada server aset.

Pengujian tampilan pada perangkat fisik dan browser produksi tetap perlu dilakukan sebelum publikasi.

## Tambahan koleksi kuliner

Empat halaman baru ditambahkan melalui `culinary-expansion.js`: Soto Padang, Kalamai (Galamai), Kerupuk Sanjai, dan Karupuak Jangek. Keempat foto berasal dari dokumentasi yang diberikan pengguna dan disimpan lokal di `assets/verified/`; tidak diperlukan koneksi eksternal untuk menampilkan foto utama empat halaman baru tersebut.

## Pemeriksaan formulir kontak

1. Jalankan `python server.py`.
2. Buka menu **Tentang Kami**.
3. Isi nama, email, subjek, dan pesan.
4. Kirim pesan. Respons berhasil muncul di bawah formulir.
5. Untuk memeriksa pesan dari terminal, jalankan:

   ```bash
   python server.py --lihat-pesan
   ```

Data tersimpan di `data/kontak.sqlite3`. Jangan membagikan basis data apabila berisi pesan atau alamat email pribadi.

## Teknologi

- HTML5, CSS3, JavaScript ES6
- Python standard library (`http.server`, `sqlite3`)
- SQLite
- Web Speech API

## Catatan deployment

Gunakan hosting yang mendukung Python atau pisahkan frontend statis dan layanan API Python sesuai lingkungan hosting. Pastikan direktori database memiliki izin tulis yang aman, endpoint kontak dilindungi dari spam, dan backup basis data disiapkan sebelum website dibuka untuk publik. Server pengembangan secara default hanya mendengarkan `127.0.0.1`; sesuaikan host hanya jika kebijakan keamanan penyedia hosting mengizinkan.


## Catatan foto eksternal dan lisensi

Beberapa foto yang belum tersedia dalam arsip pengguna ditautkan langsung dari Wikimedia Commons karena halaman sumber mencantumkan lisensi Creative Commons yang dapat digunakan dengan atribusi. Foto eksternal memerlukan koneksi internet. Kredit dan lisensi dicatat dalam `PHOTO-CREDITS.md`. Foto dari arsip pengguna tetap disimpan lokal di folder `assets/`. Jika koneksi eksternal gagal, komponen gambar menampilkan placeholder yang jelas, bukan area kosong.

## Urutan katalog terbaru

Katalog mengikuti urutan kategori pada daftar foto pengguna: Adat & Tradisi, Seni Tari, Seni Musik, Seni Pertunjukan, Sastra & Lisan, Kriya & Wastra, Falsafah & Nilai, Arsitektur & Ruang Budaya, lalu Sejarah & Persebaran. Koleksi Kuliner tetap dipertahankan setelah kategori A-I. Rincian foto dan batas identifikasi visual dapat diperiksa pada `IMAGE-MAPPING.md` dan `PHOTO-CREDITS.md`.


## Baraja Minang

Materi dan data pembelajaran tetap dipisahkan ke `baraja-data.js`, sedangkan `dictionary-full.js` memuat hasil ekstraksi dari *Kamus Bahasa Indonesia-Minangkabau Edisi Revisi* (Balai Bahasa Provinsi Sumatera Barat, 2013). Kata pengantar sumber menyatakan jumlah 19.634 entri. Website mengindeks 19.299 lema/sublema yang dikenali dari lapisan teks PDF dan mempertahankan teks hasil ekstraksi seluruh 497 halaman sebagai lapisan pencarian sumber. Bentuk yang tidak dikenali sebagai lema mandiri tetap dapat ditemukan melalui teks entri atau penelusuran halaman sumber.

Arah kamus dipertahankan sesuai dokumen, yaitu Bahasa Indonesia menuju Bahasa Minangkabau. Setiap entri menampilkan padanan, label kelas kata jika terbaca, uraian, dan nomor halaman sumber. Indeks A–Z, pencarian lema/padanan/contoh, penelusuran halaman sumber, serta pagination digunakan agar daftar panjang tetap mudah dijelajahi. Sebanyak 68 kosakata pilihan sebelumnya tetap tersedia pada tab terpisah, bersama 14 ungkapan adat, 30 materi bertingkat, dan 60 soal kuis. Progres materi, kata tersimpan, dan skor terbaik disimpan di browser melalui localStorage.

Catatan integritas data: lapisan teks PDF memiliki beberapa penggabungan huruf dan label kelas kata yang tidak terbaca. Entri yang teridentifikasi secara otomatis tetap menyimpan teks sumber dan nomor halaman untuk pemeriksaan silang. Bentuk yang tidak dapat dipisahkan sebagai lema mandiri tidak dihapus dari teks sumber halaman. Rincian jumlah indeks per huruf dan batas ekstraksi tersedia di `DICTIONARY-EXTRACTION.md`; rincian materi lainnya tersedia di `CONTENT-COVERAGE.md`.


## Pembaruan Baraja Minang dan navigasi kartu

- Materi Baraja Minang: 30 modul, masing-masing 10 modul Pemula, Menengah, dan Lanjutan.
- Kuis Baraja Minang: 60 pertanyaan, masing-masing 20 pertanyaan untuk setiap tingkat. Urutan soal diacak pada setiap sesi.
- Materi kuis ditempatkan tepat setelah kartu materi agar mudah ditemukan sebelum bagian kamus.
- Kartu budaya menggunakan navigasi klik terdelegasi dan rute artikel memiliki fallback langsung untuk topik budaya, termasuk `/budaya/adat-pernikahan`.

## Memasang pembaruan ZIP

Arsip pembaruan disusun dengan `index.html`, folder `assets/`, dan file JavaScript langsung pada akar ZIP. Ekstrak seluruh isi arsip ke folder `Pusako-Digital-Minang` yang sudah ada, lalu pilih **Replace the files in the destination** jika Windows meminta konfirmasi. Jangan mengekstrak arsip ke dalam subfolder `Pusako-Digital-Minang` yang baru. Buka kembali `index.html` dari folder yang sama dan tekan `Ctrl + F5`.


## Pembaruan Event & Festival
Lihat `EVENT-COLLECTION-UPDATE.md` untuk rincian kartu Ragam Perayaan, ringkasan konten, dan pemetaan foto yang digunakan. Setiap kartu menuju halaman detail materi yang sudah tersedia.

## Pengayaan agenda Event & Festival

Halaman Event & Festival kini memiliki delapan kartu informasi agenda 2026 di bawah kalender interaktif. Setiap kartu memuat latar kegiatan, tanggal atau pola waktu, lokasi, penyelenggara, sorotan program, foto, caption, kredit foto, dan tautan sumber. Foto edisi terdahulu dan foto lokasi diberi label khusus agar tidak diklaim sebagai dokumentasi acara 2026. Rincian sumber dan batas informasi ada pada `EVENT-SOURCES.md`, `KALENDER-EVENT.md`, `IMAGE-MAPPING.md`, dan `PHOTO-CREDITS.md`.

Beberapa foto agenda dimuat langsung dari situs pemerintah daerah atau media sumber, sehingga memerlukan koneksi internet. Jika gambar gagal dimuat, komponen menampilkan placeholder yang jelas.

## Audit kontras halaman Budaya

Mode gelap diperbaiki untuk meningkatkan keterbacaan label, judul aksen, metadata koleksi, deskripsi kartu, filter, dan pencarian. Aksen merah gelap yang sebelumnya sulit dibaca di atas latar hijau tua diganti dengan emas muda pada area tersebut.
