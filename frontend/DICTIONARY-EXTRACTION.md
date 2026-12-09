# Audit Ekstraksi Kamus Baraja Minang

## Identitas sumber

- Judul: *Kamus Bahasa Indonesia-Minangkabau Edisi Revisi*.
- Penerbit/lembaga: Balai Bahasa Provinsi Sumatera Barat.
- Tahun: 2013.
- Arah padanan: Bahasa Indonesia ke Bahasa Minangkabau.
- Jumlah entri menurut kata pengantar: **19.634 entri**.
- Bagian kamus: 497 halaman tercetak, sesuai halaman PDF 18–514.

## Hasil integrasi digital

- Lema/sublema yang dikenali dan diindeks sebagai rekaman tersendiri: **19.299**.
- Teks hasil ekstraksi yang disimpan sebagai indeks halaman sumber: **497 halaman**.
- Pencarian mencakup judul lema, padanan Minangkabau, kelas kata, uraian, dan contoh yang muncul dalam teks entri.
- Bentuk gabungan atau subentri yang tidak dapat dipisahkan secara andal tetap dipertahankan dalam teks entri induk dan teks halaman sumber.
- Pemeriksaan silang tekstual menghasilkan 248.470 token pada rekaman entri dibandingkan 248.488 token pada teks halaman, atau sekitar 99,99% kesesuaian jumlah token. Angka ini merupakan pemeriksaan cakupan ekstraksi, bukan jaminan bahwa setiap karakter hasil OCR bebas dari kesalahan.
- Indeks A–Z menampilkan jumlah rekaman yang dapat diidentifikasi sebagai lema/sublema tersendiri.

## Rekap indeks abjad

| Huruf | Rekaman terindeks |
|---|---:|
| A | 438 |
| B | 2.456 |
| C | 281 |
| D | 490 |
| E | 119 |
| F | 85 |
| G | 880 |
| H | 192 |
| I | 258 |
| J | 508 |
| K | 1.510 |
| L | 953 |
| M | 4.649 |
| N | 208 |
| O | 100 |
| P | 2.426 |
| Q | 2 |
| R | 891 |
| S | 1.240 |
| T | 1.329 |
| U | 158 |
| V | 48 |
| W | 51 |
| X | 0 |
| Y | 13 |
| Z | 12 |

## Catatan ketelitian

Jumlah 19.634 merupakan jumlah resmi yang dinyatakan dalam kata pengantar kamus. Lapisan teks PDF mengandung beberapa penggabungan huruf, pemenggalan, dan label kelas kata yang tidak terbaca. Karena itu, ekstraksi otomatis menghasilkan 19.299 rekaman individual yang dapat dikenali, bukan klaim bahwa seluruh 19.634 lema/sublema telah dipisahkan sempurna menjadi kartu mandiri.

Untuk menjaga kelengkapan isi, teks 497 halaman kamus juga disimpan dan dapat ditelusuri melalui pencarian halaman sumber. Bentuk yang tidak terindeks sebagai lema mandiri tetap dapat ditemukan dalam konteks entri induk atau halaman sumber. Nomor halaman tercetak disertakan pada setiap rekaman agar redaksi dapat diperiksa kembali pada PDF asli.

## Struktur data

- `dictionary-full.js`: data rekaman kamus, indeks abjad, metadata sumber, dan teks 497 halaman.
- `baraja-data.js`: 68 kosakata pilihan yang telah tersedia sebelumnya, 14 ungkapan adat, materi bertingkat, dan soal kuis.
- `app.js`: antarmuka pencarian, filter abjad, pagination, penyimpanan kata, dan penelusuran halaman sumber.

Data kamus lengkap ditampilkan sebagai Bahasa Indonesia → Bahasa Minangkabau. Tab kosakata pilihan lama tetap dipisahkan agar arah kamus dan materi kurasi tidak tercampur.
