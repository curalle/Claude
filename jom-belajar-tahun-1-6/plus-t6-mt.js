/* Tahun 6 Matematik — deeper notes, varied examples, more questions (KSSR Semakan DSKP topics). */
(function () {
const X = (...a) => (window.JBXQ = window.JBXQ || []).push(a);

X(6, 'mt', 0, {
  sp: ['Menyatakan nombor hingga juta dalam perpuluhan dan pecahan', 'Mengenal pasti nombor perdana hingga 100', 'Membundar nombor hingga juta terdekat', 'Menyelesaikan masalah nombor bulat'],
  nota: [
    ['Juta dalam perpuluhan', 'Satu juta = 1 000 000. Nombor besar boleh ditulis ringkas.', ['2 500 000 = 2.5 juta', '750 000 = 0.75 juta', '1 200 000 = 1.2 juta']],
    ['Juta dalam pecahan', 'Gunakan pecahan biasa.', ['500 000 = 1/2 juta', '250 000 = 1/4 juta', '3 750 000 = 3 3/4 juta']],
    ['Nombor perdana', 'Hanya ada dua faktor: 1 dan dirinya sendiri. 1 bukan nombor perdana. 2 satu-satunya nombor perdana genap.', ['2, 3, 5, 7, 11, 13, 17, 19, 23, 29', '31, 37, 41, 43, 47, 53, 59, 61', '9 bukan perdana kerana 9 = 3 × 3']],
    ['Membundar', 'Lihat digit di sebelah kanan tempat yang diminta.', ['4 382 917 ≈ 4 000 000 (juta terdekat)', '4 382 917 ≈ 4 400 000 (ratus ribu terdekat)', '2.47 juta ≈ 2.5 juta (satu tempat perpuluhan)'], 'Faktor ialah nombor yang membahagi tanpa baki.']
  ],
  q: [['1 200 000 = ? juta', ['1.2', '12', '0.12', '120'], 0, '200 000 ialah 0.2 juta.', '1.2 juta'],
      ['250 000 sebagai pecahan juta ialah…', ['1/4 juta', '1/2 juta', '2/5 juta', '1/25 juta'], 0, '1 juta dibahagi 4.', '1/4 juta'],
      ['Nombor perdana genap yang satu-satunya ialah…', ['2', '4', '0', '10'], 0, 'Nombor genap lain boleh dibahagi dengan 2.', '2'],
      ['Yang manakah BUKAN nombor perdana?', ['51', '53', '47', '59'], 0, 'Cuba bahagi dengan 3: 5 + 1 = 6.', '51 = 3 × 17'],
      ['Bundarkan 4 382 917 kepada ratus ribu terdekat.', ['4 400 000', '4 300 000', '4 000 000', '4 380 000'], 0, 'Lihat digit puluh ribu (8).', '4 400 000']]
});

X(6, 'mt', 1, {
  sp: ['Menyelesaikan operasi bergabung tambah, tolak, darab dan bahagi dengan dan tanpa kurungan', 'Mematuhi tertib operasi', 'Menyelesaikan masalah harian melibatkan operasi bergabung'],
  nota: [
    ['Tertib operasi', '1. Kurungan. 2. Darab dan bahagi (dari kiri). 3. Tambah dan tolak (dari kiri).', ['8 + 4 × 3 = 8 + 12 = 20', '(8 + 4) × 3 = 12 × 3 = 36', '20 − 12 ÷ 4 = 20 − 3 = 17']],
    ['Dari kiri ke kanan', 'Operasi yang sama aras dibuat dari kiri.', ['24 ÷ 4 × 2 = 6 × 2 = 12', '50 − 20 + 5 = 30 + 5 = 35', '100 ÷ 10 ÷ 2 = 10 ÷ 2 = 5']],
    ['Masalah harian', 'Tulis ayat matematik dahulu.', ['3 kotak 12 pensel ditambah 5 pensel: 3 × 12 + 5 = 41', 'RM50 dibahagi 4 orang selepas tolak RM10: (50 − 10) ÷ 4 = RM10', '2 baris 15 kerusi dan 3 baris 10 kerusi: 2 × 15 + 3 × 10 = 60'], 'Salah tertib = jawapan salah walaupun pengiraan betul.']
  ],
  q: [['24 ÷ 4 × 2 = ?', ['12', '3', '48', '6'], 0, 'Bahagi dan darab sama aras. Buat dari kiri.', '6 × 2 = 12'],
      ['(50 − 10) ÷ 4 = ?', ['10', '47.5', '15', '40'], 0, 'Selesaikan dalam kurungan dahulu, kemudian bahagi.', '40 ÷ 4 = 10'],
      ['2 × 15 + 3 × 10 = ?', ['60', '330', '450', '75'], 0, 'Darab dahulu, kemudian tambah.', '30 + 30 = 60'],
      ['50 − 20 + 5 = ?', ['35', '25', '45', '15'], 0, 'Tolak dan tambah dari kiri.', '30 + 5 = 35']]
});

X(6, 'mt', 2, {
  sp: ['Menambah dan menolak pecahan dan nombor bercampur', 'Mendarab pecahan dengan nombor bulat dan pecahan', 'Membahagi pecahan dengan nombor bulat dan pecahan', 'Menyelesaikan masalah pecahan'],
  nota: [
    ['Tambah dan tolak', 'Samakan penyebut. Tukar nombor bercampur kepada pecahan tak wajar jika perlu.', ['1/3 + 1/6 = 2/6 + 1/6 = 1/2', '2 1/2 − 1 3/4 = 5/2 − 7/4 = 10/4 − 7/4 = 3/4', '3/5 + 4/5 = 7/5 = 1 2/5']],
    ['Darab', 'Darab pengangka dengan pengangka, penyebut dengan penyebut.', ['2/3 × 6 = 12/3 = 4', '1/2 × 3/4 = 3/8', '3/4 daripada 24 = 18']],
    ['Bahagi', 'Darab dengan salingan (terbalikkan pecahan pembahagi).', ['3/4 ÷ 3 = 3/4 × 1/3 = 1/4', '1/2 ÷ 1/4 = 1/2 × 4 = 2', '6 ÷ 2/3 = 6 × 3/2 = 9'], 'Ada berapa 1/4 dalam 1/2? Dua!']
  ],
  q: [['1/2 ÷ 1/4 = ?', ['2', '1/8', '1/2', '4'], 0, 'Ada berapa suku dalam separuh?', '2'],
      ['2/3 × 6 = ?', ['4', '12', '2/18', '3'], 0, '2 × 6 = 12, kemudian bahagi 3.', '4'],
      ['1/3 + 1/6 = ?', ['1/2', '2/9', '1/9', '2/6'], 0, 'Tukar 1/3 kepada 2/6.', '3/6 = 1/2'],
      ['6 ÷ 2/3 = ?', ['9', '4', '12', '3'], 0, 'Darab dengan salingan 3/2.', '9']]
});

X(6, 'mt', 3, {
  sp: ['Mendarab perpuluhan dengan nombor bulat dan perpuluhan', 'Membahagi perpuluhan dengan nombor bulat', 'Menukar pecahan dan perpuluhan', 'Menyelesaikan masalah perpuluhan'],
  nota: [
    ['Darab perpuluhan', 'Darab seperti nombor bulat, kemudian kira jumlah tempat perpuluhan.', ['0.3 × 4 = 1.2', '1.5 × 0.2 = 0.30 = 0.3', '2.05 × 3 = 6.15']],
    ['Bahagi perpuluhan', 'Letakkan titik perpuluhan jawapan tepat di atas titik nombor yang dibahagi.', ['4.8 ÷ 4 = 1.2', '0.36 ÷ 6 = 0.06', '7.5 ÷ 3 = 2.5']],
    ['Pecahan ↔ perpuluhan', 'Bahagi pengangka dengan penyebut.', ['3/8 = 0.375', '1/5 = 0.2', '0.125 = 1/8']]
  ],
  q: [['0.3 × 4 = ?', ['1.2', '12', '0.12', '0.7'], 0, '3 × 4 = 12, satu tempat perpuluhan.', '1.2'],
      ['1.5 × 0.2 = ?', ['0.3', '3', '0.03', '1.7'], 0, '15 × 2 = 30, dua tempat perpuluhan.', '0.30 = 0.3'],
      ['4.8 ÷ 4 = ?', ['1.2', '12', '0.12', '1.02'], 0, '48 ÷ 4 = 12.', '1.2'],
      ['3/8 dalam perpuluhan ialah…', ['0.375', '0.38', '3.8', '0.83'], 0, '3 ÷ 8.', '0.375']]
});

X(6, 'mt', 4, {
  sp: ['Menyatakan peratus lebih daripada 100%', 'Menghitung peratus daripada kuantiti', 'Menghitung peratus kenaikan dan penurunan', 'Menyelesaikan masalah peratus'],
  nota: [
    ['Peratus daripada kuantiti', 'Tukar peratus kepada pecahan per 100, kemudian darab.', ['20% daripada 150 = 30', '5% daripada 400 = 20', '125% daripada 80 = 100']],
    ['Lebih daripada 100%', 'Lebih daripada keseluruhan.', ['150% = 1.5 = 1 1/2', '200% = dua kali ganda', 'Pokok setinggi 120% berbanding tahun lepas']],
    ['Kenaikan dan penurunan', 'Peratus perubahan = perubahan ÷ asal × 100%.', ['RM50 naik ke RM60: naik 20%', '80 murid turun ke 60: turun 25%', 'Gaji RM2 000 naik 10%: RM2 200']]
  ],
  q: [['125% daripada 80 = ?', ['100', '80', '125', '60'], 0, '125% = 1.25.', '100'],
      ['Harga naik dari RM50 ke RM60. Peratus kenaikan ialah…', ['20%', '10%', '60%', '16%'], 0, 'Perubahan RM10 ÷ asal RM50 × 100%.', '20%'],
      ['200% bermaksud…', ['dua kali ganda', 'separuh', 'sama', 'tiada'], 0, '200/100 = 2.', 'Dua kali ganda.']]
});

X(6, 'mt', 5, {
  sp: ['Menghitung untung dan rugi', 'Menghitung diskaun dan harga jualan', 'Menghitung faedah mudah', 'Mengenal pasti cukai, aset dan liabiliti secara asas'],
  nota: [
    ['Untung dan rugi', 'Untung = jual − kos (jika jual lebih tinggi). Rugi = kos − jual.', ['Kos RM40, jual RM55: untung RM15', 'Kos RM30, jual RM24: rugi RM6', 'Peratus untung = untung ÷ kos × 100%']],
    ['Diskaun', 'Potongan harga. Harga jualan = harga asal − diskaun.', ['Baju RM80, diskaun 25%: RM80 − RM20 = RM60', 'Kasut RM120, diskaun 10%: RM108', 'Beg RM50, diskaun RM5: RM45']],
    ['Faedah mudah', 'Faedah = prinsipal × kadar × masa.', ['RM1 000, 3% setahun, 1 tahun: RM30', 'RM500, 4% setahun, 2 tahun: RM40', 'Jumlah wang = prinsipal + faedah']],
    ['Aset dan liabiliti', 'Aset: harta yang dimiliki. Liabiliti: hutang yang perlu dibayar.', ['Aset: rumah, simpanan, kenderaan', 'Liabiliti: pinjaman kereta, hutang kad kredit'], 'Berbelanja ikut keperluan, bukan kehendak.']
  ],
  q: [['Baju RM80 diberi diskaun 25%. Harga jualan ialah…', ['RM60', 'RM20', 'RM55', 'RM75'], 0, '25% daripada RM80 = RM20.', 'RM80 − RM20 = RM60'],
      ['Faedah mudah bagi RM1 000 pada kadar 3% setahun untuk 1 tahun ialah…', ['RM30', 'RM300', 'RM3', 'RM1 030'], 0, 'RM1 000 × 3/100 × 1.', 'RM30'],
      ['Pinjaman kereta ialah contoh…', ['liabiliti', 'aset', 'faedah', 'diskaun'], 0, 'Hutang yang perlu dibayar.', 'Liabiliti.'],
      ['Kos RM40, dijual RM55. Untungnya…', ['RM15', 'RM95', 'RM55', 'RM40'], 0, 'Jual tolak kos.', 'RM15']]
});

X(6, 'mt', 6, {
  sp: ['Menukar unit masa melibatkan pecahan dan perpuluhan', 'Menghitung tempoh masa merentas hari', 'Menyelesaikan masalah masa dalam sistem 24 jam'],
  nota: [
    ['Penukaran dengan pecahan', 'Darab dengan nilai unit.', ['1/4 jam = 15 minit', '1/2 hari = 12 jam', '3/4 tahun = 9 bulan']],
    ['Penukaran dengan perpuluhan', 'Darab dengan nilai unit.', ['1.5 jam = 90 minit', '0.5 abad = 50 tahun', '2.5 hari = 60 jam']],
    ['Tempoh merentas tengah malam', 'Kira hingga 2400, kemudian dari 0000.', ['2200 hingga 0130 = 3 jam 30 minit', '2345 hingga 0015 = 30 minit', 'Bas bertolak 2130, tiba 0600 esok: 8 jam 30 minit']]
  ],
  q: [['1.5 jam = ? minit', ['90', '150', '75', '105'], 0, '1 jam = 60 minit, 0.5 jam = 30 minit.', '90 minit'],
      ['3/4 tahun = ? bulan', ['9', '3', '7', '4'], 0, '12 ÷ 4 × 3.', '9 bulan'],
      ['2200 hingga 0130 ialah tempoh…', ['3 jam 30 minit', '2 jam 30 minit', '20 jam 30 minit', '4 jam'], 0, '2200 → 2400 = 2 jam. 0000 → 0130 = 1 jam 30 minit.', '3 jam 30 minit']]
});

X(6, 'mt', 7, {
  sp: ['Menyelesaikan masalah panjang, jisim dan isi padu cecair melibatkan perpuluhan dan pecahan', 'Menukar unit ukuran melibatkan pecahan'],
  nota: [
    ['Penukaran dengan pecahan', 'Darab dengan nilai unit.', ['3/4 km = 750 m', '1/2 kg = 500 g', '2/5 ℓ = 400 mℓ']],
    ['Masalah ukuran', 'Tukar ke unit sama, kemudian kira.', ['Tali 5 m dipotong 8 sama panjang: 62.5 cm setiap satu', '3 beg 2.4 kg = 7.2 kg', 'Jus 1.5 ℓ dituang ke cawan 250 mℓ: 6 cawan']]
  ],
  q: [['3/4 km = ? m', ['750', '75', '340', '7 500'], 0, '1 km = 1 000 m. 1 000 ÷ 4 × 3.', '750 m'],
      ['Jus 1.5 ℓ dituang ke dalam cawan 250 mℓ. Berapa cawan penuh?', ['6', '5', '4', '15'], 0, '1.5 ℓ = 1 500 mℓ. Bahagi 250.', '6 cawan'],
      ['2/5 ℓ = ? mℓ', ['400', '250', '25', '40'], 0, '1 000 ÷ 5 × 2.', '400 mℓ']]
});

X(6, 'mt', 8, {
  sp: ['Mengenal pasti ciri poligon sekata', 'Mengenal pasti bahagian bulatan: pusat, jejari, diameter, lilitan', 'Menghitung perimeter, luas dan isi padu bentuk gabungan'],
  nota: [
    ['Poligon sekata', 'Semua sisi dan sudut sama.', ['Segi tiga sama sisi: 3 sudut 60°', 'Segi empat sama: 4 sudut 90°', 'Pentagon sekata: 5 sisi', 'Heksagon sekata: 6 sisi, sudut 120°']],
    ['Bulatan', 'Pusat di tengah. Jejari dari pusat ke lilitan. Diameter = 2 × jejari.', ['Jejari 5 cm → diameter 10 cm', 'Diameter 14 cm → jejari 7 cm', 'Lilitan ialah garis luar bulatan']],
    ['Bentuk gabungan', 'Pecahkan kepada bentuk mudah, kira setiap satu, kemudian tambah.', ['Bentuk L = dua segi empat tepat', 'Luas rumah kotak = segi empat + segi tiga', 'Isi padu tangga kubus = jumlah setiap kubus'], 'Luas segi tiga = 1/2 × tapak × tinggi.']
  ],
  q: [['Diameter bulatan 14 cm. Jejarinya…', ['7 cm', '28 cm', '14 cm', '3.5 cm'], 0, 'Jejari ialah separuh diameter.', '7 cm'],
      ['Luas segi tiga dengan tapak 8 cm dan tinggi 5 cm ialah…', ['20 cm²', '40 cm²', '13 cm²', '26 cm²'], 0, '1/2 × 8 × 5.', '20 cm²'],
      ['Heksagon sekata ada berapa sisi?', ['6', '5', '8', '7'], 0, 'Heksa = enam.', '6 sisi'],
      ['Setiap sudut segi tiga sama sisi ialah…', ['60°', '90°', '45°', '120°'], 0, '180° dibahagi 3.', '60°']]
});

X(6, 'mt', 9, {
  sp: ['Menentukan jarak antara dua titik pada satah koordinat (mengufuk dan mencancang)', 'Menyatakan nisbah dalam bentuk termudah', 'Menyelesaikan masalah nisbah dan kadaran'],
  nota: [
    ['Jarak koordinat', 'Jarak mengufuk: beza nilai x. Jarak mencancang: beza nilai y.', ['(2, 3) ke (7, 3): 5 unit', '(4, 1) ke (4, 6): 5 unit', '(0, 0) ke (6, 0): 6 unit']],
    ['Nisbah termudah', 'Bahagi kedua-dua nombor dengan faktor sepunya terbesar.', ['6 : 8 = 3 : 4', '10 : 15 = 2 : 3', '12 : 4 = 3 : 1']],
    ['Kadaran', 'Cari nilai satu unit, kemudian darab.', ['4 buku = RM24, 7 buku = RM42', 'Kereta 60 km dalam 1 jam, 3 jam = 180 km', 'Resipi 2 cawan tepung untuk 10 kek, 6 cawan untuk 30 kek']]
  ],
  q: [['Jarak antara (2, 3) dan (7, 3) ialah…', ['5 unit', '10 unit', '3 unit', '9 unit'], 0, 'Nilai y sama. Tolak nilai x.', '7 − 2 = 5 unit'],
      ['Nisbah termudah bagi 10 : 15 ialah…', ['2 : 3', '3 : 2', '1 : 5', '5 : 10'], 0, 'Bahagi dengan 5.', '2 : 3'],
      ['4 buku = RM24. 7 buku = ?', ['RM42', 'RM28', 'RM48', 'RM35'], 0, '1 buku RM6.', 'RM42']]
});

X(6, 'mt', 10, {
  sp: ['Membina dan mentafsir carta pai', 'Menentukan mod, median, min dan julat', 'Memerihalkan kebarangkalian sesuatu peristiwa'],
  nota: [
    ['Carta pai', 'Bulatan dibahagi mengikut peratus atau pecahan.', ['Separuh bulatan = 50%', 'Suku bulatan = 25%', 'Jumlah semua sektor = 100%']],
    ['Mod, median, min, julat', 'Data: 3, 5, 5, 7, 10.', ['Mod (paling kerap) = 5', 'Median (tengah selepas disusun) = 5', 'Min (purata) = 30 ÷ 5 = 6', 'Julat (terbesar − terkecil) = 7']],
    ['Kebarangkalian', 'Peluang sesuatu berlaku.', ['Mustahil: matahari terbit dari barat', 'Kurang berkemungkinan: hujan salji di Kuala Lumpur', 'Sama kemungkinan: syiling jatuh kepala atau bunga', 'Pasti: esok selepas hari ini']]
  ],
  q: [['Median bagi 3, 5, 5, 7, 10 ialah…', ['5', '6', '7', '3'], 0, 'Nombor di tengah selepas disusun.', '5'],
      ['Julat bagi 3, 5, 5, 7, 10 ialah…', ['7', '10', '13', '5'], 0, 'Terbesar tolak terkecil.', '10 − 3 = 7'],
      ['Melambung syiling: kepala atau bunga ialah…', ['sama kemungkinan', 'mustahil', 'pasti', 'kurang berkemungkinan'], 0, 'Dua kemungkinan dengan peluang sama.', 'Sama kemungkinan.'],
      ['Dalam carta pai, suku bulatan mewakili…', ['25%', '50%', '75%', '10%'], 0, 'Suku = 1/4.', '25%']]
});
})();
