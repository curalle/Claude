/* Tahun 3 Matematik — deeper notes, varied examples, more questions (KSSR Semakan DSKP topics). */
(function () {
const X = (...a) => (window.JBXQ = window.JBXQ || []).push(a);

X(3, 'mt', 0, {
  sp: ['Membaca, menyebut dan menulis nombor hingga 10 000', 'Menentukan nilai tempat dan nilai digit', 'Membanding, menyusun dan membundar nombor', 'Melengkapkan pola nombor'],
  nota: [
    ['Nilai tempat', 'Ribu, ratus, puluh, sa.', ['4 725: 4 ribu, 7 ratus, 2 puluh, 5 sa', '9 080: 9 ribu, 0 ratus, 8 puluh, 0 sa', '1 006: seribu enam']],
    ['Membundar', 'Puluh atau ratus terdekat.', ['4 725 ≈ 4 730 (puluh)', '4 725 ≈ 4 700 (ratus)', '4 725 ≈ 5 000 (ribu)']],
    ['Pola nombor', 'Tambah atau tolak nilai yang sama.', ['1 000, 2 000, 3 000', '5 500, 5 000, 4 500', '250, 500, 750, 1 000']]
  ],
  q: [['Tulis dalam angka: sembilan ribu lapan puluh', ['9 080', '9 800', '9 008', '980'], 0, 'Tiada ratus: tulis 0 di tempat ratus.', '9 080'],
      ['Pola: 250, 500, 750, ___', ['1 000', '800', '900', '775'], 0, 'Setiap nombor bertambah 250.', '1 000'],
      ['Bundarkan 4 725 kepada ratus terdekat.', ['4 700', '4 800', '4 730', '5 000'], 0, 'Lihat digit puluh (2).', '4 700']]
});

X(3, 'mt', 1, {
  sp: ['Menambah hingga tiga nombor dengan hasil tambah hingga 10 000', 'Menolak nombor dalam lingkungan 10 000', 'Menyelesaikan operasi bergabung tambah dan tolak'],
  nota: [
    ['Tambah', 'Susun ikut nilai tempat, mula dari sa.', ['3 456 + 1 234 = 4 690', '2 999 + 1 = 3 000', '1 200 + 300 + 50 = 1 550']],
    ['Tolak', 'Pinjam jika perlu.', ['5 000 − 1 = 4 999', '7 321 − 2 158 = 5 163', '1 000 − 250 = 750']],
    ['Masalah harian', 'Kenal pasti kata kunci.', ['Ada 2 500 kerusi, 1 300 sudah disusun. Baki 1 200.', 'Kedai jual 1 450 dan 2 380 tin. Jumlah 3 830.']]
  ],
  q: [['5 000 − 1 = ?', ['4 999', '4 000', '5 001', '4 099'], 0, 'Satu kurang daripada 5 000.', '4 999'],
      ['1 200 + 300 + 50 = ?', ['1 550', '1 500', '4 700', '1 250'], 0, 'Tambah satu per satu.', '1 550'],
      ['Ada 2 500 kerusi. 1 300 sudah disusun. Berapa belum disusun?', ['1 200', '3 800', '1 300', '1 100'], 0, 'Untuk mencari baki, tolak yang sudah disusun daripada jumlah.', '1 200']]
});

X(3, 'mt', 2, {
  sp: ['Mendarab nombor hingga empat digit dengan nombor satu digit', 'Mendarab dengan 10, 100 dan 1 000', 'Menghafal sifir 6, 7, 8 dan 9'],
  nota: [
    ['Sifir 6 hingga 9', 'Hafal sedikit setiap hari.', ['6 × 7 = 42', '7 × 8 = 56', '8 × 9 = 72', '9 × 9 = 81']],
    ['Helah sifir 9', 'Jari ke-n dilipat: kiri = puluh, kanan = sa.', ['9 × 3: lipat jari ke-3 → 2 dan 7 = 27', '9 × 6 = 54', 'Digit jawapan sifir 9 sentiasa berjumlah 9']],
    ['Darab dengan 10, 100, 1 000', 'Tambah sifar.', ['25 × 10 = 250', '25 × 100 = 2 500', '7 × 1 000 = 7 000']]
  ],
  q: [['8 × 9 = ?', ['72', '63', '81', '64'], 0, 'Sifir 9: 9, 18, 27, 36, 45, 54, 63, 72.', '72'],
      ['25 × 100 = ?', ['2 500', '250', '25 000', '125'], 0, 'Tambah dua sifar.', '2 500'],
      ['Jumlah digit jawapan 9 × 7 ialah…', ['9', '7', '16', '63'], 0, '9 × 7 = 63. Tambah 6 + 3.', '9']]
});

X(3, 'mt', 3, {
  sp: ['Membahagi nombor hingga empat digit dengan nombor satu digit', 'Membahagi dengan 10, 100 dan 1 000', 'Mengenal baki'],
  nota: [
    ['Bahagi dan sifir', 'Bahagi ialah songsang darab.', ['56 ÷ 7 = 8 kerana 7 × 8 = 56', '81 ÷ 9 = 9', '48 ÷ 6 = 8']],
    ['Baki', 'Bahagian yang tidak cukup untuk satu kumpulan lagi.', ['17 ÷ 4 = 4 baki 1', '25 ÷ 3 = 8 baki 1', '30 ÷ 7 = 4 baki 2']],
    ['Bahagi dengan 10, 100, 1 000', 'Buang sifar.', ['3 400 ÷ 10 = 340', '3 400 ÷ 100 = 34', '7 000 ÷ 1 000 = 7']]
  ],
  q: [['25 ÷ 3 = ?', ['8 baki 1', '8', '7 baki 4', '9'], 0, '3 × 8 = 24. Berapa tinggal?', '8 baki 1'],
      ['3 400 ÷ 100 = ?', ['34', '340', '3 400', '304'], 0, 'Buang dua sifar.', '34'],
      ['56 ÷ 7 = ?', ['8', '7', '9', '6'], 0, '7 × ? = 56.', '8']]
});

X(3, 'mt', 4, {
  sp: ['Mengenal pecahan wajar hingga penyebut 10', 'Menentukan pecahan setara', 'Membanding pecahan', 'Menambah dan menolak pecahan dengan penyebut sama'],
  nota: [
    ['Membaca pecahan', 'Pengangka/penyebut.', ['2/5: dua per lima', '7/10: tujuh per sepuluh', '1/8: satu per lapan']],
    ['Pecahan setara', 'Sama nilai.', ['1/2 = 2/4 = 3/6 = 5/10', '1/3 = 2/6', '2/5 = 4/10']],
    ['Tambah dan tolak', 'Penyebut sama: kira pengangka.', ['1/5 + 2/5 = 3/5', '7/10 − 3/10 = 4/10', '3/8 + 3/8 = 6/8']]
  ],
  q: [['7/10 − 3/10 = ?', ['4/10', '4/0', '10/10', '4/20'], 0, 'Penyebut sama, tolak pengangka.', '4/10'],
      ['2/5 = ?/10', ['4', '2', '5', '10'], 0, 'Penyebut didarab 2.', '4/10'],
      ['Antara 5/8 dan 3/8, yang manakah lebih besar?', ['5/8', '3/8'], 0, 'Penyebut sama: banding pengangka.', '5/8']]
});

X(3, 'mt', 5, {
  sp: ['Mengenal perpuluhan satu tempat dan dua tempat', 'Menukar pecahan persepuluh dan perseratus kepada perpuluhan'],
  nota: [
    ['Persepuluh', 'Satu tempat selepas titik.', ['1/10 = 0.1', '4/10 = 0.4', '1 3/10 = 1.3']],
    ['Perseratus', 'Dua tempat selepas titik.', ['1/100 = 0.01', '25/100 = 0.25', '50/100 = 0.50']],
    ['Wang', 'Sen ditulis sebagai perseratus ringgit.', ['50 sen = RM0.50', 'RM2.05 = 2 ringgit 5 sen', 'RM10.90']]
  ],
  q: [['4/10 = ?', ['0.4', '0.04', '4.0', '40'], 0, 'Satu tempat perpuluhan.', '0.4'],
      ['RM2.05 bermaksud…', ['2 ringgit 5 sen', '2 ringgit 50 sen', '25 ringgit', '205 ringgit'], 0, '05 ialah 5 sen.', '2 ringgit 5 sen'],
      ['25/100 = ?', ['0.25', '2.5', '0.025', '25'], 0, 'Dua tempat perpuluhan.', '0.25']]
});

X(3, 'mt', 6, {
  sp: ['Mengenal peratus sebagai per seratus', 'Menukar pecahan perseratus kepada peratus'],
  nota: [
    ['Peratus', 'Daripada 100.', ['25/100 = 25%', '100/100 = 100%', '7/100 = 7%']],
    ['Peratus harian', 'Di mana kita melihat peratus?', ['Bateri telefon 50%', 'Diskaun 10%', 'Kehadiran 100%']]
  ],
  q: [['7/100 = ?%', ['7', '70', '0.7', '107'], 0, 'Peratus bermaksud per seratus. 7 daripada 100.', '7%'],
      ['Kehadiran 100% bermaksud…', ['hadir setiap hari', 'tidak hadir', 'hadir separuh', 'hadir sekali'], 0, '100 daripada 100.', 'Hadir setiap hari.']]
});

X(3, 'mt', 7, {
  sp: ['Menambah dan menolak wang hingga RM1 000', 'Mendarab dan membahagi wang', 'Menyelesaikan masalah membeli dan menyimpan'],
  nota: [
    ['Tambah dan tolak wang', 'Susun titik perpuluhan.', ['RM12.50 + RM7.30 = RM19.80', 'RM50 − RM23.40 = RM26.60', 'RM100 − RM0.50 = RM99.50']],
    ['Darab dan bahagi wang', 'Sama seperti nombor bulat.', ['RM3.20 × 5 = RM16.00', 'RM12 ÷ 4 = RM3', 'RM9.60 ÷ 3 = RM3.20']],
    ['Menyimpan', 'Rancang simpanan.', ['RM2 sehari, 5 hari = RM10', 'Simpan baki wang belanja', 'Gunakan tabung atau akaun bank']]
  ],
  q: [['RM3.20 × 5 = ?', ['RM16.00', 'RM15.20', 'RM8.20', 'RM16.20'], 0, 'RM3 × 5 = RM15, 20 sen × 5 = RM1.', 'RM16.00'],
      ['RM50 − RM23.40 = ?', ['RM26.60', 'RM27.60', 'RM26.40', 'RM73.40'], 0, 'Tulis RM50 sebagai RM50.00.', 'RM26.60']]
});

X(3, 'mt', 8, {
  sp: ['Membaca dan menulis waktu dalam jam dan minit', 'Menggunakan a.m. dan p.m.', 'Menukar unit masa', 'Menghitung tempoh masa'],
  nota: [
    ['Membaca jam', 'Setiap nombor pada jam = 5 minit.', ['Jarum panjang di 3 = 15 minit', 'Jarum panjang di 9 = 45 minit', '7.45: suku jam sebelum pukul 8']],
    ['a.m. dan p.m.', 'a.m. sebelum tengah hari, p.m. selepas.', ['6.30 a.m.: bangun tidur', '1.00 p.m.: makan tengah hari', '9.00 p.m.: tidur']],
    ['Tempoh', 'Kira dari mula hingga tamat.', ['8.00 a.m. hingga 11.00 a.m. = 3 jam', '2.15 p.m. hingga 2.45 p.m. = 30 minit']]
  ],
  q: [['Jarum panjang di nombor 9 bermaksud…', ['45 minit', '9 minit', '90 minit', '30 minit'], 0, '9 × 5 minit.', '45 minit'],
      ['Makan tengah hari pada pukul 1.00…', ['p.m.', 'a.m.'], 0, 'Selepas tengah hari.', '1.00 p.m.'],
      ['2.15 p.m. hingga 2.45 p.m. ialah…', ['30 minit', '15 minit', '45 minit', '1 jam'], 0, '45 − 15.', '30 minit']]
});

X(3, 'mt', 9, {
  sp: ['Mengukur panjang (mm, cm, m)', 'Mengukur jisim (g, kg)', 'Mengukur isi padu cecair (mℓ, ℓ)', 'Menukar unit ukuran'],
  nota: [
    ['Memilih unit', 'Benda kecil: unit kecil. Benda besar: unit besar.', ['Panjang semut: mm', 'Panjang meja: cm', 'Jarak sekolah: km']],
    ['Penukaran', 'Ingat nilai unit.', ['1 cm = 10 mm', '1 m = 100 cm', '1 kg = 1 000 g', '1 ℓ = 1 000 mℓ']]
  ],
  q: [['Unit yang sesuai untuk panjang semut ialah…', ['mm', 'km', 'm', 'kg'], 0, 'Semut sangat kecil.', 'mm'],
      ['3 kg = ? g', ['3 000', '300', '30', '3 100'], 0, 'Darab 1 000.', '3 000 g']]
});

X(3, 'mt', 10, {
  sp: ['Mengenal bentuk 2D dan 3D serta ciri-cirinya', 'Mengenal paksi simetri', 'Membina bentuk dan pola'],
  nota: [
    ['Ciri bentuk 3D', 'Muka, tepi dan bucu.', ['Kubus: 6 muka, 12 tepi, 8 bucu', 'Kuboid: 6 muka, 12 tepi, 8 bucu', 'Piramid tapak segi empat: 5 muka, 8 tepi, 5 bucu']],
    ['Paksi simetri', 'Lipat dua, kedua-dua bahagian sama.', ['Segi empat sama: 4 paksi', 'Segi empat tepat: 2 paksi', 'Bulatan: banyak paksi', 'Huruf A: 1 paksi']]
  ],
  q: [['Piramid tapak segi empat mempunyai berapa bucu?', ['5', '4', '8', '6'], 0, '4 di tapak + 1 di puncak.', '5 bucu'],
      ['Huruf A mempunyai berapa paksi simetri?', ['1', '2', '0', '4'], 0, 'Lipat menegak di tengah.', '1 paksi'],
      ['Kuboid mempunyai berapa tepi?', ['12', '6', '8', '4'], 0, 'Sama seperti kubus.', '12 tepi']]
});

X(3, 'mt', 11, {
  sp: ['Mengumpul dan menyusun data', 'Membina dan membaca piktograf dan carta palang', 'Menyelesaikan masalah data'],
  nota: [
    ['Piktograf berkunci', 'Satu simbol mewakili lebih daripada satu.', ['⭐ = 2 murid: ⭐⭐⭐ = 6 murid', '🍎 = 5 biji: 🍎🍎 = 10 biji']],
    ['Carta palang', 'Baca skala dengan teliti.', ['Palang sampai 8 = 8 orang', 'Bandingkan palang untuk mencari beza']]
  ],
  q: [['🍎 = 5 biji. 🍎🍎🍎 = ? biji', ['15', '3', '8', '5'], 0, '3 simbol × 5.', '15 biji'],
      ['Palang A sampai 8, palang B sampai 5. Beza ialah…', ['3', '13', '40', '5'], 0, 'Gunakan tolak untuk mencari baki atau beza.', '3']]
});
})();
