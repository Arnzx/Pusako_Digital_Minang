# Restoration Changelog

## Revisi restorasi foto dan UI

1. Foto hero beranda dikembalikan ke `assets/hero_night.jpg`, yaitu foto malam yang tersedia pada ZIP website sebelumnya. Metadata preview dan preload juga diarahkan ke file yang sama.
2. Foto lama yang masih relevan dipulihkan untuk bagian pengenalan arsitektur, adat pernikahan, songket, dan proses menenun. Caption tidak mengarang lokasi atau tanggal.
3. Foto kegiatan Pacu Jawi, Festival Randang, Festival Tabuik, Makan Bajamba, dan Batagak Penghulu menggunakan dokumentasi yang cocok dari ZIP foto tambahan.
4. Foto yang tampak tidak sesuai, memiliki label AI-generated, memiliki watermark tanpa izin penggunaan yang jelas, atau tidak cukup untuk mengidentifikasi objek tidak dipublikasikan sebagai dokumentasi budaya.
5. Foto tambahan dari Wikimedia Commons digunakan untuk beberapa materi yang belum memiliki foto yang cukup sesuai dalam arsip pengguna. Atribusi dan lisensi tercatat di `PHOTO-CREDITS.md`; koneksi internet diperlukan untuk memuat foto eksternal.
6. Foto Malamang menampilkan Lamang Tapai sebagai hasil olahan, bukan proses gotong royong. Batasan ini dijelaskan pada caption.
7. Judul tampilan `Sate Padang` diubah menjadi `Sate`. Slug lama `/budaya/sate-padang` dipertahankan agar tautan yang sudah ada tidak rusak.
8. Kartu kutipan dekoratif yang bertumpuk dengan panel Daftar Isi dihapus. Panel Daftar Isi ditempatkan pada alur dokumen normal, tidak sticky, dan tautannya tetap dapat dibaca pada layar kecil.
9. Penanganan gambar gagal dimuat diperbaiki agar komponen menampilkan placeholder yang jelas, bukan ruang kosong.
10. `IMAGE-MAPPING.md`, `PHOTO-CREDITS.md`, `CONTENT-COVERAGE.md`, dan `README.md` diperbarui.

## Pemeriksaan yang dilakukan

- JavaScript: `node --check` untuk `app.js`, `content.js`, `expanded-content.js`, dan `minangkabau-update.js`.
- Data katalog: 50 halaman detail diperiksa, seluruh 16 halaman baru memiliki data artikel dan rute unik.
- Template artikel: 16 halaman baru berhasil dirender melalui pengujian runtime terisolasi, termasuk daftar isi dan isi setiap bagian.
- CSS: parser `tinycss2` tidak menemukan kesalahan sintaks.
- Aset: 55 referensi lokal yang diperiksa tidak memiliki file yang hilang.
- Python: validasi sintaks `server.py`.
- HTML: tidak ditemukan ID duplikat pada `index.html`.
- CSS: parsing `tinycss2` tanpa kesalahan.
- Aset: seluruh 64 referensi gambar yang digunakan memiliki file lokal atau URL eksternal yang ditetapkan.
- Server: halaman utama, seluruh skrip termasuk `minangkabau-update.js`, stylesheet, dan lima aset foto baru merespons HTTP 200.
- API kontak: pengiriman uji berhasil disimpan ke database sementara dan menghasilkan HTTP 201.
- Path traversal: permintaan jalur di luar aset ditolak dengan HTTP 404.

Pengujian visual interaktif melalui Chromium headless tidak berhasil diselesaikan pada lingkungan build. Pemeriksaan visual akhir pada browser desktop dan ponsel tetap perlu dilakukan sebelum deployment.

## Integrasi materi tambahan · 4 Desember 2026

