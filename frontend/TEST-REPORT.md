PUSAKO DIGITAL MINANG — LAPORAN PEMERIKSAAN PEMBARUAN
Tanggal: 4 Desember 2026

BARAJA MINANG
- Materi belajar: 30 modul.
- Pemula: 10 modul.
- Menengah: 10 modul.
- Lanjutan: 10 modul.
- Kuis: 60 soal.
- Pemula: 20 soal.
- Menengah: 20 soal.
- Lanjutan: 20 soal.
- Setiap soal memiliki empat pilihan, satu indeks jawaban benar, dan penjelasan.
- Tidak ditemukan redaksi soal yang identik dalam tingkat yang sama.
- ID modul unik dan seluruh modul memiliki tujuan, uraian, kosakata, serta latihan.

NAVIGASI ADAT PERNIKAHAN MINANGKABAU
- Kartu budaya memiliki href #/budaya/adat-pernikahan.
- Data koleksi budaya memuat rute /budaya/adat-pernikahan.
- Artikel detail adat-pernikahan tersedia pada data konten.
- Fungsi render memiliki fallback pencarian langsung pada daftar budaya.
- Navigasi kartu memakai delegasi klik pada #app.
- Render halaman terhubung ke peristiwa hashchange.

PEMERIKSAAN TEKNIS
- Seluruh berkas JavaScript lolos pemeriksaan sintaks Node.js.
- Struktur data modul dan kuis berhasil dimuat dan divalidasi.
- Jumlah pilihan, indeks jawaban, dan penjelasan setiap soal diperiksa.
- ZIP dibangun dengan index.html dan seluruh folder aset langsung pada akar arsip agar file dapat menimpa instalasi yang sudah ada.

BATAS PEMERIKSAAN
- Klik kartu belum dapat diuji melalui sesi browser otomatis pada lingkungan penyusunan ini. Karena itu, laporan ini menyatakan audit rute dan handler secara statis, bukan klaim bahwa klik telah diuji langsung pada browser pengguna.
- Setelah arsip dipasang, buka ulang index.html dari folder yang sama dan uji kartu Adat Pernikahan Minangkabau. Jika masih gagal, pastikan file yang dibuka merupakan file yang sudah ditimpa, bukan salinan lama.


KALENDER EVENT & FESTIVAL
- Kalender interaktif ditambahkan pada halaman Event & Festival.
- Data agenda bertanggal yang memiliki rujukan publik: Pesona Hoyak Tabuik Piaman (16–28 Juni 2026), Festival & Lomba Ayam Kukuak Balenggek (8 November 2026), Sawahlunto International Music Festival (20–21 November 2026), Festival Musik Mingguan Sawahlunto (setiap Sabtu, 1 November–31 Desember 2026), Makan Bajamba HJK Sawahlunto (1 Desember 2026), Sawahlunto Multicultural Spectrum (4–5 Desember 2026), Sawahlunto Derby XIX (6 Desember 2026), dan Solok City Creative Festival (14–16 Desember 2026).
- Tradisi tanpa tanggal tetap ditampilkan terpisah: Pacu Jawi, Batagak Penghulu, Festival Randang, dan Makan Bajamba.
- Navigasi bulan, tombol Hari Ini, pemilihan tanggal, filter kategori, dan pencarian agenda diuji pada widget kalender menggunakan browser otomatis.
- Pencarian agenda mencakup arsip dan agenda mendatang, termasuk Tabuik yang telah berlangsung pada Juni 2026.
- Uji tanggal 20 Juni 2026 menampilkan Pesona Hoyak Tabuik Piaman; filter Olahraga pada 6 Desember 2026 menampilkan Sawahlunto Derby XIX; pencarian “Solok” menampilkan Solok City Creative Festival.
- Uji tampilan 1440 px, 768 px, 390 px, dan 320 px menunjukkan tidak ada horizontal overflow pada widget kalender.
- Enam belas pemeriksaan data dan fungsi kalender lulus, termasuk delapan agenda bersumber dan empat tradisi dengan waktu dinamis.
- Seluruh JavaScript lolos `node --check`.

