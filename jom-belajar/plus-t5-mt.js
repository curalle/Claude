/* Tahun 5 Matematik — deeper notes, varied examples, more questions (KSSR Semakan DSKP topics). */
(function () {
const X = (...a) => (window.JBXQ = window.JBXQ || []).push(a);

X(5, 'mt', 0, {
  sp: ['Membaca, menulis dan menentukan nilai digit nombor hingga 1 000 000', 'Mencerakin, membanding dan menyusun nombor', 'Membundar nombor hingga ratus ribu terdekat', 'Mengenal nombor perdana hingga 100'],
  nota: [
    ['Nilai tempat hingga juta', 'Juta, ratus ribu, puluh ribu, ribu, ratus, puluh, sa.', ['1 000 000 = satu juta', '254 316: digit 2 bernilai 200 000', '908 050: digit 8 bernilai 8 000']],
    ['Mencerakin', 'Pecahkan mengikut nilai digit.', ['254 316 = 200 000 + 50 000 + 4 000 + 300 + 10 + 6', '700 205 = 700 000 + 200 + 5']],
    ['Membundar', 'Lihat digit di sebelah kanan.', ['254 316 ≈ 300 000 (ratus ribu)', '254 316 ≈ 250 000 (puluh ribu)', '254 316 ≈ 254 000 (ribu)']],
    ['Nombor perdana', 'Hanya boleh dibahagi dengan 1 dan dirinya sendiri.', ['2, 3, 5, 7, 11, 13', '17, 19, 23, 29', '21 bukan perdana (3 × 7)']]
  ],
  q: [['Nilai digit 8 dalam 908 050 ialah…', ['8 000', '800', '80 000', '8'], 0, 'Kira tempat dari kanan: sa, puluh, ratus, ribu.', '8 000'],
      ['Bundarkan 254 316 kepada puluh ribu terdekat.', ['250 000', '260 000', '254 000', '300 000'], 0, 'Lihat digit ribu (4).', '250 000'],
      ['Yang manakah nombor perdana?', ['29', '21', '27', '25'], 0, 'Cuba bahagi dengan 3 dan 5.', '29']]
});

X(5, 'mt', 1, {
  sp: ['Mendarab hingga 2 digit dengan 2 digit', 'Membahagi nombor dengan 2 digit', 'Menyelesaikan operasi bergabung', 'Menyelesaikan masalah harian'],
  nota: [
    ['Darab dua digit', 'Darab sa, kemudian darab puluh, tambah hasilnya.', ['23 × 14 = 23 × 10 + 23 × 4 = 230 + 92 = 322', '15 × 12 = 180', '40 × 25 = 1 000']],
    ['Bahagi dengan dua digit', 'Anggar dengan sifir yang dekat.', ['144 ÷ 12 = 12', '360 ÷ 15 = 24', '1 000 ÷ 25 = 40']],
    ['Masalah harian', 'Darab untuk banyak kumpulan sama, bahagi untuk kongsi.', ['Sebuah bas 45 tempat duduk, 12 bas = 540', '480 buku dibahagi ke 24 kelas = 20 buku']]
  ],
  q: [['23 × 14 = ?', ['322', '312', '230', '92'], 0, '23 × 10 + 23 × 4.', '322'],
      ['360 ÷ 15 = ?', ['24', '25', '20', '30'], 0, '15 × 24 = 360.', '24'],
      ['12 bas, setiap bas 45 tempat duduk. Jumlah tempat duduk…', ['540', '57', '450', '560'], 0, 'Darab 45 dengan 12.', '540']]
});

X(5, 'mt', 2, {
  sp: ['Menambah dan menolak nombor bercampur', 'Mendarab pecahan dengan nombor bulat', 'Menukar pecahan tak wajar dan nombor bercampur'],
  nota: [
    ['Nombor bercampur', 'Nombor bulat + pecahan wajar.', ['1 1/2 = 3/2', '2 3/4 = 11/4', '7/3 = 2 1/3']],
    ['Tambah dan tolak', 'Tambah nombor bulat, kemudian pecahan.', ['1 1/4 + 2 2/4 = 3 3/4', '3 1/2 − 1 1/4 = 2 1/4', '2/3 + 2/3 = 4/3 = 1 1/3']],
    ['Pecahan × nombor bulat', 'Darab pengangka dengan nombor bulat.', ['1/4 × 8 = 2', '2/5 × 10 = 4', '3/4 daripada 20 = 15']]
  ],
  q: [['2 3/4 = ?/4', ['11', '9', '6', '14'], 0, '2 × 4 + 3.', '11/4'],
      ['3 1/2 − 1 1/4 = ?', ['2 1/4', '2 1/2', '1 1/4', '2'], 0, 'Tukar 1/2 kepada 2/4.', '2 1/4'],
      ['2/5 × 10 = ?', ['4', '20', '2', '5'], 0, '10 ÷ 5 × 2.', '4']]
});

X(5, 'mt', 3, {
  sp: ['Mengenal perpuluhan hingga tiga tempat', 'Menambah, menolak, mendarab dan membahagi perpuluhan', 'Mendarab dan membahagi dengan 10, 100 dan 1 000'],
  nota: [
    ['Tiga tempat perpuluhan', 'Persepuluh, perseratus, perseribu.', ['0.375 = 375/1 000', '2.408: digit 8 bernilai 8 perseribu', '1.05 > 1.005']],
    ['Darab dengan 10, 100, 1 000', 'Titik bergerak ke kanan sebanyak bilangan sifar.', ['0.25 × 10 = 2.5', '0.25 × 100 = 25', '0.025 × 1 000 = 25']],
    ['Bahagi dengan 10, 100, 1 000', 'Titik bergerak ke kiri.', ['45 ÷ 10 = 4.5', '45 ÷ 100 = 0.45', '45 ÷ 1 000 = 0.045']]
  ],
  q: [['0.25 × 100 = ?', ['25', '2.5', '0.025', '250'], 0, 'Titik 2 tempat ke kanan.', '25'],
      ['45 ÷ 1 000 = ?', ['0.045', '0.45', '4.5', '45 000'], 0, 'Titik 3 tempat ke kiri.', '0.045'],
      ['Yang manakah lebih besar?', ['1.05', '1.005'], 0, 'Tulis 1.050 dan 1.005.', '1.05']]
});

X(5, 'mt', 4, {
  sp: ['Menukar pecahan dan perpuluhan kepada peratus', 'Menghitung peratus daripada kuantiti', 'Menyelesaikan masalah peratus'],
  nota: [
    ['Tukar kepada peratus', 'Darab dengan 100%.', ['3/5 = 60%', '0.08 = 8%', '1/8 = 12.5%']],
    ['Peratus daripada kuantiti', 'Peratus/100 × kuantiti.', ['10% daripada 250 = 25', '50% daripada 36 = 18', '75% daripada 40 = 30']],
    ['Kehidupan harian', 'Peratus ada di mana-mana.', ['Markah 18/20 = 90%', '30 daripada 40 murid hadir = 75%', 'Bateri 100% → 40% bermakna 60% telah digunakan']]
  ],
  q: [['3/5 = ?%', ['60', '35', '53', '30'], 0, '3/5 = 6/10 = 60/100.', '60%'],
      ['Markah 18 daripada 20 ialah…', ['90%', '18%', '80%', '20%'], 0, '18/20 = 90/100.', '90%'],
      ['75% daripada 40 = ?', ['30', '75', '10', '35'], 0, '75% = 3/4.', '30']]
});

X(5, 'mt', 5, {
  sp: ['Menyelesaikan operasi wang hingga RM1 000 000', 'Mengenal simpanan, pelaburan, faedah, untung dan rugi', 'Mengurus kewangan secara bijak'],
  nota: [
    ['Operasi wang', 'Susun titik perpuluhan.', ['RM12 500.50 + RM7 499.50 = RM20 000', 'RM100 000 − RM45 250 = RM54 750', 'RM2.50 × 12 = RM30']],
    ['Simpanan dan faedah', 'Bank memberi faedah atas simpanan.', ['RM100 dengan faedah 2% setahun → RM2', 'Simpan RM10 seminggu, setahun ≈ RM520', 'Faedah = ganjaran menyimpan']],
    ['Keperluan dan kehendak', 'Dahulukan keperluan.', ['Keperluan: makanan, buku sekolah', 'Kehendak: mainan baharu, gajet', 'Buat bajet sebelum membeli']]
  ],
  q: [['RM2.50 × 12 = ?', ['RM30', 'RM25', 'RM14.50', 'RM300'], 0, 'RM2 × 12 + 50 sen × 12.', 'RM30'],
      ['Yang manakah keperluan?', ['buku sekolah', 'mainan baharu', 'gajet terkini', 'gula-gula'], 0, 'Benda yang mesti ada.', 'Buku sekolah.'],
      ['Faedah 2% setahun atas RM100 ialah…', ['RM2', 'RM20', 'RM0.20', 'RM102'], 0, '2/100 × RM100.', 'RM2']]
});

X(5, 'mt', 6, {
  sp: ['Menyatakan waktu dalam sistem 24 jam', 'Menghitung tempoh masa', 'Menukar unit masa melibatkan pecahan'],
  nota: [
    ['Sistem 24 jam', 'Jam petang tambah 12.', ['3.45 p.m. = 1545', '8.05 a.m. = 0805', '0030 = 12.30 tengah malam']],
    ['Tempoh masa', 'Kira jam penuh, kemudian minit.', ['0745 hingga 1310 = 5 jam 25 minit', '1430 hingga 1615 = 1 jam 45 minit']],
    ['Penukaran dengan pecahan', 'Darab nilai unit.', ['1/2 jam = 30 minit', '1/3 hari = 8 jam', '1/4 abad = 25 tahun']]
  ],
  q: [['3.45 p.m. = ?', ['1545', '0345', '1345', '1645'], 0, 'Tambah 12 pada 3.', '1545'],
      ['1/3 hari = ? jam', ['8', '3', '12', '6'], 0, '24 ÷ 3.', '8 jam'],
      ['1430 hingga 1615 ialah…', ['1 jam 45 minit', '2 jam 15 minit', '1 jam 15 minit', '2 jam 45 minit'], 0, '1430 → 1530 → 1615.', '1 jam 45 minit']]
});

X(5, 'mt', 7, {
  sp: ['Menukar unit panjang, jisim dan isi padu cecair melibatkan perpuluhan', 'Menyelesaikan masalah ukuran'],
  nota: [
    ['Penukaran perpuluhan', 'Besar ke kecil: darab. Kecil ke besar: bahagi.', ['3.5 km = 3 500 m', '0.8 kg = 800 g', '2.25 ℓ = 2 250 mℓ']],
    ['Masalah ukuran', 'Unit mesti sama sebelum dikira.', ['Larian 1.2 km + 800 m = 2 km', 'Gula 2 kg dibahagi 8 paket = 250 g', 'Air 3 ℓ − 750 mℓ = 2.25 ℓ']]
  ],
  q: [['0.8 kg = ? g', ['800', '80', '8', '8 000'], 0, 'Darab 1 000.', '800 g'],
      ['Gula 2 kg dibahagi sama rata ke dalam 8 paket. Setiap paket…', ['250 g', '25 g', '4 g', '160 g'], 0, '2 kg = 2 000 g. Bahagi 8.', '250 g'],
      ['1.2 km + 800 m = ?', ['2 km', '1.28 km', '9.2 km', '2 000 km'], 0, '1.2 km = 1 200 m.', '2 000 m = 2 km']]
});

X(5, 'mt', 8, {
  sp: ['Mengenal sudut pada poligon', 'Menghitung perimeter dan luas segi empat tepat, segi empat sama dan segi tiga', 'Menghitung isi padu kubus dan kuboid'],
  nota: [
    ['Perimeter', 'Tambah semua sisi.', ['Segi empat sama 9 cm: 36 cm', 'Segi empat tepat 12 cm × 5 cm: 34 cm', 'Segi tiga 6, 8, 10 cm: 24 cm']],
    ['Luas', 'Segi empat: panjang × lebar. Segi tiga: 1/2 × tapak × tinggi.', ['9 cm × 9 cm = 81 cm²', '12 cm × 5 cm = 60 cm²', 'Segi tiga tapak 10, tinggi 6: 30 cm²']],
    ['Isi padu', 'Panjang × lebar × tinggi.', ['Kubus 4 cm: 64 cm³', 'Kuboid 5 × 3 × 2 = 30 cm³', 'Akuarium 50 × 30 × 40 = 60 000 cm³']]
  ],
  q: [['Luas segi tiga dengan tapak 10 cm dan tinggi 6 cm ialah…', ['30 cm²', '60 cm²', '16 cm²', '32 cm²'], 0, '1/2 × 10 × 6.', '30 cm²'],
      ['Isi padu kubus bersisi 4 cm ialah…', ['64 cm³', '16 cm³', '12 cm³', '48 cm³'], 0, '4 × 4 × 4.', '64 cm³'],
      ['Perimeter segi empat tepat 12 cm × 5 cm ialah…', ['34 cm', '60 cm', '17 cm', '24 cm'], 0, '12 + 5 + 12 + 5.', '34 cm']]
});

X(5, 'mt', 9, {
  sp: ['Menentukan koordinat titik dalam sukuan pertama', 'Menyatakan nisbah dan nisbah setara', 'Menyelesaikan masalah kadaran'],
  nota: [
    ['Koordinat', 'Paksi-x dahulu, kemudian paksi-y.', ['(2, 5)', '(6, 1)', '(0, 3)']],
    ['Nisbah setara', 'Darab atau bahagi kedua-dua sebutan.', ['1 : 2 = 2 : 4 = 5 : 10', '3 : 9 = 1 : 3', '4 : 6 = 2 : 3']],
    ['Kadaran', 'Cari nilai seunit dahulu.', ['5 epal RM4, 15 epal RM12', '1 jam 60 km, 2.5 jam 150 km']]
  ],
  q: [['4 : 6 dalam bentuk termudah ialah…', ['2 : 3', '3 : 2', '1 : 2', '4 : 6'], 0, 'Bahagi dengan 2.', '2 : 3'],
      ['5 epal RM4. 15 epal = ?', ['RM12', 'RM20', 'RM8', 'RM60'], 0, '15 ialah 3 kali 5.', 'RM12']]
});

X(5, 'mt', 10, {
  sp: ['Menentukan purata (min)', 'Membina dan mentafsir carta palang dan graf garis', 'Menentukan mod dan julat'],
  nota: [
    ['Purata', 'Jumlah ÷ bilangan data.', ['(2 + 4 + 6) ÷ 3 = 4', 'Markah 70, 80, 90: purata 80', 'Simpanan RM5, RM7, RM9, RM3: purata RM6']],
    ['Mod dan julat', 'Mod: paling kerap. Julat: terbesar − terkecil.', ['4, 7, 7, 9, 10: mod 7, julat 6', '1, 2, 2, 2, 5: mod 2, julat 4']],
    ['Graf garis', 'Menunjukkan perubahan mengikut masa.', ['Suhu setiap jam', 'Tinggi pokok setiap minggu', 'Garis naik = bertambah']]
  ],
  q: [['Purata bagi 70, 80, 90 ialah…', ['80', '240', '70', '90'], 0, 'Jumlah 240 ÷ 3.', '80'],
      ['Julat bagi 4, 7, 7, 9, 10 ialah…', ['6', '7', '10', '4'], 0, 'Terbesar tolak terkecil.', '10 − 4 = 6'],
      ['Graf garis yang naik menunjukkan nilai…', ['bertambah', 'berkurang', 'tidak berubah', 'hilang'], 0, 'Garis menaik ke kanan.', 'Bertambah.']]
});
})();