1. Dokumen `minangkabau.docx` (64 halaman) ditelaah dan dipetakan ke dalam lima kelompok materi: Sastra dan Lisan, Kriya dan Wastra, Falsafah dan Nilai, Arsitektur dan Ruang Budaya, serta Sejarah dan Persebaran.
2. Enam belas halaman detail baru ditambahkan tanpa menghapus atau mengganti artikel yang sudah ada.
3. Filter katalog diperluas dengan kategori Arsitektur & Ruang Budaya serta Sejarah & Persebaran.
4. Lima foto tertanam dari dokumen diekstrak dan diperiksa. Foto ukiran Rumah Gadang, rangkiang, surau, balai adat, dan bangunan bergonjong pada bagian Kerajaan Pagaruyung dipetakan ke halaman yang sesuai.
5. Materi Songket Silungkang, Sulaman Koto Gadang, Kerajinan Perak Koto Gadang, dan topik lain tanpa dokumentasi visual yang cocok tidak diberi foto generik. Halaman menggunakan placeholder.
6. `CONTENT-COVERAGE.md`, `IMAGE-MAPPING.md`, `PHOTO-CREDITS.md`, dan `README.md` diperbarui untuk mencatat sumber tambahan, status integrasi, serta batasan verifikasi.
7. `minangkabau-update.js` ditambahkan sebagai lapisan konten terpisah agar materi dari website versi sebelumnya tetap terpelihara.


## 4 Desember 2026 · Pengembangan Baraja Minang

- Mengganti halaman Baraja Minang yang sebelumnya hanya memuat kamus kecil, ungkapan, kata tersimpan, dan mini quiz menjadi ruang belajar dengan materi bertingkat, kamus pilihan, ungkapan adat, serta kuis per tingkat.
- Menambahkan 12 materi pembelajaran: empat Pemula, empat Menengah, dan empat Lanjutan. Setiap materi memuat tujuan belajar, penjelasan, kosakata, contoh, dan latihan reflektif.
- Menambahkan 68 entri kamus pilihan dan 14 ungkapan, dengan catatan bahwa kamus sumber 2013 memuat 19.634 entri dan disusun dari bahasa Indonesia ke bahasa Minangkabau. Data website ditata ulang untuk pencarian Minang ke Indonesia dan tidak diklaim sebagai keseluruhan kamus.
- Menambahkan 15 soal kuis, lima soal per tingkat, dengan umpan balik, skor, pengulangan, dan skor terbaik.
- Menambahkan penyimpanan progres materi, kata, dan skor pada browser.
- Menggunakan foto `assets/verified/pasambahan-adat-recitation.jpg` sebagai visual hero Baraja Minang dan memperbarui `IMAGE-MAPPING.md`.
- Menambahkan dokumentasi sumber dan batas penggunaan pada `CONTENT-COVERAGE.md` serta `README.md`.
- Pemeriksaan sintaks JavaScript, Python, struktur data kuis, dan render HTML halaman Baraja berhasil dilakukan.


## 4 Desember 2026 · Pembaruan Baraja dan navigasi budaya

- Memperluas materi pembelajaran dari 12 menjadi 30 modul: masing-masing 10 modul Pemula, Menengah, dan Lanjutan.
- Memperluas bank kuis dari 30 menjadi 60 soal: masing-masing 20 soal per tingkat. Soal baru disusun dengan target pengetahuan berbeda dari soal sebelumnya dan diperiksa untuk kunci tunggal serta duplikasi redaksi.
- Memindahkan bagian kuis interaktif tepat setelah daftar materi agar tidak tersembunyi di bawah bagian kamus.
- Memperbarui teks pengantar kuis agar jumlah pertanyaan ditarik langsung dari data.
- Memperkuat navigasi kartu budaya melalui delegasi klik tunggal pada `#app`, serta menambahkan fallback pencarian artikel budaya berdasarkan rute. Rute `/budaya/adat-pernikahan` dipastikan memiliki data artikel dan konten.
- Menyusun arsip pembaruan dengan file website langsung di akar ZIP agar dapat diekstrak ke folder website yang sudah ada tanpa membuat folder bersarang.
- Audit data: 30 ID materi unik; 60 soal; 20 soal per tingkat; empat pilihan dan satu kunci pada setiap soal; tidak ditemukan redaksi soal duplikat dalam masing-masing tingkat.

