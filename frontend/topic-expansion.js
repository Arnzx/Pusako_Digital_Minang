/* Tambahan topik dan penyesuaian urutan berdasarkan daftar kategori yang dikirim pengguna */

window.PUSAKO_EXTRA_CATALOG = window.PUSAKO_EXTRA_CATALOG || {};

window.PUSAKO_EXTRA_CATALOG.cultures = window.PUSAKO_EXTRA_CATALOG.cultures || [];

const existingTopicOverrides = {
  "pantun-minangkabau": {
    "title": "Pantun Minangkabau",
    "desc": "Tradisi sastra lisan berupa pantun yang menyampaikan nasihat, perasaan, dan nilai hidup melalui permainan kata dan rima.",
    "image": "assets/verified/pantun-minangkabau-group.jpg",
    "imageAlt": "Kelompok masyarakat mengikuti kegiatan bertutur dalam suasana adat",
    "imageCaption": "Visual pendukung tradisi lisan Minangkabau dari referensi yang diberikan pengguna."
  },
  "pasambahan-adat": {
    "title": "Pasambahan Adat",
    "desc": "Tuturan adat berbalas yang digunakan untuk menyampaikan penghormatan, maksud, dan kesepakatan dalam upacara adat.",
    "image": "assets/verified/pasambahan-adat-recitation.jpg",
    "imageAlt": "Tokoh adat dalam prosesi Pasambahan Adat",
    "imageCaption": "Visual prosesi adat yang mendukung bahasan Pasambahan Adat."
  },
  "mamangan-petatah-petitih": {
    "title": "Mamangan dan Petatah-Petitih",
    "image": "assets/verified/mamangan-manuscript.jpg",
    "imageAlt": "Manuskrip lama berisi tulisan Arab-Melayu sebagai pendukung tradisi lisan",
    "imageCaption": "Manuskrip lama sebagai visual pendukung tradisi pemikiran dan tuturan Minangkabau."
  },
  "ukiran-rumah-gadang": {
    "title": "Ukiran Rumah Gadang",
    "image": "assets/verified/ukiran-rumah-gadang-crop.jpg",
    "imageAlt": "Ukiran warna-warni pada dinding Rumah Gadang",
    "imageCaption": "Detail ragam hias pada Rumah Gadang dari referensi yang diberikan pengguna."
  },
  "songket-silungkang": {
    "title": "Songket Silungkang",
    "image": "assets/verified/songket-silungkang-crop.jpg",
    "imageAlt": "Perajin menenun kain songket pada alat tenun tradisional",
    "imageCaption": "Dokumentasi aktivitas menenun yang digunakan sebagai visual pendukung Songket Silungkang."
  },
  "sulaman-koto-gadang": {
    "title": "Sulaman dan Bordir Koto Gadang",
    "image": "assets/verified/sulaman-koto-gadang-crop.jpg",
    "imageAlt": "Detail sulaman bunga pada kain",
    "imageCaption": "Detail pengerjaan sulaman sebagai visual pendukung kerajinan Koto Gadang."
  },
  "kerajinan-perak-koto-gadang": {
    "title": "Kerajinan Perak Koto Gadang",
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/9e/Kerajinan_Perak_Minang.jpg",
    "imageAlt": "Miniatur Rumah Gadang dari kerajinan perak Minangkabau",
    "imageCaption": "Kerajinan Perak Minang. Foto: Official Website of Investment Institutions and a Unified Licensing Service, Wikimedia Commons, CC BY-SA 4.0."
  },
  "adat-basandi-syarak": {
    "title": "Adat Basandi Syarak, Syarak Basandi Kitabullah",
    "image": "assets/verified/abs-sbk-crop.jpg",
    "imageAlt": "Tokoh adat duduk bermusyawarah di ruang pertemuan",
    "imageCaption": "Musyawarah tokoh adat sebagai visual pendukung falsafah ABS-SBK."
  },
  "kato-nan-ampek": {
    "title": "Kato Nan Ampek",
    "image": "assets/verified/kato-nan-ampek-crop.jpg",
    "imageAlt": "Percakapan para tokoh adat dalam forum kecil",
    "imageCaption": "Visual pendukung ragam tutur dalam masyarakat Minangkabau."
  },
  "raso-jo-pareso": {
    "title": "Raso jo Pareso",
    "image": "assets/verified/raso-jo-pareso-crop.jpg",
    "imageAlt": "Hamparan sawah dan gunung di Sumatera Barat",
    "imageCaption": "Lanskap sebagai visual pendukung refleksi nilai raso jo pareso."
  },
  "rumah-gadang": {
    "title": "Rumah Gadang",
    "image": "assets/verified/rumah-gadang-crop.jpg",
    "imageAlt": "Kompleks Rumah Gadang di halaman terbuka",
    "imageCaption": "Rumah Gadang sebagai pusat arsitektur dan kehidupan kaum."
  },
  "rangkiang": {
    "title": "Rangkiang",
    "image": "assets/verified/rangkiang-crop.jpg",
    "imageAlt": "Bangunan rangkiang beratap gonjong",
    "imageCaption": "Rangkiang sebagai lumbung padi tradisional Minangkabau."
  },
  "surau-minangkabau": {
    "title": "Surau Minangkabau",
    "image": "assets/verified/surau-crop.jpg",
    "imageAlt": "Bangunan surau tradisional Minangkabau",
    "imageCaption": "Surau tradisional sebagai ruang ibadah dan pendidikan."
  },
  "balairung": {
    "title": "Balai Adat",
    "image": "assets/verified/minangkabau-balairung.jpg",
    "imageAlt": "Balai adat Minangkabau beratap gonjong",
    "imageCaption": "Balai adat sebagai ruang musyawarah nagari."
  },
  "kerajaan-pagaruyung": {
    "title": "Kerajaan Pagaruyung dan Adityawarman",
    "image": "assets/verified/pagaruyung-crop.jpg",
    "imageAlt": "Bangunan bergonjong yang menjadi visual pendukung Kerajaan Pagaruyung",
    "imageCaption": "Visual pendukung pembahasan Kerajaan Pagaruyung."
  },
  "nagari-minangkabau": {
    "title": "Nagari dalam Sejarah dan Pemerintahan Minangkabau",
    "image": "assets/verified/nagari-government-crop.jpg",
    "imageAlt": "Kawasan nagari dengan bangunan tradisional dan lingkungan sekitar",
    "imageCaption": "Visual pendukung sejarah dan pemerintahan nagari."
  }
};

