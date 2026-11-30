/* Tahun 1 Bahasa Melayu (KP2027) — simple notes with picture examples, more questions. */
(function () {
const X = (...a) => (window.JBXQ = window.JBXQ || []).push(a);

X(1, 'bm', 0, {
  sp: ['Mengenal, menyebut dan menulis huruf vokal a, e, i, o, u', 'Membezakan huruf besar dan huruf kecil vokal', 'Mengenal perkataan yang bermula dengan huruf vokal'],
  nota: [
    ['Lima huruf vokal', 'Sebut dengan mulut terbuka.', ['a — ayam 🐔', 'e — emak', 'i — ikan 🐟', 'o — oren 🍊', 'u — ular 🐍']],
    ['Huruf besar dan kecil', 'Setiap huruf ada huruf besar dan huruf kecil.', ['A a', 'E e', 'I i', 'O o', 'U u']],
    ['Vokal di tengah perkataan', 'Vokal juga ada di tengah dan di hujung perkataan.', ['b-a-t-u', 'b-u-k-u', 'k-o-t-a-k'], 'Setiap perkataan Bahasa Melayu ada sekurang-kurangnya satu vokal.']
  ],
  ex: { 1: ['a — angsa', 'a — anak'], 2: ['i — itik', 'i — ibu'], 3: ['u — udang', 'u — ubi'] },
  q: [['"Itik" bermula dengan huruf…', ['i', 'e', 'a', 'u'], 0, 'Sebut perlahan: i… tik.', 'Itik bermula dengan i.'],
      ['Huruf besar bagi "e" ialah…', ['E', 'F', 'B', 'e'], 0, 'Huruf besar lebih tinggi.', 'E'],
      ['"Udang" bermula dengan huruf…', ['u', 'o', 'a', 'i'], 0, 'Sebut: u… dang.', 'Udang bermula dengan u.'],
      ['Berapa vokal dalam perkataan "buku"?', ['2', '1', '4', '3'], 0, 'Cari a, e, i, o, u dalam b-u-k-u.', 'Dua huruf u.']]
});

X(1, 'bm', 1, {
  sp: ['Mengenal, menyebut dan menulis huruf konsonan', 'Mengenal huruf besar dan huruf kecil konsonan', 'Menyusun huruf mengikut abjad'],
  nota: [
    ['Huruf konsonan', 'Semua huruf selain a, e, i, o, u.', ['b — bola ⚽', 'c — cawan ☕', 'd — durian', 'g — gajah 🐘', 'k — kucing 🐱']],
    ['Lebih banyak konsonan', 'Sebut bunyinya.', ['m — meja', 'n — nasi 🍚', 'p — payung ☂️', 'r — rumah 🏠', 't — topi 🧢']],
    ['Urutan abjad', 'Abjad ada 26 huruf, dari a hingga z.', ['a b c d e', 'f g h i j', 'k l m n o'], 'Nyanyikan lagu ABC untuk ingat urutan.']
  ],
  ex: { 0: ['g, h, j, l, n, p, r, t'], 3: ['c — cawan', 'p — payung'] },
  q: [['"Payung" bermula dengan huruf…', ['p', 'b', 'q', 'd'], 0, 'Sebut: pa… yung.', 'p'],
      ['Huruf selepas "c" ialah…', ['d', 'b', 'e', 'a'], 0, 'a, b, c, …', 'd'],
      ['"Rumah" bermula dengan huruf…', ['r', 'l', 'n', 'm'], 0, 'Sebut: ru… mah.', 'r'],
      ['Huruf kecil bagi "G" ialah…', ['g', 'q', 'j', 'y'], 0, 'Huruf g ada ekor di bawah.', 'g']]
});

X(1, 'bm', 2, {
  sp: ['Membunyikan suku kata terbuka KV', 'Menggabungkan konsonan dan vokal', 'Membaca suku kata dengan lancar'],
  nota: [
    ['Keluarga ba', 'b + vokal.', ['ba be bi bo bu']],
    ['Keluarga ka dan sa', 'k + vokal, s + vokal.', ['ka ke ki ko ku', 'sa se si so su']],
    ['Keluarga ma dan la', 'm + vokal, l + vokal.', ['ma me mi mo mu', 'la le li lo lu'], 'Sebut konsonan dan vokal dengan cepat supaya bunyi bersambung.']
  ],
  q: [['k + u = ?', ['ku', 'uk', 'ka', 'ki'], 0, 'Konsonan dahulu, kemudian vokal.', 'ku'],
      ['l + a = ?', ['la', 'al', 'le', 'li'], 0, 'Sebut l… a.', 'la'],
      ['Yang manakah suku kata dalam keluarga "ma"?', ['mi', 'ni', 'bi', 'si'], 0, 'Bermula dengan bunyi m.', 'mi']]
});

X(1, 'bm', 3, {
  sp: ['Membaca perkataan KV + KV', 'Memadankan perkataan dengan gambar', 'Mengeja perkataan dua suku kata'],
  nota: [
    ['Benda di rumah', 'Dua suku kata terbuka.', ['me-ja = meja', 'su-du = sudu 🥄', 'pa-su = pasu']],
    ['Haiwan', 'Baca dan bayangkan.', ['ku-da = kuda 🐴', 'ru-sa = rusa 🦌', 'pa-ri = pari (ikan)']],
    ['Makanan', 'Perkataan yang kita makan.', ['ro-ti = roti 🍞', 'ku-ih = kuih', 'gu-la = gula']]
  ],
  q: [['ro + ti = ?', ['roti', 'tiro', 'rota', 'ruti'], 0, 'Sebut ro, kemudian ti.', 'roti 🍞'],
      ['Gambar 🍞 ialah…', ['roti', 'nasi', 'mee', 'kuih'], 0, 'Kita makan dengan mentega.', 'Roti.'],
      ['Eja "sudu".', ['s-u-d-u', 's-u-t-u', 's-o-d-u', 'd-u-s-u'], 0, 'su + du.', 's-u-d-u']]
});

X(1, 'bm', 4, {
  sp: ['Membunyikan suku kata tertutup KVK', 'Membaca perkataan yang mengandungi suku kata KVK', 'Membina perkataan baharu'],
  nota: [
    ['KVK di hujung', 'Suku kata kedua tertutup.', ['ma-kan', 'ja-lan', 'ka-tak 🐸', 'bu-lan 🌙']],
    ['KVK di awal', 'Suku kata pertama tertutup.', ['lam-pu 💡', 'pin-tu 🚪', 'tan-duk']],
    ['Tukar satu huruf', 'Satu huruf berbeza, perkataan baharu.', ['katak → kotak', 'bulan → bukan', 'pintu → pinta']]
  ],
  q: [['pin + tu = ?', ['pintu', 'tupin', 'pinta', 'pantu'], 0, 'Sebut pin, kemudian tu.', 'pintu 🚪'],
      ['Gambar 🌙 ialah…', ['bulan', 'bintang', 'bukan', 'bilik'], 0, 'Bersinar pada waktu malam.', 'Bulan.'],
      ['Tukar huruf "a" dalam "katak" kepada "o" (k_tak). Perkataan baharu ialah…', ['kotak', 'kutak', 'ketak', 'katok'], 0, 'Tukar huruf vokal pertama.', 'Kotak 📦']]
});

X(1, 'bm', 5, {
  sp: ['Membaca ayat mudah dengan sebutan yang betul', 'Membina ayat mudah berdasarkan gambar', 'Menggunakan huruf besar dan noktah'],
  nota: [
    ['Siapa + buat apa', 'Ayat mudah ada dua bahagian.', ['Adik / minum susu.', 'Ayah / membaca buku.', 'Kucing / tidur.']],
    ['Ayat berdasarkan gambar', 'Lihat gambar, kemudian sebut ayat.', ['🧒⚽ Ali bermain bola.', '👩‍🍳 Ibu memasak nasi.', '🐦 Burung terbang.']],
    ['Huruf besar dan noktah', 'Mula dengan huruf besar, akhiri dengan noktah.', ['Saya suka epal.', 'Kami pergi ke sekolah.', 'Cikgu baik hati.']]
  ],
  q: [['Ayat manakah betul?', ['Kucing tidur.', 'kucing tidur.', 'Kucing tidur', 'tidur kucing.'], 0, 'Huruf besar di awal, noktah di akhir.', 'Kucing tidur.'],
      ['Lengkapkan: Ayah ___ buku.', ['membaca', 'merah', 'meja', 'manis'], 0, 'Apa yang ayah buat dengan buku?', 'Ayah membaca buku.'],
      ['"Burung terbang." Siapa yang terbang?', ['burung', 'terbang', 'pokok', 'awan'], 0, 'Siapa ialah benda hidup yang buat sesuatu.', 'Burung.']]
});

X(1, 'bm', 6, {
  sp: ['Memberi salam dan bertegur sapa', 'Menggunakan kata sopan: tolong, terima kasih, maaf', 'Menggunakan kata panggilan untuk keluarga dan guru'],
  nota: [
    ['Kata panggilan keluarga', 'Panggil ahli keluarga dengan sopan.', ['ayah, ibu', 'abang, kakak, adik', 'atuk, nenek', 'pak cik, mak cik']],
    ['Masa yang sesuai', 'Pilih kata yang betul.', ['Bila berjumpa: Assalamualaikum', 'Bila diberi sesuatu: Terima kasih', 'Bila meminta: Tolong', 'Bila tersilap: Maafkan saya']],
    ['Menjawab dengan sopan', 'Jawab sapaan orang lain.', ['Terima kasih → Sama-sama', 'Assalamualaikum → Waalaikumussalam', 'Apa khabar? → Khabar baik']]
  ],
  q: [['Kawan kata "Terima kasih". Kamu jawab…', ['Sama-sama', 'Tolong', 'Maaf', 'Selamat malam'], 0, 'Jawapan sopan untuk terima kasih.', 'Sama-sama.'],
      ['"Apa khabar?" Kamu jawab…', ['Khabar baik', 'Terima kasih', 'Tolong', 'Selamat tinggal'], 0, 'Beritahu keadaan diri.', 'Khabar baik.'],
      ['Ibu kepada ayah kamu dipanggil…', ['nenek', 'kakak', 'mak cik', 'adik'], 0, 'Dia lebih tua daripada ibu bapa kamu.', 'Nenek.']]
});
})();
