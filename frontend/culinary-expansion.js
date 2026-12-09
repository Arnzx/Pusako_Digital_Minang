/* Tambahan empat materi kuliner berdasarkan uraian dan foto yang diberikan pengguna. */
window.PUSAKO_EXTRA_CATALOG = window.PUSAKO_EXTRA_CATALOG || {};
window.PUSAKO_EXTRA_CATALOG.foods = window.PUSAKO_EXTRA_CATALOG.foods || [];

const pusakoNewFoodEntries = [
  {
    slug: "soto-padang",
    title: "Soto Padang",
    image: "assets/verified/soto-padang.webp",
    imageAlt: "Soto Padang berisi bihun, irisan daging sapi goreng, kuah kaldu, dan pelengkap jeruk nipis",
    imageCaption: "Soto Padang dengan bihun dan irisan daging sapi goreng. Foto: dokumentasi yang diberikan pengguna.",
    desc: "Hidangan berkuah kaldu sapi dengan daging goreng kering, bihun, perkedel kentang, dan rempah.",
    category: "Kuliner",
    route: "/budaya/soto-padang"
  },
  {
    slug: "kalamai-galamai",
    title: "Kalamai (Galamai)",
    image: "assets/verified/kalamai-galamai.webp",
    imageAlt: "Potongan Kalamai atau Galamai berwarna cokelat gelap yang dikemas dalam plastik",
    imageCaption: "Kalamai atau Galamai dalam potongan dan kemasan plastik. Foto: dokumentasi yang diberikan pengguna.",
    desc: "Panganan manis berbahan tepung ketan, gula, dan santan yang lekat dengan perhelatan adat Minangkabau.",
    category: "Kuliner",
    route: "/budaya/kalamai-galamai"
  },
  {
    slug: "kerupuk-sanjai",
    title: "Kerupuk Sanjai",
    image: "assets/verified/kerupuk-sanjai.webp",
    imageAlt: "Tumpukan Kerupuk Sanjai berbentuk irisan singkong tipis berwarna oranye kemerahan",
    imageCaption: "Kerupuk Sanjai berbumbu merah yang disajikan di atas piring. Foto: dokumentasi yang diberikan pengguna.",
    desc: "Camilan singkong khas Bukittinggi yang diolah menjadi keripik renyah dengan varian rasa original, balado, dan gula merah.",
    category: "Kuliner",
    route: "/budaya/kerupuk-sanjai"
  },
  {
    slug: "karupuak-jangek",
    title: "Karupuak Jangek",
    image: "assets/verified/karupuak-jangek.webp",
    imageAlt: "Karupuak Jangek atau kerupuk kulit berwarna putih yang mengembang dan disajikan dalam wadah anyaman",
    imageCaption: "Karupuak Jangek yang telah digoreng hingga mengembang dan renyah. Foto: dokumentasi yang diberikan pengguna.",
    desc: "Kerupuk tradisional Sumatera Barat berbahan kulit sapi atau kerbau yang dibersihkan, dikeringkan, lalu digoreng hingga mengembang dan renyah.",
    category: "Kuliner",
    route: "/budaya/karupuak-jangek"
  }
];

const pusakoKnownFoodSlugs = new Set(window.PUSAKO_EXTRA_CATALOG.foods.map(item => item.slug));
window.PUSAKO_EXTRA_CATALOG.foods.push(...pusakoNewFoodEntries.filter(item => !pusakoKnownFoodSlugs.has(item.slug)));

