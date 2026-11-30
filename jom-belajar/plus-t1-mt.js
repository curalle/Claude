/* Tahun 1 Matematik (KP2027) — simple notes with picture examples, more questions. */
(function () {
const X = (...a) => (window.JBXQ = window.JBXQ || []).push(a);

X(1, 'mt', 0, {
  sp: ['Membilang, membaca dan menulis nombor hingga 100', 'Mengenal nilai tempat puluh dan sa', 'Membanding dan menyusun nombor', 'Membilang secara loncatan 2, 5 dan 10'],
  nota: [
    ['Membilang', 'Sentuh dan kira satu per satu.', ['🍎🍎🍎 = 3', '⭐⭐⭐⭐⭐ = 5', '10 jari = 10']],
    ['Puluh dan sa', 'Kumpulkan 10 sa menjadi 1 puluh.', ['14 = 1 puluh 4 sa', '30 = 3 puluh 0 sa', '57 = 5 puluh 7 sa']],
    ['Membanding', 'Lebih banyak, lebih sedikit, sama banyak.', ['8 lebih besar daripada 5', '12 lebih kecil daripada 20', '7 sama dengan 7']],
    ['Membilang loncat', 'Lompat dengan nombor yang sama.', ['Loncat 2: 2, 4, 6, 8, 10', 'Loncat 5: 5, 10, 15, 20', 'Loncat 10: 10, 20, 30, 40']]
  ],
  q: [['Loncat 5: 5, 10, 15, ___', ['20', '16', '25', '18'], 0, 'Tambah 5 setiap kali.', '20'],
      ['57 = ? puluh 7 sa', ['5', '7', '57', '50'], 0, 'Digit kiri ialah puluh.', '5 puluh'],
      ['Yang manakah lebih kecil?', ['12', '21'], 0, 'Bandingkan digit puluh dahulu.', '12'],
      ['Loncat 2: 2, 4, 6, ___', ['8', '7', '10', '9'], 0, 'Setiap nombor bertambah 2. Tambah 2 kepada 6.', '8']]
});

X(1, 'mt', 1, {
  sp: ['Menambah dua nombor dalam lingkungan 100', 'Menggunakan garis nombor dan bahan konkrit', 'Menyelesaikan masalah tambah harian'],
  nota: [
    ['Kumpul semua', 'Tambah bermaksud gabungkan dua kumpulan.', ['🍎🍎 + 🍎🍎🍎 = 5', '4 + 2 = 6', '10 + 5 = 15']],
    ['Kira ke depan', 'Mula dari nombor besar.', ['8 + 2: 9, 10 → 10', '6 + 3: 7, 8, 9 → 9', '15 + 4: 16, 17, 18, 19 → 19']],
    ['Tambah puluh', 'Tambah sa dengan sa, puluh dengan puluh.', ['20 + 30 = 50', '23 + 4 = 27', '41 + 15 = 56']],
    ['Cerita tambah', 'Kata "lagi", "semua", "jumlah" bermaksud tambah.', ['Ada 3 ikan, datang 2 lagi. Semua 5 ikan.', 'Ali ada 6 guli, Abu beri 4. Jumlah 10 guli.']]
  ],
  q: [['Ada 3 🐟. Datang 2 lagi. Semua ada…', ['5', '1', '6', '32'], 0, 'Kata "lagi" bermaksud tambah.', '3 + 2 = 5'],
      ['20 + 30 = ?', ['50', '23', '230', '40'], 0, '2 puluh tambah 3 puluh.', '50'],
      ['23 + 4 = ?', ['27', '63', '19', '28'], 0, 'Tambah sa sahaja: 3 + 4.', '27']]
});

X(1, 'mt', 2, {
  sp: ['Menolak dua nombor dalam lingkungan 100', 'Menggunakan garis nombor dan bahan konkrit', 'Menyelesaikan masalah tolak harian'],
  nota: [
    ['Ambil keluar', 'Tolak bermaksud ambil dan kira yang tinggal.', ['🍬🍬🍬🍬🍬 ambil 2 → 3 tinggal', '9 − 4 = 5', '10 − 10 = 0']],
    ['Kira ke belakang', 'Mula dari nombor besar dan undur.', ['10 − 3: 9, 8, 7 → 7', '15 − 2: 14, 13 → 13', '20 − 5: 19, 18, 17, 16, 15 → 15']],
    ['Cerita tolak', 'Kata "tinggal", "baki", "makan", "terbang" biasanya bermaksud tolak.', ['8 burung, 3 terbang. Tinggal 5.', '10 gula-gula, makan 4. Baki 6.']]
  ],
  q: [['Ada 8 🐦. 3 terbang. Tinggal…', ['5', '11', '3', '4'], 0, 'Burung yang terbang diambil keluar.', '8 − 3 = 5'],
      ['10 − 10 = ?', ['0', '10', '20', '1'], 0, 'Jika semua diambil, tiada yang tinggal.', '0'],
      ['15 − 2 = ?', ['13', '17', '12', '14'], 0, 'Undur 2 langkah dari 15.', '13']]
});

X(1, 'mt', 3, {
  sp: ['Mengenal separuh dan suku', 'Membahagi objek kepada bahagian sama besar', 'Menamakan bahagian berwarna'],
  nota: [
    ['Separuh', 'Bahagi kepada 2 sama besar.', ['Separuh roti 🍞', 'Separuh epal 🍎', 'Separuh daripada 10 gula-gula = 5']],
    ['Suku', 'Bahagi kepada 4 sama besar.', ['Suku piza 🍕', 'Suku kek', '4 suku = 1 penuh']],
    ['Sama besar', 'Setiap bahagian mesti sama besar.', ['Potong kek kepada 2 bahagian sama: betul', 'Satu besar satu kecil: bukan separuh']]
  ],
  q: [['Separuh daripada 10 gula-gula ialah…', ['5', '2', '10', '4'], 0, 'Kongsi sama banyak kepada 2 orang.', '5'],
      ['Berapa suku dalam satu kek penuh?', ['4', '2', '1', '3'], 0, 'Suku = 1 daripada 4.', '4 suku'],
      ['Kek dipotong menjadi 2 bahagian: satu besar, satu kecil. Adakah itu separuh?', ['Tidak', 'Ya'], 0, 'Separuh mesti sama besar.', 'Tidak.']]
});

X(1, 'mt', 4, {
  sp: ['Mengenal syiling dan wang kertas Malaysia', 'Menyatakan nilai wang dalam sen dan ringgit', 'Menambah dan menolak wang dalam lingkungan RM10', 'Mengamalkan menyimpan wang'],
  nota: [
    ['Syiling', 'Duit logam.', ['10 sen', '20 sen', '50 sen']],
    ['Wang kertas', 'Duit kertas.', ['RM1, RM5, RM10', 'RM20, RM50, RM100']],
    ['Membeli', 'Bayar, kemudian kira baki.', ['Roti RM2. Bayar RM5. Baki RM3.', 'Pensel 50 sen + pemadam 50 sen = RM1', 'Air RM1 + kuih RM1 = RM2']],
    ['Menabung', 'Simpan sedikit setiap hari.', ['50 sen sehari, 2 hari = RM1', 'Masukkan ke dalam tabung 🐷']]
  ],
  q: [['Roti RM2. Bayar RM5. Baki…', ['RM3', 'RM7', 'RM2', 'RM5'], 0, 'Wang dibayar tolak harga.', 'RM3'],
      ['Pensel 50 sen + pemadam 50 sen = ?', ['RM1', '100 RM', '50 sen', 'RM50'], 0, '100 sen = RM1.', 'RM1'],
      ['Duit kertas yang paling besar nilainya ialah…', ['RM100', 'RM50', 'RM10', 'RM1'], 0, 'Bandingkan nombor yang tertulis pada setiap wang kertas.', 'RM100']]
});

X(1, 'mt', 5, {
  sp: ['Menyatakan waktu dalam sehari', 'Menamakan hari dalam seminggu dan bulan dalam setahun', 'Membaca waktu dalam jam dan setengah jam'],
  nota: [
    ['Waktu dalam sehari', 'Pagi, tengah hari, petang, malam.', ['Pagi: bangun dan ke sekolah 🌅', 'Tengah hari: makan tengah hari ☀️', 'Petang: bermain 🌇', 'Malam: tidur 🌙']],
    ['Hari dan bulan', '7 hari seminggu, 12 bulan setahun.', ['Ahad, Isnin, Selasa, Rabu, Khamis, Jumaat, Sabtu', 'Januari, Februari, Mac … Disember', 'Semalam, hari ini, esok']],
    ['Membaca jam', 'Jarum pendek = jam. Jarum panjang di 12 = tepat. Di 6 = setengah.', ['Pukul 3 tepat', 'Pukul 3 setengah (3.30)', 'Pukul 7 pagi, bangun tidur']]
  ],
  q: [['Hari selepas Khamis ialah…', ['Jumaat', 'Rabu', 'Sabtu', 'Ahad'], 0, 'Rabu, Khamis, …', 'Jumaat'],
      ['Jarum panjang di nombor 6 bermaksud…', ['setengah jam', 'tepat', 'suku jam', '6 minit'], 0, 'Separuh pusingan jam.', 'Setengah jam (.30).'],
      ['Bulan pertama dalam setahun ialah…', ['Januari', 'Disember', 'Mac', 'Jun'], 0, 'Tahun baru bermula.', 'Januari']]
});

X(1, 'mt', 6, {
  sp: ['Membanding panjang, tinggi, berat dan isi padu', 'Mengukur menggunakan unit bukan piawai', 'Menyusun objek mengikut ukuran'],
  nota: [
    ['Panjang dan tinggi', 'Banding dua benda.', ['Zirafah lebih tinggi daripada kucing 🦒', 'Pembaris lebih panjang daripada pemadam', 'Saya lebih rendah daripada ayah']],
    ['Berat dan ringan', 'Angkat dan rasa.', ['Batu lebih berat daripada bulu', 'Buku lebih ringan daripada beg sekolah']],
    ['Unit bukan piawai', 'Ukur dengan benda yang ada.', ['Meja = 6 jengkal ✋', 'Pensel = 4 klip kertas', 'Kelas = 20 langkah']]
  ],
  q: [['Yang manakah lebih tinggi?', ['🦒 zirafah', '🐱 kucing'], 0, 'Leher zirafah sangat panjang.', 'Zirafah.'],
      ['Meja diukur dengan jengkal: 6 jengkal. Jengkal ialah unit…', ['bukan piawai', 'piawai', 'masa', 'wang'], 0, 'Jengkal setiap orang berbeza.', 'Bukan piawai.'],
      ['Batu atau bulu: yang manakah lebih berat?', ['🪨 batu', '🪶 bulu'], 0, 'Mana susah diangkat?', 'Batu.']]
});

X(1, 'mt', 7, {
  sp: ['Mengenal bentuk 2D dan 3D', 'Menyatakan bilangan sisi dan bucu bentuk 2D', 'Mengenal pasti bentuk dalam objek harian', 'Melengkapkan pola bentuk'],
  nota: [
    ['Bentuk 2D', 'Bentuk rata.', ['Bulatan: 0 sisi lurus ⚪', 'Segi tiga: 3 sisi 🔺', 'Segi empat sama: 4 sisi sama panjang', 'Segi empat tepat: 2 sisi panjang, 2 sisi pendek']],
    ['Bentuk 3D di sekeliling', 'Bentuk yang boleh dipegang.', ['Bola: sfera ⚽', 'Dadu: kubus 🎲', 'Tin susu: silinder 🥫', 'Kon aiskrim: kon 🍦', 'Kotak kasut: kuboid 📦']],
    ['Pola bentuk', 'Cari bentuk yang berulang.', ['🔺⚪🔺⚪🔺 … seterusnya ⚪', '⬜⬜🔺⬜⬜🔺 … seterusnya ⬜']]
  ],
  q: [['📦 kotak kasut berbentuk…', ['kuboid', 'kubus', 'sfera', 'kon'], 0, 'Seperti kubus tetapi lebih panjang.', 'Kuboid.'],
      ['Pola: 🔺⚪🔺⚪🔺 … seterusnya?', ['⚪', '🔺', '⬜', '🟦'], 0, 'Dua bentuk berselang-seli.', '⚪'],
      ['Segi empat sama ada berapa bucu?', ['4', '3', '0', '5'], 0, 'Bucu ialah sudut tajam. Kira semua sudut segi empat sama.', '4 bucu.']]
});

X(1, 'mt', 8, {
  sp: ['Mengumpul data dengan bertanya dan membilang', 'Membina dan membaca piktograf mudah', 'Menjawab soalan berdasarkan data'],
  nota: [
    ['Mengumpul data', 'Tanya kawan dan tanda.', ['Buah kegemaran: epal, pisang, oren', 'Warna kegemaran kelas', 'Haiwan peliharaan di rumah']],
    ['Piktograf', 'Satu gambar = satu murid.', ['Epal: 🍎🍎🍎🍎 = 4 murid', 'Pisang: 🍌🍌 = 2 murid', 'Oren: 🍊🍊🍊 = 3 murid']],
    ['Membaca data', 'Cari paling banyak dan paling sedikit.', ['Paling banyak: epal (4)', 'Paling sedikit: pisang (2)', 'Jumlah: 4 + 2 + 3 = 9 murid']]
  ],
  q: [['🍌🍌 Berapa murid suka pisang?', ['2', '3', '1', '4'], 0, 'Kira gambar pisang.', '2 murid'],
      ['Epal 4, pisang 2, oren 3. Yang paling banyak ialah…', ['epal', 'pisang', 'oren'], 0, 'Cari nombor paling besar.', 'Epal'],
      ['Epal 4, pisang 2, oren 3. Jumlah murid ialah…', ['9', '4', '7', '8'], 0, 'Tambahkan bilangan epal, pisang dan oren.', '4 + 2 + 3 = 9']]
});
})();