window.PUSAKO_EXTRA_CATALOG.cultures.forEach(item => { const key = item.slug || (item.route||"").split("/").pop(); if(existingTopicOverrides[key]) Object.assign(item, existingTopicOverrides[key], {tag: item.category}); });

const recommendationTopicAdditions = [
  {
    "slug": "sistem-kekerabatan-matrilineal",
    "title": "Sistem Kekerabatan Matrilineal",
    "category": "Adat & Tradisi",
    "desc": "Sistem kekerabatan Minangkabau yang menurunkan identitas kaum, suku, dan harta pusaka melalui garis ibu.",
    "link": "Garis keturunan ibu, suku, kaum, dan kedudukan perempuan.",
    "place": "Minangkabau",
    "code": "A-06",
    "image": "assets/verified/matrilineal-family.jpg",
    "imageAlt": "Keluarga duduk bersama di depan Rumah Gadang",
    "imageCaption": "Visual keluarga sebagai pendukung bahasan sistem matrilineal.",
    "tag": "Adat & Tradisi",
    "route": "/budaya/sistem-kekerabatan-matrilineal"
  },
  {
    "slug": "sako-dan-pusako",
    "title": "Sako dan Pusako",
    "category": "Adat & Tradisi",
    "desc": "Konsep warisan gelar dan harta dalam adat Minangkabau yang berkaitan dengan tanggung jawab, identitas, dan keberlanjutan kaum.",
    "link": "Gelar adat, harta pusaka tinggi, pusaka rendah, dan pewarisannya.",
    "place": "Minangkabau",
    "code": "A-07",
    "image": "assets/verified/musyawarah-adat.jpg",
    "imageAlt": "Musyawarah tokoh adat di ruang pertemuan",
    "imageCaption": "Musyawarah adat sebagai visual pendukung bahasan sako dan pusako.",
    "tag": "Adat & Tradisi",
    "route": "/budaya/sako-dan-pusako"
  },
  {
    "slug": "bundo-kanduang",
    "title": "Bundo Kanduang",
    "category": "Adat & Tradisi",
    "desc": "Figur perempuan utama dalam adat Minangkabau yang melambangkan martabat, keteladanan, dan penjaga nilai kaum.",
    "link": "Kedudukan, peran, tanggung jawab, dan simbol perempuan dalam adat.",
    "place": "Minangkabau",
    "code": "A-08",
    "image": "assets/verified/bundo-kanduang.jpg",
    "imageAlt": "Perempuan berbusana adat Minangkabau",
    "imageCaption": "Visual perempuan berbusana adat sebagai pendukung bahasan Bundo Kanduang.",
    "tag": "Adat & Tradisi",
    "route": "/budaya/bundo-kanduang"
  },
  {
    "slug": "musyawarah-adat-salingka-nagari",
    "title": "Musyawarah Adat dan Adat Salingka Nagari",
    "category": "Adat & Tradisi",
    "desc": "Musyawarah sebagai cara mengambil keputusan dalam adat dengan tetap memperhatikan kekhasan aturan pada setiap nagari.",
    "link": "Musyawarah kaum, mufakat, keputusan adat, dan perbedaan aturan antarnagari.",
    "place": "Nagari-nagari di Minangkabau",
    "code": "A-09",
    "image": "assets/verified/musyawarah-adat.jpg",
    "imageAlt": "Tokoh adat bermusyawarah di atas tikar",
    "imageCaption": "Forum musyawarah adat sebagai visual pendukung adat salingka nagari.",
    "tag": "Adat & Tradisi",
    "route": "/budaya/musyawarah-adat-salingka-nagari"
  },
  {
    "slug": "tari-rantak",
    "title": "Tari Rantak",
    "category": "Seni Tari",
    "desc": "Tari kreasi Minangkabau dengan gerak enerjik, ritmis, dan kuat, berkembang dari semangat gerak tradisi dan silek.",
    "link": "Sejarah tari, pencipta atau perkembangan tari, karakter gerak, kostum, musik pengiring, fungsi tari, dan makna gerakan.",
    "place": "Sumatera Barat",
    "code": "T-05",
    "image": "assets/verified/minang-dance-rantak.jpg",
    "imageAlt": "Kelompok penari Minangkabau bergerak dinamis di panggung",
    "imageCaption": "Pertunjukan tari Minangkabau dari arsip dokumen proyek.",
    "tag": "Seni Tari",
    "route": "/budaya/tari-rantak"
  },
  {
    "slug": "tari-alang-suntiang-pangulu",
    "title": "Tari Alang Suntiang Pangulu",
    "category": "Seni Tari",
    "desc": "Tari yang dikaitkan dengan nilai kepemimpinan adat, penghormatan, dan simbol kebesaran dalam tradisi Minangkabau.",
    "link": "Asal daerah, sejarah tari, hubungan dengan adat, gerakan, properti, kostum, musik pengiring, dan nilai kepemimpinan adat.",
    "place": "Sumatera Barat",
    "code": "T-06",
    "image": "assets/verified/batagak-penghulu-ceremony.jpg",
    "imageAlt": "Prosesi Batagak Penghulu yang menjadi konteks adat penampilan Tari Alang Suntiang Pangulu",
    "imageCaption": "Foto memperlihatkan konteks upacara Batagak Penghulu, bukan dokumentasi gerak tarinya. Sumber: arsip foto tambahan proyek.",
    "tag": "Seni Tari",
    "route": "/budaya/tari-alang-suntiang-pangulu"
  },
  {
    "slug": "tari-mulo-pado",
    "title": "Tari Mulo Pado",
    "category": "Seni Tari",
    "desc": "Tari Minangkabau yang menampilkan kebersamaan, kekompakan, dan pola gerak berkelompok.",
    "link": "Sejarah dan asal daerah, karakter tari, pola gerak, kostum, musik pengiring, fungsi tari, serta ciri khas tari darek.",
    "place": "Sumatera Barat",
    "code": "T-07",
    "image": "assets/verified/minang-dance-group-floor.jpg",
    "imageAlt": "Kelompok penari tampil bersama di panggung",
    "imageCaption": "Visual kelompok tari sebagai pendukung pembahasan Tari Mulo Pado.",
    "tag": "Seni Tari",
    "route": "/budaya/tari-mulo-pado"
  },
  {
    "slug": "tari-benten",
    "title": "Tari Benten",
    "category": "Seni Tari",
    "desc": "Tari Minangkabau yang dikaitkan dengan wilayah pesisir serta karakter gerak yang lincah dan ekspresif.",
    "link": "Asal daerah, sejarah tari, gerakan utama, kostum, musik pengiring, fungsi tari, dan ciri khas tari pasisia.",
    "place": "Pesisir Sumatera Barat",
    "code": "T-08",
    "image": "https://ypkm.or.id/asset/images/201900827-penetapan-5_1566286654.JPG",
    "imageAlt": "Dua penari laki-laki menampilkan gerak tari tradisional Minangkabau dalam dokumentasi yang dipublikasikan YPKM",
    "imageCaption": "Dokumentasi pertunjukan Tari Benten yang dipublikasikan Yayasan Pusat Kebudayaan Minangkabau; foto dikreditkan kepada Kemdikbud.",
    "tag": "Seni Tari",
    "route": "/budaya/tari-benten"
  },
  {
    "slug": "sampelong",
    "title": "Sampelong",
    "category": "Seni Musik",
    "desc": "Alat musik tiup tradisional Minangkabau yang menghasilkan bunyi khas dan digunakan dalam konteks hiburan maupun budaya.",
    "link": "Asal alat musik, bahan pembuatan, bentuk, cara memainkan, karakter suara, fungsi budaya, dan perkembangan penggunaannya.",
    "place": "Sumatera Barat",
    "code": "M-08",
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/78/Sampelong.png",
    "imageAlt": "Tiga alat musik tiup Sampelong berbahan bambu dengan lubang nada",
    "imageCaption": "Alat musik tradisional Sampelong. Foto: Tricia Monika / Wikimedia Commons, CC BY-SA 4.0.",
    "tag": "Seni Musik",
    "route": "/budaya/sampelong"
  },
  {
    "slug": "talempong-batuang",
    "title": "Talempong Batuang",
    "category": "Seni Musik",
    "desc": "Instrumen bambu yang memperluas khazanah talempong Minangkabau melalui bunyi, bentuk, dan teknik permainan yang khas.",
    "link": "Asal-usul, bahan bambu, bentuk alat, cara memainkan, bunyi khas, fungsi dalam masyarakat, dan perbedaannya dengan talempong biasa.",
    "place": "Sumatera Barat",
    "code": "M-09",
    "image": "assets/verified/talempong-players-red.jpg",
    "imageAlt": "Pemain talempong Minangkabau dalam ansambel musik tradisional",
    "imageCaption": "Foto memperlihatkan pemain talempong Minangkabau secara umum; bukan dokumentasi khusus instrumen bambu Talempong Batuang.",
    "tag": "Seni Musik",
    "route": "/budaya/talempong-batuang"
  },
  {
    "slug": "gandang-sarunai",
    "title": "Gandang Sarunai",
    "category": "Seni Musik",
    "desc": "Kesenian musik yang menggabungkan gandang dan sarunai dalam pertunjukan adat maupun hiburan masyarakat.",
    "link": "Sejarah kesenian, alat yang digunakan, komposisi pertunjukan, teknik memainkan, fungsi budaya, dan daerah persebarannya.",
    "place": "Sumatera Barat",
    "code": "M-10",
    "image": "assets/verified/minang-percussion-procession.jpg",
    "imageAlt": "Kelompok pemain musik perkusi Minangkabau dalam arak-arakan",
    "imageCaption": "Dokumentasi kelompok pemain perkusi Minangkabau; komposisi Gandang Sarunai perlu dikenali melalui pembahasan alat dan susunan ansambelnya.",
    "tag": "Seni Musik",
    "route": "/budaya/gandang-sarunai"
  },
  {
    "slug": "gandang-tigo",
    "title": "Gandang Tigo",
    "category": "Seni Musik",
    "desc": "Pertunjukan musik gandang dengan susunan alat tertentu yang tampil dalam acara adat dan hiburan rakyat.",
    "link": "Asal daerah, bentuk pertunjukan, jumlah dan jenis gandang, teknik permainan, fungsi dalam acara adat, dan ciri khasnya.",
    "place": "Sumatera Barat",
    "code": "M-11",
    "image": "assets/verified/gandang-tambua.jpg",
    "imageAlt": "Gandang tradisional Minangkabau berbentuk tabung dengan membran pada kedua sisi",
    "imageCaption": "Foto menampilkan satu instrumen gandang sebagai unsur permainan; bukan dokumentasi lengkap susunan Gandang Tigo.",
    "tag": "Seni Musik",
    "route": "/budaya/gandang-tigo"
  },
  {
    "slug": "ulu-ambek",
    "title": "Ulu Ambek",
    "category": "Seni Pertunjukan",
    "desc": "Pertunjukan tradisional yang berakar pada gerak silek, dimainkan dengan aturan dan nilai adat tertentu.",
    "link": "Sejarah, asal daerah, bentuk pertunjukan, aturan pertunjukan, gerakan, fungsi adat, dan makna budaya.",
    "place": "Pariaman dan sekitarnya",
    "code": "P-02",
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/14/Ulu_Ambek.jpg",
    "imageAlt": "Dua penampil memperagakan gerak Ulu Ambek di hadapan penonton",
    "imageCaption": "Pertunjukan Ulu Ambek. Foto: Riko Nanda Pratama / Wikimedia Commons, CC BY-SA 4.0.",
    "tag": "Seni Pertunjukan",
    "route": "/budaya/ulu-ambek"
  },
  {
    "slug": "silek-lanyah",
    "title": "Silek Lanyah",
    "category": "Seni Pertunjukan",
    "desc": "Pertunjukan silek di area berlumpur yang menonjolkan ketahanan, ketangkasan, dan daya tarik atraksi.",
    "link": "Latar belakang, hubungan dengan silek tradisional, bentuk pertunjukan, fungsi budaya, perkembangan sebagai atraksi, dan nilai yang terkandung.",
    "place": "Sumatera Barat",
    "code": "P-03",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Silek_Lanyah_12_Januari_2020.jpg/1280px-Silek_Lanyah_12_Januari_2020.jpg",
    "imageAlt": "Dua pesilat Minangkabau memperagakan Silek Lanyah di area sawah setelah panen",
    "imageCaption": "Silek Lanyah di Kubu Gadang, Padang Panjang. Foto: Firman Hakim / Wikimedia Commons, CC BY-SA 4.0.",
    "tag": "Seni Pertunjukan",
    "route": "/budaya/silek-lanyah"
  },
  {
    "slug": "silek-galombang",
    "title": "Silek Galombang",
    "category": "Seni Pertunjukan",
    "desc": "Pertunjukan silek yang lazim hadir dalam penyambutan tamu, menampilkan gerak berombak dan formasi kelompok.",
    "link": "Asal-usul, fungsi dalam penyambutan adat, bentuk gerak, hubungan dengan silek, kostum, dan makna simbolik.",
    "place": "Sumatera Barat",
    "code": "P-04",
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/a0/Silek_galombang.jpg",
    "imageAlt": "Dua penampil memperagakan gerak Silek Galombang dalam penyambutan adat",
    "imageCaption": "Silek Galombang dalam tradisi penyambutan tamu. Foto: Aldrizi Salsabila / Wikimedia Commons, CC BY-SA 4.0.",
    "tag": "Seni Pertunjukan",
    "route": "/budaya/silek-galombang"
  },
  {
    "slug": "bagurau-saluang-dendang",
    "title": "Bagurau Saluang Dendang",
    "category": "Seni Pertunjukan",
    "desc": "Pertunjukan hiburan rakyat yang memadukan saluang, dendang, interaksi penonton, dan suasana sosial yang cair.",
    "link": "Bentuk pertunjukan, peran pemain dan penonton, alat musik, unsur pantun atau dendang, fungsi hiburan, dan nilai sosial.",
    "place": "Minangkabau",
    "code": "P-05",
    "image": "assets/verified/saluang.jpg",
    "imageAlt": "Alat musik saluang tradisional Minangkabau",
    "imageCaption": "Foto menampilkan instrumen saluang yang digunakan dalam Bagurau Saluang Dendang, bukan suasana pertunjukan bagurau.",
    "tag": "Seni Pertunjukan",
    "route": "/budaya/bagurau-saluang-dendang"
  },
  {
    "slug": "dikia-rabano",
    "title": "Dikia Rabano",
    "category": "Seni Pertunjukan",
    "desc": "Seni pertunjukan bernuansa keagamaan yang menggunakan rabano sebagai alat musik utama dalam penyajian bersama.",
    "link": "Sejarah pertunjukan, alat musik rabano, bentuk penyajian, fungsi keagamaan dan budaya, serta perkembangan tradisi.",
    "place": "Sumatera Barat",
    "code": "P-06",
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/47/Dikia_rabano.jpg",
    "imageAlt": "Kelompok pemain Dikia Rabano memainkan rabano dalam kegiatan kesenian Minangkabau",
    "imageCaption": "Penampilan Dikia Rabano di Fakultas Ilmu Budaya Universitas Andalas. Foto: Wyza Rahmi Febrimanita / Wikimedia Commons, CC BY-SA 4.0.",
    "tag": "Seni Pertunjukan",
    "route": "/budaya/dikia-rabano"
  }
];

