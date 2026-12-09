/* Integrasi tambahan materi dari minangkabau.docx (64 halaman).
   File ini ditambahkan setelah expanded-content.js agar materi lama tetap utuh. */

const minangkabauAdditions = [
  {
    slug: "pantun-minangkabau", title: "Pantun Minangkabau", category: "Sastra & Lisan",
    desc: "Sastra lisan yang menyampaikan nasihat, perasaan, dan nilai adat melalui sampiran, isi, serta permainan rima.",
    link: "Struktur pantun, fungsi sosial, jenis, dan penggunaannya.", place: "Minangkabau", code: "SL-01"
  },
  {
    slug: "pasambahan-adat", title: "Pasambahan Adat Minangkabau", category: "Sastra & Lisan",
    desc: "Tuturan adat berbalas yang mengatur penghormatan, penyampaian maksud, dan musyawarah dalam perhelatan adat.",
    link: "Bahasa penghormatan, susunan tuturan, dan penggunaannya dalam upacara adat.", place: "Nagari-nagari di Minangkabau", code: "SL-02"
  },
  {
    slug: "mamangan-petatah-petitih", title: "Mamangan dan Petatah-Petitih", category: "Sastra & Lisan",
    desc: "Ungkapan kiasan yang menyimpan pedoman perilaku, tata krama, dan kebijaksanaan hidup masyarakat Minangkabau.",
    link: "Ungkapan adat, makna simbolis, konteks penggunaan, dan pewarisannya.", place: "Minangkabau", code: "SL-03"
  },
  {
    slug: "ukiran-rumah-gadang", title: "Ukiran Rumah Gadang", category: "Kriya & Wastra",
    desc: "Ragam hias kayu yang mengambil inspirasi dari alam dan menerjemahkan nilai adat ke dalam motif serta tata ruang rumah.",
    link: "Motif, teknik ukiran, bahan, dan filosofi ragam hias.", place: "Rumah Gadang di Minangkabau", code: "KW-04",
    image: "assets/verified/minangkabau-ukiran-rumah-gadang.jpg",
    imageAlt: "Panel dinding Rumah Gadang dengan ukiran flora berwarna merah dan keemasan",
    imageCaption: "Ukiran pada dinding Rumah Gadang. Foto diambil dari halaman 9 dokumen minangkabau.docx; lokasi dan tanggal dokumentasi tidak dicantumkan."
  },
  {
    slug: "songket-silungkang", title: "Songket Silungkang", category: "Kriya & Wastra",
    desc: "Tradisi tenun dari Silungkang, Sawahlunto, dengan teknik menyungkit dan motif yang memuat pesan kehidupan.",
    link: "Sejarah, teknik menenun, motif, dan perkembangan industri tenun.", place: "Silungkang, Kota Sawahlunto", code: "KW-05"
  },
  {
    slug: "sulaman-koto-gadang", title: "Sulaman Koto Gadang", category: "Kriya & Wastra",
    desc: "Kerajinan tangan perempuan Koto Gadang yang dikenal melalui teknik suji caia, kapalo samek, dan pengerjaan yang teliti.",
    link: "Teknik pengerjaan, motif, bahan, dan peran perajin.", place: "Koto Gadang, Kabupaten Agam", code: "KW-06"
  },
  {
    slug: "kerajinan-perak-koto-gadang", title: "Kerajinan Perak Koto Gadang", category: "Kriya & Wastra",
    desc: "Kriya logam dengan detail halus, teknik filigri, dan sejarah pemanfaatan perak sebagai perhiasan serta perlengkapan adat.",
    link: "Sejarah, teknik pembuatan, produk, dan regenerasi perajin.", place: "Koto Gadang, Kabupaten Agam", code: "KW-07"
  },
  {
    slug: "adat-basandi-syarak", title: "Adat Basandi Syarak, Syarak Basandi Kitabullah", category: "Falsafah & Nilai",
    desc: "Falsafah yang menempatkan adat Minangkabau dalam hubungan normatif dengan syariat Islam dan Kitabullah.",
    link: "Sejarah, hubungan adat dan agama, serta penerapannya.", place: "Minangkabau", code: "FN-08"
  },
  {
    slug: "kato-nan-ampek", title: "Kato Nan Ampek", category: "Falsafah & Nilai",
    desc: "Empat pedoman bertutur yang menyesuaikan bahasa dengan usia, kedudukan, kedekatan, dan hubungan sosial.",
    link: "Kato mandaki, manurun, mandata, dan malereng.", place: "Minangkabau", code: "FN-09"
  },
  {
    slug: "raso-jo-pareso", title: "Raso Jo Pareso", category: "Falsafah & Nilai",
    desc: "Prinsip keseimbangan antara kepekaan perasaan dan pertimbangan akal sebelum berbicara atau bertindak.",
    link: "Pertimbangan perasaan, akal, etika, dan kebijaksanaan dalam kehidupan sosial.", place: "Minangkabau", code: "FN-10"
  },
  {
    slug: "rumah-gadang", title: "Rumah Gadang", category: "Arsitektur & Ruang Budaya",
    desc: "Rumah adat dan ruang hidup kaum yang memperlihatkan hubungan kekerabatan matrilineal, tata ruang, dan kecakapan arsitektur.",
    link: "Bentuk arsitektur, fungsi, struktur, ruang, dan makna gonjong.", place: "Nagari-nagari di Minangkabau", code: "AR-11",
    image: "assets/about_house.jpg",
    imageAlt: "Rumah Gadang bergonjong yang diterangi cahaya pada malam hari",
    imageCaption: "Rumah Gadang bergonjong dari arsip visual website PUSAKO sebelumnya."
  },
  {
    slug: "rangkiang", title: "Rangkiang", category: "Arsitektur & Ruang Budaya",
    desc: "Lumbung padi di halaman Rumah Gadang yang menata penyimpanan pangan sekaligus melambangkan kesejahteraan dan kepedulian sosial.",
    link: "Bentuk, fungsi penyimpanan padi, jenis, dan nilai sosial.", place: "Halaman Rumah Gadang di Minangkabau", code: "AR-12",
    image: "assets/verified/minangkabau-rangkiang.jpg",
    imageAlt: "Bangunan rangkiang berbentuk panggung dengan atap bergonjong",
    imageCaption: "Rangkiang sebagaimana ditampilkan pada halaman 36 dokumen minangkabau.docx; lokasi dokumentasi tidak disebutkan."
  },
  {
    slug: "surau-minangkabau", title: "Surau Minangkabau", category: "Arsitektur & Ruang Budaya",
    desc: "Ruang ibadah, pendidikan, dan pembinaan masyarakat yang memiliki akar sejarah sebelum kedatangan Islam.",
    link: "Fungsi pendidikan, keagamaan, sosial, dan kehidupan masyarakat.", place: "Minangkabau", code: "AR-13",
    image: "assets/verified/minangkabau-surau.jpg",
    imageAlt: "Bangunan surau Minangkabau dengan atap bertingkat dan bentuk tradisional",
    imageCaption: "Bangunan yang diberi keterangan surau Minangkabau pada halaman 38 dokumen minangkabau.docx; lokasi dan tanggal tidak dicantumkan."
  },
  {
    slug: "balairung", title: "Balairung atau Balai Adat", category: "Arsitektur & Ruang Budaya",
    desc: "Bangunan komunal tempat penghulu dan ninik mamak bermusyawarah serta mengambil keputusan bagi kehidupan nagari.",
    link: "Fungsi musyawarah, struktur bangunan, dan kedudukannya dalam nagari.", place: "Nagari-nagari di Minangkabau", code: "AR-14",
    image: "assets/verified/minangkabau-balairung.jpg",
    imageAlt: "Bangunan balai adat Minangkabau dengan atap bergonjong di lingkungan persawahan",
    imageCaption: "Bangunan yang ditempatkan pada bagian Balai Adat di halaman 39 dokumen minangkabau.docx; lokasi spesifik tidak dicantumkan."
  },
  {
    slug: "kerajaan-pagaruyung", title: "Kerajaan Pagaruyung", category: "Sejarah & Persebaran",
    desc: "Kerajaan historis di pedalaman Sumatra yang jejaknya dibaca melalui prasasti, tambo, hubungan politik, dan catatan kolonial.",
    link: "Sejarah kerajaan, perkembangan politik, peninggalan, dan hubungannya dengan identitas Minangkabau.", place: "Pagaruyung, Sumatera Barat", code: "SP-15",
    image: "assets/verified/minangkabau-pagaruyung.jpg",
    imageAlt: "Bangunan besar bergonjong yang ditampilkan dalam bagian Kerajaan Pagaruyung",
    imageCaption: "Bangunan bergonjong yang disajikan pada bagian Kerajaan Pagaruyung di halaman 41 dokumen minangkabau.docx. Identitas bangunan dan tanggal foto tidak dicantumkan secara terpisah."
  },
  {
    slug: "nagari-minangkabau", title: "Nagari dalam Sejarah dan Pemerintahan Minangkabau", category: "Sejarah & Persebaran",
    desc: "Nagari sebagai kesatuan masyarakat hukum adat, ruang musyawarah, dan satuan pemerintahan yang berakar pada sejarah Minangkabau.",
    link: "Asal-usul nagari, struktur pemerintahan adat, kelembagaan, dan perkembangan nagari.", place: "Sumatera Barat", code: "SP-16"
  }
];

