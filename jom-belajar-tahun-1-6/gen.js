/* Jom Belajar — Matematik question generators.
   Each returns {q, o, a, h, x, fig?, an?}
   fig = picture shown with the question [template, params, stepIndex]
   an  = step-by-step worked example for the Recall button [template, params] */
(function () {
'use strict';
const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const fmt = n => Number(n).toLocaleString('en-US').replace(/,/g, ' ');
const rm = v => 'RM' + (v).toFixed(2);
function opts(ans, cands, show = String) {
  const set = [ans];
  for (const c of cands) if (set.length < 4 && !set.includes(c) && (typeof c !== 'number' || c >= 0)) set.push(c);
  let k = 1; while (set.length < 4) { const c = typeof ans === 'number' ? ans + k * (k % 2 ? 1 : -1) : ans + k; if (!set.includes(c) && (typeof c !== 'number' || c >= 0)) set.push(c); k++; }
  const sh = set.slice().sort(() => Math.random() - 0.5);
  return { o: sh.map(show), a: sh.indexOf(ans) };
}
const near = (n, s = 1) => [n + s, n - s, n + 10 * s, n - 10 * s, n + 2 * s];
const EM = ['🍎', '⭐', '🎈', '🍬', '🌼', '⚽', '🍓', '✏️'];
const cards = it => ['cards', { it }];

const G = {};
G.count = p => {
  const n = R(3, p.max || 10), e = pick(EM);
  return { q: `Berapa banyak ${e}?`, ...opts(n, near(n)), h: 'Sentuh dan kira satu per satu dari kiri.', x: `Ada ${n}.`, fig: ['count', { e, a: n, op: '=' }, 0], an: ['count', { e, a: n, op: '=' }] };
};
G.add = p => {
  const mx = p.max || 20, a = R(p.min || 1, mx - 1), b = R(1, Math.max(1, Math.min(mx - a, p.bmax || mx))), r = a + b, e = pick(EM);
  const an = r <= 20 ? ['count', { e, a, b, op: '+' }] : ['column', { a, b, op: '+' }];
  return { q: `${fmt(a)} + ${fmt(b)} = ?`, ...opts(r, near(r), fmt), h: r <= 20 ? `Mula dengan ${a}, kemudian kira ke depan ${b} lagi.` : 'Tambah digit sa dahulu. Jika lebih 9, bawa 1 ke kiri.', x: `${fmt(a)} + ${fmt(b)} = ${fmt(r)}`, an };
};
G.sub = p => {
  const mx = p.max || 20, a = R(Math.max(3, p.min || 3), mx), b = R(1, a - 1), r = a - b, e = pick(EM);
  const an = a <= 20 ? ['count', { e, a, b, op: '-' }] : ['column', { a, b, op: '-' }];
  return { q: `${fmt(a)} − ${fmt(b)} = ?`, ...opts(r, near(r), fmt), h: a <= 20 ? `Ada ${a}. Ambil ${b}. Kira yang tinggal.` : 'Tolak digit sa dahulu. Jika tidak cukup, pinjam 1 dari kiri.', x: `${fmt(a)} − ${fmt(b)} = ${fmt(r)}`, an };
};
G.numline = p => {
  const s = R(0, 10), j = R(1, 5), k = R(1, 2), r = s + j * k;
  return { q: `Mula di ${s}. Lompat ke depan ${j}${k > 1 ? ', dua kali' : ''}. Sampai di mana?`, ...opts(r, near(r)), h: `Letak jari di ${s}, kemudian kira ${j} langkah${k > 1 ? ' dua kali' : ''}.`, x: `Sampai di ${r}.`, an: ['numline', { s, j, k, op: '+', min: 0, max: 20 }] };
};
const PVN = ['sa', 'puluh', 'ratus', 'ribu', 'puluh ribu', 'ratus ribu', 'juta'];
G.place = p => {
  const mx = p.max || 100, n = R(Math.ceil(mx / 10), mx - 1), str = String(n), pos = R(0, str.length - 1), d = +str[str.length - 1 - pos], v = d * 10 ** pos;
  if (d === 0) return G.place(p);
  return { q: `Dalam nombor ${fmt(n)}, apakah nilai digit ${d} di tempat ${PVN[pos]}?`, ...opts(v, [d, v * 10, v / 10, d * 10 ** (pos + 1)].filter(c => Number.isInteger(c)), fmt), h: `Kira dari kanan: sa, puluh, ratus, ribu… Digit di tempat ${PVN[pos]} nilainya ${d} × ${fmt(10 ** pos)}.`, x: `Nilai digit ${d} ialah ${fmt(v)}.`, an: n < 10000000 ? ['place', { n }] : null };
};
G.compare = p => {
  const mx = p.max || 100, a = R(1, mx), b = R(1, mx);
  if (a === b) return G.compare(p);
  return { q: `Nombor manakah lebih besar?`, o: [fmt(a), fmt(b)], a: a > b ? 0 : 1, h: 'Bandingkan digit dari kiri. Digit yang lebih besar menang.', x: `${fmt(Math.max(a, b))} lebih besar.`, an: ['bars', { it: [[fmt(a), a], [fmt(b), b]] }] };
};
G.round = p => {
  const n = R(1000, p.max || 99999), to = pick([10, 100, 1000].filter(t => t * 10 <= n)), r = Math.round(n / to) * to;
  return { q: `Bundarkan ${fmt(n)} kepada ${fmt(to) === '10' ? 'puluh' : fmt(to) === '100' ? 'ratus' : 'ribu'} yang terdekat.`, ...opts(r, [r + to, r - to, Math.floor(n / to) * to === r ? r + to : Math.floor(n / to) * to], fmt), h: 'Lihat digit di sebelah kanan tempat itu. 5 ke atas: naik. 4 ke bawah: kekal.', x: `${fmt(n)} ≈ ${fmt(r)}` };
};
G.mul = p => {
  const a = R(2, p.a || 9), b = R(2, p.b || 9), r = a * b;
  const an = a <= 6 && b <= 9 ? ['groups', { g: a, n: b, e: pick(EM) }] : (b >= 10 ? cards([['Pecahkan', `${b} = ${b - b % 10} + ${b % 10}`], ['Darab setiap bahagian', `${a} × ${b - b % 10} = ${a * (b - b % 10)}, ${a} × ${b % 10} = ${a * (b % 10)}`], ['Tambah', `${a * (b - b % 10)} + ${a * (b % 10)} = ${r}`]]) : ['groups', { g: Math.min(a, 6), n: b, e: '⭐' }]);
  return { q: `${a} × ${fmt(b)} = ?`, ...opts(r, [r + a, r - a, r + b, r - b], fmt), h: `${a} × ${b} bermaksud ${a} kumpulan, setiap satu ${b}. Kira lompat ${b}.`, x: `${a} × ${fmt(b)} = ${fmt(r)}`, an };
};
G.div = p => {
  const g = R(2, p.g || 9), n = R(2, p.n || 9), t = g * n;
  return { q: `${fmt(t)} ÷ ${g} = ?`, ...opts(n, [n + 1, n - 1, g, n + 2], fmt), h: `Fikir: ${g} × ? = ${t}. Gunakan sifir ${g}.`, x: `${fmt(t)} ÷ ${g} = ${n}, kerana ${g} × ${n} = ${fmt(t)}.`, an: g <= 6 && n <= 9 ? ['groups', { g, n, op: '÷', e: pick(EM) }] : cards([['Guna sifir', `${g} × ${n} = ${t}`], ['Jadi', `${t} ÷ ${g} = ${n}`]]) };
};
G.frac = p => {
  if (p.lvl === 1) {
    const [n, d] = pick([[1, 2], [1, 4], [2, 4], [3, 4]]), nm = { '1/2': 'separuh', '1/4': 'suku', '2/4': 'separuh', '3/4': 'tiga suku' }[n + '/' + d];
    return { q: 'Berapa bahagian yang berwarna?', ...opts(nm, ['separuh', 'suku', 'tiga suku', 'satu']), h: 'Kira semua bahagian. Kemudian kira yang berwarna.', x: `${n}/${d} ialah ${nm}.`, fig: ['frac', { n, d }, 2], an: ['frac', { n, d }] };
  }
  if (Math.random() < 0.5) {
    const d = pick([3, 4, 5, 6, 8]), n = R(1, d - 1), ans = `${n}/${d}`;
    return { q: 'Pecahan manakah menunjukkan bahagian berwarna?', ...opts(ans, [`${d}/${n}`, `${n + 1}/${d}`, `${d - n}/${d}`, `${n}/${d + 1}`]), h: 'Penyebut = semua bahagian. Pengangka = bahagian berwarna.', x: `${n} daripada ${d} bahagian = ${ans}.`, fig: ['frac', { n, d }, 2], an: ['frac', { n, d }] };
  }
  const [n, d] = pick([[1, 2], [1, 3], [1, 4], [2, 3], [3, 4], [2, 5]]), k = pick([2, 3]), ans = n * k;
  return { q: `${n}/${d} = ?/${d * k}`, ...opts(ans, [n + k, n * k + 1, d * k - 1, n]), h: `Penyebut didarab dengan ${k}. Pengangka juga mesti didarab dengan ${k}.`, x: `${n}/${d} = ${ans}/${d * k}`, an: ['frac', { n, d, eq: [ans, d * k] }] };
};
G.dec = p => {
  if (Math.random() < 0.5) {
    const t = R(1, 9);
    return { q: `${t}/10 dalam perpuluhan ialah…`, ...opts(`0.${t}`, [`0.0${t}`, `${t}.0`, `0.${t}0${t}`, `1.${t}`]), h: 'Per sepuluh = satu tempat selepas titik perpuluhan.', x: `${t}/10 = 0.${t}`, an: ['percent', { p: t * 10 }] };
  }
  const h = R(11, 99);
  return { q: `${h}/100 dalam perpuluhan ialah…`, ...opts((h / 100).toFixed(2), [(h / 10).toFixed(1), (h / 1000).toFixed(3), `${h}.0`, (h / 100 + 0.1).toFixed(2)]), h: 'Per seratus = dua tempat selepas titik perpuluhan.', x: `${h}/100 = ${(h / 100).toFixed(2)}`, an: ['percent', { p: h }] };
};
G.pct = p => {
  if (p.lvl === 6 && Math.random() < 0.6) {
    const pc = pick([10, 20, 25, 50, 75]), base = pick([20, 40, 80, 120, 200, 360]), r = pc * base / 100;
    return { q: `${pc}% daripada ${base} = ?`, ...opts(r, [r + 10, r / 2, base - r, pc]), h: `${pc}% = ${pc}/100. Darab dengan ${base}.`, x: `${pc}/100 × ${base} = ${r}`, an: cards([['Tukar peratus', `${pc}% = ${pc}/100`], ['Darab', `${pc}/100 × ${base}`], ['Jawapan', `${r}`]]) };
  }
  const pc = R(5, 95);
  return { q: 'Berapa peratus petak yang berwarna?', ...opts(pc + '%', [(100 - pc) + '%', (pc + 10) + '%', (pc - 5) + '%']), h: 'Ada 100 petak semuanya. Kira baris penuh (10 setiap satu), kemudian petak lebihan.', x: `${pc} daripada 100 = ${pc}%`, fig: ['percent', { p: pc }, 1], an: ['percent', { p: pc }] };
};
G.money = p => {
  if (p.lvl === 1) {
    const a = R(1, 5), b = R(1, 4), r = a + b;
    return { q: `RM${a} + RM${b} = ?`, ...opts(`RM${r}`, [`RM${r + 1}`, `RM${r - 1}`, `RM${a}${b}`, `RM${r + 2}`]), h: 'Kira wang kertas satu per satu.', x: `RM${a} + RM${b} = RM${r}`, an: ['count', { e: '💵', a, b, op: '+' }] };
  }
  if (Math.random() < 0.5) {
    const price = R(150, p.lvl === 6 ? 9950 : 950) / 100, paid = price < 5 ? 5 : price < 10 ? 10 : price < 50 ? 50 : 100, r = Math.round((paid - price) * 100) / 100;
    return { q: `Harga buku ${rm(price)}. Ali bayar RM${paid}. Berapa baki?`, ...opts(rm(r), [rm(r + 1), rm(Math.max(0, r - 0.5)), rm(price), rm(r + 0.1)]), h: 'Baki = wang dibayar − harga.', x: `RM${paid}.00 − ${rm(price)} = ${rm(r)}`, an: ['column', { a: paid * 100, b: Math.round(price * 100), op: '-' }] };
  }
  const a = R(100, 2000) / 100, b = R(100, 2000) / 100, r = Math.round((a + b) * 100) / 100;
  return { q: `${rm(a)} + ${rm(b)} = ?`, ...opts(rm(r), [rm(r + 1), rm(r - 0.1), rm(r + 0.01), rm(r - 1)]), h: 'Susun titik perpuluhan dalam satu lajur. Tambah sen dahulu.', x: `${rm(a)} + ${rm(b)} = ${rm(r)}`, an: ['column', { a: Math.round(a * 100), b: Math.round(b * 100), op: '+' }] };
};
G.time = p => {
  if (p.lvl === 1 || Math.random() < 0.5) {
    const h = R(1, 12), m = p.lvl === 1 ? pick([0, 0, 30]) : pick([0, 15, 30, 45, 5, 20, 40, 50]), ans = m ? `${h}.${String(m).padStart(2, '0')}` : `${h}.00`;
    const alt = [m ? `${(h % 12) + 1}.${String(m).padStart(2, '0')}` : `${(h % 12) + 1}.00`, `${m / 5 || 12}.${String(h * 5 % 60).padStart(2, '0')}`, m ? `${h}.00` : `${h}.30`];
    return { q: 'Pukul berapa?', ...opts(ans, alt), h: 'Jarum pendek = jam. Jarum panjang = minit (setiap nombor = 5 minit).', x: `Pukul ${ans}`, fig: ['clock', { h, m }, 2], an: ['clock', { h, m }] };
  }
  const k = pick([['jam', 'minit', 60], ['minit', 'saat', 60], ['hari', 'jam', 24], ['minggu', 'hari', 7], ['tahun', 'bulan', 12]]), n = R(2, 5), r = n * k[2];
  return { q: `${n} ${k[0]} = ? ${k[1]}`, ...opts(r, [r + k[2], n * 10, n * 100, r - k[2]]), h: `1 ${k[0]} = ${k[2]} ${k[1]}. Darab dengan ${n}.`, x: `${n} × ${k[2]} = ${r} ${k[1]}`, an: ['groups', { g: n, n: Math.min(k[2], 9), e: '⏱️' }] };
};
G.measure = p => {
  const k = pick([['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['ℓ', 'mℓ', 1000], ['cm', 'mm', 10]]);
  if (Math.random() < 0.5) { const n = R(2, 9), r = n * k[2]; return { q: `${n} ${k[0]} = ? ${k[1]}`, ...opts(r, [n * 10, n * 100, n * 1000, r + k[2]].filter(x => x !== r)), h: `1 ${k[0]} = ${k[2]} ${k[1]}.`, x: `${n} × ${k[2]} = ${r} ${k[1]}`, an: cards([['Ingat', `1 ${k[0]} = ${fmt(k[2])} ${k[1]}`], ['Darab', `${n} × ${fmt(k[2])} = ${fmt(r)}`], ['Jawapan', `${n} ${k[0]} = ${fmt(r)} ${k[1]}`]]) }; }
  const n = R(2, 9) * k[2] + (k[2] > 10 ? R(1, 9) * k[2] / 10 : 0), r = n / k[2];
  return { q: `${fmt(n)} ${k[1]} = ? ${k[0]}`, ...opts(String(r), [String(r * 10), String(n / 10), String(r + 1)]), h: `Bahagi dengan ${k[2]} untuk tukar ${k[1]} kepada ${k[0]}.`, x: `${fmt(n)} ÷ ${fmt(k[2])} = ${r} ${k[0]}`, an: cards([['Ingat', `1 ${k[0]} = ${fmt(k[2])} ${k[1]}`], ['Bahagi', `${fmt(n)} ÷ ${fmt(k[2])} = ${r}`]]) };
};
G.angle = p => {
  const d = pick([30, 45, 60, 90, 90, 120, 135, 150, 180]), nm = d < 90 ? 'Sudut tirus' : d === 90 ? 'Sudut tegak' : d < 180 ? 'Sudut cakah' : 'Sudut lurus';
  return { q: 'Apakah jenis sudut ini?', o: ['Sudut tirus', 'Sudut tegak', 'Sudut cakah', 'Sudut lurus'], a: ['Sudut tirus', 'Sudut tegak', 'Sudut cakah', 'Sudut lurus'].indexOf(nm), h: 'Tegak = 90° (macam bucu buku). Lebih kecil = tirus. Lebih besar = cakah. 180° = lurus.', x: `${d}° ialah ${nm.toLowerCase()}.`, fig: ['angle', { d }, 1], an: ['angle', { d }] };
};
G.coord = p => {
  const x = R(1, 6), y = R(1, 6), ans = `(${x}, ${y})`;
  return { q: 'Apakah koordinat titik merah?', ...opts(ans, [`(${y}, ${x})`, `(${x + 1}, ${y})`, `(${x}, ${y - 1 || 2})`]), h: 'Gerak ke kanan dahulu (x), kemudian ke atas (y).', x: `Titik itu di ${ans}.`, fig: ['coord', { x, y, max: 6, show: 1 }, 0], an: ['coord', { x, y, max: 6 }] };
};
G.ratio = p => {
  const a = R(1, 6), b = R(1, 6), [e1, n1] = pick([['🍎', 'epal'], ['🍬', 'gula-gula'], ['⚽', 'bola']]), [e2, n2] = pick([['🍌', 'pisang'], ['🎈', 'belon'], ['✏️', 'pensel']]), ans = `${a} : ${b}`;
  return { q: `Ada ${a} ${e1} dan ${b} ${e2}. Apakah nisbah ${n1} kepada ${n2}?`, ...opts(ans, [`${b} : ${a}`, `${a} : ${a + b}`, `${a + b} : ${b}`]), h: `Tulis bilangan ${n1} dahulu, kemudian ${n2}.`, x: `Nisbah ${n1} kepada ${n2} = ${ans}`, an: ['bars', { it: [[n1, a], [n2, b]] }] };
};
G.data = p => {
  const sets = [['Buah kegemaran', ['Epal', 'Pisang', 'Durian', 'Mangga']], ['Warna kegemaran', ['Merah', 'Biru', 'Hijau', 'Kuning']], ['Haiwan peliharaan', ['Kucing', 'Ikan', 'Arnab', 'Burung']]];
  const [t, ls] = pick(sets), it = ls.map(l => [l, R(1, p.lvl === 1 ? 6 : 12)]);
  if (new Set(it.map(i => i[1])).size < 4) return G.data(p);
  const best = it.reduce((a, b) => b[1] > a[1] ? b : a), k = R(0, 3);
  if (Math.random() < 0.5) return { q: `Berapa murid memilih ${it[k][0]}?`, ...opts(it[k][1], near(it[k][1])), h: 'Cari palang itu. Lihat nombor di atasnya.', x: `${it[k][0]}: ${it[k][1]} murid.`, fig: ['bars', { it, t }, 4], an: ['bars', { it, t }] };
  return { q: 'Yang mana paling banyak dipilih?', o: ls, a: ls.indexOf(best[0]), h: 'Cari palang yang paling tinggi.', x: `${best[0]} paling banyak (${best[1]}).`, fig: ['bars', { it, t }, 4], an: ['bars', { it, t }] };
};
const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47];
G.prime = p => {
  const ans = pick(PR), others = [4, 6, 8, 9, 10, 12, 14, 15, 16, 18, 21, 22, 25, 27].sort(() => Math.random() - 0.5).slice(0, 3);
  return { q: 'Yang manakah nombor perdana?', ...opts(ans, others), h: 'Nombor perdana hanya boleh dibahagi dengan 1 dan dirinya sendiri.', x: `${ans} hanya boleh dibahagi dengan 1 dan ${ans}.`, an: cards([['Nombor perdana', 'Hanya ada dua faktor: 1 dan dirinya sendiri', '2, 3, 5, 7, 11, 13'], ['Bukan perdana', 'Ada faktor lain', '9 = 3 × 3']]) };
};
G.mixed = p => {
  const a = R(2, 20), b = R(2, 9), c = R(2, 9), r = a + b * c;
  return { q: `${a} + ${b} × ${c} = ?`, ...opts(r, [(a + b) * c, r + 1, r - b]), h: 'Darab dahulu, kemudian tambah.', x: `${b} × ${c} = ${b * c}, kemudian ${a} + ${b * c} = ${r}`, an: cards([['Darab dahulu', `${b} × ${c} = ${b * c}`], ['Kemudian tambah', `${a} + ${b * c} = ${r}`], ['Ingat', 'Kurungan → Darab/Bahagi → Tambah/Tolak']]) };
};

function gen(name, p) { const f = G[name]; if (!f) return null; try { return f(p || {}); } catch (e) { console.error('gen', name, e); return null; } }
window.JBGen = { gen, has: n => !!G[n] };
})();