window.PUSAKO_EXTRA_CATALOG.cultures.push(...recommendationTopicAdditions);

Object.assign(articleContent, {
  "sistem-kekerabatan-matrilineal": [
    [
      "Pengertian sistem matrilineal",
      [
        "Minangkabau dikenal sebagai masyarakat yang menggunakan sistem kekerabatan matrilineal. Garis keturunan ditarik melalui ibu, sehingga identitas keluarga, keanggotaan kaum, dan hubungan kerabat utama dihubungkan dengan garis perempuan."
      ]
    ],
    [
      "Garis keturunan ibu",
      [
        "Anak masuk ke dalam suku ibunya. Hubungan saudara seibu, ibu dengan anak, serta mamak dengan kemenakan menjadi unsur penting dalam struktur sosial."
      ]
    ],
    [
      "Suku dan kaum",
      [
        "Suku merupakan kelompok kekerabatan besar, sedangkan kaum menjadi satuan keluarga adat yang lebih dekat. Keduanya berperan dalam musyawarah, pewarisan, dan pengaturan kehidupan bersama."
      ]
    ],
    [
      "Kedudukan perempuan",
      [
        "Perempuan memiliki posisi sentral sebagai penerus garis keturunan dan penjaga keberlanjutan rumah gadang serta harta pusaka kaum. Kedudukan ini berkaitan dengan tanggung jawab sosial, bukan sekadar simbolik."
      ]
    ],
    [
      "Peran laki-laki dalam kaum",
      [
        "Laki-laki, terutama mamak, menjalankan peran membimbing kemenakan, menjaga kepentingan kaum, dan ikut dalam pengambilan keputusan adat bersama ninik mamak dan anggota keluarga lain."
      ]
    ]
  ],
  "sako-dan-pusako": [
    [
      "Pengertian sako dan pusako",
      [
        "Dalam adat Minangkabau, sako merujuk pada gelar atau kedudukan adat yang diwariskan, sedangkan pusako berkaitan dengan harta warisan dan kekayaan adat yang memiliki aturan pengelolaan tertentu."
      ]
    ],
    [
      "Sako sebagai gelar adat",
      [
        "Sako berhubungan dengan kepemimpinan dan tanggung jawab. Penerimanya tidak hanya memperoleh gelar, tetapi juga amanah untuk menjaga martabat kaum dan memimpin dengan mufakat."
      ]
    ],
    [
      "Pusaka tinggi dan pusaka rendah",
      [
        "Pusaka tinggi lazimnya diwariskan dalam garis kaum dan berkaitan dengan harta turun-temurun. Pusaka rendah lebih dekat dengan hasil pencarian atau harta yang diperoleh dalam kehidupan keluarga inti."
      ]
    ],
    [
      "Aturan pewarisan",
      [
        "Pewarisan tidak dapat dipahami semata sebagai pembagian benda. Ia terkait dengan hubungan kekerabatan, tanggung jawab sosial, dan keputusan yang ditempuh melalui musyawarah keluarga."
      ]
    ],
    [
      "Makna budaya",
      [
        "Sako dan pusako memperlihatkan bagaimana Minangkabau menghubungkan identitas, kehormatan, harta, dan tanggung jawab sosial dalam satu kesatuan adat."
      ]
    ]
  ],
  "bundo-kanduang": [
    [
      "Kedudukan Bundo Kanduang",
      [
        "Bundo Kanduang dipahami sebagai figur perempuan utama dalam sistem sosial Minangkabau. Ia menjadi simbol martabat perempuan sekaligus penjaga nilai dalam keluarga dan kaum."
      ]
    ],
    [
      "Peran dalam keluarga dan adat",
      [
        "Peran Bundo Kanduang meliputi mendidik anak, menjaga tata krama, merawat hubungan keluarga, serta ikut menjadi rujukan dalam keputusan yang menyangkut kepentingan kaum."
      ]
    ],
    [
      "Tanggung jawab sosial",
      [
        "Bundo Kanduang juga berperan dalam menjaga kehormatan keluarga, menanamkan etika, dan memastikan nilai adat tetap diwariskan kepada generasi berikutnya."
      ]
    ],
    [
      "Simbol perempuan adat",
      [
        "Dalam berbagai upacara, Bundo Kanduang tampil sebagai simbol kebijaksanaan, kelembutan, dan kekuatan moral perempuan Minangkabau."
      ]
    ],
    [
      "Relevansi masa kini",
      [
        "Di tengah perubahan sosial, Bundo Kanduang tetap dipahami sebagai konsep penting untuk membaca posisi perempuan, kepemimpinan kultural, dan keberlanjutan adat."
      ]
    ]
  ],
  "musyawarah-adat-salingka-nagari": [
    [
      "Musyawarah sebagai dasar keputusan",
      [
        "Musyawarah merupakan cara utama mencapai mufakat dalam kehidupan adat Minangkabau. Keputusan yang menyangkut keluarga, kaum, maupun nagari idealnya dirumuskan melalui perundingan bersama."
      ]
    ],
    [
      "Peran ninik mamak dan tokoh adat",
      [
        "Ninik mamak, penghulu, alim ulama, cadiak pandai, dan unsur masyarakat lainnya dapat terlibat sesuai konteks persoalan. Masing-masing membawa pertimbangan adat, agama, dan kemaslahatan bersama."
      ]
    ],
    [
      "Makna adat salingka nagari",
      [
        "Adat salingka nagari menunjukkan bahwa setiap nagari dapat memiliki variasi aturan, tata cara, atau kebiasaan. Prinsip umum adat tetap sama, tetapi pelaksanaannya menyesuaikan konteks setempat."
      ]
    ],
    [
      "Perbedaan aturan antarnagari",
      [
        "Perbedaan dapat terlihat pada tata upacara, istilah, susunan prosesi, ataupun bentuk keputusan musyawarah. Karena itu, memahami adat Minangkabau perlu memperhatikan keragaman lokal."
      ]
    ],
    [
      "Nilai yang dijaga",
      [
        "Musyawarah adat menegaskan pentingnya mufakat, kehati-hatian, penghormatan kepada semua pihak, dan keseimbangan antara adat dengan kebutuhan masyarakat."
      ]
    ]
  ],
  "tari-rantak": [
    [
      "Latar umum Tari Rantak",
      [
        "Tari Rantak dikenal sebagai tari Minangkabau yang enerjik dan ritmis. Gerakannya menonjolkan hentakan, ketegasan, dan semangat kolektif."
      ]
    ],
    [
      "Perkembangan tari",
      [
        "Dalam perkembangannya, Tari Rantak sering hadir sebagai tari panggung dan materi pembelajaran seni. Koreografi dapat mengalami penyesuaian, tetapi tetap merujuk pada karakter gerak Minangkabau."
      ]
    ],
    [
      "Karakter gerak",
      [
        "Gerak Tari Rantak cenderung kuat, cepat, dan kompak. Unsur-unsur gerak tradisi serta pengaruh silek sering menjadi dasar pengembangannya."
      ]
    ],
    [
      "Kostum dan musik pengiring",
      [
        "Busana tari biasanya menampilkan ciri Minangkabau, sementara musik pengiring menjaga ritme gerak melalui perkusi, talempong, atau ansambel tradisional lainnya."
      ]
    ],
    [
      "Fungsi dan makna",
      [
        "Tari Rantak sering digunakan untuk pertunjukan seni, penyambutan, serta representasi semangat dinamis budaya Minangkabau."
      ]
    ]
  ],
  "tari-alang-suntiang-pangulu": [
    [
      "Asal dan konteks tari",
      [
        "Tari Alang Suntiang Pangulu dikaitkan dengan suasana adat dan penghormatan terhadap kepemimpinan. Nama tari mengandung simbol yang berkaitan dengan kebesaran dan martabat penghulu."
      ]
    ],
    [
      "Hubungan dengan adat",
      [
        "Tari ini dapat dibaca sebagai media ekspresi budaya yang menampilkan penghormatan, pengaturan gerak, dan simbol adat Minangkabau."
      ]
    ],
    [
      "Gerakan dan properti",
      [
        "Gerak-geraknya cenderung teratur dan menonjolkan sikap tubuh yang anggun. Pada beberapa penyajian, unsur properti atau hiasan kepala menjadi titik visual yang menonjol."
      ]
    ],
    [
      "Kostum dan musik",
      [
        "Busana mempertahankan nuansa adat dengan warna-warna cerah dan unsur pakaian tradisional, diiringi musik yang mengikuti dinamika gerak."
      ]
    ],
    [
      "Nilai kepemimpinan",
      [
        "Melalui judul dan konteksnya, tari ini dapat dikaitkan dengan penghormatan pada kepemimpinan adat, wibawa, serta tanggung jawab moral seorang penghulu."
      ]
    ]
  ],
  "tari-mulo-pado": [
    [
      "Asal daerah",
      [
        "Tari Mulo Pado termasuk dalam ragam tari Minangkabau yang menonjolkan unsur kebersamaan dan komposisi gerak berkelompok."
      ]
    ],
    [
      "Karakter tari",
      [
        "Pola geraknya menekankan kekompakan, formasi, dan interaksi antarpelaku tari. Hal ini membuat penyajian tari tampak hidup dan komunikatif."
      ]
    ],
    [
      "Pola gerak dan kostum",
      [
        "Gerak tari disusun dalam pola berulang dan teratur, didukung kostum yang menampilkan identitas visual Minangkabau."
      ]
    ],
    [
      "Musik pengiring",
      [
        "Musik berfungsi menjaga tempo dan membangun suasana pertunjukan. Jenis instrumen dapat menyesuaikan format penyajian."
      ]
    ],
    [
      "Fungsi tari",
      [
        "Tari Mulo Pado dapat digunakan untuk pertunjukan seni, penyambutan, atau kegiatan kebudayaan yang menampilkan kekhasan tari darek."
      ]
    ]
  ],
  "tari-benten": [
    [
      "Latar tari",
      [
        "Tari Benten dikaitkan dengan wilayah pesisir Minangkabau dan dibaca sebagai bagian dari keragaman tari tradisional di ranah Minang."
      ]
    ],
    [
      "Gerakan utama",
      [
        "Geraknya cenderung lincah, ekspresif, dan disusun sesuai irama musik pengiring. Variasi koreografi dapat terjadi sesuai kelompok penampil."
      ]
    ],
    [
      "Kostum",
      [
        "Busana tari menampilkan unsur pakaian tradisional dengan warna yang menonjol, sebagai penegas identitas panggung dan karakter tarian."
      ]
    ],
    [
      "Musik pengiring",
      [
        "Musik pengiring membantu membangun ritme pertunjukan dan suasana visual tari."
      ]
    ],
    [
      "Ciri khas",
      [
        "Ciri khas Tari Benten terletak pada identitas lokal pesisir, pilihan gerak, dan konteks penyajiannya dalam kegiatan budaya."
      ]
    ]
  ],
  "sampelong": [
    [
      "Pengertian alat musik",
      [
        "Sampelong merupakan salah satu alat musik tiup tradisional Minangkabau. Identitasnya ditentukan oleh bahan, bentuk, serta bunyi yang dihasilkannya."
      ]
    ],
    [
      "Bahan dan bentuk",
      [
        "Alat ini dibuat dari bahan sederhana yang mudah ditemukan di lingkungan setempat. Bentuknya menyesuaikan kebutuhan bunyi dan cara meniup."
      ]
    ],
    [
      "Cara memainkan",
      [
        "Sampelong dimainkan dengan ditiup. Pemain perlu mengatur kekuatan napas dan posisi jari agar bunyi dapat keluar dengan baik."
      ]
    ],
    [
      "Karakter suara",
      [
        "Suara yang dihasilkan menjadi pembeda utama instrumen ini dari alat musik tiup lain dalam khazanah Minangkabau."
      ]
    ],
    [
      "Fungsi budaya",
      [
        "Sampelong dapat hadir dalam hiburan rakyat, ekspresi musikal, dan pelestarian pengetahuan alat musik tradisional."
      ]
    ]
  ],
  "talempong-batuang": [
    [
      "Asal-usul",
      [
        "Talempong Batuang memperlihatkan kreativitas masyarakat Minangkabau dalam memanfaatkan bambu sebagai sumber bunyi."
      ]
    ],
    [
      "Bahan dan bentuk alat",
      [
        "Sebagaimana namanya, bahan utamanya berhubungan dengan bambu atau batuang. Bentuk dan ukuran alat memengaruhi bunyi yang dihasilkan."
      ]
    ],
    [
      "Cara memainkan",
      [
        "Alat dimainkan sesuai teknik khas yang memungkinkan bunyi ritmis dan teratur. Penggunaan dapat bersifat tunggal maupun dalam kelompok."
      ]
    ],
    [
      "Fungsi dalam masyarakat",
      [
        "Talempong Batuang dapat digunakan dalam hiburan, pergaulan masyarakat, atau kegiatan kebudayaan tertentu."
      ]
    ],
    [
      "Perbedaan dengan talempong biasa",
      [
        "Perbedaan utama terletak pada bahan, warna bunyi, serta bentuk penampilannya dibanding talempong logam yang lebih umum dikenal."
      ]
    ]
  ],
  "gandang-sarunai": [
    [
      "Pengertian kesenian",
      [
        "Gandang Sarunai adalah kesenian musik yang memadukan gandang dan sarunai. Kombinasi keduanya membentuk identitas bunyi yang khas."
      ]
    ],
    [
      "Alat yang digunakan",
      [
        "Gandang berfungsi sebagai penata ritme, sedangkan sarunai membawa melodi. Keduanya saling melengkapi dalam penyajian."
      ]
    ],
    [
      "Komposisi pertunjukan",
      [
        "Penyajian dapat dilakukan dalam arak-arakan, upacara, atau pertunjukan terbuka dengan pola permainan tertentu."
      ]
    ],
    [
      "Teknik memainkan",
      [
        "Pemain perlu menguasai koordinasi ritme dan melodi agar pertunjukan terdengar padu."
      ]
    ],
    [
      "Fungsi budaya",
      [
        "Gandang Sarunai hadir sebagai bagian dari hiburan dan ekspresi budaya yang memperkuat suasana acara masyarakat."
      ]
    ]
  ],
  "gandang-tigo": [
    [
      "Bentuk pertunjukan",
      [
        "Gandang Tigo merupakan bentuk penyajian musik yang menonjolkan kelompok gandang dengan susunan tertentu."
      ]
    ],
    [
      "Jumlah dan jenis gandang",
      [
        "Sesuai penamaannya, komposisi alat menjadi ciri yang membedakan Gandang Tigo dari bentuk pertunjukan perkusi lainnya."
      ]
    ],
    [
      "Teknik permainan",
      [
        "Teknik permainan menekankan ketepatan ritme, kekompakan, dan kemampuan menjaga dinamika pertunjukan."
      ]
    ],
    [
      "Fungsi dalam acara adat",
      [
        "Gandang Tigo dapat mengiringi arak-arakan, penyambutan, atau kegiatan budaya yang membutuhkan energi ritmis kuat."
      ]
    ],
    [
      "Ciri khas",
      [
        "Ciri khasnya terletak pada warna bunyi, kekuatan ritme, dan susunan kelompok pemain."
      ]
    ]
  ],
  "ulu-ambek": [
    [
      "Sejarah dan asal daerah",
      [
        "Ulu Ambek dikenal terutama di wilayah Pariaman dan sekitarnya. Pertunjukan ini memiliki hubungan kuat dengan tradisi silek dan tata sosial masyarakat pesisir."
      ]
    ],
    [
      "Aturan pertunjukan",
      [
        "Penyajian Ulu Ambek tidak lepas dari aturan, peran pihak-pihak tertentu, serta etika pertunjukan yang dijaga masyarakat."
      ]
    ],
    [
      "Gerakan",
      [
        "Gerak Ulu Ambek memperlihatkan unsur ketangkasan, kesiagaan, dan komunikasi antarpelaku, dengan pengaruh kuat dari seni bela diri tradisional."
      ]
    ],
    [
      "Fungsi adat",
      [
        "Pertunjukan ini tidak sekadar hiburan, tetapi juga mengandung fungsi sosial, identitas kelompok, dan kebanggaan budaya."
      ]
    ],
    [
      "Makna budaya",
      [
        "Ulu Ambek mencerminkan disiplin, kehormatan, dan penghargaan terhadap tradisi yang diwariskan turun-temurun."
      ]
    ]
  ],
  "silek-lanyah": [
    [
      "Latar belakang",
      [
        "Silek Lanyah berkembang sebagai bentuk pertunjukan yang memanfaatkan area sawah berlumpur. Penyajian ini menonjolkan kekuatan fisik, ketahanan, dan kedekatan dengan lingkungan agraris."
      ]
    ],
    [
      "Hubungan dengan silek tradisional",
      [
        "Gerak dasarnya berhubungan dengan silek tradisional Minangkabau, tetapi dikemas menjadi tontonan yang menarik bagi masyarakat luas."
      ]
    ],
    [
      "Bentuk pertunjukan",
      [
        "Adu gerak dilakukan di medan berlumpur sehingga menghasilkan karakter visual yang khas dan menantang."
      ]
    ],
    [
      "Fungsi budaya",
      [
        "Selain hiburan, Silek Lanyah dapat dibaca sebagai cara memperkenalkan warisan silek kepada publik dan wisatawan."
      ]
    ],
    [
      "Nilai yang terkandung",
      [
        "Pertunjukan ini menekankan sportivitas, keberanian, pengendalian diri, dan penghargaan terhadap tradisi."
      ]
    ]
  ],
  "silek-galombang": [
    [
      "Asal-usul",
      [
        "Silek Galombang merupakan pertunjukan yang sering dikaitkan dengan tradisi penyambutan tamu dalam budaya Minangkabau."
      ]
    ],
    [
      "Fungsi dalam penyambutan adat",
      [
        "Gerak berombak dan formasi kelompok menciptakan kesan hormat, terbuka, dan siap menyambut tamu kehormatan."
      ]
    ],
    [
      "Bentuk gerak",
      [
        "Geraknya menampilkan unsur silek yang diperhalus untuk kepentingan pertunjukan dan simbol penyambutan."
      ]
    ],
    [
      "Kostum",
      [
        "Busana penampil menyesuaikan konteks pertunjukan, tetapi tetap mempertahankan identitas visual Minangkabau."
      ]
    ],
    [
      "Makna simbolik",
      [
        "Silek Galombang menegaskan keselarasan antara seni gerak, etika penyambutan, dan kebanggaan budaya lokal."
      ]
    ]
  ],
  "bagurau-saluang-dendang": [
    [
      "Bentuk pertunjukan",
      [
        "Bagurau Saluang Dendang adalah pertunjukan hiburan rakyat yang memadukan alat musik saluang, nyanyian atau dendang, serta interaksi dengan penonton."
      ]
    ],
    [
      "Peran pemain dan penonton",
      [
        "Pemain menghidupkan suasana melalui musik dan dendang, sedangkan penonton sering berpartisipasi secara aktif melalui permintaan lagu, tanggapan, atau suasana bergurau."
      ]
    ],
    [
      "Alat musik dan unsur dendang",
      [
        "Saluang menjadi instrumen utama, sementara dendang membawa lirik dan nuansa cerita, nasihat, atau hiburan."
      ]
    ],
    [
      "Fungsi hiburan",
      [
        "Pertunjukan ini berfungsi mempererat pergaulan, menghidupkan malam hiburan, dan menjadi ruang ekspresi sosial di tengah masyarakat."
      ]
    ],
    [
      "Nilai sosial",
      [
        "Di balik sifat hiburannya, Bagurau Saluang Dendang juga memuat keterampilan bertutur, kepekaan sosial, dan kemampuan menjaga etika dalam interaksi."
      ]
    ]
  ],
  "dikia-rabano": [
    [
      "Sejarah pertunjukan",
      [
        "Dikia Rabano merupakan pertunjukan bernuansa keagamaan yang memadukan syair dan iringan rabano atau rebana."
      ]
    ],
    [
      "Alat musik rabano",
      [
        "Rabano menjadi alat utama yang menjaga ritme dan membangun kekuatan vokal dalam penyajian bersama."
      ]
    ],
    [
      "Bentuk penyajian",
      [
        "Pertunjukan dilakukan secara berkelompok dengan pola vokal dan ritme yang saling mengisi."
      ]
    ],
    [
      "Fungsi keagamaan dan budaya",
      [
        "Selain menjadi hiburan religius, Dikia Rabano juga menjadi media dakwah dan penguatan identitas budaya masyarakat Minangkabau."
      ]
    ],
    [
      "Perkembangan tradisi",
      [
        "Dalam perkembangannya, tradisi ini tetap dipertahankan melalui kelompok-kelompok seni, kegiatan keagamaan, dan festival budaya."
      ]
    ]
  ]
});

