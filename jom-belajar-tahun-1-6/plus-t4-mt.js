/* Tahun 4 Matematik — deeper notes, varied examples and more questions (KSSR Semakan DSKP topics).
   Format: X(year, subject, chapterIndex, { sp, nota, ex, q }) — see app.js "Merge lesson extensions". */
(function () {
const X = (...a) => (window.JBXQ = window.JBXQ || []).push(a);

X(4, 'mt', 0, {
  sp: ['Membaca, menyebut dan menulis nombor hingga 100 000', 'Menentukan nilai tempat dan nilai digit', 'Mencerakinkan nombor mengikut nilai tempat dan nilai digit', 'Membanding dan menyusun nombor secara menaik dan menurun', 'Melengkapkan pola nombor', 'Membundarkan nombor kepada puluh, ratus, ribu dan puluh ribu terdekat'],
  nota: [
    ['Membaca dan menulis nombor', 'Baca kumpulan ribu dahulu, kemudian ratus, puluh dan sa. Tinggalkan satu ruang selepas kumpulan ribu.', ['36 405 = tiga puluh enam ribu empat ratus lima', '70 018 = tujuh puluh ribu lapan belas', 'sembilan puluh ribu dua ratus = 90 200'], 'Digit 0 tidak disebut, tetapi mesti ditulis.'],
    ['Nilai tempat dan nilai digit', 'Nilai tempat ialah kedudukan digit. Nilai digit ialah digit didarab dengan nilai tempatnya.', ['Dalam 58 213, digit 8 di tempat ribu, nilai digitnya 8 000', 'Dalam 40 975, digit 4 di tempat puluh ribu, nilai digitnya 40 000', 'Dalam 12 345, digit 5 di tempat sa, nilai digitnya 5']],
    ['Mencerakin nombor', 'Pecahkan nombor kepada nilai digit setiap tempat.', ['62 147 = 60 000 + 2 000 + 100 + 40 + 7', '62 147 = 6 puluh ribu + 2 ribu + 1 ratus + 4 puluh + 7 sa', '30 508 = 30 000 + 500 + 8']],
    ['Membanding dan menyusun', 'Bandingkan digit dari kiri. Digit pertama yang berbeza menentukan nombor yang lebih besar.', ['45 678 > 45 587 (bandingkan tempat ratus: 6 > 5)', 'Susunan menaik: 12 300, 12 340, 13 000', 'Susunan menurun: 99 999, 90 000, 9 999']],
    ['Pola nombor', 'Cari beza antara dua nombor berturutan, kemudian teruskan.', ['10 000, 20 000, 30 000 (tambah 10 000)', '45 500, 45 400, 45 300 (tolak 100)', '2 500, 5 000, 7 500 (tambah 2 500)']],
    ['Membundarkan nombor', 'Lihat digit di sebelah kanan tempat yang diminta. 5 ke atas: tambah 1. 4 ke bawah: kekal. Digit di kanan menjadi 0.', ['43 672 ≈ 43 670 (puluh terdekat)', '43 672 ≈ 43 700 (ratus terdekat)', '43 672 ≈ 44 000 (ribu terdekat)', '43 672 ≈ 40 000 (puluh ribu terdekat)'], 'Gunakan garis nombor jika keliru: nombor itu lebih dekat ke mana?']
  ],
  ex: { 0: ['72 019', '9 305'], 1: ['80 007 = lapan puluh ribu tujuh'], 2: ['8 456 ≈ 8 000 (ribu terdekat)'], 3: ['25 000, 30 000, 35 000'] },
  q: [['Tulis dalam angka: empat puluh ribu tiga ratus sembilan', ['40 309', '40 390', '4 309', '43 009'], 0, 'Tempat ribu: 40 ribu. Kemudian 3 ratus, 0 puluh, 9 sa.', '40 309'],
      ['Cerakinkan 52 604.', ['50 000 + 2 000 + 600 + 4', '50 000 + 2 000 + 60 + 4', '5 000 + 2 000 + 600 + 4', '52 000 + 64'], 0, 'Tulis nilai digit setiap tempat. Tempat puluh ialah 0.', '50 000 + 2 000 + 600 + 4'],
      ['Susun secara menaik: 34 500, 34 050, 35 400', ['34 050, 34 500, 35 400', '35 400, 34 500, 34 050', '34 500, 34 050, 35 400', '34 050, 35 400, 34 500'], 0, 'Menaik bermaksud dari kecil ke besar.', '34 050, 34 500, 35 400'],
      ['Bundarkan 67 849 kepada ribu yang terdekat.', ['68 000', '67 000', '67 800', '70 000'], 0, 'Lihat digit ratus (8). 8 lebih daripada 5, jadi tambah 1 ribu.', '68 000'],
      ['Pola: 85 000, 80 000, 75 000, ___', ['70 000', '65 000', '74 000', '80 000'], 0, 'Setiap nombor berkurang 5 000.', '70 000'],
      ['Nombor manakah paling besar?', ['90 001', '89 999', '9 999', '90 000'], 0, 'Bandingkan digit puluh ribu dahulu, kemudian digit lain.', '90 001']]
});

X(4, 'mt', 1, {
  sp: ['Menambah hingga empat nombor dengan hasil tambah hingga 100 000', 'Menolak dua atau tiga nombor dalam lingkungan 100 000', 'Menyelesaikan operasi bergabung tambah dan tolak', 'Menganggar dan menyemak jawapan', 'Menyelesaikan masalah harian'],
  nota: [
    ['Tambah dengan mengumpul semula', 'Susun nombor ikut nilai tempat. Mula dari sa. Jika jumlah 10 atau lebih, bawa 1 ke tempat sebelah kiri.', ['24 568 + 13 275 = 37 843', '9 999 + 1 = 10 000', '12 000 + 8 500 + 300 = 20 800']],
    ['Tolak dengan mengumpul semula', 'Jika digit atas lebih kecil, pinjam 1 dari tempat sebelah kiri (1 puluh = 10 sa).', ['50 000 − 1 = 49 999', '73 402 − 25 618 = 47 784', '10 000 − 2 345 = 7 655']],
    ['Operasi bergabung', 'Tambah dan tolak dibuat dari kiri ke kanan. Kurungan dibuat dahulu.', ['20 000 + 5 000 − 3 000 = 22 000', '20 000 − (5 000 + 3 000) = 12 000', '45 000 − 15 000 + 2 000 = 32 000']],
    ['Menganggar', 'Bundarkan setiap nombor dahulu untuk dapat jawapan anggaran, kemudian semak jawapan sebenar.', ['19 800 + 30 150 ≈ 20 000 + 30 000 = 50 000', '61 200 − 39 900 ≈ 61 000 − 40 000 = 21 000', 'Jawapan sebenar mesti dekat dengan anggaran']],
    ['Masalah harian', 'Baca soalan. Cari kata kunci: "jumlah", "semua" → tambah. "baki", "beza", "lebih" → tolak.', ['Kilang A buat 15 400 baju, kilang B buat 12 600. Jumlah? 28 000', 'Ada 30 000 tiket, 18 750 dijual. Baki? 11 250', 'Beza 45 000 dan 32 500 ialah 12 500'], 'Lukis gambar rajah bar jika soalan panjang.']
  ],
  q: [['Ada 30 000 tiket. 18 750 telah dijual. Berapa tiket yang belum dijual?', ['11 250', '12 250', '48 750', '11 350'], 0, '"Belum dijual" bermaksud baki. Gunakan tolak.', '30 000 − 18 750 = 11 250'],
      ['20 000 − (5 000 + 3 000) = ?', ['12 000', '18 000', '22 000', '8 000'], 0, 'Selesaikan dalam kurungan dahulu: 5 000 + 3 000.', '20 000 − 8 000 = 12 000'],
      ['Anggaran terbaik bagi 19 800 + 30 150 ialah…', ['50 000', '40 000', '60 000', '49 000'], 0, 'Bundarkan ke ribu terdekat: 20 000 dan 30 000.', '20 000 + 30 000 = 50 000'],
      ['Perkataan manakah biasanya bermaksud tolak?', ['baki', 'jumlah', 'semua', 'dicampur'], 0, 'Apa yang tinggal selepas diambil?', 'Baki.'],
      ['15 400 + 12 600 = ?', ['28 000', '27 000', '28 100', '2 800'], 0, '400 + 600 = 1 000. Bawa 1 ke tempat ribu.', '28 000']]
});

X(4, 'mt', 2, {
  sp: ['Mendarab nombor hingga lima digit dengan nombor satu digit, 10, 100 dan 1 000', 'Membahagi nombor hingga lima digit dengan nombor satu digit, 10, 100 dan 1 000', 'Menyelesaikan operasi bergabung darab dan bahagi', 'Menyelesaikan masalah harian'],
  nota: [
    ['Darab dengan 10, 100, 1 000', 'Tambah satu, dua atau tiga sifar di belakang nombor.', ['46 × 10 = 460', '46 × 100 = 4 600', '46 × 1 000 = 46 000']],
    ['Darab dengan nombor satu digit', 'Darab setiap digit dari kanan. Bawa puluh ke tempat sebelah kiri.', ['1 234 × 3 = 3 702', '2 507 × 4 = 10 028', '9 999 × 5 = 49 995']],
    ['Bahagi dengan 10, 100, 1 000', 'Buang satu, dua atau tiga sifar di belakang.', ['5 400 ÷ 10 = 540', '5 400 ÷ 100 = 54', '54 000 ÷ 1 000 = 54']],
    ['Bahagi panjang', 'Bahagi dari kiri. Darab, tolak, turunkan digit seterusnya. Mungkin ada baki.', ['848 ÷ 4 = 212', '1 365 ÷ 5 = 273', '17 ÷ 5 = 3 baki 2'], 'Semak: jawapan × pembahagi + baki = nombor asal.'],
    ['Masalah harian', '"Setiap", "sama banyak", "berapa kumpulan" ialah kata kunci darab atau bahagi.', ['Setiap kotak ada 24 biskut. 5 kotak = 120 biskut', '360 murid dibahagi sama rata ke 9 kelas = 40 murid sekelas', '1 buku RM12. 8 buku = RM96']]
  ],
  q: [['46 × 100 = ?', ['4 600', '460', '46 000', '4 060'], 0, 'Tambah dua sifar di belakang.', '4 600'],
      ['5 400 ÷ 100 = ?', ['54', '540', '5', '504'], 0, 'Buang dua sifar.', '54'],
      ['17 ÷ 5 = ?', ['3 baki 2', '3', '4 baki 3', '2 baki 7'], 0, '5 × 3 = 15. Berapa tinggal daripada 17?', '3 baki 2'],
      ['360 murid dibahagi sama rata ke 9 kelas. Berapa murid setiap kelas?', ['40', '36', '45', '351'], 0, 'Sama rata bermaksud bahagi: 360 ÷ 9.', '40 murid'],
      ['Setiap kotak ada 24 biskut. Berapa biskut dalam 5 kotak?', ['120', '29', '100', '124'], 0, '"Setiap" dengan banyak kotak → darab.', '24 × 5 = 120']]
});

X(4, 'mt', 3, {
  sp: ['Mengenal pecahan wajar, pecahan tak wajar dan nombor bercampur', 'Menukar pecahan tak wajar kepada nombor bercampur dan sebaliknya', 'Menentukan pecahan setara dan pecahan termudah', 'Menambah dan menolak pecahan'],
  nota: [
    ['Tiga jenis pecahan', 'Wajar: pengangka lebih kecil (3/4). Tak wajar: pengangka lebih besar (7/4). Nombor bercampur: nombor bulat + pecahan (1 3/4).', ['2/5 ialah pecahan wajar', '9/4 ialah pecahan tak wajar', '2 1/4 ialah nombor bercampur']],
    ['Tukar pecahan tak wajar', 'Bahagi pengangka dengan penyebut. Hasil bahagi = nombor bulat. Baki = pengangka baharu.', ['7/4 = 1 3/4 (7 ÷ 4 = 1 baki 3)', '11/3 = 3 2/3', '2 1/5 = 11/5 (2 × 5 + 1 = 11)']],
    ['Pecahan setara dan termudah', 'Darab atau bahagi pengangka dan penyebut dengan nombor yang sama.', ['1/2 = 2/4 = 4/8', '6/9 = 2/3 (bahagi dengan 3)', '4/10 = 2/5']],
    ['Tambah dan tolak', 'Penyebut mesti sama. Jika berbeza, tukar kepada pecahan setara dahulu.', ['2/7 + 3/7 = 5/7', '1/2 + 1/4 = 2/4 + 1/4 = 3/4', '5/6 − 1/3 = 5/6 − 2/6 = 3/6 = 1/2'], 'Tambah atau tolak pengangka sahaja. Penyebut kekal.']
  ],
  q: [['7/4 sebagai nombor bercampur ialah…', ['1 3/4', '3/4', '1 4/7', '7 1/4'], 0, '7 ÷ 4 = 1 baki 3.', '1 3/4'],
      ['Pecahan termudah bagi 6/9 ialah…', ['2/3', '3/6', '1/3', '6/9'], 0, 'Bahagi atas dan bawah dengan 3.', '2/3'],
      ['5/6 − 1/3 = ?', ['1/2', '4/3', '4/6', '1/3'], 0, 'Tukar 1/3 kepada 2/6 dahulu.', '3/6 = 1/2'],
      ['Yang manakah pecahan tak wajar?', ['9/4', '3/4', '1 1/2', '1/9'], 0, 'Pengangka lebih besar daripada penyebut.', '9/4'],
      ['2 1/5 = ?/5', ['11', '7', '3', '10'], 0, '2 × 5 + 1.', '11/5']]
});

X(4, 'mt', 4, {
  sp: ['Mengenal perpuluhan hingga tiga tempat perpuluhan', 'Menukar pecahan kepada perpuluhan dan sebaliknya', 'Membanding dan menyusun perpuluhan', 'Membundarkan perpuluhan', 'Menambah dan menolak perpuluhan'],
  nota: [
    ['Nilai tempat perpuluhan', 'Selepas titik: persepuluh, perseratus, perseribu.', ['0.4 = 4 persepuluh', '0.07 = 7 perseratus', '2.315 = 2 + 3 persepuluh + 1 perseratus + 5 perseribu']],
    ['Pecahan ↔ perpuluhan', 'Penyebut 10, 100 atau 1 000 mudah ditukar.', ['3/10 = 0.3', '25/100 = 0.25', '125/1 000 = 0.125', '1/2 = 5/10 = 0.5']],
    ['Membanding', 'Bandingkan dari kiri. Tambah 0 supaya bilangan tempat perpuluhan sama.', ['0.5 dan 0.45 → 0.50 > 0.45', '1.2 < 1.25', '0.09 < 0.1']],
    ['Tambah dan tolak', 'Susun titik perpuluhan dalam satu lajur.', ['2.45 + 1.3 = 3.75', '5 − 1.25 = 3.75', '0.6 + 0.45 = 1.05'], 'Nombor bulat 5 boleh ditulis 5.00.']
  ],
  q: [['Digit 7 dalam 0.07 bernilai…', ['7 perseratus', '7 persepuluh', '7 perseribu', '7'], 0, 'Kedudukan kedua selepas titik.', '7 perseratus'],
      ['Yang manakah lebih besar?', ['0.5', '0.45'], 0, 'Tulis 0.5 sebagai 0.50.', '0.50 > 0.45'],
      ['5 − 1.25 = ?', ['3.75', '4.25', '3.25', '6.25'], 0, 'Tulis 5 sebagai 5.00.', '3.75'],
      ['1/2 dalam perpuluhan ialah…', ['0.5', '0.2', '1.2', '0.12'], 0, '1/2 = 5/10.', '0.5'],
      ['Bundarkan 3.46 kepada satu tempat perpuluhan.', ['3.5', '3.4', '3.0', '4.0'], 0, 'Lihat digit perseratus (6).', '3.5']]
});

X(4, 'mt', 5, {
  sp: ['Mengenal peratus sebagai per seratus', 'Menukar peratus kepada pecahan dan perpuluhan', 'Menukar pecahan dan perpuluhan kepada peratus'],
  nota: [
    ['Apa itu peratus?', 'Peratus bermaksud daripada 100. 30% bermaksud 30 daripada 100.', ['30% = 30/100', '100% = semuanya', '0% = tiada langsung']],
    ['Peratus → pecahan → perpuluhan', 'Tulis peratus sebagai per 100, kemudian permudahkan.', ['50% = 50/100 = 1/2 = 0.5', '25% = 1/4 = 0.25', '75% = 3/4 = 0.75', '10% = 1/10 = 0.1']],
    ['Peratus dalam kehidupan', 'Peratus banyak digunakan dalam jualan, markah dan bateri.', ['Bateri telefon 80%', 'Diskaun 20%', 'Markah 90% dalam ujian']]
  ],
  q: [['25% sama dengan pecahan…', ['1/4', '1/2', '2/5', '1/25'], 0, '25 daripada 100. Permudahkan.', '1/4'],
      ['0.75 = ?%', ['75', '7.5', '0.75', '750'], 0, 'Darab dengan 100.', '75%'],
      ['Bateri telefon 100% bermaksud…', ['penuh', 'separuh', 'kosong', 'suku'], 0, '100 daripada 100.', 'Penuh.'],
      ['1/10 = ?%', ['10', '1', '100', '0.1'], 0, '1/10 = 10/100.', '10%']]
});

X(4, 'mt', 6, {
  sp: ['Menambah, menolak, mendarab dan membahagi wang hingga RM100 000', 'Menyelesaikan operasi bergabung wang', 'Mengenal simpanan dan pelaburan', 'Mengenal bil, resit dan invois'],
  nota: [
    ['Operasi wang', 'Tulis wang dengan dua tempat perpuluhan dan susun titik dalam satu lajur.', ['RM1 250.50 + RM749.50 = RM2 000.00', 'RM10 000 − RM3 450.75 = RM6 549.25', 'RM12.50 × 4 = RM50.00', 'RM100 ÷ 8 = RM12.50']],
    ['Simpanan dan pelaburan', 'Simpanan: wang disimpan di bank dan mendapat faedah. Pelaburan: wang dilaburkan untuk mendapat keuntungan, tetapi ada risiko.', ['Simpan RM5 seminggu, 10 minggu = RM50', 'Akaun simpanan di bank', 'Membeli saham ialah pelaburan']],
    ['Bil, resit dan invois', 'Bil: senarai bayaran yang perlu dibayar. Resit: bukti sudah membayar. Invois: senarai barang dan harga yang dihantar penjual.', ['Bil elektrik bulanan', 'Resit dari kedai runcit', 'Invois pembekal buku sekolah'], 'Simpan resit sebagai bukti pembelian.']
  ],
  q: [['RM12.50 × 4 = ?', ['RM50.00', 'RM48.00', 'RM16.50', 'RM52.00'], 0, 'RM12 × 4 = RM48, 50 sen × 4 = RM2.', 'RM50.00'],
      ['Dokumen yang menjadi bukti sudah membayar ialah…', ['resit', 'bil', 'invois', 'surat'], 0, 'Kita dapat selepas membayar di kaunter.', 'Resit.'],
      ['Ali simpan RM5 seminggu. Berapa simpanannya selepas 10 minggu?', ['RM50', 'RM15', 'RM5', 'RM105'], 0, 'Darab RM5 dengan 10.', 'RM50'],
      ['RM100 ÷ 8 = ?', ['RM12.50', 'RM12.00', 'RM8.00', 'RM13.50'], 0, '8 × RM12.50 = RM100.', 'RM12.50']]
});

X(4, 'mt', 7, {
  sp: ['Menyatakan waktu dalam sistem 24 jam', 'Menukar sistem 12 jam kepada sistem 24 jam dan sebaliknya', 'Mengetahui hubungan unit masa', 'Menambah, menolak, mendarab dan membahagi unit masa', 'Menentukan tempoh masa'],
  nota: [
    ['Sistem 24 jam', 'Tulis empat digit tanpa titik. Waktu selepas 12 tengah hari: tambah 12 pada jam.', ['7.30 a.m. = 0730', '1.15 p.m. = 1315', '11.45 p.m. = 2345', '12.00 tengah malam = 0000']],
    ['Hubungan unit masa', 'Hafal hubungan ini.', ['1 minit = 60 saat', '1 jam = 60 minit', '1 hari = 24 jam', '1 minggu = 7 hari', '1 tahun = 12 bulan', '1 dekad = 10 tahun', '1 abad = 100 tahun']],
    ['Operasi masa', 'Tambah atau tolak jam dengan jam, minit dengan minit. 60 minit = 1 jam.', ['2 jam 45 minit + 1 jam 30 minit = 4 jam 15 minit', '5 jam − 2 jam 20 minit = 2 jam 40 minit', '3 × 25 minit = 75 minit = 1 jam 15 minit']],
    ['Tempoh masa', 'Kira dari waktu mula hingga waktu tamat. Kira ke jam penuh dahulu.', ['0815 hingga 1045 = 2 jam 30 minit', '9.40 a.m. hingga 11.00 a.m. = 1 jam 20 minit', 'Ahad hingga Rabu = 3 hari']]
  ],
  q: [['1.15 p.m. dalam sistem 24 jam ialah…', ['1315', '0115', '1115', '1515'], 0, 'Tambah 12 pada 1.', '1315'],
      ['2345 dalam sistem 12 jam ialah…', ['11.45 p.m.', '11.45 a.m.', '2.45 p.m.', '9.45 p.m.'], 0, 'Tolak 12 daripada 23.', '11.45 p.m.'],
      ['1 dekad = ? tahun', ['10', '100', '12', '7'], 0, 'Deka bermaksud sepuluh.', '10 tahun'],
      ['0815 hingga 1045 ialah tempoh…', ['2 jam 30 minit', '2 jam', '3 jam 30 minit', '2 jam 15 minit'], 0, '0815 → 1015 = 2 jam. 1015 → 1045 = 30 minit.', '2 jam 30 minit'],
      ['2 jam 45 minit + 1 jam 30 minit = ?', ['4 jam 15 minit', '3 jam 75 minit', '3 jam 15 minit', '4 jam 75 minit'], 0, '45 + 30 = 75 minit = 1 jam 15 minit.', '4 jam 15 minit']]
});

X(4, 'mt', 8, {
  sp: ['Mengukur dan menukar unit panjang (mm, cm, m, km)', 'Mengukur dan menukar unit jisim (g, kg)', 'Mengukur dan menukar unit isi padu cecair (mℓ, ℓ)', 'Menyelesaikan operasi dan masalah ukuran'],
  nota: [
    ['Panjang', 'Gunakan pembaris untuk benda kecil, pita ukur untuk benda panjang.', ['1 cm = 10 mm', '1 m = 100 cm', '1 km = 1 000 m', '2 m 35 cm = 235 cm']],
    ['Jisim', 'Gunakan penimbang. Benda berat dalam kg, benda ringan dalam g.', ['1 kg = 1 000 g', '2.5 kg = 2 500 g', 'Sebiji telur ≈ 50 g', 'Beg beras 10 kg']],
    ['Isi padu cecair', 'Gunakan bikar atau silinder penyukat. Baca skala pada paras mata.', ['1 ℓ = 1 000 mℓ', '1.5 ℓ = 1 500 mℓ', 'Secawan air ≈ 250 mℓ', 'Botol minyak 2 ℓ']],
    ['Operasi ukuran', 'Tukar kepada unit yang sama dahulu, kemudian kira.', ['1 m − 35 cm = 100 cm − 35 cm = 65 cm', '3 × 750 g = 2 250 g = 2.25 kg', '2 ℓ ÷ 4 = 500 mℓ'], 'Besar ke kecil: darab. Kecil ke besar: bahagi.']
  ],
  q: [['2 m 35 cm = ? cm', ['235', '2 035', '23.5', '2 350'], 0, '2 m = 200 cm. Tambah 35.', '235 cm'],
      ['1 m − 35 cm = ?', ['65 cm', '75 cm', '34 cm', '135 cm'], 0, 'Tukar 1 m kepada 100 cm.', '65 cm'],
      ['2 ℓ dituang sama banyak ke dalam 4 gelas. Isi padu setiap gelas…', ['500 mℓ', '200 mℓ', '50 mℓ', '2 000 mℓ'], 0, '2 ℓ = 2 000 mℓ. Bahagi 4.', '500 mℓ'],
      ['Alat yang sesuai untuk mengukur jisim beg beras ialah…', ['penimbang', 'pembaris', 'jam', 'bikar'], 0, 'Jisim = berat.', 'Penimbang.'],
      ['Sebiji telur lebih kurang…', ['50 g', '5 kg', '500 g', '5 g'], 0, 'Telur ringan, tetapi tidak seringan kertas.', 'Kira-kira 50 g.']]
});

X(4, 'mt', 9, {
  sp: ['Mengenal sudut tegak, sudut tirus dan sudut cakah', 'Mengenal garis selari dan garis serenjang', 'Menentukan perimeter segi empat sama, segi empat tepat dan segi tiga', 'Menentukan luas segi empat sama dan segi empat tepat', 'Menentukan isi padu kubus dan kuboid'],
  nota: [
    ['Jenis sudut', 'Tegak = 90°. Tirus < 90°. Cakah > 90° tetapi < 180°.', ['Bucu buku: sudut tegak', 'Jarum jam pukul 1: sudut tirus', 'Jarum jam pukul 4: sudut cakah']],
    ['Garis selari dan serenjang', 'Selari: tidak bertemu walaupun dipanjangkan. Serenjang: bertemu pada sudut tegak.', ['Landasan kereta api: selari', 'Huruf T: serenjang', 'Tepi atas dan bawah papan putih: selari']],
    ['Perimeter', 'Jumlah panjang semua sisi.', ['Segi empat sama sisi 5 cm: 4 × 5 = 20 cm', 'Segi empat tepat 8 cm × 3 cm: 8 + 3 + 8 + 3 = 22 cm', 'Segi tiga 3 cm, 4 cm, 5 cm: 12 cm']],
    ['Luas', 'Bilangan petak unit yang menutup permukaan. Luas = panjang × lebar.', ['6 cm × 4 cm = 24 cm²', 'Segi empat sama sisi 7 cm: 49 cm²', '5 m × 3 m = 15 m²']],
    ['Isi padu', 'Bilangan kiub unit yang mengisi ruang. Isi padu = panjang × lebar × tinggi.', ['Kubus sisi 3 cm: 27 cm³', 'Kuboid 4 cm × 2 cm × 3 cm = 24 cm³', 'Kotak 10 cm × 5 cm × 2 cm = 100 cm³'], 'Perimeter dalam cm, luas dalam cm², isi padu dalam cm³.']
  ],
  q: [['Perimeter segi empat sama bersisi 5 cm ialah…', ['20 cm', '25 cm', '10 cm', '15 cm'], 0, '4 sisi yang sama panjang.', '4 × 5 = 20 cm'],
      ['Luas segi empat tepat 6 cm × 4 cm ialah…', ['24 cm²', '20 cm²', '10 cm²', '24 cm'], 0, 'Panjang × lebar.', '24 cm²'],
      ['Isi padu kubus bersisi 3 cm ialah…', ['27 cm³', '9 cm³', '18 cm³', '12 cm³'], 0, '3 × 3 × 3.', '27 cm³'],
      ['Huruf T menunjukkan garis…', ['serenjang', 'selari', 'bengkok', 'pepenjuru'], 0, 'Dua garis bertemu pada sudut tegak.', 'Serenjang.'],
      ['Jarum jam pada pukul 4 membentuk sudut…', ['cakah', 'tirus', 'tegak', 'lurus'], 0, 'Lebih besar daripada bucu buku.', 'Sudut cakah.']]
});

X(4, 'mt', 10, {
  sp: ['Menentukan kedudukan objek pada koordinat sukuan pertama', 'Menyatakan nisbah dua kuantiti', 'Menyelesaikan masalah kadaran'],
  nota: [
    ['Koordinat', 'Ditulis (x, y). Gerak ke kanan mengikut paksi-x dahulu, kemudian ke atas mengikut paksi-y.', ['(3, 2): 3 ke kanan, 2 ke atas', '(0, 4): tidak ke kanan, 4 ke atas', '(5, 0): 5 ke kanan, di atas paksi-x']],
    ['Nisbah', 'Membandingkan dua kuantiti. Susunan penting.', ['3 epal dan 2 oren: epal kepada oren = 3 : 2', 'oren kepada epal = 2 : 3', '1 guru untuk 20 murid = 1 : 20']],
    ['Kadaran', 'Cari nilai satu unit, kemudian darab.', ['3 pen = RM6, jadi 1 pen = RM2, 5 pen = RM10', '1 kotak ada 12 telur, 4 kotak = 48 telur', '2 kg beras = RM5, 6 kg = RM15'], 'Nisbah 3 : 2 berbeza dengan 2 : 3.']
  ],
  q: [['Ada 3 epal dan 2 oren. Nisbah oren kepada epal ialah…', ['2 : 3', '3 : 2', '2 : 5', '5 : 3'], 0, 'Oren disebut dahulu.', '2 : 3'],
      ['Titik (0, 4) terletak…', ['di atas paksi-y', 'di atas paksi-x', 'di asalan', 'di luar grid'], 0, 'x = 0 bermaksud tidak bergerak ke kanan.', 'Di atas paksi-y.'],
      ['2 kg beras berharga RM5. Berapa harga 6 kg?', ['RM15', 'RM10', 'RM30', 'RM12'], 0, '6 kg ialah 3 kali 2 kg.', 'RM15']]
});

X(4, 'mt', 11, {
  sp: ['Mengumpul dan menyusun data', 'Membina dan mentafsir piktograf', 'Membina dan mentafsir carta palang', 'Menyelesaikan masalah berdasarkan data'],
  nota: [
    ['Mengumpul data', 'Buat soal selidik dan catat dengan gundalan (|||| = 5).', ['Warna kegemaran kelas', 'Bilangan buku dibaca seminggu', 'Cara murid datang ke sekolah']],
    ['Piktograf', 'Satu simbol mewakili beberapa unit. Baca kunci dahulu.', ['🍎 = 2 murid, 🍎🍎🍎 = 6 murid', '⭐ = 5 buku, ⭐⭐ = 10 buku', 'Separuh simbol = separuh nilai']],
    ['Carta palang', 'Palang mewakili kuantiti. Baca skala pada paksi.', ['Palang paling tinggi = paling banyak', 'Beza = palang besar − palang kecil', 'Jumlah = tambah semua palang']]
  ],
  q: [['Dalam piktograf, 🍎 = 4 murid. 🍎🍎🍎 mewakili…', ['12 murid', '3 murid', '7 murid', '4 murid'], 0, '3 simbol, setiap satu 4 murid.', '12 murid'],
      ['Satu ikatan gundalan (empat garis tegak dengan satu garis melintang) bernilai 5. Tiga ikatan bernilai…', ['15', '3', '12', '8'], 0, 'Setiap ikatan 5. Kira lompat 5 tiga kali.', '15'],
      ['Isnin 8 buku, Selasa 5 buku. Berapa beza?', ['3', '13', '40', '5'], 0, 'Beza bermaksud tolak.', '3 buku']]
});
})();