Object.assign(articleContent, {
  "soto-padang": [
    ["Pengertian dan asal hidangan", [
      "Soto Padang adalah hidangan berkuah kaldu sapi yang berasal dari Kota Padang, Sumatera Barat. Sajian ini memadukan irisan daging sapi yang direbus lalu digoreng hingga kering, bihun atau soun, perkedel kentang, dan kuah kaldu yang disajikan panas.",
      "Di Kota Padang, Soto Padang kerap disantap sebagai menu sarapan. Hidangan ini juga dapat dinikmati bersama teh talua. Penyebarannya mengikuti perkembangan rumah makan Padang sehingga dikenal di berbagai daerah di Indonesia dan di luar negeri."
    ]],
    ["Ciri khas dan pelengkap", [
      "Ciri khas Soto Padang terletak pada daging sapi yang digoreng hingga garing, tetapi tetap empuk ketika dimakan. Kuahnya menggunakan kembali air rebusan daging sebagai kaldu sehingga menghasilkan rasa gurih yang berpadu dengan rempah.",
      "Sajian dapat dilengkapi bihun, perkedel kentang, taburan bawang goreng, seledri, daun bawang, kerupuk sagu merah muda, sambal lado, dan perasan jeruk nipis. Susunan pelengkap dapat berbeda menurut rumah makan atau kebiasaan keluarga."
    ]],
    ["Rempah dan pembentuk rasa", [
      "Materi yang diberikan menyebut penggunaan 16 jenis rempah dan bahan penyedap, yaitu lengkuas, serai, kapulaga, bawang putih, bawang merah, gula pasir, jahe, merica, kemiri, daun salam, cengkih, kayu manis, pala, bunga lawang, daun bawang, dan daun seledri. Kombinasi tersebut membangun aroma kuah yang hangat dan berlapis."
    ]],
    ["Bahan utama", [
      "• 600 g daging sapi has dalam• 2 L air• 2 lembar daun salam• 1 sdm kaldu sapi• ½ sdt merica putih bubuk• 3 sdm minyak sayur untuk menumis• 2 butir cengkih• 2 butir kapulaga• 1 sdt pala bubuk• 2 buah kentang, potong dadu• 500 ml minyak sayur untuk menggoreng• 1 bungkus soun, seduh dan tiriskan"
    ]],
    ["Bumbu halus", [
      "• 10 butir bawang merah• 5 siung bawang putih• 10 buah cabai merah besar"
    ]],
    ["Cara Membuat", [
      "1. Iris daging sapi, kemudian rebus bersama daun salam dan merica hingga setengah matang. Sisihkan daging dan pertahankan air rebusannya sebagai dasar kaldu.",
      "2. Panaskan minyak. Tumis bumbu halus bersama cengkih, kapulaga, dan pala hingga matang serta harum.",
      "3. Masukkan tumisan bumbu ke dalam air rebusan daging. Tambahkan kentang dan masak hingga daging serta kentang matang.",
      "4. Tambahkan kaldu sapi sesuai takaran resep dan aduk hingga tercampur. Angkat daging, tiriskan, lalu iris tipis.",
      "5. Panaskan minyak dalam wajan terpisah. Goreng irisan daging hingga kering dan garing, kemudian tiriskan.",
      "6. Siapkan mangkuk berisi soun, daging goreng, dan kentang. Tuangkan kuah soto panas, lalu tambahkan seledri serta daun bawang. Sajikan bersama nasi, kerupuk merah, sambal lado, dan jeruk nipis."
    ]]
  ],
  "kalamai-galamai": [
    ["Pengertian dan karakteristik", [
      "Kalamai, yang juga dikenal sebagai Galamai, merupakan panganan tradisional Sumatera Barat dengan rasa manis dan tekstur kenyal. Bahan dasarnya berupa tepung beras ketan, gula aren, dan santan. Pada sejumlah variasi, gula pasir dapat digunakan sebagai pengganti gula aren.",
      "Galamai memiliki kemiripan dengan dodol atau jenang yang dikenal di daerah lain di Indonesia. Perbedaan bahan, tingkat kematangan, tekstur, dan cara penyajian dapat ditemukan menurut daerah maupun pembuatnya."
    ]],
    ["Bahan dasar dan variasi", [
      "Bahan utama galamai adalah tepung ketan, santan kelapa, dan gula. Kelapa tua lazim dipilih karena kandungan minyaknya membantu membentuk tekstur dan cita rasa. Sebagian variasi menggunakan gula aren, sedangkan variasi lain memakai gula tebu atau gula pasir.",
      "Setelah matang dan dingin, galamai dapat dipotong menjadi bentuk persegi atau bulat. Produk juga dijual dalam kemasan untuk konsumsi keluarga maupun sebagai buah tangan. Foto pada halaman ini memperlihatkan potongan galamai yang telah dikemas dalam plastik."
    ]],
    ["Proses pembuatan", [
      "Tepung ketan, santan, dan gula dicampurkan kemudian dimasak menggunakan api kecil. Adonan harus terus diaduk agar tidak menggumpal atau melekat pada dasar kuali. Selama pemasakan, warna adonan berubah menjadi cokelat gelap dan teksturnya semakin kental.",
      "Pengadukan dilakukan hingga adonan matang, mengilap, dan menyusut menjadi kurang lebih sepertiga dari volume awal. Proses tersebut memerlukan waktu, tenaga, dan ketelatenan. Pada pembuatan dalam jumlah besar, pekerjaan biasanya dilakukan bersama-sama. Setelah matang, adonan didinginkan sebelum dipotong atau dikemas."
    ]],
    ["Peran dalam acara adat", [
      "Galamai disiapkan untuk berbagai peristiwa penting, antara lain pesta pernikahan, turun mandi, batagak gala, dan perhelatan adat lainnya. Kudapan ini juga dapat disajikan menjelang hari raya sebagai bagian dari hidangan keluarga.",
      "Kehadiran galamai dalam perhelatan bukan hanya berkaitan dengan fungsi makanan. Proses menyiapkan dan membagikannya dapat menjadi bagian dari kerja bersama serta penyambutan kerabat dan tamu."
    ]],
    ["Makna filosofis", [
      "Dalam materi yang diberikan, galamai dimaknai sebagai lambang penghulu dalam suatu suku. Teksturnya yang lembut tetapi tidak mudah putus ketika ditarik digunakan sebagai perumpamaan pemimpin yang berhati lapang, teguh, sabar, dan bijaksana ketika mengambil keputusan.",
      "Pemaknaan tersebut merupakan tafsir budaya yang disampaikan dalam materi proyek. Pemaknaan dapat dijelaskan lebih lanjut dengan keterangan dari pemangku adat atau komunitas pembuat galamai di daerah asalnya."
    ]],
    ["Peralatan memasak", [
      "Peralatan yang digunakan secara tradisional meliputi panci atau kuali besi serta sendok atau pengaduk. Penggunaan kuali berukuran besar memudahkan proses memasak adonan dalam jumlah banyak, sedangkan pengadukan terus-menerus membantu menjaga kematangan dan tekstur."
    ]],
    ["Penutup", [
      "Galamai merupakan kuliner Minangkabau yang menggabungkan keterampilan mengolah bahan, kesabaran dalam proses memasak, dan tradisi menjamu dalam perhelatan adat. Keberlanjutan pembuatannya bergantung pada pewarisan pengetahuan bahan, teknik pengadukan, dan konteks penyajiannya."
    ]]
  ],
  "kerupuk-sanjai": [
    ["Pengertian dan asal-usul", [
      "Kerupuk Sanjai merupakan camilan khas Sumatera Barat, terutama dikenal dari kawasan Sanjai di Kota Bukittinggi. Bahan utamanya adalah singkong atau ubi kayu yang diiris tipis, diolah, kemudian digoreng hingga renyah. Produk ini dikenal sebagai salah satu buah tangan yang banyak dicari wisatawan di Ranah Minang.",
      "Nama Sanjai merujuk pada kawasan di Bukittinggi yang dikenal sebagai sentra produksi keripik singkong. Keterampilan memilih bahan, mengiris, menggoreng, dan membumbui diwariskan dalam usaha rumah tangga serta berkembang menjadi kegiatan ekonomi masyarakat."
    ]],
    ["Pemilihan dan penyimpanan ubi kayu", [
      "Ubi kayu sebaiknya masih segar, idealnya baru dipanen atau baru tiba dari pemasok. Kulit yang masih mulus, tidak robek, dan tidak menunjukkan cacat menjadi petunjuk awal. Kulit ari yang relatif mudah dikupas dapat menjadi salah satu tanda bahwa singkong lebih empuk, meskipun penilaian tetap perlu melihat kondisi dagingnya.",
      "Periksa bagian penampang daging singkong. Hindari bahan yang memperlihatkan lingkaran atau bercak kehijauan maupun kebiruan, serta singkong yang terasa keras, kasar, dan berserat berlebihan. Daging berwarna krem sering dijumpai pada singkong yang empuk, tetapi warna saja tidak cukup untuk memastikan mutu.",
      "Singkong yang sudah dikupas sebaiknya segera diolah. Jika perlu disimpan sementara, rendam seluruh bagian daging dalam air bersih dan simpan di lemari pendingin. Singkong yang belum dikupas disimpan di tempat terbuka yang kering dan tidak lembap; hindari ruang penyimpanan yang membuat bahan cepat rusak."
    ]],
    ["Asal-usul ubi kayu", [
      "Materi yang diberikan menjelaskan bahwa ubi kayu (Manihot esculenta) berasal dari Amerika Selatan dan telah dimanfaatkan sebagai pangan oleh masyarakat setempat sebelum masa kolonial. Materi tersebut juga menyebut penyebaran ubi kayu ke berbagai wilayah melalui pelayaran dan kolonialisasi bangsa Eropa, kemudian diperkenalkan ke Indonesia sekitar abad ke-16 dan berkembang sebagai tanaman pangan.",
      "Keterangan mengenai jalur penyebaran dan penanggalan budidaya komersial sekitar awal abad ke-19 perlu ditelusuri lebih lanjut melalui sumber sejarah pertanian. Informasi tersebut dipertahankan sebagai uraian dalam materi pengguna, bukan sebagai kesimpulan sejarah yang telah diverifikasi secara independen."
    ]],
    ["Teknik pengolahan dan varian rasa", [
      "Singkong dikupas, dicuci, lalu diiris tipis dengan ukuran relatif seragam. Irisan dapat direndam dalam larutan garam atau dibumbui sebelum digoreng hingga kering dan renyah. Pada pembuatan Sanjai Balado, keripik yang telah digoreng dicampur dengan bumbu cabai yang sudah dimasak dan didinginkan agar lapisan bumbu melekat tanpa membuat keripik cepat melempem.",
      "Varian yang dikenal antara lain Sanjai Original dengan rasa gurih alami singkong, Sanjai Balado dengan bumbu cabai merah pedas-manis, Sanjai Gula Merah dengan rasa manis legit, serta Sanjai Pedas Manis yang memadukan rasa pedas, manis, dan gurih."
    ]],
    ["Nilai ekonomi dan peran budaya", [
      "Produksi Kerupuk Sanjai menjadi sumber penghasilan bagi keluarga dan pelaku usaha kecil di Bukittinggi. Produk dipasarkan di pasar lokal, toko oleh-oleh, serta melalui jaringan perdagangan yang lebih luas. Kerupuk Sanjai juga disajikan sebagai camilan, jamuan tamu, dan pelengkap hidangan.",
      "Materi yang diberikan turut menyebut Hong Kong, Jerman, dan Korea Selatan sebagai pasar yang dinilai berpotensi bagi produk kerupuk ubi. Penyebutan negara tersebut merupakan informasi dalam dokumen sumber; status ekspor, volume perdagangan, dan jalur distribusinya perlu dilengkapi data resmi sebelum dipublikasikan sebagai fakta ekspor yang telah berlangsung."
    ]],
    ["Peluang pemasaran", [
      "Kerupuk Sanjai dapat dipasarkan melalui toko oleh-oleh, pasar tradisional, penjualan langsung dari sentra produksi, serta saluran digital. Pengembangan kemasan, kebersihan proses, konsistensi mutu, dan informasi bahan menjadi bagian penting untuk memperluas jangkauan pemasaran.",
      "Pernyataan tentang potensi pasar luar negeri dalam materi pengguna tidak disajikan sebagai bukti bahwa ekspor telah dilakukan oleh seluruh produsen Sanjai. Data dari instansi perdagangan atau pelaku usaha perlu ditambahkan apabila website hendak mencantumkan negara tujuan ekspor secara definitif."
    ]],
    ["Bahan", [
      "• 2 kg singkong• 1 sdt kaldu ayam bubuk• 1 sdt terasi udang bubuk• ⅓ sdt garam• 12 lembar daun jeruk, iris halus• Minyak goreng secukupnya",
      "Bumbu halus: 87 g cabai merah, 16 g cabai rawit, 12 g bawang putih, dan 28 g bawang merah. Takaran ini mengikuti resep yang diberikan dan dapat disesuaikan dengan jumlah bahan serta selera."
    ]],
    ["Cara Membuat", [
      "1. Kupas singkong, kemudian cuci hingga bersih.",
      "2. Iris singkong tipis-tipis. Cuci beberapa kali hingga air bilasan relatif jernih, lalu tiriskan.",
      "3. Goreng irisan singkong hingga matang dan renyah. Angkat serta tiriskan minyaknya.",
      "4. Goreng irisan daun jeruk sebentar, kemudian angkat dan sisihkan.",
      "5. Tumis bumbu halus hingga harum dan matang. Tambahkan garam, kaldu ayam bubuk, dan terasi udang bubuk sesuai resep. Matikan api dan biarkan bumbu benar-benar dingin.",
      "6. Campurkan bumbu sedikit demi sedikit dengan keripik singkong. Tambahkan daun jeruk goreng, lalu aduk hingga merata.",
      "7. Setelah bumbu melekat dan keripik tidak lagi panas, Kerupuk Sanjai Balado siap disajikan atau dikemas dalam wadah kedap udara."
    ]],
    ["Catatan bahan dan keamanan pangan", [
      "Resep yang diberikan mencantumkan merek penyedap tertentu. Merek tersebut merupakan contoh bahan dalam resep, bukan unsur wajib atau penanda keaslian Kerupuk Sanjai. Pastikan singkong yang digunakan layak konsumsi, peralatan bersih, dan produk disimpan setelah benar-benar dingin."
    ]]
  ],
  "karupuak-jangek": [
    ["Pengertian dan karakteristik", [
      "Karupuak Jangek merupakan camilan tradisional yang populer di Sumatera Barat. Bahan utamanya adalah kulit hewan yang diolah melalui pembersihan, perebusan, pengeringan, dan penggorengan hingga mengembang serta renyah. Jenis bahan yang disebut dalam materi meliputi kulit sapi, kulit kerbau, dan bagian perut sapi.",
      "Karupuak Jangek dapat dinikmati sebagai camilan atau pelengkap hidangan, terutama makanan berkuah dan sajian rumah makan Padang. Teksturnya yang renyah memberi kontras dengan kuah gulai, soto, atau sate."
    ]],
    ["Jenis-jenis Karupuak Jangek", [
      "Karupuak Jangek dari kulit sapi umumnya digambarkan lebih bersih, ringan, dan tidak terlalu cokelat. Jenis dari kulit kerbau cenderung lebih tebal, berwarna lebih gelap, dan memiliki tekstur lebih padat. Kerupuk dari bagian perut sapi dapat berbentuk tidak beraturan dengan variasi warna cokelat tua hingga cokelat muda.",
      "Perbedaan warna dan tekstur dipengaruhi bagian kulit, ketebalan bahan, proses pembersihan, perebusan, pengeringan, serta teknik penggorengan. Hasil akhir dapat berbeda menurut bahan baku dan cara pengolahan."
    ]],
    ["Tahapan pengolahan", [
      "Proses pembuatan dimulai dengan membersihkan kulit dari bulu, kotoran, dan lemak berlebih. Kulit kemudian direbus hingga lunak, dipotong sesuai ukuran, dibumbui, lalu dijemur sampai benar-benar kering. Tahap pengeringan penting karena kadar air yang masih tinggi dapat menghambat pengembangan kerupuk saat digoreng.",
      "Penggorengan dapat dilakukan dalam dua tahap. Penggorengan awal menggunakan suhu lebih rendah untuk membantu kerupuk mulai mengembang. Penggorengan berikutnya menggunakan minyak lebih panas untuk menyelesaikan pengembangan dan membentuk kerenyahan."
    ]],
    ["Peran dalam hidangan dan perdagangan", [
      "Karupuak Jangek dijual di pasar tradisional, toko oleh-oleh, dan rumah makan di Sumatera Barat. Salah satu lokasi penjualan yang disebut dalam materi adalah Pasar Bawah Bukittinggi. Selain menjadi camilan, kerupuk ini kerap menjadi pelengkap nasi, gulai, soto, sate, dan berbagai hidangan berkuah."
    ]],
    ["Bahan", [
      "• 1 kg kulit sapi atau kikil lembaran yang sesuai untuk kerupuk• 5 siung bawang putih• 1 ruas jahe• 2 sdt garam• 1 sdt ketumbar bubuk• ½ sdt gula pasir• Air secukupnya untuk merebus• Minyak goreng secukupnya",
      "Pilih bahan kulit yang sesuai untuk kerupuk, tidak berbau menyengat, dan diperoleh dari pemasok yang dapat dipercaya. Kikil yang sudah dipotong kecil-kecil untuk sop belum tentu menghasilkan bentuk dan pengembangan yang sama dengan lembaran kulit khusus kerupuk."
    ]],
    ["Cara Membuat", [
      "1. Bersihkan kulit sapi atau kikil dari kotoran, sisa lemak, dan bulu yang masih menempel. Cuci menggunakan air mengalir hingga bersih.",
      "2. Rebus kulit hingga mulai lunak. Waktu perebusan menyesuaikan ketebalan dan kondisi bahan. Angkat, tiriskan, dan bersihkan kembali bila masih ada bagian yang perlu dibuang.",
      "3. Setelah cukup dingin untuk ditangani, potong kulit menjadi bentuk persegi atau persegi panjang dengan ukuran relatif seragam.",
      "4. Haluskan bawang putih, jahe, ketumbar, garam, dan gula. Masukkan kulit ke dalam panci, tambahkan bumbu serta air secukupnya, lalu rebus kembali hingga bumbu meresap.",
      "5. Susun potongan kulit di atas tampah atau rak pengering yang bersih. Jemur di bawah sinar matahari dan balik secara berkala hingga kering menyeluruh. Lama pengeringan bergantung pada cuaca, ukuran, dan ketebalan bahan.",
      "6. Goreng kulit kering dalam minyak bersuhu rendah hingga mulai mengembang. Angkat dan tiriskan.",
      "7. Panaskan minyak pada suhu lebih tinggi. Goreng kembali kerupuk setengah matang hingga mengembang sempurna dan renyah. Goreng sedikit demi sedikit agar suhu minyak tetap terjaga.",
      "8. Tiriskan minyak dan biarkan kerupuk dingin sepenuhnya sebelum disimpan. Masukkan ke wadah kedap udara agar kerenyahannya lebih terjaga.",
      "9. Sajikan sebagai camilan atau pelengkap hidangan. Bumbu tabur dapat ditambahkan sesuai selera setelah kerupuk dingin dan kering."
    ]],
    ["Catatan kebersihan dan keamanan pangan", [
      "Pembersihan bahan mentah perlu dilakukan secara higienis. Gunakan air bersih, peralatan yang terpisah dari bahan matang, dan pastikan kulit dimasak serta dikeringkan dengan benar. Jika bahan berasal dari pemasok, pastikan penanganan dan penyimpanannya memenuhi standar keamanan pangan."
    ]]
  ]
});