## 4 Desember 2026 · Perbaikan halaman Adat Pernikahan Minangkabau
- Ditemukan struktur array bertingkat yang menyebabkan TypeError saat halaman artikel dirender.
- Memperbaiki struktur data bagian tambahan pada `expanded-content.js`.
- Menambahkan normalisasi bagian artikel defensif di `app.js`.
- Memverifikasi tautan kartu, rute detail, dan render 17 bagian artikel menggunakan harness pengujian JavaScript.


## Pembaruan koleksi Event & Festival: kartu Ragam Perayaan
- Mengganti daftar baris ringkas menjadi empat kartu editorial dengan foto utama, caption, deskripsi substantif, lokasi, pola waktu, pokok materi, dan tautan ke halaman detail.
- Mempertahankan empat topik: Pacu Jawi, Festival Randang, Batagak Penghulu, dan Makan Bajamba.
- Mempertahankan filter Semua, Adat, dan Kuliner.
- Menggunakan hanya foto kanonis `assets/verified/` yang telah dipetakan secara visual.
- Mempertahankan halaman detail dan materi sumber di `content.js`; halaman detail menampilkan galeri foto pendukung yang tersedia.
- Menambahkan layout responsif dan indikator fokus keyboard pada kartu.

## 4 Desember 2026 · Pengayaan informasi agenda Event & Festival dan audit kontras Budaya

1. Delapan agenda kalender diberi kartu detail yang memuat latar acara, tanggal, lokasi, penyelenggara, rangkaian kegiatan, kredit foto, dan tautan sumber.
2. Kartu agenda pada tanggal terpilih dan panel agenda terdekat diarahkan ke kartu informasi lengkap di bawah kalender melalui rute anchor `#/event#agenda-{id}`.
3. Foto agenda dipasangkan berdasarkan objek visual dan sumber. Foto edisi 2025 untuk Sawahlunto Cultural Spectrum serta foto Balai Kota untuk Solok City Creative Festival diberi keterangan pembatas yang eksplisit.
4. Rincian Solok City Creative Festival tidak ditambah melebihi informasi kalender sumber: tanggal dan kota tersedia, sedangkan venue spesifik, penyelenggara, jam, dan rundown ditandai belum tersedia.
5. Perbedaan penyebutan kategori Festival Ayam Kukuak Balenggek pada publikasi pra-acara dan laporan pembukaan dicatat secara terbuka.
6. Waktu Festival Musik Mingguan diberi catatan bahwa waktu dapat berbeda antar-edisi; jam mulai Sawahlunto Derby tidak diklaim pasti jika tidak tercantum pada berita resmi.
7. Audit kontras halaman Budaya dilakukan untuk mode gelap. Label eyebrow, teks aksen, metadata koleksi, filter, pencarian, judul, dan deskripsi diberi warna dengan kontras lebih tinggi. Aksen judul pada hero Budaya dan Event diubah menjadi emas muda pada latar hijau tua.
8. `KALENDER-EVENT.md`, `EVENT-SOURCES.md`, `IMAGE-MAPPING.md`, `PHOTO-CREDITS.md`, `TEST-REPORT.md`, dan `README.md` diperbarui.

## Pemeriksaan pembaruan 4 Desember 2026

- `node --check app.js`: lulus.
- Runtime terisolasi `calendarAgendaDetailsMarkup()`: menghasilkan 8 kartu, 8 foto, dan 8 tautan sumber.
- Delapan agenda memiliki gambar HTTPS, deskripsi, sedikitnya tiga butir rangkaian/sorotan, dan tautan sumber.
- ID agenda unik; catatan batas foto edisi terdahulu dan foto lokasi tercantum.
- Parsing CSS menggunakan `tinycss2`: tidak ditemukan kesalahan sintaks.
- Pemeriksaan visual otomatis Chromium tidak selesai pada lingkungan build; pemeriksaan visual akhir tetap perlu dilakukan pada browser pengguna.
