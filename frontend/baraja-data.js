/* Baraja Minang: materi pembelajaran, kosakata pilihan, ungkapan, dan kuis.
   Kosakata disarikan dari Kamus Bahasa Indonesia-Minangkabau Edisi Revisi (2013).
   Materi sastra lisan dan adat disusun dari dokumen materi Minangkabau yang diberikan pengguna.
*/
window.BARAJA_DATA = (() => {
  const dictionary = [
    {word:"Ambo",type:"Kata ganti",sourceTerm:"Saya; aku",meaning:"Saya",aliases:["aden","denai","wakden"],quote:"Ambo pai ka pasa.",translation:"Saya pergi ke pasar.",note:"Ambo merupakan salah satu bentuk kata ganti orang pertama. Bentuk lain, seperti aden dan denai, digunakan dengan variasi wilayah dan situasi tutur."},
    {word:"Aden",type:"Kata ganti",sourceTerm:"Saya",meaning:"Saya",aliases:["ambo","den"],quote:"Aden mamiliah tingga di rumah.",translation:"Saya memilih tinggal di rumah.",note:"Bentuk kata ganti orang pertama yang tercatat dalam kamus. Pemakaiannya dapat berbeda menurut wilayah."},
    {word:"Kau",type:"Kata ganti",sourceTerm:"Kamu",meaning:"Kamu",aliases:["waang","ang"],quote:"Bara buah buku nan alah kau baco?",translation:"Berapa buku yang sudah kamu baca?",note:"Kau, waang, dan ang merupakan bentuk yang perlu dipilih dengan memperhatikan kedekatan dan kesantunan."},
    {word:"Awak",type:"Kata ganti",sourceTerm:"Kita",meaning:"Kita; diri atau orang yang berbicara, bergantung konteks",aliases:["kita"],quote:"Awak samo-samo baraja.",translation:"Kita belajar bersama.",note:"Contoh kalimat pembelajaran sederhana. Makna awak dapat bergantung pada konteks kalimat dan ragam tutur."},
    {word:"Inyo",type:"Kata ganti",sourceTerm:"Dia",meaning:"Dia",aliases:["ia"],quote:"Inyo ado di biliak tu.",translation:"Dia ada di kamar itu."},
    {word:"Apo",type:"Kata tanya",sourceTerm:"Apa",meaning:"Apa",aliases:["apa"],quote:"Apo ko?",translation:"Apa ini?"},
    {word:"Sia",type:"Kata tanya",sourceTerm:"Siapa",meaning:"Siapa",aliases:["siapo"],quote:"Sia nan mangacauan isi lamari ambo ko?",translation:"Siapa yang mengacaukan isi lemari saya ini?"},
    {word:"Bara",type:"Kata tanya",sourceTerm:"Berapa",meaning:"Berapa",aliases:["berapa"],quote:"Bara buah buku nan alah kau baco?",translation:"Berapa buku yang sudah kamu baca?"},
    {word:"Baa",type:"Kata tanya",sourceTerm:"Bagaimana",meaning:"Bagaimana",aliases:["bak mano"],quote:"Baa caro mambuek kue ko?",translation:"Bagaimana cara membuat kue ini?"},
    {word:"Dima",type:"Kata tanya",sourceTerm:"Di mana",meaning:"Di mana",aliases:["di mana"],quote:"Dima dapek kunci ko dek waang tadi?",translation:"Di mana kamu menemukan kunci ini tadi?"},
    {word:"Bilo",type:"Kata tanya",sourceTerm:"Kapan; apabila",meaning:"Kapan; apabila",aliases:["pabilo","apobilo"],quote:"Apobilo ujan alah baranti, ambo ka datang.",translation:"Apabila hujan sudah berhenti, saya akan datang."},
    {word:"Indak",type:"Kata ingkar",sourceTerm:"Tidak",meaning:"Tidak",aliases:["ndak"],quote:"Ambo indak ka kantua ari ko.",translation:"Saya tidak akan ke kantor hari ini."},
    {word:"Alun",type:"Kata keterangan",sourceTerm:"Belum",meaning:"Belum",aliases:["balun"],quote:"Ambo alun pernah pai ka Jakarta.",translation:"Saya belum pernah pergi ke Jakarta."},
    {word:"Ado",type:"Kata keterangan",sourceTerm:"Ada",meaning:"Ada; tersedia",aliases:["lai"],quote:"Inyo ado di biliak tu.",translation:"Dia ada di kamar itu."},
    {word:"Amuah",type:"Kata keterangan",sourceTerm:"Mau",meaning:"Mau; bersedia",aliases:["mau"],quote:"Inyo amuah datang.",translation:"Dia mau datang."},
    {word:"Buliah",type:"Kata keterangan",sourceTerm:"Boleh",meaning:"Boleh; diizinkan",aliases:["boleh"],quote:"Ang buliah masuak.",translation:"Kamu boleh masuk.",note:"Contoh kalimat pembelajaran sederhana, bukan kutipan langsung dari kamus."},
    {word:"Pai",type:"Kata kerja",sourceTerm:"Pergi",meaning:"Pergi",aliases:["pergi"],quote:"Inyo pai ka pasa.",translation:"Dia pergi ke pasar."},
    {word:"Tibo",type:"Kata kerja",sourceTerm:"Tiba; datang",meaning:"Tiba; sampai",aliases:["tiba","datang"],quote:"Inyo tibo di siko duo ari lai.",translation:"Dia tiba di sini dua hari lagi."},
    {word:"Pulang",type:"Kata kerja",sourceTerm:"Pulang; kembali",meaning:"Pulang; kembali",aliases:["baliak","kembali"],quote:"Inyo lun juo pulang lai do.",translation:"Dia belum juga pulang."},
    {word:"Makan",type:"Kata kerja",sourceTerm:"Makan",meaning:"Makan",aliases:[],quote:"Adiak sadang makan.",translation:"Adik sedang makan."},
    {word:"Minum",type:"Kata kerja",sourceTerm:"Minum",meaning:"Minum",aliases:["minun"],quote:"Anak tu sadang maagiah minum kuciangnyo.",translation:"Anak itu sedang memberi minum kucingnya."},
    {word:"Baraja",type:"Kata kerja",sourceTerm:"Belajar",meaning:"Belajar",aliases:["balatiah"],quote:"Aden arus rajin baraja supayo dapek juara kelaih.",translation:"Saya harus rajin belajar agar mendapat juara kelas."},
    {word:"Baco",type:"Kata kerja",sourceTerm:"Baca",meaning:"Baca; membaca",aliases:["mambaco"],quote:"Baco surek ko dahulu.",translation:"Baca surat ini dahulu."},
    {word:"Danga",type:"Kata kerja",sourceTerm:"Dengar",meaning:"Dengar; mendengar",aliases:["mandanga"],quote:"Ambo mandanga suaro urang manangih.",translation:"Saya mendengar suara orang menangis."},
    {word:"Bicaro",type:"Kata benda",sourceTerm:"Bicara",meaning:"Bicara; perkataan; pembicaraan",aliases:["kato","kecek","rundiang"],quote:"Caro mangeceknyo sopan bana.",translation:"Cara bicaranya sopan sekali."},
    {word:"Duduak",type:"Kata kerja",sourceTerm:"Duduk",meaning:"Duduk",aliases:[],quote:"Inyo alah baaliah duduak ka dakek ambo.",translation:"Dia sudah berpindah duduk ke dekat saya."},
    {word:"Lalok",type:"Kata kerja",sourceTerm:"Tidur",meaning:"Tidur",aliases:["tidua"],quote:"Inyo lalok di ateh kasua taba.",translation:"Dia tidur di atas kasur yang tebal."},
    {word:"Karajo",type:"Kata benda",sourceTerm:"Kerja; pekerjaan",meaning:"Kerja; pekerjaan",aliases:["bakarajo"],quote:"Karajonyo bamanuang se.",translation:"Pekerjaannya hanya termenung."},
    {word:"Sakola",type:"Kata benda",sourceTerm:"Sekolah",meaning:"Sekolah",aliases:[],quote:"Sakola dasar.",translation:"Sekolah dasar."},
    {word:"Rumah",type:"Kata benda",sourceTerm:"Rumah",meaning:"Rumah",aliases:[],quote:"Rumah ambo di kampuang.",translation:"Rumah saya berada di kampung.",note:"Contoh kalimat pembelajaran sederhana. Bentuk rumah sama atau sangat dekat dengan bahasa Indonesia."},
    {word:"Pasa",type:"Kata benda",sourceTerm:"Pasar",meaning:"Pasar; balai; tempat berniaga",aliases:["balai","pakan"],quote:"Inyo manjua ladonyo ka pakan rabaa.",translation:"Dia menjual cabainya ke pasar Rabu."},
    {word:"Aia",type:"Kata benda",sourceTerm:"Air",meaning:"Air",aliases:[],quote:"Batang aia ko maaiai sawah kami.",translation:"Sungai ini mengairi sawah kami."},
    {word:"Nasi",type:"Kata benda",sourceTerm:"Nasi",meaning:"Nasi",aliases:[],quote:"Amak sadang mamasak nasi di dapua.",translation:"Ibu sedang memasak nasi di dapur."},
    {word:"Lauak",type:"Kata benda",sourceTerm:"Ikan",meaning:"Ikan; lauk",aliases:["bada"],quote:"Lauak ko dimasak untuak makan malam.",translation:"Ikan ini dimasak untuk makan malam.",note:"Contoh kalimat pembelajaran sederhana. Lauak juga digunakan untuk menyebut lauk dalam konteks makanan."},
    {word:"Gadang",type:"Kata sifat",sourceTerm:"Besar",meaning:"Besar; luas; banyak, bergantung konteks",aliases:[],quote:"Kini anaknyo alah gadang.",translation:"Sekarang anaknya sudah besar."},
    {word:"Ketek",type:"Kata sifat",sourceTerm:"Kecil",meaning:"Kecil",aliases:["kaciak"],quote:"Baju ko ketek utk ukurannyo.",translation:"Baju ini kecil untuk ukurannya."},
    {word:"Elok",type:"Kata sifat",sourceTerm:"Baik",meaning:"Baik; bagus; patut",aliases:["baiak"],quote:"Inyo elok bana urangnyo.",translation:"Orangnya baik sekali."},
    {word:"Rancak",type:"Kata sifat",sourceTerm:"Bagus; cantik",meaning:"Bagus; cantik; elok; indah",aliases:["tacelak","manih"],quote:"Pakaian anaknyo rancak bana.",translation:"Pakaian anaknya bagus sekali."},
    {word:"Lamak",type:"Kata sifat",sourceTerm:"Enak",meaning:"Enak; lezat; nyaman, bergantung konteks",aliases:[],quote:"Gulai ko lamak rasonyo.",translation:"Gulai ini terasa enak."},
    {word:"Sakik",type:"Kata sifat",sourceTerm:"Sakit",meaning:"Sakit",aliases:[],quote:"Amak sakik kapalo.",translation:"Ibu sakit kepala."},
    {word:"Sadiah",type:"Kata sifat",sourceTerm:"Sedih",meaning:"Sedih; beriba hati",aliases:["ibo ati"],quote:"Sajak amaknyo maningga, inyo nampak baibo ati.",translation:"Sejak ibunya meninggal, ia tampak sedih."},
    {word:"Pagi",type:"Keterangan waktu",sourceTerm:"Pagi",meaning:"Pagi",aliases:[],quote:"Inyo lah jago sajak tadi pagi.",translation:"Dia sudah bangun sejak tadi pagi."},
    {word:"Malam",type:"Keterangan waktu",sourceTerm:"Malam",meaning:"Malam",aliases:["malam-malam"],quote:"Inyo datang ka rumah kawannyo malam-malam.",translation:"Dia datang ke rumah temannya pada malam hari."},
    {word:"Kini",type:"Keterangan waktu",sourceTerm:"Sekarang",meaning:"Sekarang; masa kini",aliases:["kini ko"],quote:"Kini ko urang lah banyak baraja sacaro daring.",translation:"Sekarang orang sudah banyak belajar secara daring.",note:"Contoh kalimat pembelajaran sederhana, bukan kutipan langsung dari kamus."},
    {word:"Kapatang",type:"Keterangan waktu",sourceTerm:"Kemarin",meaning:"Kemarin",aliases:[],quote:"Kaba tu taseba kapatang.",translation:"Berita itu tersebar kemarin."},
    {word:"Bisuak",type:"Keterangan waktu",sourceTerm:"Besok",meaning:"Besok",aliases:[],quote:"Kami ka baraja basamo bisuak.",translation:"Kami akan belajar bersama besok.",note:"Contoh kalimat pembelajaran sederhana, bukan kutipan langsung dari kamus."},
    {word:"Namo",type:"Kata benda",sourceTerm:"Nama",meaning:"Nama; sebutan",aliases:[],quote:"Namo anaknyo Siti Fatimah.",translation:"Nama anaknya Siti Fatimah."},
    {word:"Urang",type:"Kata benda",sourceTerm:"Orang",meaning:"Orang; manusia",aliases:[],quote:"Urang Minang punyo ragam dialek.",translation:"Orang Minang memiliki ragam dialek.",note:"Contoh kalimat merupakan contoh pembelajaran sederhana."},
    {word:"Kawan",type:"Kata benda",sourceTerm:"Teman",meaning:"Teman; sahabat",aliases:["kanti"],quote:"Kawan dakeknyo sajo nan datang ka rumahnyo.",translation:"Hanya teman dekatnya yang datang ke rumahnya."},
    {word:"Kaluarga",type:"Kata benda",sourceTerm:"Keluarga",meaning:"Keluarga; famili",aliases:["pamili"],quote:"Inyo mambao kaluarganyo maninggaan kampuang.",translation:"Dia membawa keluarganya meninggalkan kampung."},
    {word:"Dunsanak",type:"Kata benda",sourceTerm:"Saudara; kerabat",meaning:"Saudara; kerabat; sanak keluarga",aliases:["sanak sudaro"],quote:"Sado dunsanak datang ka rumah gadang.",translation:"Semua saudara datang ke rumah gadang.",note:"Contoh kalimat pembelajaran sederhana. Istilah kekerabatan dapat memiliki cakupan berbeda menurut konteks kaum dan nagari."},
    {word:"Uda",type:"Sapaan kekerabatan",sourceTerm:"Kakak laki-laki; laki-laki yang lebih tua",meaning:"Kakak laki-laki; sapaan hormat kepada laki-laki yang lebih tua",aliases:[],quote:"Uda alah pulang dari rantau.",translation:"Kakak laki-laki sudah pulang dari perantauan.",note:"Contoh kalimat pembelajaran sederhana. Sapaan sosial dan kekerabatan mengikuti hubungan serta kebiasaan setempat."},
    {word:"Uni",type:"Sapaan kekerabatan",sourceTerm:"Kakak perempuan; perempuan yang lebih tua",meaning:"Kakak perempuan; sapaan kepada perempuan yang lebih tua",aliases:[],quote:"Uni sadang mamasak di dapua.",translation:"Kakak perempuan sedang memasak di dapur.",note:"Contoh kalimat pembelajaran sederhana. Sapaan sosial dan kekerabatan mengikuti hubungan serta kebiasaan setempat."},
    {word:"Adiak",type:"Kata benda",sourceTerm:"Adik",meaning:"Adik; orang yang lebih muda",aliases:[],quote:"Adiak rajin mangarajoan tugas sakolahnyo.",translation:"Adik rajin mengerjakan tugas sekolahnya."},
    {word:"Amak",type:"Sapaan kekerabatan",sourceTerm:"Ibu",meaning:"Ibu; mama",aliases:["amai","mande","bundo","anduang"],quote:"Amak sadang maaduak teh.",translation:"Ibu sedang mengaduk teh.",note:"Kamus mencatat beberapa sebutan ibu. Pilihan kata dapat berbeda menurut keluarga, wilayah, dan hubungan sosial."},
    {word:"Apak",type:"Sapaan kekerabatan",sourceTerm:"Ayah",meaning:"Ayah; bapak",aliases:["ayah","apa","abak"],quote:"Apak sadang mambaka kayu.",translation:"Ayah sedang membakar kayu."},
    {word:"Ciek",type:"Numeralia",sourceTerm:"Satu",meaning:"Satu",aliases:[],quote:"Agiah ambo ciek.",translation:"Berikan saya satu."},
    {word:"Duo",type:"Numeralia",sourceTerm:"Dua",meaning:"Dua",aliases:[],quote:"Duo urang datang ka rumah.",translation:"Dua orang datang ke rumah.",note:"Contoh kalimat pembelajaran sederhana, bukan kutipan langsung dari kamus."},
    {word:"Tigo",type:"Numeralia",sourceTerm:"Tiga",meaning:"Tiga",aliases:[],quote:"Tigo urang anaknyo.",translation:"Anaknya tiga orang.",note:"Contoh kalimat pembelajaran sederhana, bukan kutipan langsung dari kamus."},
    {word:"Ampek",type:"Numeralia",sourceTerm:"Empat",meaning:"Empat",aliases:[],quote:"Susun kurisi ko ampek-ampek.",translation:"Susun kursi ini berempat-empat."},
    {word:"Limo",type:"Numeralia",sourceTerm:"Lima",meaning:"Lima",aliases:[],quote:"Juara I mandapek pitih limo juta.",translation:"Juara pertama mendapat uang lima juta."},
    {word:"Barek",type:"Kata sifat",sourceTerm:"Berat",meaning:"Berat",aliases:[],quote:"Indak talok dek ambo mambao baban barek.",translation:"Saya tidak sanggup membawa beban berat."},
    {word:"Kancang",type:"Kata sifat",sourceTerm:"Cepat",meaning:"Cepat; kencang",aliases:["lakeh","sugiro"],quote:"Oto tu bajalan kancang.",translation:"Mobil itu berjalan kencang."},
    {word:"Lambek",type:"Kata sifat",sourceTerm:"Lambat",meaning:"Lambat; pelan",aliases:["lambek-lambek"],quote:"Inyo bajalan lambek-lembek dek sakik.",translation:"Dia berjalan pelan karena sakit."},
    {word:"Mintak",type:"Kata kerja",sourceTerm:"Minta",meaning:"Minta; meminta",aliases:["mamintak"],quote:"Inyo mamintak ambo untuak manolongnyo.",translation:"Dia meminta saya untuk menolongnya."},
    {word:"Manjua",type:"Kata kerja",sourceTerm:"Menjual",meaning:"Menjual",aliases:["jua"],quote:"Inyo manjua bamacam-macam bungo.",translation:"Dia menjual bermacam-macam bunga."},
    {word:"Mambao",type:"Kata kerja",sourceTerm:"Membawa",meaning:"Membawa; mengangkut",aliases:["maangkuik"],quote:"Ambo mambao makanan ka tampek karajo.",translation:"Saya membawa makanan ke tempat kerja."},
    {word:"Tingga",type:"Kata kerja",sourceTerm:"Tinggal",meaning:"Tinggal; menetap; tersisa",aliases:["basiso"],quote:"Ambo alah lamo tingga di daerah iko.",translation:"Saya sudah lama tinggal di daerah ini."}
  ];

  const expressions = [
    {word:"Alam takambang jadi guru",type:"Falsafah",meaning:"Alam yang terbentang menjadi sumber pembelajaran. Manusia diajak mengamati, berpikir, dan mengambil hikmah dari pengalaman serta lingkungan.",quote:"Alam takambang jadi guru.",translation:"Belajar dari alam, pengalaman, dan kehidupan."},
    {word:"Adat basandi syarak, syarak basandi Kitabullah",type:"Falsafah adat",meaning:"Adat berlandaskan syariat, sedangkan syariat berlandaskan Kitabullah. Ungkapan ini menjelaskan hubungan adat dan agama dalam pandangan hidup Minangkabau.",quote:"Adat basandi syarak, syarak basandi Kitabullah.",translation:"Adat bersendikan syariat, syariat bersendikan Kitabullah."},
    {word:"Dima bumi dipijak, disinan langik dijunjuang",type:"Pepatah",meaning:"Seseorang perlu menghormati aturan, adat, dan kebiasaan tempat ia berada.",quote:"Dima bumi dipijak, disinan langik dijunjuang.",translation:"Di mana bumi dipijak, di situ langit dijunjung."},
    {word:"Barek samo dipikua, ringan samo dijinjiang",type:"Pepatah",meaning:"Pekerjaan dan tanggung jawab akan lebih baik dijalankan bersama. Ungkapan ini menekankan gotong royong dan solidaritas.",quote:"Barek samo dipikua, ringan samo dijinjiang.",translation:"Berat sama dipikul, ringan sama dijinjing."},
    {word:"Bajalan paliharo kaki, bakato paliharo lidah",type:"Petatah-petitih",meaning:"Manusia perlu berhati-hati dalam bertindak dan menjaga ucapan agar tidak merugikan atau menyakiti orang lain.",quote:"Bajalan paliharo kaki, bakato paliharo lidah.",translation:"Berjalan peliharalah kaki, berkata peliharalah lidah."},
    {word:"Kamanakan barajo ka mamak, mamak barajo ka mufakat",type:"Petatah-petitih",meaning:"Kemenakan menghormati bimbingan mamak, sedangkan mamak tetap bertanggung jawab pada keputusan musyawarah.",quote:"Kamanakan barajo ka mamak, mamak barajo ka mufakat.",translation:"Kemenakan mengikuti mamak, mamak berpedoman pada mufakat."},
    {word:"Mambangkik batang tarandam",type:"Ungkapan adat",meaning:"Mengangkat kembali kehormatan, nama baik, atau potensi yang lama terpendam.",quote:"Mambangkik batang tarandam.",translation:"Membangkitkan kembali sesuatu yang lama terpendam."},
    {word:"Nan kuriak kundi, nan sirah sago, nan baik budi, nan indah baso",type:"Petatah-petitih",meaning:"Budi pekerti dan tutur kata yang baik menjadi ukuran keindahan seseorang, bukan semata-mata penampilan.",quote:"Nan kuriak kundi, nan sirah sago, nan baik budi, nan indah baso.",translation:"Yang baik adalah budi, yang indah adalah bahasa."},
    {word:"Alu tataruang patah tigo, samuik tapijak indak mati",type:"Petatah-petitih",meaning:"Ketegasan dalam menegakkan kebenaran perlu disertai kebijaksanaan agar tidak mencederai pihak yang lemah.",quote:"Alu tataruang patah tigo, samuik tapijak indak mati.",translation:"Tegas, tetapi tetap bijaksana dan tidak menindas."},
    {word:"Ameh bukan perakpun bukan, budi saketek rang haragoi",type:"Petatah-petitih",meaning:"Budi baik memiliki nilai yang lebih berharga daripada kekayaan material.",quote:"Ameh bukan perakpun bukan, budi saketek rang haragoi.",translation:"Bukan emas atau perak, budi baiklah yang dihargai."},
    {word:"Duduak samo randah, tagak samo tinggi",type:"Pepatah",meaning:"Menjunjung kesetaraan, saling menghormati, dan tidak merendahkan orang lain.",quote:"Duduak samo randah, tagak samo tinggi.",translation:"Duduk sama rendah, berdiri sama tinggi."},
    {word:"Tagak penghulu mamagang adat, tagak nagari mamagang pusako",type:"Petatah-petitih",meaning:"Penghulu memikul amanah menjaga adat, sedangkan nagari bertanggung jawab memelihara pusaka dan warisan bersama.",quote:"Tagak penghulu mamagang adat, tagak nagari mamagang pusako.",translation:"Penghulu berdiri menjaga adat, nagari berdiri menjaga pusaka."},
    {word:"Rajo alim rajo disambah, rajo zalim rajo disanggah",type:"Pepatah",meaning:"Pemimpin dihormati ketika menjalankan amanah dengan adil. Kekuasaan yang zalim dapat dikritik dan ditolak.",quote:"Rajo alim rajo disambah, rajo zalim rajo disanggah.",translation:"Pemimpin adil dihormati, pemimpin zalim ditentang."},
    {word:"Biduak lalu, kiambang batauik",type:"Pepatah",meaning:"Perselisihan sebaiknya diselesaikan agar hubungan yang sempat renggang dapat dipulihkan.",quote:"Biduak lalu, kiambang batauik.",translation:"Perahu berlalu, kiambang kembali bertaut."}
  ];

  const lessons = [
    {id:"p1",level:"Pemula",number:"01",title:"Sapaan dan perkenalan",duration:"7 menit",desc:"Mengenali kata ganti diri, sapaan, dan ungkapan sederhana untuk memulai percakapan.",goal:"Peserta dapat memperkenalkan diri dan memahami beberapa bentuk kata ganti orang.",sections:[{heading:"Mengenal kata ganti diri",body:"Ambo dan aden dapat digunakan untuk menyebut diri sendiri. Bentuk yang dipilih dapat berbeda menurut wilayah dan kebiasaan tutur. Kau, waang, dan ang merupakan bentuk untuk menyapa lawan bicara dalam ragam yang lebih akrab, sehingga penggunaannya perlu memperhatikan hubungan sosial."},{heading:"Menyusun perkenalan sederhana",body:"Mulailah dengan menyebut diri, kemudian tambahkan informasi sederhana seperti asal atau kegiatan. Pola kalimat pada contoh merupakan model awal, bukan satu-satunya bentuk yang digunakan seluruh penutur Minangkabau."}],vocabulary:["Ambo / aden = saya","Kau / waang = kamu","Inyo = dia","Apo = apa","Kaba = kabar atau cerita"],examples:[{minang:"Ambo pai ka pasa.",indonesia:"Saya pergi ke pasar."},{minang:"Baa kaba?",indonesia:"Apa kabar?"}],exercise:"Pilih bentuk kata ganti yang sesuai dengan hubungan penutur dan lawan bicara. Hindari menggunakan sapaan akrab kepada orang yang belum dikenal tanpa mempertimbangkan kesantunan."},
    {id:"p2",level:"Pemula",number:"02",title:"Keluarga dan sapaan kekerabatan",duration:"8 menit",desc:"Mengenal sebutan keluarga yang sering muncul dalam kehidupan sehari-hari masyarakat Minangkabau.",goal:"Peserta dapat mengenali istilah kekerabatan dasar dan memahami bahwa sapaan juga menandai hubungan sosial.",sections:[{heading:"Kata untuk anggota keluarga",body:"Amak atau mande digunakan untuk menyebut ibu, sedangkan apak digunakan untuk ayah. Adiak berarti adik. Uda dan uni lazim digunakan sebagai sapaan kepada laki-laki atau perempuan yang lebih tua. Dunsanak merujuk pada saudara atau kerabat."},{heading:"Bahasa dan hubungan sosial",body:"Istilah kekerabatan tidak hanya menamai hubungan biologis. Dalam interaksi sehari-hari, sapaan dapat menunjukkan penghormatan, kedekatan, dan posisi seseorang dalam jaringan sosial. Kebiasaan pemakaiannya dapat berbeda antarnagari dan keluarga."}],vocabulary:["Amak / mande = ibu","Apak = ayah","Adiak = adik","Uda = kakak laki-laki atau sapaan kepada laki-laki yang lebih tua","Uni = kakak perempuan atau sapaan kepada perempuan yang lebih tua","Dunsanak = saudara atau kerabat"],examples:[{minang:"Amak sadang maaduak teh.",indonesia:"Ibu sedang mengaduk teh."},{minang:"Adiak rajin mangarajoan tugas sakolahnyo.",indonesia:"Adik rajin mengerjakan tugas sekolahnya."}],exercise:"Perhatikan siapa lawan bicara sebelum memilih sapaan. Satu istilah dapat berfungsi sebagai sebutan keluarga sekaligus sapaan sosial."},
    {id:"p3",level:"Pemula",number:"03",title:"Kata tanya dasar",duration:"8 menit",desc:"Berlatih menanyakan benda, orang, jumlah, tempat, dan cara dalam percakapan sederhana.",goal:"Peserta dapat mengenali kata tanya yang sering dipakai dan memahami fungsinya dalam kalimat.",sections:[{heading:"Kata tanya yang perlu diingat",body:"Apo berarti apa, sia berarti siapa, bara berarti berapa, dima berarti di mana, dan baa berarti bagaimana. Bilo dapat digunakan untuk menanyakan waktu atau dalam bentuk apabila, bergantung pada susunan kalimat."},{heading:"Membaca konteks pertanyaan",body:"Kata tanya membantu menentukan informasi yang dicari. Perhatikan apakah penutur menanyakan orang, jumlah, tempat, waktu, atau cara. Intonasi dan hubungan sosial juga ikut membentuk kesantunan pertanyaan."}],vocabulary:["Apo = apa","Sia = siapa","Bara = berapa","Dima = di mana","Baa = bagaimana","Bilo = kapan atau apabila"],examples:[{minang:"Bara buah buku nan alah kau baco?",indonesia:"Berapa buku yang sudah kamu baca?"},{minang:"Dima dapek kunci ko dek waang tadi?",indonesia:"Di mana kamu menemukan kunci ini tadi?"},{minang:"Baa caro mambuek kue ko?",indonesia:"Bagaimana cara membuat kue ini?"}],exercise:"Tentukan kata tanya berdasarkan jenis informasi yang ingin diperoleh. Jangan menukar kata tanya tempat dengan kata tanya jumlah."},
    {id:"p4",level:"Pemula",number:"04",title:"Angka, waktu, dan kosakata harian",duration:"9 menit",desc:"Mempelajari bilangan dasar, penanda waktu, dan kata yang dekat dengan kegiatan sehari-hari.",goal:"Peserta dapat memahami beberapa angka dan keterangan waktu dasar dalam bahasa Minangkabau.",sections:[{heading:"Bilangan dasar",body:"Ciek berarti satu, duo berarti dua, tigo berarti tiga, ampek berarti empat, dan limo berarti lima. Bilangan digunakan dalam menghitung benda, orang, maupun jumlah kegiatan."},{heading:"Keterangan waktu",body:"Pagi dan malam digunakan seperti dalam bahasa Indonesia. Kini berarti sekarang, kapatang berarti kemarin, dan bisuak berarti besok. Perhatikan konteks agar keterangan waktu tidak tertukar."}],vocabulary:["Ciek = satu","Duo = dua","Tigo = tiga","Ampek = empat","Limo = lima","Kini = sekarang","Kapatang = kemarin","Bisuak = besok"],examples:[{minang:"Agiah ambo ciek.",indonesia:"Berikan saya satu."},{minang:"Kaba tu taseba kapatang.",indonesia:"Berita itu tersebar kemarin."}],exercise:"Latih pengucapan angka satu sampai lima, kemudian gunakan satu angka dan satu keterangan waktu dalam kalimat sederhana."},
    {id:"m1",level:"Menengah",number:"05",title:"Menyusun kalimat sederhana",duration:"10 menit",desc:"Menghubungkan kata ganti, kata kerja, dan keterangan tempat untuk menyampaikan maksud.",goal:"Peserta dapat membaca dan menyusun kalimat sederhana dengan memperhatikan makna setiap unsur.",sections:[{heading:"Subjek dan tindakan",body:"Kalimat sederhana dapat dimulai dengan kata ganti, dilanjutkan kata kerja, kemudian keterangan tempat atau objek. Contohnya Ambo pai ka pasa. Susunan ini membantu pembelajar memahami hubungan antara pelaku dan tindakan."},{heading:"Keterangan dan konteks",body:"Ado, indak, dan alun dapat mengubah informasi yang disampaikan. Perhatikan perbedaan pernyataan keberadaan, penyangkalan, dan keadaan yang belum terjadi."}],vocabulary:["Pai = pergi","Ado = ada","Indak = tidak","Alun = belum","Ka = ke atau akan, bergantung konteks"],examples:[{minang:"Ambo pai ka pasa.",indonesia:"Saya pergi ke pasar."},{minang:"Inyo ado di biliak tu.",indonesia:"Dia ada di kamar itu."},{minang:"Ambo indak ka kantua ari ko.",indonesia:"Saya tidak akan ke kantor hari ini."}],exercise:"Susun kalimat dengan pola pelaku, tindakan, dan tempat. Setelah itu ubah kalimat positif menjadi kalimat negatif menggunakan indak."},
    {id:"m2",level:"Menengah",number:"06",title:"Kata kerja dan aktivitas harian",duration:"10 menit",desc:"Memahami kata kerja untuk belajar, membaca, mendengar, makan, minum, dan bekerja.",goal:"Peserta dapat mengenali kata kerja dasar dan memahami penggunaannya melalui contoh kegiatan.",sections:[{heading:"Kata kerja dalam kegiatan sehari-hari",body:"Baraja berarti belajar, baco berarti membaca, danga berarti mendengar, makan berarti makan, minum berarti minum, dan karajo berarti kerja. Bentuk turunan dapat berubah sesuai fungsi gramatikalnya."},{heading:"Mengamati bentuk turunan",body:"Kamus mencatat bentuk dasar dan bentuk turunan, misalnya danga dan mandanga, atau makan dan mamakan. Pembelajar sebaiknya memperhatikan bentuk yang muncul dalam kalimat, bukan hanya menghafal satu kata lepas."}],vocabulary:["Baraja = belajar","Baco = membaca","Danga = mendengar","Mandanga = mendengar","Makan = makan","Minum = minum","Karajo = kerja"],examples:[{minang:"Ambo mandanga suaro urang manangih.",indonesia:"Saya mendengar suara orang menangis."},{minang:"Amak sadang mamasak nasi di dapua.",indonesia:"Ibu sedang memasak nasi di dapur."}],exercise:"Pilih kata kerja yang tepat untuk menggambarkan kegiatan. Perhatikan pula bentuk dasar dan bentuk turunannya."},
    {id:"m3",level:"Menengah",number:"07",title:"Menyatakan penyangkalan dan keinginan",duration:"9 menit",desc:"Menggunakan indak, alun, amuah, dan buliah untuk memperjelas maksud percakapan.",goal:"Peserta dapat membedakan tidak, belum, mau, dan boleh dalam konteks sederhana.",sections:[{heading:"Empat kata penting",body:"Indak menyatakan tidak. Alun menyatakan belum. Amuah menyatakan mau atau bersedia. Buliah menyatakan boleh atau diizinkan. Keempatnya memiliki fungsi yang berbeda sehingga tidak dapat saling menggantikan."},{heading:"Membaca makna kalimat",body:"Perhatikan apakah kalimat menyatakan penolakan, sesuatu yang belum terjadi, kemauan, atau izin. Pemahaman konteks membantu pembelajar menghindari salah tafsir."}],vocabulary:["Indak = tidak","Alun = belum","Amuah = mau","Buliah = boleh"],examples:[{minang:"Ambo alun pernah pai ka Jakarta.",indonesia:"Saya belum pernah pergi ke Jakarta."},{minang:"Inyo amuah datang.",indonesia:"Dia mau datang."}],exercise:"Bedakan kalimat yang menyatakan penolakan dengan kalimat yang menyatakan sesuatu belum terjadi. Setelah itu buat satu contoh pernyataan izin."},
    {id:"m4",level:"Menengah",number:"08",title:"Kato Nan Ampek dan etika bertutur",duration:"12 menit",desc:"Mempelajari hubungan antara pilihan kata, usia, kedudukan sosial, dan konteks percakapan.",goal:"Peserta dapat menjelaskan empat pedoman bertutur dan memilih ragam tutur secara lebih peka.",sections:[{heading:"Empat pola bertutur",body:"Kato Mandaki digunakan oleh yang lebih muda kepada yang lebih tua. Kato Manurun digunakan oleh yang lebih tua kepada yang lebih muda. Kato Mandata digunakan dalam hubungan sebaya. Kato Malereng menggunakan bahasa berkias dalam relasi tertentu, termasuk kepada kerabat yang perlu dihormati."},{heading:"Bahasa sebagai tindakan sosial",body:"Kato Nan Ampek menunjukkan bahwa kecakapan berbahasa tidak hanya ditentukan oleh ketepatan kosakata. Penutur juga perlu membaca hubungan, situasi, dan kepantasan. Penggunaan yang tepat menandai penghormatan dan menjaga hubungan sosial."}],vocabulary:["Kato Mandaki = tutur kepada yang lebih tua","Kato Manurun = tutur kepada yang lebih muda","Kato Mandata = tutur dengan teman sebaya","Kato Malereng = tutur berkias dalam relasi tertentu"],examples:[{minang:"Bajalan paliharo kaki, bakato paliharo lidah.",indonesia:"Berjalan peliharalah kaki, berkata peliharalah lidah."},{minang:"Nan baik budi, nan indah baso.",indonesia:"Yang baik adalah budi, yang indah adalah bahasa."}],exercise:"Bayangkan berbicara kepada orang yang lebih tua, teman sebaya, dan anak yang lebih muda. Jelaskan mengapa pilihan tutur tidak selalu sama."},
    {id:"l1",level:"Lanjutan",number:"09",title:"Pepatah, petatah-petitih, dan mamangan",duration:"12 menit",desc:"Membaca ungkapan adat sebagai pengetahuan sosial yang disampaikan melalui bahasa kiasan.",goal:"Peserta dapat membedakan fungsi ungkapan dan menafsirkan makna sesuai konteks budaya.",sections:[{heading:"Mengenali bentuk ungkapan",body:"Mamangan merupakan ungkapan kiasan yang memuat anjuran, peringatan, atau pedoman perilaku. Petatah-petitih merupakan tuturan lisan yang sarat makna tersirat, nasihat, dan aturan tata krama sosial. Keduanya diwariskan melalui tradisi lisan dan praktik kehidupan masyarakat."},{heading:"Menafsirkan, bukan sekadar menerjemahkan",body:"Ungkapan adat sering memakai alam, benda, dan peristiwa sebagai perumpamaan. Karena itu, pemaknaannya perlu memperhatikan situasi sosial, nilai yang disampaikan, dan siapa yang menuturkannya."}],vocabulary:["Budi = budi pekerti","Baso = bahasa atau tutur","Mufakat = kesepakatan melalui musyawarah","Mambangkik batang tarandam = mengangkat kembali kehormatan atau potensi"],examples:[{minang:"Dima bumi dipijak, disinan langik dijunjuang.",indonesia:"Hormati adat dan aturan tempat seseorang berada."},{minang:"Kamanakan barajo ka mamak, mamak barajo ka mufakat.",indonesia:"Kemenakan menghormati bimbingan mamak, sedangkan mamak berpedoman pada mufakat."}],exercise:"Pilih satu pepatah, jelaskan makna kiasannya, lalu uraikan situasi sosial ketika ungkapan tersebut tepat digunakan."},
    {id:"l2",level:"Lanjutan",number:"10",title:"Pantun Minangkabau sebagai sastra lisan",duration:"12 menit",desc:"Memahami struktur sampiran dan isi serta fungsi pantun dalam nasihat, adat, dan pergaulan.",goal:"Peserta dapat mengidentifikasi struktur pantun dan menjelaskan fungsi sosialnya.",sections:[{heading:"Struktur pantun",body:"Pantun Minangkabau pada umumnya terdiri atas empat baris. Dua baris pertama merupakan sampiran, sedangkan dua baris terakhir merupakan isi. Pola rima yang lazim digunakan adalah a-b-a-b. Setiap baris umumnya memiliki sekitar delapan sampai dua belas suku kata, meskipun praktik lisan dapat memperlihatkan variasi."},{heading:"Fungsi dalam kehidupan",body:"Pantun dapat menjadi hiburan, nasihat, sindiran halus, pengantar percakapan, dan bagian dari upacara adat. Bahasa kiasan membuat pesan dapat disampaikan secara santun sekaligus mudah diingat."}],vocabulary:["Sampiran = dua baris awal pantun","Isi = dua baris yang menyampaikan pesan utama","Rima = persamaan bunyi pada akhir baris","Kiasan = penyampaian makna secara tidak langsung"],examples:[{minang:"Pantun adat dapat memuat nasihat, budi pekerti, agama, dan hubungan kekerabatan.",indonesia:"Isi pantun mengikuti tujuan dan konteks penyampaiannya."}],exercise:"Tandai baris sampiran dan isi pada sebuah pantun Minangkabau. Periksa pula pola bunyi akhir dan amanat yang disampaikan."},
    {id:"l3",level:"Lanjutan",number:"11",title:"Pasambahan dan bahasa penghormatan",duration:"14 menit",desc:"Mengenali tuturan adat yang dialogis, santun, dan berstruktur dalam pertemuan masyarakat.",goal:"Peserta dapat menjelaskan pihak yang terlibat dan tahapan umum pasambahan.",sections:[{heading:"Si pangka dan si alek",body:"Pasambahan merupakan tuturan adat berbentuk dialog berbalas antara pihak tuan rumah atau si pangka dan pihak tamu atau si alek. Tuturan disampaikan secara santun, sering menggunakan kiasan, petatah-petitih, dan pantun."},{heading:"Tahapan umum",body:"Susunan dapat berbeda menurut jenis acara, tetapi umumnya meliputi pembukaan dan permohonan maaf, penyampaian maksud, tanggapan atau pengalihan tuturan, lalu kesepakatan dan penutup. Pasambahan bukan pidato satu arah, melainkan ruang komunikasi dan musyawarah."}],vocabulary:["Si pangka = pihak tuan rumah","Si alek = pihak tamu","Sambah = tuturan penghormatan","Mupakat = kesepakatan melalui musyawarah","Janang = pihak yang membantu mengatur jalannya acara atau tuturan"],examples:[{minang:"Pasambahan makan atau minum digunakan untuk mengatur tata cara menjamu dan mempersilakan tamu.",indonesia:"Tuturan penghormatan menjadi bagian dari tata krama perjamuan."}],exercise:"Susun kembali empat tahapan umum pasambahan. Jelaskan mengapa tanggapan pihak lain menjadi unsur penting dalam proses tersebut."},
    {id:"l4",level:"Lanjutan",number:"12",title:"Dialek, konteks, dan adat salingka nagari",duration:"12 menit",desc:"Memahami bahwa bahasa Minangkabau hidup dalam variasi wilayah, relasi sosial, dan praktik budaya.",goal:"Peserta dapat menghindari anggapan bahwa satu bentuk bahasa berlaku sama di seluruh nagari.",sections:[{heading:"Bahasa yang beragam",body:"Kosakata, pelafalan, dan pilihan sapaan dapat berbeda menurut nagari, keluarga, dan konteks. Kamus menjadi rujukan awal, tetapi tidak menggantikan pengetahuan penutur lokal tentang penggunaan sehari-hari."},{heading:"Adat salingka nagari",body:"Ungkapan lain lubuak lain ikannyo, lain padang lain bilalangnyo mengingatkan bahwa setiap nagari dapat memiliki kebiasaan dan aturan turunannya. Pembelajar perlu bertanya, mendengar, dan memeriksa konteks sebelum menganggap suatu bentuk sebagai aturan universal."}],vocabulary:["Nagari = kesatuan masyarakat adat dan wilayah setempat","Dialek = variasi bahasa berdasarkan wilayah atau kelompok penutur","Konteks tutur = situasi dan hubungan sosial ketika bahasa digunakan"],examples:[{minang:"Lain lubuak lain ikannyo, lain padang lain bilalangnyo.",indonesia:"Setiap tempat memiliki kebiasaan dan ciri tersendiri."}],exercise:"Bandingkan dua bentuk kata atau sapaan yang pernah kamu dengar. Catat asal informasi dan jangan menyimpulkan bahwa satu bentuk mewakili seluruh Minangkabau."}
  ];

  lessons.push(...[
  {
    "id": "p5",
    "level": "Pemula",
    "number": "05",
    "title": "Rumah dan lingkungan sekitar",
    "duration": "8 menit",
    "desc": "Mengenali kata untuk rumah, pasar, air, makanan, dan hubungan dengan keluarga.",
    "goal": "Peserta dapat mengenali beberapa kata benda yang dekat dengan lingkungan sehari-hari dan memahami penggunaannya dalam kalimat.",
    "sections": [
      {
        "heading": "Kata benda dalam kehidupan sehari-hari",
        "body": "Rumah berarti rumah, pasa berarti pasar, balai, atau tempat berniaga, aia berarti air, dan nasi berarti nasi. Dunsanak merujuk pada saudara atau kerabat. Kata-kata tersebut membantu pembelajar memahami percakapan tentang rumah, kebutuhan, dan hubungan keluarga."
      },
      {
        "heading": "Membaca kata melalui kalimat",
        "body": "Kamus memberikan contoh penggunaan kata dalam kalimat, misalnya Rumah ambo di kampuang. Contoh lain menyebut dunsanak yang datang ke rumah gadang. Kalimat memberi konteks sehingga arti kata tidak dipelajari secara terpisah."
      }
    ],
    "vocabulary": [
      "Rumah = rumah",
      "Pasa = pasar, balai, atau tempat berniaga",
      "Aia = air",
      "Nasi = nasi",
      "Dunsanak = saudara atau kerabat"
    ],
    "examples": [
      {
        "minang": "Rumah ambo di kampuang.",
        "indonesia": "Rumah saya berada di kampung."
      },
      {
        "minang": "Batang aia ko maaiai sawah kami.",
        "indonesia": "Sungai ini mengairi sawah kami."
      }
    ],
    "exercise": "Pilih tiga kata benda dari materi ini. Gunakan masing-masing dalam kalimat sederhana dan jelaskan konteks benda atau tempat yang dimaksud."
  },
  {
    "id": "p6",
    "level": "Pemula",
    "number": "06",
    "title": "Mendeskripsikan ukuran dan keadaan",
    "duration": "8 menit",
    "desc": "Menggunakan kata sifat untuk menjelaskan ukuran, penampilan, rasa, dan keadaan.",
    "goal": "Peserta dapat mengenali kata sifat dasar dan menghubungkannya dengan benda atau keadaan yang dijelaskan.",
    "sections": [
      {
        "heading": "Kata sifat untuk menggambarkan benda",
        "body": "Gadang berarti besar, luas, atau banyak bergantung konteks, sedangkan ketek berarti kecil. Rancak dapat berarti bagus, cantik, elok, atau indah. Kata sifat tersebut membantu penutur memberikan keterangan yang lebih jelas."
      },
      {
        "heading": "Memperhatikan konteks makna",
        "body": "Lamak dapat berarti enak atau lezat ketika digunakan untuk menjelaskan rasa makanan. Sakik berarti sakit. Perhatikan kata yang diterangkan agar makna yang dipilih sesuai dengan konteks kalimat."
      }
    ],
    "vocabulary": [
      "Gadang = besar, luas, atau banyak menurut konteks",
      "Ketek = kecil",
      "Rancak = bagus, cantik, elok, atau indah",
      "Lamak = enak, lezat, atau nyaman menurut konteks",
      "Sakik = sakit"
    ],
    "examples": [
      {
        "minang": "Pakaian anaknyo rancak bana.",
        "indonesia": "Pakaian anaknya bagus sekali."
      },
      {
        "minang": "Gulai ko lamak rasonyo.",
        "indonesia": "Gulai ini terasa enak."
      }
    ],
    "exercise": "Pilih kata sifat yang tepat untuk menggambarkan ukuran sebuah benda, penampilan pakaian, dan rasa makanan. Jelaskan alasan pemilihan berdasarkan konteks."
  },
  {
    "id": "p7",
    "level": "Pemula",
    "number": "07",
    "title": "Makanan dan rasa dalam percakapan",
    "duration": "8 menit",
    "desc": "Mengenali kata yang digunakan ketika berbicara tentang makanan, minuman, dan rasa.",
    "goal": "Peserta dapat memahami kosakata sederhana yang berkaitan dengan kegiatan makan dan penilaian rasa.",
    "sections": [
      {
        "heading": "Kosakata tentang makanan dan minuman",
        "body": "Makan dan minum digunakan untuk menyebut kegiatan mengonsumsi makanan dan minuman. Nasi berarti nasi, sedangkan lamak dapat digunakan untuk menyatakan rasa yang enak atau lezat. Kata-kata ini muncul dalam percakapan sehari-hari."
      },
      {
        "heading": "Menghubungkan rasa dengan konteks",
        "body": "Dalam contoh Gulai ko lamak rasonyo, kata lamak menjelaskan rasa gulai. Makna kata sifat perlu dibaca bersama benda atau keadaan yang diterangkannya agar tidak salah dipahami."
      }
    ],
    "vocabulary": [
      "Makan = makan",
      "Minum = minum",
      "Nasi = nasi",
      "Lamak = enak atau lezat dalam konteks rasa",
      "Dapua = bentuk yang muncul dalam contoh kamus untuk dapur"
    ],
    "examples": [
      {
        "minang": "Gulai ko lamak rasonyo.",
        "indonesia": "Gulai ini terasa enak."
      },
      {
        "minang": "Amak sadang mamasak nasi di dapua.",
        "indonesia": "Ibu sedang memasak nasi di dapur."
      }
    ],
    "exercise": "Buat satu percakapan singkat tentang makanan. Gunakan kata makan atau minum, lalu tambahkan satu kata yang menjelaskan rasa."
  },
  {
    "id": "p8",
    "level": "Pemula",
    "number": "08",
    "title": "Kegiatan sehari-hari",
    "duration": "9 menit",
    "desc": "Memahami kata kerja yang digunakan untuk menyebut kegiatan pergi, tiba, pulang, belajar, dan bekerja.",
    "goal": "Peserta dapat mengenali kata kerja dasar dan menggunakannya untuk menceritakan kegiatan sederhana.",
    "sections": [
      {
        "heading": "Kata kerja yang sering dijumpai",
        "body": "Pai berarti pergi, tibo berarti tiba atau sampai, pulang berarti pulang atau kembali, baraja berarti belajar, dan karajo berarti kerja atau pekerjaan. Kata kerja membantu menjelaskan tindakan yang dilakukan seseorang."
      },
      {
        "heading": "Menyebutkan tindakan dalam kalimat",
        "body": "Contoh Ambo pai ka pasa menunjukkan pelaku dan tindakan. Contoh Amak sadang mamasak nasi di dapua menunjukkan kegiatan yang sedang berlangsung. Pembelajar dapat memperhatikan siapa yang melakukan tindakan dan apa kegiatannya."
      }
    ],
    "vocabulary": [
      "Pai = pergi",
      "Tibo = tiba atau sampai",
      "Pulang = pulang atau kembali",
      "Baraja = belajar",
      "Karajo = kerja atau pekerjaan"
    ],
    "examples": [
      {
        "minang": "Ambo pai ka pasa.",
        "indonesia": "Saya pergi ke pasar."
      },
      {
        "minang": "Amak sadang mamasak nasi di dapua.",
        "indonesia": "Ibu sedang memasak nasi di dapur."
      }
    ],
    "exercise": "Tuliskan tiga kegiatan harian secara berurutan. Gunakan kata kerja dari materi ini dan sebutkan siapa yang melakukan setiap kegiatan."
  },
  {
    "id": "p9",
    "level": "Pemula",
    "number": "09",
    "title": "Menyebutkan waktu dan urutan kegiatan",
    "duration": "8 menit",
    "desc": "Mengenali kata yang membantu menjelaskan kapan suatu kegiatan berlangsung.",
    "goal": "Peserta dapat membedakan keterangan waktu sekarang, kemarin, dan besok dalam kalimat sederhana.",
    "sections": [
      {
        "heading": "Tiga keterangan waktu",
        "body": "Kini berarti sekarang, kapatang berarti kemarin, dan bisuak berarti besok. Ketiganya membantu penutur menempatkan kegiatan dalam urutan waktu. Bilo juga dapat digunakan untuk menanyakan waktu atau bermakna apabila, sesuai susunan kalimat."
      },
      {
        "heading": "Membaca waktu melalui kalimat",
        "body": "Contoh Kaba tu taseba kapatang berarti berita itu tersebar kemarin. Contoh Kami ka baraja basamo bisuak menunjukkan kegiatan yang direncanakan untuk besok. Perhatikan penanda waktu agar urutan peristiwa tidak tertukar."
      }
    ],
    "vocabulary": [
      "Kini = sekarang atau masa kini",
      "Kapatang = kemarin",
      "Bisuak = besok",
      "Bilo = kapan atau apabila, bergantung konteks"
    ],
    "examples": [
      {
        "minang": "Kaba tu taseba kapatang.",
        "indonesia": "Berita itu tersebar kemarin."
      },
      {
        "minang": "Kami ka baraja basamo bisuak.",
        "indonesia": "Kami akan belajar bersama besok."
      }
    ],
    "exercise": "Susun tiga kegiatan menggunakan penanda kini, kapatang, dan bisuak. Pastikan setiap kata ditempatkan sesuai waktu yang dimaksud."
  },
  {
    "id": "p10",
    "level": "Pemula",
    "number": "10",
    "title": "Percakapan singkat sehari-hari",
    "duration": "9 menit",
    "desc": "Menggabungkan sapaan, kata tanya, kata ganti, dan kata kerja dalam percakapan sederhana.",
    "goal": "Peserta dapat memahami alur percakapan pendek dan mengenali fungsi kosakata di dalamnya.",
    "sections": [
      {
        "heading": "Memulai percakapan",
        "body": "Baa kaba? merupakan pertanyaan tentang kabar. Ambo, aden, atau inyo dapat digunakan sesuai siapa yang sedang dibicarakan. Pemilihan sapaan tetap perlu memperhatikan hubungan antara penutur dan lawan bicara."
      },
      {
        "heading": "Menanyakan dan memberikan informasi",
        "body": "Apo, sia, bara, dima, dan baa menanyakan jenis informasi yang berbeda. Setelah memahami pertanyaan, jawaban dapat disusun dengan kosakata yang sudah dipelajari, misalnya menyebut kegiatan atau tempat."
      }
    ],
    "vocabulary": [
      "Baa kaba? = Apa kabar?",
      "Ambo = saya",
      "Inyo = dia",
      "Apo = apa",
      "Sia = siapa",
      "Dima = di mana"
    ],
    "examples": [
      {
        "minang": "Baa kaba?",
        "indonesia": "Apa kabar?"
      },
      {
        "minang": "Ambo pai ka pasa.",
        "indonesia": "Saya pergi ke pasar."
      }
    ],
    "exercise": "Susun percakapan empat giliran antara dua orang. Awali dengan sapaan, lanjutkan dengan satu pertanyaan, lalu berikan jawaban yang memuat kata ganti dan kegiatan."
  },
  {
    "id": "m5",
    "level": "Menengah",
    "number": "05",
    "title": "Mengenali kata dasar dan bentuk turunan",
    "duration": "9 menit",
    "desc": "Membaca hubungan antara bentuk dasar dan bentuk yang digunakan dalam kalimat.",
    "goal": "Peserta dapat mengenali bentuk kata dalam contoh dan tidak menganggap semua bentuk memiliki fungsi yang persis sama.",
    "sections": [
      {
        "heading": "Bentuk kata dalam kamus",
        "body": "Kamus mencatat bentuk dasar dan bentuk turunan. Danga berarti dengar atau mendengar, sedangkan mandanga muncul dalam contoh kalimat sebagai bentuk yang digunakan untuk menyatakan kegiatan mendengar. Bentuk turunan perlu dibaca sesuai konteks kalimat."
      },
      {
        "heading": "Mengamati penggunaan",
        "body": "Contoh Ambo mandanga suaro urang manangih berarti saya mendengar suara orang menangis. Perhatikan bentuk kata yang digunakan dalam contoh, bukan hanya padanan lema secara terpisah."
      }
    ],
    "vocabulary": [
      "Danga = dengar atau mendengar",
      "Mandanga = mendengar dalam contoh penggunaan",
      "Baco = baca atau membaca",
      "Makan = makan"
    ],
    "examples": [
      {
        "minang": "Ambo mandanga suaro urang manangih.",
        "indonesia": "Saya mendengar suara orang menangis."
      },
      {
        "minang": "Baco surek ko dahulu.",
        "indonesia": "Baca surat ini dahulu."
      }
    ],
    "exercise": "Bandingkan kata dasar dan bentuk yang muncul dalam kalimat. Jelaskan informasi apa yang dapat diperoleh dari contoh penggunaan selain arti lema."
  },
  {
    "id": "m6",
    "level": "Menengah",
    "number": "06",
    "title": "Menyusun cerita berdasarkan waktu",
    "duration": "9 menit",
    "desc": "Menghubungkan penanda waktu dengan kegiatan agar informasi tersusun secara runtut.",
    "goal": "Peserta dapat menyusun urutan kegiatan menggunakan keterangan waktu yang sesuai.",
    "sections": [
      {
        "heading": "Menghubungkan peristiwa dan waktu",
        "body": "Kini menunjuk waktu sekarang, kapatang menunjuk kemarin, dan bisuak menunjuk besok. Ketiganya dapat dipakai untuk membedakan peristiwa yang sudah berlangsung, sedang dibicarakan, atau direncanakan."
      },
      {
        "heading": "Membangun urutan cerita",
        "body": "Dalam cerita pendek, penanda waktu membantu pembaca memahami urutan kejadian. Gunakan kata kerja yang telah dipelajari, lalu tempatkan keterangan waktu pada bagian kalimat yang membuat maksudnya jelas."
      }
    ],
    "vocabulary": [
      "Kini = sekarang",
      "Kapatang = kemarin",
      "Bisuak = besok",
      "Pai = pergi",
      "Tibo = tiba atau sampai",
      "Baraja = belajar"
    ],
    "examples": [
      {
        "minang": "Kaba tu taseba kapatang.",
        "indonesia": "Berita itu tersebar kemarin."
      },
      {
        "minang": "Kami ka baraja basamo bisuak.",
        "indonesia": "Kami akan belajar bersama besok."
      }
    ],
    "exercise": "Tuliskan tiga kalimat yang menggambarkan kegiatan kemarin, sekarang, dan besok. Periksa kembali apakah keterangan waktu sesuai dengan tindakan yang diceritakan."
  },
  {
    "id": "m7",
    "level": "Menengah",
    "number": "07",
    "title": "Menyatakan tempat dan arah",
    "duration": "9 menit",
    "desc": "Membedakan keterangan tempat dan arah melalui konteks kalimat.",
    "goal": "Peserta dapat mengenali fungsi keterangan tempat dan arah dalam kalimat sederhana.",
    "sections": [
      {
        "heading": "Membaca tempat dan tujuan",
        "body": "Pada contoh Ambo pai ka pasa, frasa ka pasa menunjukkan tujuan atau arah pergi ke pasar. Pada contoh Inyo ado di biliak tu, frasa di biliak tu menunjukkan lokasi keberadaan seseorang."
      },
      {
        "heading": "Memahami fungsi berdasarkan kalimat",
        "body": "Kata yang sama dapat memiliki fungsi berbeda menurut susunan kalimat. Ka dapat menunjukkan arah ke suatu tempat atau berfungsi sebagai penanda akan dalam konteks tertentu. Karena itu, pembelajar perlu membaca keseluruhan kalimat."
      }
    ],
    "vocabulary": [
      "Ka pasa = ke pasar dalam contoh tujuan perjalanan",
      "Di biliak tu = di kamar itu",
      "Pai = pergi",
      "Ado = ada atau berada"
    ],
    "examples": [
      {
        "minang": "Ambo pai ka pasa.",
        "indonesia": "Saya pergi ke pasar."
      },
      {
        "minang": "Inyo ado di biliak tu.",
        "indonesia": "Dia ada di kamar itu."
      }
    ],
    "exercise": "Bandingkan dua contoh kalimat. Tandai bagian yang menunjukkan tujuan perjalanan dan bagian yang menunjukkan lokasi keberadaan."
  },
  {
    "id": "m8",
    "level": "Menengah",
    "number": "08",
    "title": "Menafsirkan makna berdasarkan konteks",
    "duration": "10 menit",
    "desc": "Memahami bahwa satu kata dapat memiliki cakupan makna yang perlu dibaca sesuai kalimat.",
    "goal": "Peserta dapat menjelaskan alasan pemilihan makna kata dengan merujuk pada konteks penggunaannya.",
    "sections": [
      {
        "heading": "Makna yang bergantung pada konteks",
        "body": "Gadang dapat berarti besar, luas, atau banyak. Lamak dapat berarti enak, lezat, atau nyaman. Awak juga dapat merujuk pada kita, diri, atau orang yang berbicara, bergantung pada konteks. Padanan tidak selalu dapat dipilih tanpa membaca kalimat."
      },
      {
        "heading": "Menghindari terjemahan mekanis",
        "body": "Penerjemahan kata demi kata dapat mengabaikan maksud penutur. Perhatikan kata yang mendampingi, situasi, dan topik pembicaraan sebelum menetapkan padanan yang paling sesuai."
      }
    ],
    "vocabulary": [
      "Gadang = besar, luas, atau banyak menurut konteks",
      "Lamak = enak, lezat, atau nyaman menurut konteks",
      "Awak = kita atau diri/orang yang berbicara menurut konteks",
      "Rancak = bagus, cantik, elok, atau indah"
    ],
    "examples": [
      {
        "minang": "Kini anaknyo alah gadang.",
        "indonesia": "Sekarang anaknya sudah besar."
      },
      {
        "minang": "Gulai ko lamak rasonyo.",
        "indonesia": "Gulai ini terasa enak."
      }
    ],
    "exercise": "Pilih dua kata yang memiliki lebih dari satu cakupan makna. Buat penjelasan singkat tentang bagaimana konteks membantu menentukan padanannya."
  },
  {
    "id": "m9",
    "level": "Menengah",
    "number": "09",
    "title": "Mengembangkan pertanyaan dan jawaban",
    "duration": "9 menit",
    "desc": "Menggunakan kata tanya untuk memperoleh informasi yang lebih tepat dalam percakapan.",
    "goal": "Peserta dapat memilih kata tanya berdasarkan jenis informasi yang ingin diketahui dan menyusun jawaban yang relevan.",
    "sections": [
      {
        "heading": "Memilih kata tanya",
        "body": "Apo menanyakan benda atau hal, sia menanyakan orang, bara menanyakan jumlah, dima menanyakan tempat, baa menanyakan cara atau keadaan, dan bilo menanyakan waktu. Pemilihan kata tanya menentukan informasi yang diharapkan dari lawan bicara."
      },
      {
        "heading": "Menyusun jawaban yang relevan",
        "body": "Jawaban perlu sesuai dengan fokus pertanyaan. Pertanyaan tentang tempat dijawab dengan keterangan tempat, sedangkan pertanyaan tentang jumlah dijawab dengan bilangan. Hubungan sosial tetap diperhatikan ketika memilih sapaan."
      }
    ],
    "vocabulary": [
      "Apo = apa",
      "Sia = siapa",
      "Bara = berapa",
      "Dima = di mana",
      "Baa = bagaimana",
      "Bilo = kapan atau apabila"
    ],
    "examples": [
      {
        "minang": "Bara buah buku nan alah kau baco?",
        "indonesia": "Berapa buku yang sudah kamu baca?"
      },
      {
        "minang": "Baa caro mambuek kue ko?",
        "indonesia": "Bagaimana cara membuat kue ini?"
      }
    ],
    "exercise": "Buat empat pertanyaan dengan fokus informasi berbeda. Untuk setiap pertanyaan, tuliskan jawaban yang sesuai dengan jenis informasi yang diminta."
  },
  {
    "id": "m10",
    "level": "Menengah",
    "number": "10",
    "title": "Membangun dialog yang santun",
    "duration": "10 menit",
    "desc": "Menerapkan pilihan sapaan dan bentuk tutur sesuai hubungan sosial dalam percakapan.",
    "goal": "Peserta dapat menilai kesesuaian sapaan dan bentuk tutur berdasarkan usia, kedekatan, dan situasi komunikasi.",
    "sections": [
      {
        "heading": "Bahasa menandai hubungan",
        "body": "Sapaan seperti uda dan uni dapat digunakan untuk menghormati orang yang lebih tua. Bentuk kau, waang, atau ang lebih akrab dan perlu digunakan dengan mempertimbangkan hubungan penutur serta lawan bicara."
      },
      {
        "heading": "Menyusun dialog dengan kepantasan",
        "body": "Kato Nan Ampek mengingatkan bahwa tutur kepada orang yang lebih tua, lebih muda, teman sebaya, atau kerabat tertentu tidak selalu sama. Dialog yang baik tidak hanya benar secara kosakata, tetapi juga sesuai dengan hubungan sosial."
      }
    ],
    "vocabulary": [
      "Uda = kakak laki-laki atau sapaan kepada laki-laki yang lebih tua",
      "Uni = kakak perempuan atau sapaan kepada perempuan yang lebih tua",
      "Kato Mandaki = tutur yang lebih muda kepada yang lebih tua",
      "Kato Manurun = tutur yang lebih tua kepada yang lebih muda",
      "Kato Mandata = tutur dengan teman sebaya",
      "Kato Malereng = tutur berkias dalam relasi tertentu"
    ],
    "examples": [
      {
        "minang": "Bajalan paliharo kaki, bakato paliharo lidah.",
        "indonesia": "Berjalan peliharalah kaki, berkata peliharalah lidah."
      }
    ],
    "exercise": "Buat dua dialog pendek dengan lawan bicara berbeda. Jelaskan mengapa sapaan dan bentuk tutur yang digunakan perlu disesuaikan."
  },
  {
    "id": "l5",
    "level": "Lanjutan",
    "number": "05",
    "title": "Menafsirkan pepatah tentang kebersamaan",
    "duration": "10 menit",
    "desc": "Menganalisis nilai gotong royong, kesetaraan, dan solidaritas dalam pepatah Minangkabau.",
    "goal": "Peserta dapat menafsirkan makna kiasan dan menghubungkannya dengan situasi sosial secara argumentatif.",
    "sections": [
      {
        "heading": "Kerja bersama sebagai nilai sosial",
        "body": "Ungkapan Barek samo dipikua, ringan samo dijinjiang menekankan pembagian tanggung jawab dan solidaritas. Pesan tersebut tidak hanya berbicara tentang pekerjaan fisik, tetapi juga tentang kesediaan menanggung beban bersama."
      },
      {
        "heading": "Kesetaraan dalam hubungan sosial",
        "body": "Duduak samo randah, tagak samo tinggi mengingatkan pentingnya saling menghormati dan tidak merendahkan orang lain. Makna pepatah perlu dibaca sebagai pedoman relasi sosial, bukan semata-mata gambaran posisi tubuh."
      }
    ],
    "vocabulary": [
      "Barek samo dipikua, ringan samo dijinjiang = tanggung jawab dijalankan bersama",
      "Duduak samo randah, tagak samo tinggi = kesetaraan dan saling menghormati",
      "Mufakat = kesepakatan melalui musyawarah"
    ],
    "examples": [
      {
        "minang": "Barek samo dipikua, ringan samo dijinjiang.",
        "indonesia": "Berat sama dipikul, ringan sama dijinjing."
      },
      {
        "minang": "Duduak samo randah, tagak samo tinggi.",
        "indonesia": "Duduk sama rendah, berdiri sama tinggi."
      }
    ],
    "exercise": "Pilih satu persoalan kerja bersama di lingkungan masyarakat. Jelaskan bagaimana salah satu pepatah tersebut dapat digunakan sebagai pedoman penyelesaian."
  },
  {
    "id": "l6",
    "level": "Lanjutan",
    "number": "06",
    "title": "Membaca amanah dan kepemimpinan adat",
    "duration": "10 menit",
    "desc": "Menganalisis hubungan kepemimpinan, tanggung jawab, dan legitimasi dalam petatah-petitih.",
    "goal": "Peserta dapat menguraikan pesan tentang amanah pemimpin dan tanggung jawab terhadap adat serta nagari.",
    "sections": [
      {
        "heading": "Kepemimpinan dan keadilan",
        "body": "Rajo alim rajo disambah, rajo zalim rajo disanggah menempatkan keadilan sebagai dasar penghormatan kepada pemimpin. Penghormatan tidak dilepaskan dari tanggung jawab moral dalam menjalankan amanah."
      },
      {
        "heading": "Penghulu dan tanggung jawab nagari",
        "body": "Tagak penghulu mamagang adat, tagak nagari mamagang pusako menggambarkan tanggung jawab penghulu dalam menjaga adat serta tanggung jawab nagari dalam memelihara pusaka dan warisan bersama."
      }
    ],
    "vocabulary": [
      "Rajo alim rajo disambah, rajo zalim rajo disanggah = pemimpin adil dihormati, pemimpin zalim ditentang",
      "Penghulu = pemangku amanah adat",
      "Pusako = warisan atau pusaka"
    ],
    "examples": [
      {
        "minang": "Rajo alim rajo disambah, rajo zalim rajo disanggah.",
        "indonesia": "Pemimpin adil dihormati, pemimpin zalim ditentang."
      },
      {
        "minang": "Tagak penghulu mamagang adat, tagak nagari mamagang pusako.",
        "indonesia": "Penghulu berdiri menjaga adat, nagari berdiri menjaga pusaka."
      }
    ],
    "exercise": "Analisis satu situasi ketika pemimpin tidak menjalankan amanah. Hubungkan penilaianmu dengan pesan pepatah dan jelaskan dasar argumentasinya."
  },
  {
    "id": "l7",
    "level": "Lanjutan",
    "number": "07",
    "title": "Kiasan tentang ketegasan dan kebijaksanaan",
    "duration": "10 menit",
    "desc": "Menafsirkan petatah-petitih yang menghubungkan ketegasan, kehati-hatian, dan perlindungan terhadap pihak lemah.",
    "goal": "Peserta dapat membedakan ketegasan yang adil dari tindakan keras yang mengabaikan dampak sosial.",
    "sections": [
      {
        "heading": "Ketegasan yang tidak menindas",
        "body": "Alu tataruang patah tigo, samuik tapijak indak mati menggambarkan ketegasan yang tetap disertai kebijaksanaan. Penegakan kebenaran tidak seharusnya mengabaikan keadaan pihak yang lemah."
      },
      {
        "heading": "Menjaga tindakan dan ucapan",
        "body": "Bajalan paliharo kaki, bakato paliharo lidah mengingatkan manusia agar berhati-hati dalam bertindak dan berbicara. Ungkapan ini menempatkan tanggung jawab atas ucapan sebagai bagian dari etika sosial."
      }
    ],
    "vocabulary": [
      "Alu tataruang patah tigo, samuik tapijak indak mati = tegas tetapi bijaksana dan tidak menindas",
      "Bajalan paliharo kaki, bakato paliharo lidah = berhati-hati dalam tindakan dan ucapan",
      "Budi = budi pekerti"
    ],
    "examples": [
      {
        "minang": "Alu tataruang patah tigo, samuik tapijak indak mati.",
        "indonesia": "Tegas, tetapi tetap bijaksana dan tidak menindas."
      },
      {
        "minang": "Bajalan paliharo kaki, bakato paliharo lidah.",
        "indonesia": "Berjalan peliharalah kaki, berkata peliharalah lidah."
      }
    ],
    "exercise": "Jelaskan perbedaan antara ketegasan dan tindakan sewenang-wenang. Gunakan makna salah satu petatah-petitih sebagai dasar penjelasan."
  },
  {
    "id": "l8",
    "level": "Lanjutan",
    "number": "08",
    "title": "Pantun sebagai sarana komunikasi adat",
    "duration": "10 menit",
    "desc": "Menganalisis fungsi pantun dalam menyampaikan nasihat, sindiran halus, dan pengantar percakapan.",
    "goal": "Peserta dapat menjelaskan bagaimana struktur pantun membantu penyampaian pesan sesuai konteks komunikasi.",
    "sections": [
      {
        "heading": "Struktur dan hubungan bunyi",
        "body": "Pantun empat baris pada umumnya memiliki sampiran pada dua baris pertama dan isi pada dua baris terakhir. Pola rima yang lazim adalah a-b-a-b, dengan variasi yang dapat muncul dalam praktik lisan."
      },
      {
        "heading": "Fungsi komunikasi",
        "body": "Pantun dapat digunakan sebagai hiburan, nasihat, sindiran halus, pengantar percakapan, dan bagian dari upacara adat. Pilihan kata kiasan memungkinkan pesan disampaikan secara santun tanpa selalu menyatakannya secara langsung."
      }
    ],
    "vocabulary": [
      "Sampiran = dua baris awal pantun",
      "Isi = bagian yang menyampaikan pesan utama",
      "Rima = persamaan bunyi pada akhir baris",
      "Kiasan = penyampaian makna secara tidak langsung"
    ],
    "examples": [
      {
        "minang": "Pantun dapat memuat nasihat, budi pekerti, agama, dan hubungan kekerabatan.",
        "indonesia": "Isi pantun mengikuti tujuan dan konteks penyampaiannya."
      }
    ],
    "exercise": "Pilih satu pantun dari sumber belajar. Identifikasi sampiran, isi, pola rima, dan fungsi komunikatifnya dalam situasi yang dibayangkan."
  },
  {
    "id": "l9",
    "level": "Lanjutan",
    "number": "09",
    "title": "Pasambahan sebagai ruang musyawarah",
    "duration": "11 menit",
    "desc": "Mengkaji peran si pangka dan si alek serta proses dialog dalam penyampaian maksud adat.",
    "goal": "Peserta dapat menjelaskan sifat dialogis pasambahan dan mengapa tanggapan antarpihak diperlukan.",
    "sections": [
      {
        "heading": "Peran para pihak",
        "body": "Pasambahan berlangsung sebagai dialog antara si pangka, yaitu pihak tuan rumah, dan si alek, yaitu pihak tamu. Kedua pihak menyampaikan tuturan penghormatan, maksud, serta tanggapan sesuai tata cara yang berlaku."
      },
      {
        "heading": "Dialog dan kesepakatan",
        "body": "Tahapan umum dapat meliputi pembukaan dan permohonan maaf, penyampaian maksud, tanggapan atau pengalihan tuturan, kemudian kesepakatan dan penutup. Urutan dapat berbeda menurut jenis acara. Sifat dialogisnya memperlihatkan bahwa pasambahan bukan pidato satu arah."
      }
    ],
    "vocabulary": [
      "Si pangka = pihak tuan rumah",
      "Si alek = pihak tamu",
      "Sambah = tuturan penghormatan",
      "Mufakat = kesepakatan melalui musyawarah",
      "Janang = pihak yang membantu mengatur jalannya acara atau tuturan"
    ],
    "examples": [
      {
        "minang": "Pasambahan makan atau minum digunakan untuk mengatur tata cara menjamu dan mempersilakan tamu.",
        "indonesia": "Tuturan penghormatan menjadi bagian dari tata krama perjamuan."
      }
    ],
    "exercise": "Buat bagan empat tahap umum pasambahan. Jelaskan pada tahap mana tanggapan pihak lain diperlukan dan mengapa proses itu penting bagi kesepakatan."
  },
  {
    "id": "l10",
    "level": "Lanjutan",
    "number": "10",
    "title": "Memahami hubungan adat dan syarak",
    "duration": "10 menit",
    "desc": "Menafsirkan falsafah adat Minangkabau dan menghubungkannya dengan kehidupan sosial.",
    "goal": "Peserta dapat menjelaskan makna falsafah secara kontekstual tanpa melepaskan hubungan adat, syariat, dan kehidupan masyarakat.",
    "sections": [
      {
        "heading": "Makna falsafah",
        "body": "Ungkapan Adat basandi syarak, syarak basandi Kitabullah menjelaskan hubungan adat dan agama dalam pandangan hidup Minangkabau. Adat berlandaskan syariat, sedangkan syariat berlandaskan Kitabullah."
      },
      {
        "heading": "Membaca falsafah secara kontekstual",
        "body": "Falsafah perlu dipahami sebagai prinsip yang membentuk cara masyarakat menjelaskan hubungan nilai, aturan, dan kehidupan. Pemaknaan dalam praktik dapat dibahas dengan memperhatikan konteks nagari, sejarah, dan penjelasan pemangku adat serta sumber yang digunakan."
      }
    ],
    "vocabulary": [
      "Adat = kebiasaan dan aturan yang diwariskan dalam kehidupan masyarakat",
      "Syarak = syariat atau ketentuan agama",
      "Kitabullah = kitab suci sebagai landasan agama",
      "Alam takambang jadi guru = alam dan pengalaman sebagai sumber pembelajaran"
    ],
    "examples": [
      {
        "minang": "Adat basandi syarak, syarak basandi Kitabullah.",
        "indonesia": "Adat bersendikan syariat, syariat bersendikan Kitabullah."
      },
      {
        "minang": "Alam takambang jadi guru.",
        "indonesia": "Belajar dari alam, pengalaman, dan kehidupan."
      }
    ],
    "exercise": "Jelaskan hubungan antara adat, syarak, dan kehidupan sosial menurut falsafah tersebut. Bedakan makna ungkapan dengan contoh penerapannya dalam kehidupan."
  }
]);

  const quizzes = {
    Pemula: [
      {q:"Apa arti kata ‘Ambo’ dalam bahasa Indonesia?",options:["Saya","Kamu","Dia","Mereka"],correct:0,explain:"Ambo merupakan kata ganti orang pertama yang berarti saya."},
      {q:"Kata ‘Indak’ digunakan untuk menyatakan…",options:["Sudah","Tidak","Mungkin","Besok"],correct:1,explain:"Indak merupakan kata ingkar yang berarti tidak."},
      {q:"Apa padanan kata ‘Dima’ dalam bahasa Indonesia?",options:["Siapa","Berapa","Di mana","Bagaimana"],correct:2,explain:"Dima berarti di mana dan digunakan untuk menanyakan tempat."},
      {q:"Kata ‘Baraja’ memiliki arti…",options:["Membaca","Belajar","Bekerja","Berjalan"],correct:1,explain:"Baraja berarti belajar. Kamus juga mencatat bentuk seperti balatiah untuk konteks berlatih."},
      {q:"Apa arti ‘Bisuak’?",options:["Kemarin","Sekarang","Pagi","Besok"],correct:3,explain:"Bisuak merupakan padanan untuk besok."},
      {q:"Dalam materi kekerabatan, ‘Amak’ atau ‘Mande’ berarti…",options:["Ibu","Ayah","Kakak perempuan","Saudara laki-laki"],correct:0,explain:"Amak atau mande digunakan untuk menyebut ibu dalam materi keluarga dan sapaan kekerabatan."},
      {q:"Kata ‘Apak’ dalam kosakata keluarga berarti…",options:["Paman","Ayah","Kakek","Adik laki-laki"],correct:1,explain:"Apak merupakan sebutan untuk ayah dalam materi Baraja Minang."},
      {q:"Sapaan ‘Uda’ lazim digunakan untuk…",options:["Perempuan yang lebih tua","Laki-laki yang lebih tua","Anak yang lebih muda","Teman sebaya tanpa melihat gender"],correct:1,explain:"Uda digunakan untuk menyebut kakak laki-laki atau sebagai sapaan kepada laki-laki yang lebih tua."},
      {q:"Jika ingin menanyakan identitas orang, kata tanya Minangkabau yang tepat adalah…",options:["Bara","Dima","Sia","Baa"],correct:2,explain:"Sia berarti siapa dan digunakan untuk menanyakan orang atau identitas seseorang."},
      {q:"Bilangan ‘ciek’ dalam bahasa Minangkabau berarti…",options:["Satu","Dua","Tiga","Empat"],correct:0,explain:"Ciek berarti satu. Materi angka dasar juga memperkenalkan duo, tigo, ampek, dan limo."}
    ],
    Menengah: [
      {q:"Kalimat ‘Ambo pai ka pasa’ berarti…",options:["Saya pulang dari pasar","Saya pergi ke pasar","Saya membeli pasar","Saya tinggal di pasar"],correct:1,explain:"Ambo berarti saya, pai berarti pergi, dan ka pasa berarti ke pasar."},
      {q:"Kata ‘Alun’ paling tepat digunakan untuk menyatakan…",options:["Belum terjadi","Sudah selesai","Sedang dilakukan","Tidak diizinkan"],correct:0,explain:"Alun berarti belum, sehingga menunjukkan sesuatu belum terjadi atau belum dilakukan."},
      {q:"Kato Mandaki digunakan ketika…",options:["Teman sebaya berbicara","Yang lebih tua berbicara kepada yang muda","Yang lebih muda berbicara kepada yang lebih tua","Dua orang berbicara tanpa memperhatikan hubungan"],correct:2,explain:"Kato Mandaki merujuk pada tutur orang yang lebih muda kepada orang yang lebih tua."},
      {q:"Apa arti ‘Kato Mandata’?",options:["Tutur kepada orang yang lebih tua","Tutur dengan teman sebaya","Tutur kepada anak kecil","Tutur berkias kepada kerabat tertentu"],correct:1,explain:"Kato Mandata digunakan dalam hubungan dengan orang yang sebaya."},
      {q:"Padanan kata ‘Lamak’ yang paling sesuai untuk rasa makanan adalah…",options:["Asin","Pahit","Pedas","Enak atau lezat"],correct:3,explain:"Lamak dapat berarti enak atau lezat, terutama untuk menjelaskan rasa makanan."},
      {q:"Apa perbedaan makna ‘indak’ dan ‘alun’ dalam materi Baraja Minang?",options:["Indak berarti tidak, sedangkan alun berarti belum","Indak berarti belum, sedangkan alun berarti tidak","Indak berarti boleh, sedangkan alun berarti mau","Indak berarti sudah, sedangkan alun berarti sedang"],correct:0,explain:"Indak menyatakan penyangkalan atau tidak, sedangkan alun menyatakan sesuatu belum terjadi atau belum dilakukan."},
      {q:"Ketika orang yang lebih tua berbicara kepada orang yang lebih muda, pola tutur yang dibahas dalam Kato Nan Ampek adalah…",options:["Kato Mandaki","Kato Manurun","Kato Mandata","Kato Malereng"],correct:1,explain:"Kato Manurun digunakan oleh orang yang lebih tua kepada orang yang lebih muda."},
      {q:"Kato Malereng dalam materi Kato Nan Ampek merujuk pada…",options:["Tutur berkias dalam relasi tertentu","Tutur biasa antarteman sebaya","Tutur orang muda kepada orang tua","Tutur orang tua kepada anak kecil saja"],correct:0,explain:"Kato Malereng menggunakan bahasa berkias dalam relasi tertentu, termasuk kepada kerabat yang perlu dihormati."},
      {q:"Dalam kalimat ‘Inyo amuah datang’, kata ‘amuah’ menyatakan…",options:["Larangan","Keberadaan","Kemauan atau kesediaan","Sesuatu yang belum terjadi"],correct:2,explain:"Amuah berarti mau atau bersedia. Kata ini berbeda dari buliah yang menyatakan boleh atau diizinkan."},
      {q:"Dalam kalimat ‘Ang buliah masuak’, kata ‘buliah’ menyatakan…",options:["Izin atau kebolehan","Penolakan","Keadaan belum terjadi","Keterangan waktu"],correct:0,explain:"Buliah berarti boleh atau diizinkan. Contoh kalimat tersebut menyatakan bahwa seseorang diperbolehkan masuk."}
    ],
    Lanjutan: [
      {q:"Dalam struktur pantun empat baris, bagian sampiran umumnya terletak pada…",options:["Baris pertama dan kedua","Baris kedua dan ketiga","Baris ketiga dan keempat","Seluruh baris tanpa pembagian"],correct:0,explain:"Dua baris pertama merupakan sampiran, sedangkan dua baris terakhir menyampaikan isi."},
      {q:"Pasambahan adat pada umumnya berlangsung sebagai dialog antara…",options:["Guru dan murid","Si pangka dan si alek","Penari dan pemusik","Penjual dan pembeli"],correct:1,explain:"Si pangka adalah pihak tuan rumah dan si alek adalah pihak tamu. Keduanya terlibat dalam tuturan berbalas."},
      {q:"Apa makna utama ungkapan ‘Dima bumi dipijak, disinan langik dijunjuang’?",options:["Mengutamakan perjalanan jauh","Menjaga hasil pertanian","Menghormati aturan dan adat tempat berada","Menghindari semua perbedaan"],correct:2,explain:"Ungkapan tersebut mengajarkan penghormatan terhadap aturan, adat, dan kebiasaan setempat."},
      {q:"Mengapa variasi dialek perlu diperhatikan ketika mempelajari bahasa Minangkabau?",options:["Karena semua nagari menggunakan bentuk yang sama","Karena kamus tidak dapat digunakan sama sekali","Karena dialek hanya digunakan dalam upacara","Karena kosakata dan pemakaian dapat berbeda menurut wilayah dan konteks"],correct:3,explain:"Bahasa Minangkabau memiliki variasi wilayah dan konteks tutur. Kamus menjadi rujukan awal, tetapi penggunaan lokal tetap perlu diperhatikan."},
      {q:"Dalam materi sastra lisan, pasambahan dipahami terutama sebagai…",options:["Dialog adat yang santun dan berstruktur","Lagu tanpa tuturan","Daftar kosakata untuk anak-anak","Pidato satu arah tanpa tanggapan"],correct:0,explain:"Pasambahan merupakan tuturan adat dialogis yang memiliki tahapan dan melibatkan pihak tuan rumah serta tamu."},
      {q:"Pola rima yang lazim digunakan dalam pantun Minangkabau menurut materi adalah…",options:["a-a-a-a","a-b-a-b","a-a-b-b","a-b-b-a"],correct:1,explain:"Materi menjelaskan bahwa pantun Minangkabau umumnya menggunakan pola rima a-b-a-b, meskipun praktik lisan dapat memperlihatkan variasi."},
      {q:"Menurut materi, setiap baris pantun umumnya memiliki sekitar…",options:["Empat sampai enam suku kata","Enam sampai delapan suku kata","Delapan sampai dua belas suku kata","Empat belas sampai enam belas suku kata"],correct:2,explain:"Materi menyebutkan bahwa setiap baris umumnya memiliki sekitar delapan sampai dua belas suku kata, dengan kemungkinan variasi dalam praktik lisan."},
      {q:"Ungkapan ‘Nan kuriak kundi, nan sirah sago, nan baik budi, nan indah baso’ menekankan bahwa…",options:["Kekayaan menjadi ukuran utama kehormatan","Budi pekerti dan tutur kata memiliki nilai penting","Keindahan hanya ditentukan oleh pakaian","Kepandaian berbicara lebih penting daripada perilaku"],correct:1,explain:"Ungkapan tersebut menempatkan budi pekerti sebagai sesuatu yang baik dan bahasa atau tutur kata sebagai sesuatu yang indah."},
      {q:"Makna ungkapan ‘Kamanakan barajo ka mamak, mamak barajo ka mufakat’ paling tepat adalah…",options:["Kemenakan mengikuti keputusan sendiri tanpa bermusyawarah","Mamak menjadi pemimpin yang tidak perlu mendengar orang lain","Kemenakan menghormati bimbingan mamak, sedangkan mamak berpedoman pada mufakat","Seluruh keputusan adat hanya ditentukan oleh satu orang"],correct:2,explain:"Materi menjelaskan bahwa kemenakan menghormati bimbingan mamak, sedangkan mamak berpedoman pada mufakat atau kesepakatan melalui musyawarah."},
      {q:"Urutan umum tahapan pasambahan yang sesuai dengan materi adalah…",options:["Penyampaian maksud, penutup, pembukaan, lalu tanggapan","Pembukaan dan permohonan maaf, penyampaian maksud, tanggapan, lalu kesepakatan dan penutup","Tanggapan, kesepakatan, pembukaan, lalu penyampaian maksud","Pembukaan, penetapan hukuman, lalu pengumuman keputusan"],correct:1,explain:"Materi menyebutkan tahapan umum berupa pembukaan dan permohonan maaf, penyampaian maksud, tanggapan atau pengalihan tuturan, kemudian kesepakatan dan penutup. Susunannya dapat berbeda menurut jenis acara."}
    ]
  };

  for (const [level, additions] of Object.entries({
  "Pemula": [
    {
      "q": "Apa arti kata ‘Dunsanak’ dalam bahasa Indonesia?",
      "options": [
        "Saudara atau kerabat",
        "Tetangga dekat",
        "Guru di sekolah",
        "Tamu yang datang"
      ],
      "correct": 0,
      "explain": "Dunsanak berarti saudara, kerabat, atau sanak keluarga."
    },
    {
      "q": "Dalam kalimat ‘Inyo ado di biliak tu’, kata ‘Inyo’ berarti…",
      "options": [
        "Saya",
        "Kamu",
        "Dia",
        "Mereka"
      ],
      "correct": 2,
      "explain": "Inyo merupakan kata ganti orang ketiga yang berarti dia."
    },
    {
      "q": "Kata ‘Pasa’ dalam kamus dapat berarti…",
      "options": [
        "Rumah tempat tinggal",
        "Pasar atau tempat berniaga",
        "Dapur untuk memasak",
        "Sekolah tempat belajar"
      ],
      "correct": 1,
      "explain": "Pasa memiliki makna pasar, balai, atau tempat berniaga."
    },
    {
      "q": "Apa arti kata ‘Aia’ dalam bahasa Indonesia?",
      "options": [
        "Api",
        "Angin",
        "Tanah",
        "Air"
      ],
      "correct": 3,
      "explain": "Aia berarti air. Contoh kamus menggunakan frasa batang aia untuk menyebut sungai."
    },
    {
      "q": "Dalam kalimat ‘Kini anaknyo alah gadang’, kata ‘gadang’ berarti…",
      "options": [
        "Sudah besar",
        "Sedang sakit",
        "Sangat kecil",
        "Tampak indah"
      ],
      "correct": 0,
      "explain": "Gadang berarti besar. Dalam konteks tertentu, kata ini juga dapat berkaitan dengan makna luas atau banyak."
    },
    {
      "q": "Kata ‘Ketek’ digunakan untuk menyatakan ukuran yang…",
      "options": [
        "Panjang",
        "Kecil",
        "Berat",
        "Tinggi"
      ],
      "correct": 1,
      "explain": "Ketek berarti kecil. Kamus juga mencatat bentuk kaciak sebagai variasi."
    },
    {
      "q": "Dalam kalimat ‘Pakaian anaknyo rancak bana’, kata ‘rancak’ berarti…",
      "options": [
        "Basah",
        "Sempit",
        "Bagus atau elok",
        "Kotor"
      ],
      "correct": 2,
      "explain": "Rancak berarti bagus, cantik, elok, atau indah."
    },
    {
      "q": "Apa arti kata ‘Lamak’ dalam kalimat ‘Gulai ko lamak rasonyo’?",
      "options": [
        "Pahit",
        "Enak atau lezat",
        "Dingin",
        "Asin"
      ],
      "correct": 1,
      "explain": "Dalam konteks rasa makanan, lamak berarti enak atau lezat."
    },
    {
      "q": "Kata ‘Kini’ menunjukkan waktu…",
      "options": [
        "Kemarin",
        "Besok",
        "Sekarang",
        "Lusa"
      ],
      "correct": 2,
      "explain": "Kini berarti sekarang atau masa kini."
    },
    {
      "q": "Dalam kalimat ‘Kaba tu taseba kapatang’, kata ‘kapatang’ berarti…",
      "options": [
        "Kemarin",
        "Sekarang",
        "Besok",
        "Pagi"
      ],
      "correct": 0,
      "explain": "Kapatang berarti kemarin. Kata ini berfungsi sebagai keterangan waktu."
    }
  ],
  "Menengah": [
    {
      "q": "Dalam kalimat ‘Amak sadang maaduak teh’, kegiatan yang dilakukan Amak adalah…",
      "options": [
        "Menyeduh kopi",
        "Mengaduk teh",
        "Mencuci piring",
        "Membeli teh"
      ],
      "correct": 1,
      "explain": "Maaduak teh pada contoh kamus diterjemahkan sebagai mengaduk teh."
    },
    {
      "q": "Apa makna kata ‘Mandanga’ dalam contoh ‘Ambo mandanga suaro urang manangih’?",
      "options": [
        "Melihat",
        "Membaca",
        "Mendengar",
        "Menjawab"
      ],
      "correct": 2,
      "explain": "Mandanga berarti mendengar. Kalimat tersebut berarti saya mendengar suara orang menangis."
    },
    {
      "q": "Kata ‘Karajo’ dalam bahasa Indonesia berarti…",
      "options": [
        "Kerja atau pekerjaan",
        "Perjalanan atau tujuan",
        "Pertemuan atau musyawarah",
        "Makanan atau minuman"
      ],
      "correct": 0,
      "explain": "Karajo berarti kerja atau pekerjaan."
    },
    {
      "q": "Dalam kalimat ‘Inyo tibo di siko duo ari lai’, kata ‘tibo’ berarti…",
      "options": [
        "Berangkat",
        "Tiba atau sampai",
        "Kembali",
        "Menunggu"
      ],
      "correct": 1,
      "explain": "Tibo berarti tiba atau sampai. Makna tersebut sesuai dengan penggunaan kata dalam contoh kalimat."
    },
    {
      "q": "Kata ‘Pulang’ dalam kosakata pilihan dapat bermakna…",
      "options": [
        "Membaca",
        "Mendengar",
        "Pulang atau kembali",
        "Membawa"
      ],
      "correct": 2,
      "explain": "Pulang dapat berarti pulang atau kembali. Contoh kamus menunjukkan pemakaian kata tersebut dalam kalimat."
    },
    {
      "q": "Dalam kalimat ‘Ambo indak ka kantua ari ko’, kata ‘ka’ paling tepat dipahami sebagai…",
      "options": [
        "Akan",
        "Dari",
        "Di dalam",
        "Bersama"
      ],
      "correct": 0,
      "explain": "Dalam konteks kalimat tersebut, ka berfungsi sebagai penanda akan. Kalimatnya berarti saya tidak akan ke kantor hari ini."
    },
    {
      "q": "Apa informasi utama dalam kalimat ‘Inyo ado di biliak tu’?",
      "options": [
        "Dia pergi ke pasar",
        "Dia belum pulang",
        "Dia ada di kamar itu",
        "Dia sedang memasak"
      ],
      "correct": 2,
      "explain": "Inyo berarti dia, ado berarti ada, dan di biliak tu berarti di kamar itu."
    },
    {
      "q": "Dalam contoh ‘Amak sakik kapalo’, keadaan yang dialami Amak adalah…",
      "options": [
        "Sakit kepala",
        "Sakit perut",
        "Sedang tidur",
        "Sedang bekerja"
      ],
      "correct": 0,
      "explain": "Sakik berarti sakit, sedangkan kapalo berarti kepala dalam konteks contoh kalimat tersebut."
    },
    {
      "q": "Kalimat ‘Baa caro mambuek kue ko?’ digunakan untuk menanyakan…",
      "options": [
        "Siapa yang membuat kue",
        "Berapa harga kue",
        "Di mana kue disimpan",
        "Bagaimana cara membuat kue ini"
      ],
      "correct": 3,
      "explain": "Baa berarti bagaimana. Kalimat tersebut menanyakan cara membuat kue."
    },
    {
      "q": "Dalam contoh ‘Baco surek ko dahulu’, tindakan yang diminta adalah…",
      "options": [
        "Membaca surat ini terlebih dahulu",
        "Menulis surat yang baru",
        "Mengirim surat kepada keluarga",
        "Menyimpan surat di rumah"
      ],
      "correct": 0,
      "explain": "Baco berarti baca atau membaca, sedangkan surek berarti surat. Kalimat tersebut meminta seseorang membaca surat terlebih dahulu."
    }
  ],
  "Lanjutan": [
    {
      "q": "Apa nilai utama dalam pepatah ‘Barek samo dipikua, ringan samo dijinjiang’?",
      "options": [
        "Persaingan untuk menjadi unggul",
        "Pembagian tanggung jawab dan gotong royong",
        "Kewajiban bekerja seorang diri",
        "Pengutamaan kepentingan pribadi"
      ],
      "correct": 1,
      "explain": "Pepatah tersebut menekankan solidaritas dan kesediaan menjalankan tanggung jawab bersama."
    },
    {
      "q": "Petatah-petitih ‘Bajalan paliharo kaki, bakato paliharo lidah’ mengingatkan manusia untuk…",
      "options": [
        "Menghindari semua percakapan",
        "Mengutamakan penampilan ketika bertindak",
        "Berhati-hati dalam tindakan dan ucapan",
        "Menyampaikan pendapat tanpa pertimbangan"
      ],
      "correct": 2,
      "explain": "Ungkapan tersebut menekankan kehati-hatian dalam bertindak dan menjaga ucapan agar tidak merugikan orang lain."
    },
    {
      "q": "Makna ungkapan ‘Mambangkik batang tarandam’ adalah…",
      "options": [
        "Mengangkat kembali kehormatan atau potensi yang lama terpendam",
        "Membangun rumah di tepi sungai",
        "Membagi pusaka kepada seluruh kerabat",
        "Menghentikan kegiatan adat yang lama"
      ],
      "correct": 0,
      "explain": "Ungkapan tersebut merujuk pada upaya mengangkat kembali kehormatan, nama baik, atau potensi yang lama terpendam."
    },
    {
      "q": "Pepatah ‘Rajo alim rajo disambah, rajo zalim rajo disanggah’ menempatkan dasar penghormatan kepada pemimpin pada…",
      "options": [
        "Kekayaan dan keturunan",
        "Usia dan kedudukan keluarga",
        "Kekuatan untuk memerintah",
        "Keadilan dalam menjalankan amanah"
      ],
      "correct": 3,
      "explain": "Pepatah tersebut menyatakan bahwa pemimpin adil dihormati, sedangkan pemimpin zalim dapat dikritik dan ditolak."
    },
    {
      "q": "Apa pesan utama ungkapan ‘Biduak lalu, kiambang batauik’?",
      "options": [
        "Perselisihan sebaiknya dipelihara",
        "Hubungan yang renggang dapat dipulihkan setelah perselisihan",
        "Setiap keputusan harus ditunda",
        "Perbedaan pendapat harus dihindari"
      ],
      "correct": 1,
      "explain": "Ungkapan tersebut menggambarkan pemulihan hubungan setelah perselisihan atau kerenggangan."
    },
    {
      "q": "Ungkapan ‘Alu tataruang patah tigo, samuik tapijak indak mati’ menekankan bahwa ketegasan perlu disertai…",
      "options": [
        "Kekuasaan tanpa batas",
        "Kecepatan mengambil keputusan",
        "Kebijaksanaan dan perlindungan terhadap pihak lemah",
        "Penolakan terhadap musyawarah"
      ],
      "correct": 2,
      "explain": "Makna ungkapan tersebut ialah ketegasan menegakkan kebenaran perlu disertai kebijaksanaan agar tidak mencederai pihak yang lemah."
    },
    {
      "q": "Apa pesan dari petatah-petitih ‘Ameh bukan perakpun bukan, budi saketek rang haragoi’?",
      "options": [
        "Budi baik lebih dihargai daripada kekayaan material",
        "Emas menjadi ukuran utama kehormatan",
        "Kepandaian berdagang menentukan nilai seseorang",
        "Penampilan lebih penting daripada perilaku"
      ],
      "correct": 0,
      "explain": "Ungkapan tersebut menempatkan budi baik sebagai sesuatu yang lebih berharga daripada emas atau perak."
    },
    {
      "q": "Pepatah ‘Duduak samo randah, tagak samo tinggi’ mengandung nilai…",
      "options": [
        "Persaingan antarkelompok",
        "Kepatuhan tanpa pertanyaan",
        "Kesetaraan dan saling menghormati",
        "Pengutamaan status keturunan"
      ],
      "correct": 2,
      "explain": "Pepatah tersebut mengajarkan kesetaraan, penghormatan timbal balik, dan sikap tidak merendahkan orang lain."
    },
    {
      "q": "Dalam ungkapan ‘Tagak penghulu mamagang adat, tagak nagari mamagang pusako’, tanggung jawab penghulu adalah…",
      "options": [
        "Mengatur seluruh perdagangan nagari",
        "Menjaga adat",
        "Menentukan semua pekerjaan warga",
        "Mengelola seluruh kegiatan sekolah"
      ],
      "correct": 1,
      "explain": "Ungkapan tersebut menyatakan penghulu memegang amanah menjaga adat, sedangkan nagari bertanggung jawab memelihara pusaka."
    },
    {
      "q": "Apa hubungan nilai yang dinyatakan dalam ‘Adat basandi syarak, syarak basandi Kitabullah’?",
      "options": [
        "Adat dan agama dipandang tidak berkaitan",
        "Adat menjadi dasar untuk meniadakan syariat",
        "Kitabullah hanya digunakan dalam upacara",
        "Adat berlandaskan syariat dan syariat berlandaskan Kitabullah"
      ],
      "correct": 3,
      "explain": "Ungkapan tersebut menjelaskan hubungan adat dan agama dalam pandangan hidup Minangkabau: adat berlandaskan syariat, sedangkan syariat berlandaskan Kitabullah."
    }
  ]
})) quizzes[level].push(...additions);

  return {dictionary, expressions, lessons, quizzes};
})();