window.PUSAKO_CULTURE_CATEGORY_ORDER = ["Adat & Tradisi", "Seni Tari", "Seni Musik", "Seni Pertunjukan", "Sastra & Lisan", "Kriya & Wastra", "Falsafah & Nilai", "Arsitektur & Ruang Budaya", "Sejarah & Persebaran", "Kuliner"];

window.PUSAKO_CULTURE_TITLE_ORDER = ["Adat Pernikahan Minangkabau", "Malam Bainai", "Malamang", "Makan Bajamba", "Batagak Penghulu", "Sistem Kekerabatan Matrilineal", "Sako dan Pusako", "Bundo Kanduang", "Musyawarah Adat dan Adat Salingka Nagari", "Tari Piring", "Tari Pasambahan", "Tari Payung", "Tari Indang", "Tari Rantak", "Tari Alang Suntiang Pangulu", "Tari Mulo Pado", "Tari Benten", "Saluang", "Bansi", "Serunai", "Pupuik Batang Padi", "Talempong", "Tambua Tasa", "Rabab", "Sampelong", "Talempong Batuang", "Gandang Sarunai", "Gandang Tigo", "Randai", "Ulu Ambek", "Silek Lanyah", "Silek Galombang", "Bagurau Saluang Dendang", "Dikia Rabano", "Salawat Dulang", "Kaba", "Sijobang", "Pantun Minangkabau", "Pasambahan Adat", "Mamangan dan Petatah-Petitih", "Songket Pandai Sikek", "Ukiran Rumah Gadang", "Songket Silungkang", "Sulaman dan Bordir Koto Gadang", "Kerajinan Perak Koto Gadang", "Kuliner Minangkabau", "Alam Takambang Jadi Guru", "Adat Basandi Syarak, Syarak Basandi Kitabullah", "Kato Nan Ampek", "Raso jo Pareso", "Rumah Gadang", "Rangkiang", "Surau Minangkabau", "Balai Adat", "Kerajaan Pagaruyung dan Adityawarman", "Nagari dalam Sejarah dan Pemerintahan Minangkabau"];