window.PUSAKO_EXTRA_CATALOG = window.PUSAKO_EXTRA_CATALOG || {};
window.PUSAKO_EXTRA_CATALOG.cultures = [
  ...(window.PUSAKO_EXTRA_CATALOG.cultures || []),
  ...minangkabauAdditions.map(item => ({
    ...item,
    tag: item.category,
    route: `/budaya/${item.slug}`
  }))
];

Object.assign(articleContent, {
  "pantun-minangkabau": [
    ["Pengertian dan kedudukan pantun", [
      "Pantun Minangkabau merupakan salah satu bentuk sastra lisan yang digunakan untuk menyampaikan gagasan, nasihat, perasaan, dan humor. Pantun tidak hanya menjadi hiburan, tetapi juga sarana pendidikan budi pekerti dan penyampaian nilai kehidupan melalui bahasa yang berirama serta berkias."
    ]],
    ["Struktur dan ciri pantun", [
      "Satu bait pantun umumnya terdiri atas empat baris. Setiap baris lazimnya memiliki sekitar delapan sampai dua belas suku kata atau empat sampai enam kata. Baris pertama dan kedua disebut sampiran, sedangkan baris ketiga dan keempat merupakan isi yang menyampaikan maksud utama.",
      "Rima akhir pantun umumnya berpola a-b-a-b. Struktur fisiknya mencakup diksi, citraan, jumlah baris, bait, dan persajakan. Struktur batinnya mencakup amanat serta makna yang dihayati, termasuk budi, aka atau akal, timbang raso, dan keselarasan dengan adat serta ajaran Islam."
    ]],
    ["Jenis pantun", [
      "Berdasarkan isi, pantun dapat berupa pantun jenaka, nasihat, teka-teki, dan kiasan. Berdasarkan bentuk, dikenal pantun berkait dan pantun kilat atau karmina; tradisi sastra lisan juga mengenal bentuk talibun.",
      "Berdasarkan siklus kehidupan, pantun dapat dikelompokkan menjadi pantun anak-anak, pantun orang muda, dan pantun orang tua. Pengelompokan tersebut menunjukkan bahwa pantun dapat menyesuaikan tema dengan pengalaman dan kebutuhan komunikasi pada setiap tahap kehidupan."
    ]],
    ["Fungsi dalam kehidupan adat dan sosial", [
      "Pantun digunakan untuk menyampaikan nasihat dan budi pekerti, membuka percakapan dalam upacara adat, menyambut tamu, mengiringi prosesi pernikahan, serta mengungkapkan pengalaman merantau, hubungan keluarga, cinta, dan kehilangan.",
      "Dalam pergaulan sehari-hari, pantun dapat mencairkan suasana, menyampaikan sindiran secara halus, dan mempererat hubungan. Bahasa kiasan yang mengambil perumpamaan alam dan simbol budaya membuat pesan dapat diterima tanpa harus disampaikan secara keras atau langsung."
    ]],
    ["Pewarisan dan nilai budaya", [
      "Pantun diwariskan melalui percakapan, pergaulan, kegiatan adat, dan praktik bertutur antargenerasi. Keberlanjutannya tidak hanya bergantung pada kemampuan menghafal pola rima, tetapi juga pada pemahaman konteks, ketepatan memilih kata, serta kepekaan terhadap orang yang diajak berbicara."
    ]]
  ],
  "pasambahan-adat": [
    ["Pengertian dan pihak yang terlibat", [
      "Pasambahan adalah tuturan adat berbentuk dialog berbalas antara tuan rumah atau si pangka dan pihak tamu atau si alek. Tuturan disampaikan dengan bahasa santun, kiasan, petatah-petitih, serta pantun untuk menyatakan penghormatan dan menyampaikan maksud dalam suatu perhelatan.",
      "Dialog biasanya dijalankan oleh juru bicara adat atau juru sambah. Dalam konteks tertentu, janang turut berperan mengatur alur komunikasi dan kepatutan pelaksanaan acara. Susunan tuturan dapat berbeda menurut jenis upacara dan kebiasaan nagari."
    ]],
    ["Bahasa penghormatan", [
      "Bahasa pasambahan mengutamakan kiasan dan permisalan agar maksud disampaikan secara halus. Penutur merendahkan hati dan memuliakan lawan bicara, termasuk ninik mamak, penghulu, alim ulama, cadiak pandai, serta hadirin lainnya.",
      "Pasambahan bersifat dialogis, bukan pidato satu arah. Pertukaran tuturan memberi ruang untuk menanggapi, memeriksa maksud, dan mencapai kesepahaman melalui musyawarah. Dalam susunannya terdapat batang atau bagian inti tuturan dan bungo sebagai hiasan bahasa."
    ]],
    ["Pola umum susunan tuturan", [
      "1. Mambukak Sambah atau Minta Ampun: menyapa dan memuliakan hadirin, kemudian memohon maaf apabila terdapat kekeliruan dalam bertutur atau penyebutan gelar.",
      "2. Manibokan Sambah atau Maantakan Titah: menyampaikan maksud kedatangan atau tujuan acara, sering kali dengan kiasan, perumpamaan, dan pantun adat.",
      "3. Manangkok Sambah atau Baleh Sambah: pihak lain menerima dan menanggapi tuturan, kemudian memberi ruang untuk perundingan.",
      "4. Mupakat atau Manyudahkan Sambah: menyatukan pendapat menurut kepatutan adat, menutup pembicaraan dengan permohonan maaf, serta menyampaikan doa atau harapan baik."
    ]],
    ["Ragam penggunaan dalam upacara adat", [
      "Pasambahan makan dan minum mengatur cara menjamu serta mempersilakan tamu menikmati hidangan. Pasambahan sirih atau siriah pinang digunakan sebagai pembuka dan pengantar maksud dalam pertemuan resmi.",
      "Dalam acara khusus, pasambahan dapat mengiringi batimbang tando, penjemputan atau pengantaran marapulai, batagak gala, perkawinan, upacara kematian, pembangunan rumah, syukuran kelahiran, dan penyambutan tamu kehormatan."
    ]],
    ["Nilai budaya", [
      "Pasambahan memperlihatkan kerendahan hati, penghormatan, ketelitian bertutur, serta pentingnya musyawarah dan mufakat. Dalam penyambutan tamu, tuturan adat dapat didahului atau dilengkapi Tari Pasambahan dan penyerahan carano berisi sirih, gambir, pinang, serta kapur sebagai lambang penerimaan."
    ]]
  ],
  "mamangan-petatah-petitih": [
    ["Pengertian dan perbedaan istilah", [
      "Mamangan dan petatah-petitih merupakan ungkapan lisan berkias yang menjadi pedoman dalam bersikap, bertutur, dan bermusyawarah. Keduanya berhubungan dengan falsafah Alam Takambang Jadi Guru, yaitu gagasan bahwa pengalaman dan alam dapat menjadi sumber pembelajaran.",
      "Mamangan berisi anjuran, peringatan, pegangan hidup, atau norma perilaku yang disampaikan melalui kiasan dan perumpamaan. Petatah-petitih merupakan ungkapan puitis yang memuat nasihat, makna tersirat, serta pedoman tata krama sosial. Dalam uraian adat, petatah dapat dipahami sebagai pedoman dasar, sedangkan petitih merinci aturan pelaksanaannya."
    ]],
    ["Contoh ungkapan dan maknanya", [
      "Alam takambang jadi guru: alam dan pengalaman menjadi sumber belajar untuk memahami kehidupan.",
      "Baban sakoyan dapek dipikua, budi saketek taraso barek: beban dapat ditanggung bersama, sedangkan budi baik meninggalkan kesan dan ikatan yang kuat.",
      "Bajalan paliharo kaki, bakato paliharo lidah: manusia perlu berhati-hati dalam tindakan dan ucapan agar tidak menyakiti orang lain.",
      "Dima bumi dipijak, disinan langik dijunjuang: seseorang perlu menghormati aturan dan kebiasaan tempat ia berada.",
      "Kamanakan barajo ka mamak, mamak barajo ka mufakat: kemenakan dibimbing oleh mamak, sementara mamak tetap bertanggung jawab pada hasil musyawarah.",
      "Mambangkik batang tarandam: mengangkat kembali kehormatan, nama baik, atau kejayaan yang pernah terpuruk."
    ]],
    ["Peran dalam kehidupan sosial", [
      "Ungkapan adat digunakan dalam perundingan keluarga, pernikahan, melamar, melayat, kerapatan nagari, dan penyelesaian sengketa. Penghulu atau janang dapat menggunakannya untuk menjelaskan pedoman dasar, menengahi persoalan, dan mengingatkan batas perilaku yang dianggap patut.",
      "Dalam hubungan mamak dan kemenakan, mamangan serta petatah-petitih menjadi rujukan mengenai tanggung jawab, bimbingan, penghormatan kepada orang tua, dan pemeliharaan keharmonisan kaum."
    ]],
    ["Pewarisan dan relevansi", [
      "Pewarisan berlangsung melalui tradisi lisan, pergaulan sehari-hari, nasihat orang tua, dan prosesi adat di nagari. Makna ungkapan perlu dipahami bersama konteks pemakaiannya agar tidak berhenti sebagai hafalan, melainkan tetap berfungsi sebagai pengetahuan etis dalam kehidupan bersama."
    ]]
  ],
  "ukiran-rumah-gadang": [
    ["Landasan filosofi dan sumber inspirasi", [
      "Ukiran Rumah Gadang merupakan ragam hias yang memadukan keterampilan pahat dengan pandangan hidup Minangkabau. Materi menempatkan prinsip Adat Basandi Syarak, Syarak Basandi Kitabullah dan Alam Takambang Jadi Guru sebagai landasan nilai dalam penciptaan motif.",
      "Motif banyak mengambil inspirasi dari tumbuhan merambat, akar, daun, bunga, buah, hewan, dan bentuk geometris. Bentuk alam tidak sekadar ditiru, tetapi diolah menjadi pola yang menyampaikan ajaran tentang hubungan sosial, kepemimpinan, ketekunan, dan kepatutan."
    ]],
    ["Ragam motif dan penempatannya", [
      "Pada lingkungan anjuang dikenal motif seperti Saluak Laka, Labah Mangirok, Kalalawa Bagayuik, Salimpat, Itiak Pulang Patang, Lumuik Hanyuik, Pesong Aia Babuih, dan Tupai Managun. Pada badan rumah terdapat antara lain Pisang Sasikek, Aka Cino, Ukir Tirai, Sikambang Manih, Kudo Manyipak, Kuciang Lalok, dan Salimpat.",
      "Ragam lain yang dicatat dalam dokumen meliputi Kaluak Paku, Pucuak Rabuang, Saik Galamai, Tampuak Manggih, Bada Mudiak, Alang Babega, Daun Bodi, Sajamba Makan, Carano Kanso, dan Siriah Gadang. Penempatan motif mengikuti bidang arsitektur, misalnya dinding, jendela, pintu, tiang, gonjong, lesplank, anjuang, dan bagian tepi ukiran.",
      "Penempatan tidak bersifat seragam untuk semua rumah. Perbedaan nagari dan bentuk bangunan dapat memengaruhi pilihan motif, sedangkan prinsip alur jo patuik menekankan kesesuaian ukuran, tempat, dan fungsi."
    ]],
    ["Teknik pahatan", [
      "Relief dangkal mempertahankan sebagian dasar kayu sehingga motif tampak melalui pahatan tipis dan dapat diperkuat dengan pewarnaan. Ukir timbul membuang bagian dasar di sekitar motif agar bentuknya menonjol. Ukir tembus atau kerawang melubangi bagian dasar sehingga menghasilkan bidang terbuka, misalnya pada area ventilasi."
    ]],
    ["Tahapan pembuatan", [
      "1. Menentukan motif dan pola, kemudian menggambar atau memindahkan pola ke permukaan kayu.",
      "2. Membuat pahatan dasar dengan menegaskan garis luar motif.",
      "3. Membentuk dan memperdalam bagian tertentu agar dimensi ukiran terlihat.",
      "4. Merapikan permukaan, menghaluskan hasil pahatan, dan memberikan warna sebagai tahap penyelesaian."
    ]],
    ["Makna beberapa motif utama", [
      "Siriah Gadang melambangkan kerukunan, persatuan, keramahan, dan penghormatan dalam penyambutan tamu. Kaluak Paku mengingatkan tanggung jawab mamak atau pemimpin dalam membimbing kemenakan dan keluarga.",
      "Itiak Pulang Patang menggambarkan keteraturan, kedisiplinan, dan hidup bersahaja. Pucuak Rabuang menyampaikan gagasan bahwa seseorang diharapkan berguna sejak muda hingga dewasa. Aka Cino melambangkan keuletan, sedangkan Saik Galamai mengingatkan pentingnya ketelitian dan kehati-hatian."
    ]]
  ],
  "songket-silungkang": [
    ["Pengenalan dan fungsi", [
      "Songket Silungkang merupakan kain tenun yang dibuat oleh masyarakat Silungkang di Kota Sawahlunto. Produk tenun dapat berupa kain, sarung, dan selendang yang digunakan dalam acara adat maupun perkawinan masyarakat Minangkabau.",
      "Kegiatan menenun secara tradisional banyak dikerjakan oleh perempuan, termasuk gadis dan ibu rumah tangga. Keterampilan ini juga menjadi kegiatan produktif yang dapat dikerjakan di lingkungan rumah."
    ]],
    ["Sejarah pengetahuan menenun", [
      "Dokumen sumber menguraikan jalur penyebaran pengetahuan menenun dari daratan Tiongkok menuju Kerajaan Siam, kemudian ke sejumlah wilayah Semenanjung Malaya seperti Selangor, Kelantan, Terengganu, dan Brunei Darussalam sebelum dikenal di Silungkang. Uraian ini disajikan sebagai keterangan sejarah dalam dokumen dan tetap memerlukan penelusuran sumber sejarah yang lebih lengkap untuk memastikan setiap mata rantai persebarannya."
    ]],
    ["Motif dan pesan budaya", [
      "Motif Itiak Pulang Patang menggambarkan itik yang berjalan beriringan untuk pulang pada sore hari. Motif ini dikaitkan dengan kebersamaan, kedamaian, kasih sayang, kerja keras, dan rasa syukur atas rezeki yang diperoleh.",
      "Motif Pucuak Rabuang mengambil bentuk pucuk bambu atau rebung. Penggunaannya pada kain sarung dan ujung selendang mengingatkan bahwa kehidupan perlu dijalani secara bermanfaat dan tidak disia-siakan."
    ]],
    ["Teknik menyungkit dan alat tenun", [
      "Teknik utama yang dijelaskan adalah menyungkit atau menggunakan pakan tambahan. Penenun mengangkat benang lungsi sesuai rancangan pola, kemudian menyisipkan benang hias, seperti benang emas, perak, atau benang berwarna, sehingga motif tampak pada permukaan kain.",
      "Pengerjaan memadukan benang dasar untuk membentuk badan kain dengan benang pakan tambahan untuk menghasilkan ragam hias. Alat yang digunakan dapat berupa alat tenun tradisional atau Alat Tenun Bukan Mesin (ATBM), yang menuntut ketelitian dan kesabaran."
    ]],
    ["Tahapan pembuatan dan perkembangan", [
      "Tahap awal meliputi persiapan serta pewarnaan benang, kemudian penyusunan benang dasar atau menghani. Setelah itu penenun menyungkit pola dan menenun hingga motif terbentuk. Lama pengerjaan dipengaruhi kerumitan motif dan ukuran kain.",
      "Industri Songket Silungkang berkembang dari kerajinan rumah tangga menjadi bagian dari ekonomi kreatif dan fesyen. Penggunaan ATBM, pemasaran digital, serta dukungan program daerah membuka peluang pengembangan, tetapi keberlanjutan tetap bergantung pada regenerasi keterampilan dan penghargaan terhadap kerja perajin."
    ]]
  ],
  "sulaman-koto-gadang": [
    ["Sejarah dan pewarisan keterampilan", [
      "Sulaman Koto Gadang merupakan kerajinan tangan menghias kain yang diwariskan antargenerasi, terutama melalui hubungan ibu dan anak perempuan. Dokumen menyebut keterampilan menyulam telah berkembang setidaknya sejak abad ke-16.",
      "Kerajinan Amai Setia yang didirikan Roehana Koeddoes pada 1911 menjadi salah satu titik penting dalam pengenalan keterampilan perempuan, termasuk menyulam, kepada masyarakat Koto Gadang dan luar daerah. Pemasaran hasil sulaman kemudian memperluas pengenalannya ke luar Sumatera Barat dan ke pasar internasional."
    ]],
    ["Fungsi sosial dan penggunaan", [
      "Sulaman digunakan untuk menghias selendang, baju kurung, dan perlengkapan adat. Selendang bersulam menjadi bagian dari kelengkapan pakaian perempuan Koto Gadang, terutama dalam perhelatan adat dan perkawinan.",
      "Dokumen menjelaskan bahwa warna dan kerapatan motif dapat berkaitan dengan usia serta status pemakai. Perempuan muda umumnya menggunakan warna lebih cerah dan motif rapat, sedangkan perempuan yang telah berkeluarga atau berusia lanjut dapat menggunakan warna lebih tua dengan motif yang lebih jarang. Praktik pemakaian dapat berubah menurut keluarga dan perkembangan zaman."
    ]],
    ["Peralatan dan bahan", [
      "Pamedangan merupakan kerangka kayu untuk merentangkan kain ketika disulam. Ram digunakan untuk kain berukuran kecil, sedangkan kelos berfungsi menggulung benang. Alat bantu lainnya meliputi kertas untuk pola, kertas karbon, jarum, dan gunting.",
      "Bahan utama berupa kain dan benang sulam. Pekerjaan manual dengan peralatan sederhana menuntut ketelitian tinggi dan membuat proses pengerjaan berlangsung lama."
    ]],
    ["Tahapan pengerjaan", [
      "Pengerjaan dimulai dengan membuat pola, memindahkannya ke kain, memasang kain pada pamedangan, membuat sulaman, membuat renda, lalu memasang renda. Setiap tahap dapat dikerjakan oleh orang yang berbeda karena keterampilan membuat pola, sulaman, dan renda tidak selalu dikuasai oleh perajin yang sama.",
      "Untuk satu selendang, proses dapat melibatkan dua atau tiga orang. Pembagian kerja tersebut memperlihatkan bahwa produk akhir merupakan hasil koordinasi beberapa keterampilan, bukan semata-mata pekerjaan satu penyulam."
    ]],
    ["Teknik suji caia dan kapalo samek", [
      "Suji caia menggunakan perpaduan beberapa warna benang yang disusun bertingkat dan saling menyatu untuk menghasilkan gradasi, terutama pada motif bunga dan daun. Teknik ini membutuhkan kecermatan dalam memilih serta mengatur warna.",
      "Kapalo samek menghasilkan bulatan-bulatan kecil yang timbul di atas kain melalui lilitan benang pada jarum. Pada sejumlah motif, benang emas digunakan di bagian tepi untuk mempertegas bentuk hiasan."
    ]],
    ["Hasil karya dan keberlanjutan", [
      "Hasil sulaman digunakan pada selendang, pakaian tradisional, bagian tertentu pada baju, serta perlengkapan rumah tangga seperti seprai dan kelambu. Pengerjaan satu helai kain dapat membutuhkan waktu sekitar dua bulan, bergantung pada ukuran dan kerumitan.",
      "Dokumen mencatat penampilan selendang sulam sepanjang 20 meter dalam Festival Sulam Bordir di Jakarta pada 2012 dan penghargaan MURI untuk karya sulam terpanjang di dunia. Pengakuan tersebut menunjukkan nilai keterampilan perajin, sekaligus pentingnya dukungan terhadap regenerasi dan keberlanjutan pekerjaan sulam."
    ]]
  ],
  "kerajinan-perak-koto-gadang": [
    ["Sejarah dan fungsi adat", [
      "Kerajinan perak Koto Gadang di Kabupaten Agam berkembang sejak masa kolonial, terutama sekitar abad ke-19 hingga awal abad ke-20. Produk perak digunakan sebagai perhiasan perempuan dan perlengkapan adat perkawinan, antara lain gelang, kalung, anting, cincin, serta bros.",
      "Dokumen mencatat bahwa hasil kerajinan ini mulai dikenal lebih luas di luar Minangkabau, termasuk ke Eropa dan sejumlah wilayah Asia seperti Malaysia serta Singapura. Perluasan pasar tersebut berkaitan dengan keterampilan perajin dan minat pembeli terhadap perhiasan maupun benda hias."
    ]],
    ["Karakter dan nilai artistik", [
      "Kerajinan perak Koto Gadang dikenal melalui detail yang halus, jalinan rumit, dan warna perak yang cenderung lembut. Pengerjaan manual dilakukan secara bertahap sehingga setiap produk membutuhkan ketelitian, ketelatenan, dan pengalaman perajin."
    ]],
    ["Teknik dan tahapan pembuatan", [
      "Teknik yang disebut dalam dokumen meliputi filigri atau manaruko, penempaan, serta penarikan kawat perak. Perak dilebur, dicetak menjadi batangan, kemudian ditempa dan dipanaskan berulang kali hingga membentuk lempengan atau kawat.",
      "Kawat perak ditarik hingga halus, lalu dijalin, dililit, dan dirangkai menjadi bentuk menyerupai renda logam. Lempengan serta kawat kemudian dibentuk menjadi motif kelopak bunga, garis halus, dan unsur hias yang digunakan pada perhiasan atau benda dekoratif."
    ]],
    ["Jenis produk", [
      "Produk utama mencakup perhiasan adat dan harian, seperti kalung, gelang, anting, bros, cincin, serta cincin kawin. Perajin juga menghasilkan miniatur Rumah Gadang dan benda hias yang memiliki nilai koleksi."
    ]],
    ["Regenerasi perajin", [
      "Dokumen menggambarkan regenerasi sebagai tantangan karena jumlah perajin menyusut, minat generasi muda terhadap pekerjaan perak terbatas, dan proses manual membutuhkan waktu serta ketelatenan. Materi tersebut menyebut perkiraan sekitar delapan perajin yang masih bertahan pada saat penyusunan dokumen; angka ini bukan statistik terkini dan perlu diperbarui sebelum digunakan sebagai data keadaan sekarang.",
      "Upaya yang dicatat meliputi kelas membuat perak berbasis wisata, penguatan galeri lokal, dan pengenalan keterampilan kepada pengunjung. Pelestarian tidak cukup hanya mempromosikan produk, tetapi juga perlu menjaga ruang belajar, keberlanjutan ekonomi, dan transfer pengetahuan antargenerasi."
    ]]
  ],
  "adat-basandi-syarak": [
    ["Pengertian falsafah", [
      "Adat Basandi Syarak, Syarak Basandi Kitabullah (ABS-SBK) merupakan aforisme yang menjelaskan hubungan adat Minangkabau dengan syariat Islam. Secara ringkas, adat bersendikan syariat, sedangkan syariat berpedoman pada Kitabullah atau Al-Qur'an.",
      "Ungkapan ini sering disandingkan dengan Syarak Mangato, Adat Mamakai. Syarak memberikan pedoman normatif, sedangkan adat menerapkan pedoman tersebut dalam tata kehidupan masyarakat."
    ]],
    ["Hubungan adat, syarak, dan Kitabullah", [
      "ABS-SBK menempatkan adat dan agama sebagai dua ranah yang diupayakan berjalan selaras. Aturan, kebiasaan, dan tatanan sosial adat diharapkan tidak bertentangan dengan nilai syariat Islam, sementara syariat berlandaskan ajaran Islam dan Kitabullah.",
      "Hubungan tersebut bukan sekadar rumusan slogan. Ia menjadi kerangka untuk menimbang perilaku, hubungan sosial, tata kelola kaum, dan kehidupan keagamaan. Penerapannya tetap memerlukan penafsiran serta musyawarah sesuai konteks persoalan."
    ]],
    ["Pembentukan dan penerapan dalam kehidupan", [
      "Dokumen menggambarkan falsafah ini sebagai hasil proses sejarah, perdebatan, dan kesepakatan antara unsur kaum adat dan alim ulama. Rumusan tersebut menandai upaya membangun hubungan yang dapat diterima bersama antara norma adat dan ajaran Islam.",
      "Dalam kehidupan sehari-hari, prinsip ini menjadi pedoman hubungan manusia dengan Tuhan, sesama manusia, dan alam. Nilainya dapat hadir dalam praktik adat, pendidikan keluarga, musyawarah nagari, serta pewarisan pengetahuan kepada generasi muda."
    ]]
  ],
  "kato-nan-ampek": [
    ["Pengertian dan fungsi", [
      "Kato Nan Ampek merupakan pedoman etika bertutur dalam masyarakat Minangkabau. Empat ragam tutur ini mengingatkan bahwa pilihan kata, nada, dan cara menyampaikan maksud perlu disesuaikan dengan usia, kedudukan, hubungan kekerabatan, dan situasi sosial lawan bicara."
    ]],
    ["Empat ragam tutur", [
      "Kato Mandaki digunakan ketika berbicara kepada orang yang lebih tua atau dituakan, seperti orang tua, kakek-nenek, dan guru. Tuturan menekankan kesopanan dan penghormatan.",
      "Kato Manurun digunakan oleh orang yang lebih tua kepada orang yang lebih muda, misalnya orang tua kepada anak atau guru kepada murid. Tuturan disampaikan dengan kelembutan dan kasih sayang.",
      "Kato Mandata digunakan kepada teman sebaya. Ragam ini memungkinkan komunikasi yang akrab, bersahabat, dan saling mendukung tanpa menghilangkan rasa hormat.",
      "Kato Malereang digunakan kepada orang yang dihormati atau kerabat tertentu, seperti tokoh adat, tokoh agama, mertua, menantu, dan ipar. Maksud sering disampaikan melalui kiasan, perumpamaan, atau petatah-petitih agar tidak menyinggung perasaan."
    ]],
    ["Etika komunikasi dan kehidupan sosial", [
      "Kato Nan Ampek menunjukkan bahwa kesantunan bukan hanya persoalan memilih kata yang halus. Penutur juga perlu membaca relasi sosial, memahami posisi lawan bicara, dan mempertimbangkan akibat dari ucapan. Prinsip ini membantu menjaga hubungan keluarga, pendidikan, dan kehidupan bermasyarakat."
    ]]
  ],
  "raso-jo-pareso": [
    ["Makna raso dan pareso", [
      "Raso jo Pareso merupakan prinsip etika yang menuntut keseimbangan antara perasaan dan pertimbangan akal sebelum seseorang berbicara atau bertindak. Raso merujuk pada kepekaan batin, empati, suara hati, dan tenggang rasa terhadap keadaan orang lain.",
      "Pareso berarti memeriksa, menelaah, dan mempertimbangkan sesuatu melalui akal pikiran serta logika. Kedua unsur tersebut saling melengkapi: rasa tanpa pertimbangan dapat mendorong keputusan tergesa-gesa, sedangkan pertimbangan tanpa kepekaan dapat mengabaikan pengalaman orang lain."
    ]],
    ["Penerapan dalam kehidupan", [
      "Dalam komunikasi, raso jo pareso mendorong seseorang memeriksa apakah kata-katanya pantas dan tidak melukai lawan bicara. Dalam pengambilan keputusan, prinsip ini membantu mengendalikan emosi dan mempertimbangkan keadilan.",
      "Pada tingkat sosial, keseimbangan rasa dan pertimbangan memperkuat sikap saling menghargai, kesopanan, dan kemampuan berbaur. Nilai tersebut berkaitan erat dengan Kato Nan Ampek serta penggunaan mamangan dan petatah-petitih."
    ]]
  ],
  "rumah-gadang": [
    ["Pengertian dan fungsi sosial", [
      "Rumah Gadang merupakan rumah adat Minangkabau yang juga dikenal sebagai Rumah Bagonjong atau Rumah Baanjuang. Bangunan ini bukan hanya tempat tinggal, tetapi juga ruang bagi kehidupan keluarga besar, pelaksanaan adat, dan pemeliharaan hubungan kekerabatan.",
      "Rumah Gadang secara tradisional diwariskan melalui garis perempuan dalam kaum. Jumlah kamar berkaitan dengan perempuan yang telah menikah dan tinggal dalam kaum tersebut, sedangkan tata ruang lain menyesuaikan kebutuhan keluarga. Hal ini memperlihatkan hubungan arsitektur dengan sistem kekerabatan matrilineal."
    ]],
    ["Tata ruang dan kelengkapan", [
      "Ruang dalam Rumah Gadang pada umumnya terbagi menjadi lanjar dan ruang yang ditandai oleh susunan tiang. Jumlah lanjar dapat berbeda menurut ukuran rumah, sedangkan jumlah ruang lazimnya ganjil. Kamar tidur menjadi bagian yang lebih tertutup dibandingkan ruang bersama.",
      "Pada bagian sayap dapat terdapat anjuang yang digunakan dalam konteks tertentu, seperti tempat bersanding atau penobatan pemangku adat. Di halaman depan biasanya terdapat rangkiang sebagai tempat penyimpanan padi. Surau kaum dapat berada tidak jauh dari kompleks rumah dan berfungsi sebagai ruang ibadah serta pendidikan."
    ]],
    ["Arsitektur dan ketahanan gempa", [
      "Ciri yang mudah dikenali adalah atap bergonjong dengan ujung melengkung dan meruncing menyerupai tanduk kerbau. Bagian depan dapat dihiasi ukiran, sementara material bangunan tradisional memanfaatkan kayu dan bambu.",
      "Materi menjelaskan bahwa tiang Rumah Gadang tradisional tidak ditanam langsung ke tanah, melainkan bertumpu pada batu datar. Sambungan kayu menggunakan pasak, bukan paku, sehingga struktur memiliki kelenturan ketika menerima guncangan. Konstruksi tersebut memperlihatkan pengetahuan lokal dalam merespons lingkungan yang rawan gempa."
    ]],
    ["Ragam menurut kelarasan dan wilayah", [
      "Rumah Gadang dalam kelarasan Koto Piliang umumnya memiliki anjuang yang lebih tinggi, sejalan dengan struktur kepemimpinan yang bertingkat. Rumah Gadang Bodi Caniago tidak memiliki anjuang dan lantainya cenderung setara, selaras dengan gagasan kepemimpinan yang lebih egaliter.",
      "Dokumen juga mencatat ragam Gajah Maharam, Surambi Papek atau Lipek Pandan, Rajo Babandiang, Batingkok atau Batingkek, serta Surambi Aceh. Di wilayah rantau pesisir terdapat bentuk seperti Kajang Padati dan Tungkuih Nasi yang atapnya tidak selalu menggunakan gonjong. Rumah Bumbung Panjang di Negeri Sembilan memperlihatkan perkembangan bentuk rumah keturunan Minangkabau yang berinteraksi dengan arsitektur Melayu setempat."
    ]],
    ["Makna arsitektur bagi kehidupan kaum", [
      "Rumah Gadang menghubungkan ruang hunian dengan sistem kekerabatan, kepemimpinan, musyawarah, dan pewarisan pusaka. Bentuk bangunan tidak dapat dipahami hanya sebagai gaya visual; tata ruang dan perbedaan ragamnya menyimpan pengetahuan tentang hubungan sosial serta prinsip adat yang berlaku di tiap nagari."
    ]]
  ],
  "rangkiang": [
    ["Pengertian dan fungsi", [
      "Rangkiang adalah lumbung padi yang umumnya didirikan di halaman Rumah Gadang. Bangunan ini digunakan untuk menyimpan hasil panen dan melambangkan kesejahteraan ekonomi sekaligus tanggung jawab sosial masyarakat Minangkabau.",
      "Dalam dokumen, istilah rangkiang dikaitkan dengan kata ruang hyang. Penjelasan etimologis tersebut merupakan keterangan yang dicatat dalam materi sumber."
    ]],
    ["Arsitektur rangkiang", [
      "Rangkiang berbentuk bangunan panggung dengan atap bergonjong. Dindingnya dapat dibuat dari anyaman bambu dan umumnya tidak memiliki pintu atau jendela seperti rumah tinggal. Padi dimasukkan melalui bukaan kecil pada bagian dinding atau loteng, sedangkan tangga bambu dapat dipindahkan dan disimpan di bawah bangunan.",
      "Ukuran dan jumlah tiang berbeda menurut jenis rangkiang. Perbedaan bentuk berkaitan dengan kapasitas serta fungsi penyimpanan."
    ]],
    ["Empat jenis rangkiang dan kegunaannya", [
      "Rangkiang Si Bayau-bayau menyimpan padi untuk kebutuhan makan sehari-hari.",
      "Rangkiang Si Tangguang Lapa menyimpan cadangan padi untuk menghadapi musim paceklik.",
      "Rangkiang Si Tinjau Lauik menyimpan padi yang akan dijual; hasil penjualannya digunakan untuk memenuhi kebutuhan rumah tangga yang tidak dapat diproduksi sendiri.",
      "Rangkiang Kaciak menyimpan benih dan persediaan untuk biaya mengerjakan sawah pada musim berikutnya."
    ]],
    ["Nilai budaya", [
      "Pembagian fungsi rangkiang memperlihatkan tata kelola pangan yang mempertimbangkan kebutuhan sekarang, risiko masa depan, kegiatan produksi, dan keberlanjutan pertanian. Simbol kesejahteraan di sini tidak hanya berarti banyaknya hasil panen, tetapi juga kecakapan mengelola persediaan secara bertanggung jawab."
    ]]
  ],
  "surau-minangkabau": [
    ["Asal-usul dan perkembangan", [
      "Istilah surau telah dikenal di Minangkabau sebelum kedatangan Islam. Dalam gambaran tradisional yang dicatat pada dokumen, surau menjadi tempat berkumpul anak laki-laki yang telah akil balig untuk tidur, belajar, dan menekuni berbagai keterampilan.",
      "Setelah Islam berkembang, fungsi surau meluas menjadi tempat ibadah, pendidikan dasar keislaman, dan penyebaran pengetahuan agama. Karena itu, surau memiliki peran sosial dan pendidikan yang melampaui fungsi bangunan ibadah semata."
    ]],
    ["Fungsi pendidikan dan kehidupan masyarakat", [
      "Di Minangkabau, surau sering berdekatan dengan masjid dan dapat berfungsi sebagai lembaga pendidikan. Kegiatan di dalamnya mencakup pengajian, pembelajaran agama, pembinaan akhlak, serta pertemuan sosial.",
      "Surau juga menjadi ruang pembentukan pengetahuan dan kedisiplinan bagi anak laki-laki muda. Hubungan antara surau, kaum, dan nagari memperlihatkan keterkaitan pendidikan agama dengan struktur kehidupan masyarakat."
    ]],
    ["Surau gadang dan surau ketek", [
      "Surau gadang merupakan pusat bagi sejumlah surau ketek di sekitarnya dan memiliki daya tampung lebih luas. Pengajian berkala dapat dipimpin seorang syekh, sementara muridnya berasal dari guru atau pelajar surau-surau kecil.",
      "Surau ketek memiliki skala lebih kecil dan dapat menjalankan pembelajaran dasar agama. Sebagian surau gadang kemudian berkembang atau bertransformasi menjadi masjid, madrasah, atau pesantren."
    ]],
    ["Perubahan dan keberlanjutan", [
      "Dokumen mencatat bahwa peran surau mengalami perubahan setelah kemerdekaan dan eksistensinya berangsur surut dalam sejumlah konteks pendidikan. Perubahan tersebut perlu dibaca sebagai dinamika kelembagaan, bukan sebagai hilangnya seluruh fungsi surau.",
      "Pelestarian surau perlu memperhatikan bangunan, jaringan pendidikan, tradisi pengajian, serta peran sosial yang pernah dijalankannya. Dokumentasi sejarah dan kegiatan komunitas dapat membantu memperjelas variasi fungsi surau antarnagari."
    ]]
  ],
  "balairung": [
    ["Pengertian dan kedudukan", [
      "Balairung atau balai adat merupakan bangunan komunal tempat penghulu dan ninik mamak berkumpul untuk membicarakan urusan nagari. Berbeda dari Rumah Gadang yang berfungsi sebagai hunian keluarga, balairung dirancang terutama untuk pertemuan dan pengambilan keputusan bersama."
    ]],
    ["Arsitektur dan tata ruang", [
      "Bentuk balairung memiliki kemiripan dengan Rumah Gadang, termasuk struktur panggung dan atap yang melengkung serta menjulang. Bagian dalamnya pada umumnya berupa satu ruang utuh, bukan ruang-ruang kecil untuk keluarga.",
      "Sebagian balairung tidak memiliki dinding sehingga masyarakat dapat mengikuti pertemuan dari bagian luar. Beberapa bangunan memiliki anjuang atau lantai yang ditinggikan pada ujung tertentu sebagai tempat duduk penghulu pucuak. Pada bentuk tertentu dikenal bagian tengah tanpa lantai yang disebut labuan gajah."
    ]],
    ["Fungsi musyawarah dan penyelesaian perkara", [
      "Balairung digunakan untuk pertemuan penghulu dalam menyelesaikan urusan nagari, membahas perselisihan, dan mempersiapkan penerapan aturan. Materi membedakan balai saruang sebagai tempat menyelesaikan perselisihan atau memberikan hukuman dengan balai pasujian sebagai tempat bermusyawarah sebelum aturan baru diterapkan.",
      "Keberadaan balairung berkaitan dengan status nagari sebagai kesatuan masyarakat adat dan pemerintahan. Bangunan ini menjadi ruang publik tempat keputusan dibicarakan melalui tata cara adat."
    ]],
    ["Makna ruang budaya", [
      "Balairung memperlihatkan bahwa arsitektur Minangkabau juga membentuk ruang deliberasi. Keterbukaan bangunan, susunan tempat duduk, dan hubungan dengan penghulu mencerminkan cara masyarakat mengatur partisipasi serta kewenangan dalam musyawarah."
    ]]
  ],
  "kerajaan-pagaruyung": [
    ["Asal-usul dan sumber sejarah", [
      "Kerajaan Pagaruyung merupakan kerajaan historis yang berpusat di kawasan pedalaman Sumatra, pada wilayah yang kini berhubungan dengan Sumatera Barat dan daerah sekitarnya. Penentuan awal berdirinya kerajaan tidak dapat dipastikan hanya melalui tambo karena tradisi tersebut tidak selalu memberikan penanggalan yang jelas.",
      "Prasasti yang berkaitan dengan Adityawarman menjadi salah satu sumber penting untuk membaca sejarah politik kawasan ini. Dokumen menghubungkan Adityawarman dengan Malayapura dan menempatkan pemerintahannya pada abad ke-14. Tambo, prasasti, dan catatan asing memiliki karakter serta kepentingan berbeda sehingga perlu dibaca secara kritis dan saling dibandingkan."
    ]],
    ["Adityawarman dan perkembangan kerajaan", [
      "Materi menjelaskan bahwa Adityawarman meninggalkan sejumlah prasasti yang menunjukkan kedudukannya sebagai penguasa di kawasan pedalaman Minangkabau. Prasasti Suruaso juga memuat keterangan mengenai penyelesaian saluran air untuk mengairi taman dan lahan pertanian.",
      "Catatan tersebut memperlihatkan bahwa sejarah kerajaan berkaitan dengan pengelolaan sumber daya, jaringan politik, dan hubungan antara pusat kekuasaan dengan masyarakat setempat. Hubungan antara struktur kerajaan dan adat Minangkabau berkembang melalui proses penyesuaian historis, bukan sebagai sistem yang sepenuhnya tetap sejak awal."
    ]],
    ["Wilayah, luhak, dan rantau", [
      "Tambo memuat ungkapan batas wilayah yang menggambarkan jangkauan alam Minangkabau dari kawasan pedalaman hingga pesisir dan daerah rantau. Materi menguraikan Luhak Nan Tigo, wilayah sekitar gunung-gunung utama, serta sejumlah daerah rantau di pesisir barat, timur, dan kawasan yang kini berada di luar batas administratif Sumatera Barat.",
      "Konsep wilayah adat tidak dapat disamakan begitu saja dengan batas provinsi modern. Persebaran masyarakat Minangkabau berlangsung melalui hubungan nagari, luhak, rantau, perdagangan, migrasi, dan jaringan kekerabatan."
    ]],
    ["Keluarga kerajaan dan Perang Padri", [
      "Dokumen menggambarkan keterlibatan keluarga Kerajaan Pagaruyung dalam Perang Padri melalui tekanan politik, kekerasan, pengungsian, dan upaya memperoleh dukungan Inggris maupun Belanda. Sejumlah anggota keluarga kerajaan mengambil posisi berbeda, sehingga tidak tepat menggambarkan mereka sebagai kelompok yang memiliki satu sikap politik tunggal.",
      "Peristiwa Kototangah dan waktu terjadinya disebut memiliki perbedaan penanggalan dalam catatan yang dikutip dokumen. Perbedaan tersebut perlu dipertahankan sebagai persoalan historiografis, bukan disederhanakan menjadi satu tanggal yang dianggap pasti."
    ]],
    ["Perjanjian 10 Februari 1821 dan perubahan politik", [
      "Perjanjian 10 Februari 1821 menjadi salah satu titik penting keterlibatan resmi Belanda dalam konflik di Minangkabau. Dokumen mencatat bahwa perjanjian ditandatangani oleh anggota keluarga kerajaan dan sejumlah penghulu, serta memuat penyerahan wilayah, janji kepatuhan, bantuan militer Belanda, penyediaan tenaga kerja dan makanan, serta ketentuan mengenai adat.",
      "Perjanjian tersebut memperlihatkan bahwa konflik internal, kepentingan keluarga kerajaan, kepentingan penghulu, dan ekspansi kolonial saling berkelindan. Perubahan kedudukan para tokoh kerajaan setelah perjanjian menunjukkan bahwa dukungan politik kepada kekuatan kolonial tidak menjamin keberlanjutan kekuasaan mereka."
    ]],
    ["Runtuhnya kekuasaan dan pembacaan warisan sejarah", [
      "Materi menghubungkan kemunduran Kerajaan Pagaruyung dengan rangkaian konflik Perang Padri dan meningkatnya campur tangan kolonial. Nasib keluarga kerajaan setelah itu memperlihatkan perubahan hubungan antara otoritas adat, elite lokal, gerakan keagamaan, dan pemerintah kolonial.",
      "Sejarah Pagaruyung perlu dipahami melalui perbandingan sumber dan pengakuan terhadap perbedaan perspektif. Tambo, prasasti, arsip kolonial, dan penulisan sejarah modern tidak selalu menghasilkan penjelasan yang sama, sehingga pembaca perlu membedakan bukti, tafsir, dan bagian yang masih diperdebatkan."
    ]]
  ],
  "nagari-minangkabau": [
    ["Pengertian nagari", [
      "Nagari merupakan kesatuan masyarakat hukum adat di Sumatera Barat yang memiliki wilayah, warga, harta pusaka, dan tata kehidupan sosial. Dalam gambaran adat, nagari sering dipahami sebagai kesatuan yang relatif otonom atau republik kecil karena mengatur urusan masyarakat melalui adat dan musyawarah mufakat."
    ]],
    ["Sejarah dan perkembangan administratif", [
      "Dokumen mengaitkan asal-usul nagari dengan tradisi tambo dan menyebut Nagari Pariangan sebagai pemukiman tertua menurut kisah tradisional Minangkabau. Keterangan tambo tersebut perlu dibedakan dari kesimpulan arkeologis yang memerlukan bukti tersendiri.",
      "Sistem kanagarian telah berkembang sebelum masa Kerajaan Pagaruyung dan kemudian mengalami perubahan dalam sejarah pemerintahan. Materi mencatat bahwa Undang-Undang Nomor 5 Tahun 1979 mendorong perubahan sistem nagari menjadi desa, sementara era otonomi daerah diikuti upaya pemulihan pemerintahan nagari melalui regulasi daerah, termasuk Perda Sumatera Barat Nomor 9 Tahun 2000 dan Nomor 2 Tahun 2007."
    ]],
    ["Kelarasan, luhak, dan rantau", [
      "Dua kelarasan adat yang sering dibahas adalah Koto Piliang dan Bodi Caniago. Keduanya memengaruhi corak musyawarah, kepemimpinan, dan tata kelola adat di nagari.",
      "Wilayah inti Minangkabau di pedalaman dikenal melalui Luhak Nan Tigo, yaitu Tanah Datar, Agam, dan Lima Puluh Kota. Daerah rantau merupakan wilayah perluasan permukiman dan hubungan sosial yang tetap terikat secara kultural dengan Minangkabau."
    ]],
    ["Unsur dan struktur pemerintahan nagari", [
      "Pemerintahan nagari dijalankan oleh Wali Nagari beserta perangkatnya dan dapat terbagi ke dalam jorong atau korong. Unsur pemerintahan modern berdampingan dengan lembaga permusyawaratan serta unsur adat dan sosial masyarakat.",
      "Tungku Tigo Sajarangan merujuk pada hubungan Niniak Mamak, Alim Ulama, dan Cerdik Pandai dalam kehidupan nagari. Bundo Kanduang juga menjadi unsur penting dalam kehidupan kaum dan masyarakat. Nama lembaga, pembagian tugas, dan praktik pemerintahan dapat mengikuti peraturan daerah serta kebiasaan setempat."
    ]],
    ["Syarat adat dan ruang bersama", [
      "Materi menyebut bahwa pembentukan nagari secara adat umumnya berkaitan dengan keberadaan beberapa suku, batas wilayah yang jelas, serta sarana sosial dan adat seperti balai, masjid, pemakaman, dan ruang publik. Rincian syarat dapat bervariasi menurut aturan dan tradisi nagari.",
      "Nagari bukan hanya satuan administratif. Ia juga merupakan ruang identitas, hubungan kekerabatan, pengelolaan pusaka, musyawarah, dan pewarisan nilai. Karena itu, pembahasan nagari perlu memperhatikan dimensi adat sekaligus perubahan kelembagaan dalam pemerintahan modern."
    ]]
  ]
});

window.PUSAKO_ARTICLE_VISUALS = {
  ...(window.PUSAKO_ARTICLE_VISUALS || {}),
  "ukiran-rumah-gadang": [
    {
      afterSection: "Ragam motif",
      src: "assets/verified/minangkabau-ukiran-rumah-gadang.jpg",
      alt: "Panel dinding Rumah Gadang dengan ukiran flora berwarna merah dan keemasan",
      caption: "Dokumentasi ukiran Rumah Gadang dari halaman 9 dokumen minangkabau.docx."
    }
  ]
};