CATATAN SUMBER DAN BATAS DATA
- Data tanggal merupakan agenda tahun 2026 yang telah dipublikasikan pada sumber pemerintah daerah atau portal kalender pariwisata yang dicantumkan pada `KALENDER-EVENT.md`.
- Kalender dapat dinavigasi ke tahun lain, tetapi tidak menampilkan tanggal agenda 2027 karena jadwal tersebut belum dimasukkan tanpa pengumuman yang terverifikasi.
- Informasi acara dapat berubah; pengguna tetap diarahkan ke sumber penyelenggara untuk konfirmasi akhir.


## Audit kartu Ragam Perayaan
- [x] Empat kartu ditampilkan pada filter Semua.
- [x] Filter Adat menampilkan tiga tradisi adat.
- [x] Filter Kuliner menampilkan Festival Randang.
- [x] Setiap kartu memiliki foto lokal yang tersedia dan alt text spesifik.
- [x] Setiap kartu memiliki caption, deskripsi, lokasi, waktu umum, dan pokok materi.
- [x] Setiap kartu menghasilkan tautan ke slug artikel yang tersedia; slug diperiksa terhadap koleksi konten.
- [x] Keempat slug memiliki materi pada `content.js`.
- [x] Galeri pendukung Pacu Jawi, Festival Randang, dan Makan Bajamba terpetakan; Batagak Penghulu menggunakan foto prosesi utama yang tersedia.
- [x] Sintaks JavaScript diperiksa menggunakan `node --check`.
- [x] Render fungsi `pageEvents()` diuji dengan lingkungan uji terisolasi: empat kartu dan empat foto dihasilkan; filter Adat menghasilkan tiga kartu; filter Kuliner menghasilkan satu kartu.

- [x] Jumlah bagian materi detail yang tersedia: Pacu Jawi 16 bagian; Festival Randang 18 bagian; Batagak Penghulu 12 bagian; Makan Bajamba 10 bagian.
- [x] Dokumentasi inline yang dipetakan pada halaman detail: Pacu Jawi 2 foto pendukung; Festival Randang 5; Makan Bajamba 4; Batagak Penghulu 1 foto utama pada sampul karena tidak ada foto pendukung kedua yang terverifikasi.
- [x] Seluruh path foto yang dirujuk dalam peta visual diperiksa keberadaannya.
- [ ] Pengujian visual langsung pada browser pengguna belum dilakukan; pengguna perlu mengganti file dan memeriksa hasil pada perangkatnya.


PEMBARUAN DETAIL AGENDA DAN KONTRAS BUDAYA — 4 DESEMBER 2026

AGENDA EVENT & FESTIVAL
- Jumlah agenda: 8.
- Setiap agenda memiliki deskripsi substantif, tanggal/pola waktu, lokasi, penyelenggara atau catatan jika belum tersedia, tiga atau lebih butir sorotan, foto, caption, kredit foto, dan sumber.
- Runtime terisolasi `calendarAgendaDetailsMarkup()` menghasilkan 8 kartu detail, 8 elemen foto, dan 8 tautan sumber.
- Semua ID agenda unik.
- Semua agenda memiliki URL foto HTTPS dan URL sumber.
- Foto Sawahlunto Cultural Spectrum diberi keterangan sebagai dokumentasi edisi 2025, bukan 2026.
- Foto Balai Kota Solok diberi keterangan sebagai visual lokasi, bukan dokumentasi Solok City Creative Festival.
- Data Solok City Creative Festival tidak menambahkan rincian venue, penyelenggara, jam, atau rundown yang tidak tersedia pada sumber kalender.
- Perbedaan kategori Ayam Kukuak Balenggek dan variasi waktu Festival Musik Mingguan dicatat sebagai batas informasi.

KONTRAS HALAMAN BUDAYA
- Label eyebrow pada hero Budaya dan Event memakai emas muda pada latar hijau tua.
- Aksen judul hero Budaya memakai emas muda, bukan merah gelap.
- Pada mode gelap, metadata koleksi, label kartu, teks deskripsi, filter, dan placeholder pencarian diberi warna yang lebih terang.
- Aturan CSS diparsing dengan tinycss2 tanpa kesalahan.

PEMERIKSAAN TEKNIS
- `node --check app.js`: lulus.
- Pemeriksaan data agenda dan render kartu detail melalui runtime JavaScript terisolasi: lulus.
- Parsing CSS: lulus.
- Uji browser otomatis Chromium tidak selesai pada lingkungan build. Karena itu tidak diklaim sebagai pengujian klik dan tampilan browser penuh. Pengujian visual akhir tetap perlu dilakukan setelah ZIP dipasang pada browser pengguna.
