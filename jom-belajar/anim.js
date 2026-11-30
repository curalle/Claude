/* Jom Belajar — animation templates.
   Each template turns data into a list of steps: {say, svg}.
   Elements with a class starting "nw" animate in on the step they appear,
   then stay still on later steps. ViewBox is 400 x 240. */
(function () {
'use strict';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isAr = s => /[؀-ۿ]/.test(s);
const dl = i => i ? ` style="animation-delay:calc(var(--sp,1)*${(i * 0.14).toFixed(2)}s)"` : '';
const sty = (i, f) => (i || f) ? ` style="${f ? `fill:${f};stroke:none;` : ''}${i ? `animation-delay:calc(var(--sp,1)*${(i * 0.14).toFixed(2)}s)` : ''}"` : '';

function T(x, y, s, o = {}) {
  const ar = isAr(s);
  const cls = [(o.c || ''), ar ? 'ar' : ''].join(' ').trim();
  return `<text x="${x}" y="${y}" font-size="${o.s || 18}" text-anchor="${o.a || 'middle'}" dominant-baseline="middle"${cls ? ` class="${cls}"` : ''}${o.w ? ` font-weight="${o.w}"` : ''}${ar ? ' direction="rtl"' : ''}${sty(o.d, o.f)}>${esc(s)}</text>`;
}
function wrap(s, n) {
  const out = []; let line = '';
  String(s).replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0').split(/[ \t\n]+/).forEach(w => {
    if ((line + ' ' + w).trim().length > n && line) { out.push(line); line = w; } else line = (line + ' ' + w).trim();
  });
  if (line) out.push(line);
  return out;
}
function TW(x, y, s, n, o = {}) {
  const ls = wrap(s, n), lh = (o.s || 16) * 1.25;
  return ls.map((l, i) => T(x, y + (i - (ls.length - 1) / 2) * lh, l, o)).join('');
}
function Seq() {
  const steps = []; let base = '';
  return {
    step(say, add, keep = true) { steps.push({ say, svg: base + add }); if (keep) base += strip(add); },
    reset(m = '') { base = m; },
    steps
  };
}
const strip = m => m.replace(/\bnw(-\w)?\b/g, '');
const ARROW = '<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';

const LX = {
  ms: { so: 'jadi', like: 'seperti', step: 'Langkah', order: 'Susun perkataan mengikut urutan.', and: ' dan ', ex: 'Contoh', tl: 'Garis masa.', chart: 'Ini carta palang.', most: 'Paling banyak', again: 'Kitaran ini berulang.' },
  en: { so: 'makes', like: 'as in', step: 'Step', order: 'Put the words in order.', and: ' and ', ex: 'Example', tl: 'Timeline.', chart: 'This is a bar chart.', most: 'The most', again: 'The cycle repeats.' }
};
let LG = 'ms';
const W = k => (LX[LG] || LX.ms)[k];
const tpl = {};

/* Counting objects: + and - */
tpl.count = p => {
  const s = Seq(), e = p.e || '🍎', a = p.a, b = p.b || 0, op = p.op || '+';
  const tot = op === '+' ? a + b : a, rows = Math.ceil(tot / 10);
  const pos = i => [38 + (i % 10) * 36, (rows > 1 ? 52 : 82) + Math.floor(i / 10) * 52];
  const it = (i, c) => { const [x, y] = pos(i); return T(x, y, e, { s: 28, c, d: c ? i % 10 : 0 }); };
  let m = ''; for (let i = 0; i < a; i++) m += it(i, 'nw');
  s.step(`Ada ${a}.`, m);
  if (op === '+' && b) {
    m = ''; for (let i = a; i < a + b; i++) m += it(i, 'nw');
    s.step(`Tambah ${b} lagi.`, m);
    m = ''; for (let i = 0; i < tot; i++) { const [x, y] = pos(i); m += T(x, y + 25, i + 1, { s: 13, c: 'nw mut', d: i % 10 }); }
    s.step(`Kira semua: ${Array.from({ length: tot }, (_, i) => i + 1).join(', ')}.`, m);
    s.step(`${a} tambah ${b} sama dengan ${tot}.`, T(200, 205, `${a} + ${b} = ${tot}`, { s: 34, w: 800, c: 'nw acc' }));
  } else if (op === '-') {
    m = ''; for (let i = a - b; i < a; i++) { const [x, y] = pos(i); m += `<path d="M${x - 15} ${y - 15}L${x + 15} ${y + 15}" class="nw-d bad" style="--len:45"/>`; }
    s.step(`Ambil ${b}.`, m);
    m = ''; for (let i = 0; i < a - b; i++) { const [x, y] = pos(i); m += T(x, y + 25, i + 1, { s: 13, c: 'nw mut', d: i % 10 }); }
    s.step(`Tinggal berapa? Kira: ${Array.from({ length: a - b }, (_, i) => i + 1).join(', ')}.`, m);
    s.step(`${a} tolak ${b} sama dengan ${a - b}.`, T(200, 205, `${a} − ${b} = ${a - b}`, { s: 34, w: 800, c: 'nw acc' }));
  } else {
    m = ''; for (let i = 0; i < a; i++) { const [x, y] = pos(i); m += T(x, y + 25, i + 1, { s: 13, c: 'nw mut', d: i % 10 }); }
    s.step(`Kira: ${Array.from({ length: a }, (_, i) => i + 1).join(', ')}.`, m);
    s.step(`Semuanya ada ${a}.`, T(200, 205, String(a), { s: 40, w: 800, c: 'nw acc' }));
  }
  return s.steps;
};

/* Equal groups: multiplication and division */
tpl.groups = p => {
  const s = Seq(), g = p.g, n = p.n, e = p.e || '⭐', div = p.op === '÷';
  const bw = Math.min(88, 376 / g - 6), x0 = 200 - (g * (bw + 6) - 6) / 2;
  const cols = Math.ceil(Math.sqrt(n)), fs = Math.min(22, (bw - 8) / cols * 0.95);
  const box = (k, c) => `<rect x="${x0 + k * (bw + 6)}" y="40" width="${bw}" height="120" rx="12" class="box ${c}"${dl(k)}/>`;
  const items = (k, c) => { let m = ''; for (let i = 0; i < n; i++) m += T(x0 + k * (bw + 6) + bw / 2 + ((i % cols) - (cols - 1) / 2) * fs * 1.05, 100 + (Math.floor(i / cols) - (Math.ceil(n / cols) - 1) / 2) * fs * 1.1, e, { s: fs, c, d: c ? k : 0 }); return m; };
  let m = '';
  if (div) {
    s.step(`Ada ${g * n} semuanya.`, T(200, 100, `${g * n} ${e}`, { s: 40, w: 800, c: 'nw' }), false);
    for (let k = 0; k < g; k++) m += box(k, 'nw');
    s.step(`Bahagikan sama rata kepada ${g} kumpulan.`, m);
    m = ''; for (let k = 0; k < g; k++) m += items(k, 'nw');
    s.step(`Setiap kumpulan dapat ${n}.`, m);
    s.step(`${g * n} bahagi ${g} sama dengan ${n}.`, T(200, 205, `${g * n} ÷ ${g} = ${n}`, { s: 32, w: 800, c: 'nw acc' }));
  } else {
    for (let k = 0; k < g; k++) m += box(k, 'nw') + items(k, 'nw');
    s.step(`Ada ${g} kumpulan. Setiap kumpulan ada ${n}.`, m);
    m = ''; for (let k = 0; k < g; k++) m += T(x0 + k * (bw + 6) + bw / 2, 178, n * (k + 1), { s: 15, w: 700, c: 'nw mut', d: k });
    s.step(`Kira lompat ${n}: ${Array.from({ length: g }, (_, k) => n * (k + 1)).join(', ')}.`, m);
    s.step(`${g} darab ${n} sama dengan ${g * n}.`, T(200, 213, `${g} × ${n} = ${g * n}`, { s: 32, w: 800, c: 'nw acc' }));
  }
  return s.steps;
};

/* Number line hops */
tpl.numline = p => {
  const s = Seq(), j = p.j, k = p.k || 1, op = p.op || '+';
  const vals = [p.s]; for (let i = 0; i < k; i++) vals.push(vals[i] + (op === '+' ? j : -j));
  const lo = p.min ?? Math.min(0, ...vals), hi = p.max ?? Math.max(...vals) + 1;
  const X = v => 24 + (v - lo) / (hi - lo) * 352, step = Math.ceil((hi - lo) / 20) || 1;
  let m = `<line x1="16" y1="150" x2="384" y2="150" class="ln"/>`;
  for (let v = lo; v <= hi; v += step) m += `<line x1="${X(v)}" y1="143" x2="${X(v)}" y2="157" class="ln"/>` + ((v - lo) % (step * (hi - lo > 12 ? 2 : 1)) === 0 ? T(X(v), 175, v, { s: 13, c: 'mut' }) : '');
  s.step('Ini garis nombor.', m);
  s.step(`Mula di ${p.s}.`, `<circle cx="${X(p.s)}" cy="150" r="9" class="nw dot"/>`);
  for (let i = 1; i <= k; i++) {
    const a = X(vals[i - 1]), b = X(vals[i]), h = Math.min(80, Math.abs(b - a) * 0.7 + 22);
    s.step(`Lompat ${op === '+' ? 'ke depan' : 'ke belakang'} ${j}. Sampai di ${vals[i]}.`,
      `<path d="M${a} 145 Q${(a + b) / 2} ${145 - h} ${b} 145" class="nw-d arc" style="--len:400"/>` + T((a + b) / 2, 140 - h / 2 - 8, (op === '+' ? '+' : '−') + j, { s: 15, w: 800, c: 'nw acc' }) + `<circle cx="${b}" cy="150" r="9" class="nw dot"/>`);
  }
  s.step(`${p.s} ${op === '+' ? 'tambah' : 'tolak'} ${j * k} sama dengan ${vals[k]}.`, T(200, 215, `${p.s} ${op === '+' ? '+' : '−'} ${j * k} = ${vals[k]}`, { s: 28, w: 800, c: 'nw' }));
  return s.steps;
};

/* Place value chart */
const PV = ['Sa', 'Puluh', 'Ratus', 'Ribu', 'Puluh ribu', 'Ratus ribu', 'Juta'];
tpl.place = p => {
  const s = Seq(), str = String(p.n), L = str.length, cw = Math.min(84, 370 / L), x0 = 200 - cw * L / 2;
  let m = T(200, 26, Number(p.n).toLocaleString('en-US').replace(/,/g, ' '), { s: 26, w: 800 });
  for (let i = 0; i < L; i++) m += `<rect x="${x0 + i * cw + 2}" y="48" width="${cw - 4}" height="30" rx="8" class="hd"/>` + T(x0 + i * cw + cw / 2, 63, PV[L - 1 - i], { s: cw < 60 || PV[L - 1 - i].length > 6 ? 11 : 13, w: 700 });
  s.step(`Nombor ${p.n}. Setiap digit ada nilai tempat.`, m);
  const parts = [];
  for (let i = 0; i < L; i++) {
    const d = +str[i], v = d * 10 ** (L - 1 - i); parts.push(v);
    let add = T(x0 + i * cw + cw / 2, 108, d, { s: 32, w: 800, c: 'nw acc' }) + T(x0 + i * cw + cw / 2, 145, v.toLocaleString('en-US').replace(/,/g, ' '), { s: cw < 60 ? 12 : 15, c: 'nw mut' });
    if (p.n < 1000) {
      const pl = L - 1 - i, cx = x0 + i * cw + cw / 2;
      for (let q = 0; q < d; q++) {
        if (pl === 0) add += `<rect x="${cx - 18 + (q % 3) * 13}" y="${165 + Math.floor(q / 3) * 13}" width="10" height="10" class="nw blk"${dl(q)}/>`;
        if (pl === 1) add += `<rect x="${cx - 30 + q * 7}" y="165" width="5" height="50" class="nw blk"${dl(q)}/>`;
        if (pl === 2) add += `<rect x="${cx - 24 + (q % 3) * 6}" y="${165 + Math.floor(q / 3) * 6 + (q % 3) * 2}" width="36" height="36" class="nw blk2"${dl(q)}/>`;
      }
    }
    s.step(`Digit ${d} di tempat ${PV[L - 1 - i].toLowerCase()}. Nilainya ${v}.`, add);
  }
  s.step(`Jadi ${p.n} sama dengan ${parts.filter(Boolean).join(' tambah ')}.`, T(200, p.n < 1000 ? 232 : 190, parts.filter(Boolean).map(v => v.toLocaleString('en-US').replace(/,/g, ' ')).join(' + '), { s: p.n < 1000 ? 14 : 18, w: 700, c: 'nw' }));
  return s.steps;
};

/* Column addition / subtraction with carry and borrow */
tpl.column = p => {
  const s = Seq(), a = p.a, b = p.b, add = (p.op || '+') === '+';
  const da = String(a).split('').reverse().map(Number), db = String(b).split('').reverse().map(Number);
  const L = Math.max(da.length, db.length); while (db.length < L) db.push(0); while (da.length < L) da.push(0);
  const X = i => 300 - i * 38;
  let m = '';
  for (let i = 0; i < L; i++) { if (i < String(a).length) m += T(X(i), 92, da[i], { s: 32, w: 700 }); if (i < String(b).length) m += T(X(i), 136, db[i], { s: 32, w: 700 }); }
  m += T(X(L) + 4, 136, add ? '+' : '−', { s: 32, w: 800 }) + `<line x1="${X(L) - 14}" y1="160" x2="${X(0) + 22}" y2="160" class="ln"/>`;
  s.step(`Susun ikut nilai tempat. Mula dari kanan, tempat sa.`, m);
  if (add) {
    let c = 0;
    for (let i = 0; i < L; i++) {
      const sum = da[i] + db[i] + c, d = sum % 10, nc = Math.floor(sum / 10);
      let addm = T(X(i), 190, d, { s: 32, w: 800, c: 'nw acc' });
      if (nc) addm += T(X(i + 1), 56, nc, { s: 18, w: 800, c: 'nw bad' });
      s.step(`${da[i]} tambah ${db[i]}${c ? ' tambah ' + c : ''} sama dengan ${sum}. Tulis ${d}${nc ? ', bawa ' + nc + ' ke kiri' : ''}.`, addm);
      c = nc;
    }
    if (c) s.step(`Tulis ${c} yang dibawa.`, T(X(L), 190, c, { s: 32, w: 800, c: 'nw acc' }));
    s.step(`Jawapan: ${a} tambah ${b} sama dengan ${a + b}.`, T(200, 226, `${a} + ${b} = ${a + b}`, { s: 18, w: 700, c: 'nw' }));
  } else {
    const w = da.slice();
    for (let i = 0; i < L; i++) {
      let addm = '', say = '';
      if (w[i] < db[i]) {
        let j = i + 1; while (w[j] === 0) j++;
        w[j]--; addm += `<path d="M${X(j) - 12} 80L${X(j) + 12} 104" class="nw-d bad" style="--len:40"/>` + T(X(j), 56, w[j], { s: 17, w: 800, c: 'nw bad' });
        for (let k = j - 1; k > i; k--) { w[k] = 9; addm += `<path d="M${X(k) - 12} 80L${X(k) + 12} 104" class="nw-d bad" style="--len:40"/>` + T(X(k), 56, 9, { s: 17, w: 800, c: 'nw bad' }); }
        w[i] += 10; addm += T(X(i), 56, w[i], { s: 17, w: 800, c: 'nw bad' });
        say = `${w[i] - 10} tolak ${db[i]} tidak cukup. Pinjam 1 dari kiri, jadi ${w[i]}. `;
      }
      const d = w[i] - db[i];
      addm += T(X(i), 190, d, { s: 32, w: 800, c: 'nw acc' });
      s.step(say + `${w[i]} tolak ${db[i]} sama dengan ${d}.`, addm);
    }
    s.step(`Jawapan: ${a} tolak ${b} sama dengan ${a - b}.`, T(200, 226, `${a} − ${b} = ${a - b}`, { s: 18, w: 700, c: 'nw' }));
  }
  return s.steps;
};

/* Fraction bars, with optional equivalent fraction */
function fbar(y, n, d, c) {
  let m = `<rect x="30" y="${y}" width="260" height="44" rx="6" class="box ${c}"/>`;
  return m;
}
function fparts(y, n, d, c) {
  let m = ''; const w = 260 / d;
  for (let i = 0; i < n; i++) m += `<rect x="${30 + i * w}" y="${y}" width="${w}" height="44" class="nw shade"${dl(i)}/>`;
  for (let i = 1; i < d; i++) m += `<line x1="${30 + i * w}" y1="${y}" x2="${30 + i * w}" y2="${y + 44}" class="${c} ln"${dl(i)}/>`;
  return m;
}
const fnum = (x, y, n, d, c) => T(x, y - 16, n, { s: 26, w: 800, c }) + `<line x1="${x - 18}" y1="${y}" x2="${x + 18}" y2="${y}" class="ln ${c}"/>` + T(x, y + 18, d, { s: 26, w: 800, c });
const FNAME = { '1/2': 'separuh', '1/4': 'suku', '3/4': 'tiga suku' };
tpl.frac = p => {
  const s = Seq(), n = p.n, d = p.d;
  s.step('Ini satu bahagian penuh.', fbar(40, n, d, 'nw'));
  s.step(`Bahagikan kepada ${d} bahagian yang sama besar.`, fparts(40, 0, d, 'nw'));
  s.step(`Warnakan ${n} bahagian.`, fparts(40, n, d, ''));
  s.step(`${n} daripada ${d} bahagian. Kita tulis ${n} per ${d}${FNAME[n + '/' + d] ? ', iaitu ' + FNAME[n + '/' + d] : ''}.`, fnum(345, 62, n, d, 'nw acc'));
  if (p.eq) {
    const [n2, d2] = p.eq;
    s.step(`Sekarang bahagikan kepada ${d2} bahagian. Warnakan ${n2}.`, fbar(140, n2, d2, 'nw') + fparts(140, n2, d2, 'nw'));
    s.step(`Kawasan berwarna sama besar! Jadi ${n} per ${d} sama dengan ${n2} per ${d2}.`, fnum(345, 162, n2, d2, 'nw acc') + T(345, 115, '=', { s: 26, w: 800, c: 'nw' }));
  } else {
    s.step('Nombor atas ialah pengangka. Nombor bawah ialah penyebut.', T(200, 140, `${n} → pengangka (bahagian diwarnakan)`, { s: 15, c: 'nw', d: 0 }) + T(200, 172, `${d} → penyebut (semua bahagian)`, { s: 15, c: 'nw', d: 2 }));
  }
  return s.steps;
};

/* Syllables blending into a word */
tpl.blend = p => {
  const s = Seq(), parts = p.parts, n = parts.length, bw = Math.min(90, 340 / n - 14), x0 = 200 - (n * (bw + 14) - 14) / 2;
  parts.forEach((pt, i) => {
    const x = x0 + i * (bw + 14);
    s.step(pt + '.', `<g class="nw"><rect x="${x}" y="36" width="${bw}" height="60" rx="14" class="syl s${i % 3}"/>${T(x + bw / 2, 66, pt, { s: Math.min(30, (bw - 10) / (pt.length * 0.62)), w: 800 })}</g>`);
  });
  s.step(parts.join(' + ') + ', ' + W('so') + ' ' + p.w + '.', T(200, 140, p.w, { s: 50, w: 800, c: 'nw-s acc' }));
  if (p.e) s.step((p.say || p.w) + '.', T(200, 205, p.e, { s: 46, c: 'nw' }));
  return s.steps;
};

/* Tracing large letters, one at a time */
tpl.trace = p => {
  const s = Seq(), ls = p.t.split(' '), ex = p.ex || [];
  ls.forEach((l, i) => {
    s.reset('');
    const sz = l.length > 2 ? 90 : 140, ar = isAr(l);
    s.step((p.say ? p.say[i] : l) + (ex[i] && ex[i].toLowerCase() !== (p.say ? p.say[i] : l).toLowerCase() ? ', ' + W('like') + ' ' + ex[i].replace(/\p{Extended_Pictographic}/gu, '').trim() : '') + '.',
      `<text x="200" y="${ar ? 118 : 112}" font-size="${sz}" text-anchor="middle" dominant-baseline="middle" class="trace nw-d${ar ? ' ar' : ''}" style="--len:1400"${ar ? ' direction="rtl"' : ''}>${esc(l)}</text>` +
      `<text x="200" y="${ar ? 118 : 112}" font-size="${sz}" text-anchor="middle" dominant-baseline="middle" class="tfill${ar ? ' ar' : ''}"${ar ? ' direction="rtl"' : ''}>${esc(l)}</text>` +
      (ex[i] ? T(200, 214, ex[i], { s: 22, w: 700, c: 'nw' }) : ''), false);
  });
  return s.steps;
};

/* A cycle (water cycle, life cycle) */
tpl.cycle = p => {
  const s = Seq(), it = p.it, n = it.length;
  const P = i => { const a = -Math.PI / 2 + i * 2 * Math.PI / n; return [200 + 150 * Math.cos(a), 120 + 80 * Math.sin(a)]; };
  const arrow = (i, j) => { const [x1, y1] = P(i), [x2, y2] = P(j); const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), k = 34 / L; return `<path d="M${x1 + dx * k} ${y1 + dy * k}L${x2 - dx * k} ${y2 - dy * k}" class="nw-d arc" marker-end="url(#ah)" style="--len:${L}"/>`; };
  it.forEach((t, i) => {
    const [x, y] = P(i);
    const lx = Math.max(52, Math.min(348, x));
    s.step(t[1] + '.', (i === 0 ? ARROW + (p.c ? T(200, 120, p.c, { s: 15, w: 800, c: 'mut' }) : '') : arrow(i - 1, i)) + `<g class="nw">${T(x, y - 8, t[0], { s: 28 })}${TW(lx, y + (wrap(t[1], 16).length > 1 ? (y > 170 ? 14 : 27) : 20), t[1], 16, { s: 13, w: 700 })}</g>`);
  });
  s.step(p.end || W('again'), arrow(n - 1, 0));
  return s.steps;
};

/* Ordered step cards (wudhu, procedures) */
tpl.steps = p => {
  const s = Seq(), it = p.it, n = it.length, rows = n > 4 ? 2 : 1, cols = Math.ceil(n / rows);
  const cw = 380 / cols - 8, ch = rows > 1 ? 100 : 130;
  it.forEach((t, i) => {
    const r = Math.floor(i / cols), c = i % cols, x = 14 + c * (cw + 8), y = rows > 1 ? 14 + r * 112 : 50;
    s.step(`${W('step')} ${i + 1}: ${t[1]}.`, `<g class="nw"><rect x="${x}" y="${y}" width="${cw}" height="${ch}" rx="14" class="card"/><circle cx="${x + 16}" cy="${y + 16}" r="12" class="num"/>${T(x + 16, y + 17, i + 1, { s: 13, w: 800, f: '#fff' })}${T(x + cw / 2, y + ch * 0.42, t[0], { s: 26 })}${TW(x + cw / 2, y + ch * 0.78, t[1], Math.max(8, Math.floor(cw / 8)), { s: Math.min(12, (cw - 8) / (Math.max(...t[1].split(/\s+/).map(w => w.length)) * 0.64)), w: 700 })}</g>`);
  });
  return s.steps;
};

/* Analogue clock */
tpl.clock = p => {
  const s = Seq(), h = p.h, mi = p.m || 0, cx = 200, cy = 120;
  let m = `<circle cx="${cx}" cy="${cy}" r="98" class="face"/>`;
  for (let i = 1; i <= 12; i++) { const a = i * Math.PI / 6; m += T(cx + 78 * Math.sin(a), cy - 78 * Math.cos(a), i, { s: 16, w: 700 }); }
  for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, r1 = i % 5 ? 92 : 88; m += `<line x1="${cx + r1 * Math.sin(a)}" y1="${cy - r1 * Math.cos(a)}" x2="${cx + 97 * Math.sin(a)}" y2="${cy - 97 * Math.cos(a)}" class="ln thin"/>`; }
  s.step('Ini muka jam.', m + `<circle cx="${cx}" cy="${cy}" r="5" class="dot"/>`);
  const ha = (h % 12) * 30 + mi * 0.5, ma = mi * 6;
  s.step(`Jarum pendek menunjukkan jam. Ia di ${h}.`, `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 50}" class="hand hh nw-r" transform="rotate(${ha} ${cx} ${cy})" style="--r:${ha}deg;transform-origin:${cx}px ${cy}px"/>`);
  s.step(`Jarum panjang menunjukkan minit. ${mi === 0 ? 'Ia di 12, maksudnya tepat.' : 'Ia menunjukkan ' + mi + ' minit.'}`, `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 76}" class="hand mh nw-r" transform="rotate(${ma} ${cx} ${cy})" style="--r:${ma}deg;transform-origin:${cx}px ${cy}px"/><circle cx="${cx}" cy="${cy}" r="6" class="dot"/>`);
  const tm = mi ? `${h}.${String(mi).padStart(2, '0')}` : `${h}`;
  s.step(`Sekarang pukul ${tm}.`, `<g class="nw"><rect x="300" y="196" width="94" height="38" rx="10" class="hd"/>${T(347, 216, 'Pukul ' + tm, { s: 15, w: 800 })}</g>`);
  return s.steps;
};

/* Bar chart that grows */
tpl.bars = p => {
  const s = Seq(), it = p.it, n = it.length, mx = p.max || Math.max(...it.map(t => t[1]));
  const bw = Math.min(56, 300 / n - 12), x0 = 70, y0 = 196, hh = 150;
  let m = `<line x1="${x0 - 8}" y1="${y0}" x2="390" y2="${y0}" class="ln"/><line x1="${x0 - 8}" y1="${y0}" x2="${x0 - 8}" y2="${y0 - hh - 10}" class="ln"/>`;
  for (let v = 0; v <= mx; v += Math.ceil(mx / 5)) m += T(x0 - 16, y0 - v / mx * hh, v, { s: 12, a: 'end', c: 'mut' });
  if (p.t) m += T(230, 14, p.t, { s: 14, w: 800 });
  s.step(p.t ? p.t + '.' : W('chart'), m);
  it.forEach((t, i) => {
    const x = x0 + 8 + i * (300 / n), h = t[1] / mx * hh;
    s.step(`${t[0]}: ${t[1]}${p.u ? ' ' + p.u : ''}.`, `<rect x="${x}" y="${y0 - h}" width="${bw}" height="${h}" rx="4" class="nw-g bar b${i % 5}"/>` + T(x + bw / 2, y0 - h - 12, t[1], { s: 14, w: 800, c: 'nw' }) + T(x + bw / 2, y0 + 16, t[0], { s: 12, w: 700 }));
  });
  const best = it.reduce((a, b) => b[1] > a[1] ? b : a);
  s.step(`${W('most')}: ${best[0]}.`, T(230, 232, W('most') + ': ' + best[0], { s: 14, w: 800, c: 'nw acc' }));
  return s.steps;
};

/* Solar system */
const PLANETS = [['Utarid||Mercury', '#9c8f86', 4], ['Zuhrah||Venus', '#e8b45c', 5], ['Bumi||Earth', '#3b8be0', 5], ['Marikh||Mars', '#d4553a', 4], ['Musytari||Jupiter', '#d9a06b', 9], ['Zuhal||Saturn', '#e3c27a', 8], ['Uranus||Uranus', '#7fd1d8', 6], ['Neptun||Neptune', '#4a6fe3', 6]];
tpl.orbit = (p, L) => {
  const s = Seq(), cx = 200, cy = 120, lab = x => (L ? L(x) : x.split('||')[0]);
  s.step(lab('Matahari di tengah Sistem Suria.||The Sun is at the centre of the Solar System.'), `<circle cx="${cx}" cy="${cy}" r="20" class="nw sun"/>`);
  const pl = (i, c) => { const r = 30 + i * 11.5, a = i * 0.8; return `<circle cx="${cx}" cy="${cy}" r="${r}" class="orbit ${c}"/><g class="spin" style="animation-duration:${(6 + i * 4)}s"><circle cx="${cx + r * Math.cos(a)}" cy="${cy + r * Math.sin(a)}" r="${PLANETS[i][2]}" fill="${PLANETS[i][1]}" class="${c}"/></g>`; };
  let m = ''; for (let i = 0; i < 4; i++) m += pl(i, 'nw');
  s.step(lab('Empat planet dalam: ||Four inner planets: ') + PLANETS.slice(0, 4).map(x => lab(x[0])).join(', ') + '.', m + T(8, 20, PLANETS.slice(0, 4).map(x => lab(x[0])).join(' · '), { s: 12, a: 'start', w: 700, c: 'nw' }));
  m = ''; for (let i = 4; i < 8; i++) m += pl(i, 'nw');
  s.step(lab('Empat planet luar: ||Four outer planets: ') + PLANETS.slice(4).map(x => lab(x[0])).join(', ') + '.', m + T(8, 228, PLANETS.slice(4).map(x => lab(x[0])).join(' · '), { s: 12, a: 'start', w: 700, c: 'nw' }));
  s.step(lab('Semua planet beredar mengelilingi Matahari.||All planets move around the Sun.'), '');
  return s.steps;
};

/* Sorting into two groups */
tpl.sort = (p, L) => {
  const s = Seq(), lab = x => (L ? L(x) : x.split('||')[0]), it = p.it, n = it.length;
  const bins = `<rect x="14" y="120" width="180" height="112" rx="14" class="bin b0"/><rect x="206" y="120" width="180" height="112" rx="14" class="bin b1"/>` + T(104, 138, lab(p.b[0]), { s: 15, w: 800 }) + T(296, 138, lab(p.b[1]), { s: 15, w: 800 });
  const top = (from) => { let m = ''; for (let i = from; i < n; i++) m += T(200 - (n - 1) * 22 + i * 44, 50, it[i][0], { s: 30 }); return m; };
  const done = (upto, last) => { const cnt = [0, 0]; let m = ''; for (let i = 0; i < upto; i++) { const b = it[i][2], k = cnt[b]++; m += T(14 + b * 192 + 30 + (k % 4) * 40, 172 + Math.floor(k / 4) * 36, it[i][0], { s: 26, c: i === last ? 'nw' : '' }); } return m; };
  s.step(lab('Susun ke dalam dua kumpulan.||Sort into two groups.'), bins + top(0), false);
  for (let i = 0; i < n; i++) s.step(`${lab(it[i][1])}: ${lab(p.b[it[i][2]])}.`, bins + top(i + 1) + done(i + 1, i), false);
  return s.steps;
};

/* Word blocks forming a sentence */
tpl.sentence = p => {
  const s = Seq(), w = p.w, g = p.g || [];
  let x = 0; const ws = w.map(t => { const wd = t.length * 11 + 24; const o = { t, wd, x }; x += wd + 8; return o; });
  const rows = []; let row = [], rw = 0;
  ws.forEach(o => { if (rw + o.wd > 370 && row.length) { rows.push(row); row = []; rw = 0; } row.push(o); rw += o.wd + 8; });
  rows.push(row);
  let m = '', k = 0;
  rows.forEach((r, ri) => { const tw = r.reduce((a, o) => a + o.wd + 8, -8); let cx = 200 - tw / 2; r.forEach(o => { m += `<g class="nw"${dl(k)}><rect x="${cx}" y="${50 + ri * 56}" width="${o.wd}" height="42" rx="10" class="syl s${g[k] ?? 0}"/>${T(cx + o.wd / 2, 72 + ri * 56, o.t, { s: 18, w: 800 })}</g>`; cx += o.wd + 8; k++; }); });
  s.step(W('order'), m);
  if (p.lab) s.step(p.lab.join(', ') + '.', p.lab.map((l, i) => T(200, 170 + i * 22, l, { s: 14, w: 800, c: `nw t${i}` })).join(''));
  s.step(p.full || w.join(' '), T(200, p.lab ? 226 : 190, p.full || w.join(' '), { s: 18, w: 700, c: 'nw acc' }));
  return s.steps;
};

/* Timeline */
tpl.timeline = p => {
  const s = Seq(), it = p.it, n = it.length, X = i => 52 + i * (296 / Math.max(1, n - 1));
  s.step(p.t || W('tl'), `<line x1="20" y1="120" x2="380" y2="120" class="ln" marker-end="url(#ah)"/>` + ARROW);
  it.forEach((t, i) => s.step(`${t[0]}: ${t[1]}.`, `<g class="nw"><circle cx="${X(i)}" cy="120" r="9" class="dot"/>${T(X(i), i % 2 ? 160 : 82, t[0], { s: 15, w: 800 })}${TW(X(i), i % 2 ? 196 : 44, t[1], n > 4 ? 12 : 16, { s: 12 })}</g>`));
  return s.steps;
};

/* Angles */
tpl.angle = p => {
  const s = Seq(), d = p.d, vx = 200, vy = 190, r = 150, rad = d * Math.PI / 180;
  const nm = d < 90 ? 'sudut tirus' : d === 90 ? 'sudut tegak' : d < 180 ? 'sudut cakah' : 'sudut lurus';
  s.step('Ini satu garis lurus dari bucu.', `<line x1="${vx}" y1="${vy}" x2="${vx + r}" y2="${vy}" class="ln thick nw-d" style="--len:150"/><circle cx="${vx}" cy="${vy}" r="5" class="dot"/>`);
  s.step(`Garis kedua berpusing sebanyak ${d} darjah.`, `<line x1="${vx}" y1="${vy}" x2="${vx + r}" y2="${vy}" class="ln thick acc-s nw-r" transform="rotate(${-d} ${vx} ${vy})" style="--r:${-d}deg;transform-origin:${vx}px ${vy}px"/>`);
  const ax = vx + 40 * Math.cos(rad), ay = vy - 40 * Math.sin(rad);
  s.step(`Ini ${nm}, ${d} darjah.`, (d === 90 ? `<path d="M${vx + 22} ${vy}V${vy - 22}H${vx}" class="arc nw-d" style="--len:60"/>` : `<path d="M${vx + 40} ${vy}A40 40 0 0 0 ${ax} ${ay}" class="arc nw-d" style="--len:200"/>`) + T(vx + 70 * Math.cos(rad / 2), vy - 70 * Math.sin(rad / 2), d + '°', { s: 18, w: 800, c: 'nw acc' }) + T(200, 26, nm, { s: 22, w: 800, c: 'nw' }));
  return s.steps;
};

/* Coordinates */
tpl.coord = p => {
  const s = Seq(), mx = p.max || 6, u = 170 / mx, ox = 110, oy = 210, X = v => ox + v * u, Y = v => oy - v * u;
  let m = '';
  for (let i = 0; i <= mx; i++) m += `<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(mx)}" class="ln thin"/><line x1="${X(0)}" y1="${Y(i)}" x2="${X(mx)}" y2="${Y(i)}" class="ln thin"/>` + T(X(i), oy + 14, i, { s: 12, c: 'mut' }) + (i ? T(ox - 12, Y(i), i, { s: 12, c: 'mut' }) : '');
  m += T(X(mx) + 16, oy, 'x', { s: 15, w: 800 }) + T(ox, Y(mx) - 12, 'y', { s: 15, w: 800 });
  if (p.show) m += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="9" class="dot2"/>`;
  s.step('Ini grid koordinat. Mula di asalan, 0.', m + `<circle cx="${ox}" cy="${oy}" r="6" class="dot"/>`);
  s.step(`Gerak ke kanan ${p.x} unit (paksi-x).`, `<path d="M${ox} ${oy}H${X(p.x)}" class="arc nw-d" marker-end="url(#ah)" style="--len:300"/>` + ARROW);
  s.step(`Kemudian naik ke atas ${p.y} unit (paksi-y).`, `<path d="M${X(p.x)} ${oy}V${Y(p.y)}" class="arc nw-d" marker-end="url(#ah)" style="--len:300"/>`);
  s.step(`Koordinatnya ialah (${p.x}, ${p.y}). Nombor x dahulu, kemudian y.`, `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="9" class="nw dot2"/>` + T(X(p.x) + 34, Y(p.y) - 14, `(${p.x}, ${p.y})`, { s: 16, w: 800, c: 'nw acc' }));
  return s.steps;
};

/* Hundred grid for percent and decimals */
tpl.percent = p => {
  const s = Seq(), pc = p.p, x0 = 40, y0 = 30, c = 18;
  let m = ''; for (let i = 0; i < 100; i++) m += `<rect x="${x0 + (i % 10) * c}" y="${y0 + Math.floor(i / 10) * c}" width="${c - 2}" height="${c - 2}" rx="2" class="cell"/>`;
  s.step('Ada 100 petak sama besar.', m);
  m = ''; for (let i = 0; i < pc; i++) m += `<rect x="${x0 + (i % 10) * c}" y="${y0 + Math.floor(i / 10) * c}" width="${c - 2}" height="${c - 2}" rx="2" class="nw shade"${dl(Math.floor(i / 10))}/>`;
  s.step(`Warnakan ${pc} petak.`, m);
  s.step(`${pc} daripada 100 ialah ${pc} peratus.`, T(305, 70, `${pc}/100`, { s: 26, w: 800, c: 'nw' }) + T(305, 120, `= ${pc}%`, { s: 30, w: 800, c: 'nw acc' }));
  s.step(`Dalam perpuluhan, ${pc} per seratus ialah ${(pc / 100).toFixed(2)}.`, T(305, 170, `= ${(pc / 100).toFixed(2)}`, { s: 26, w: 800, c: 'nw' }));
  return s.steps;
};

/* Matching pairs with lines */
function pbox(x, y, w, h, t, cls) {
  const ar = isAr(t), ls = ar ? [t] : wrap(t, 19), fs = ar ? 24 : ls.length > 1 ? 13 : t.length > 16 ? 14 : 16, lh = fs * 1.15;
  return `<rect x="${x}" y="${y - h / 2}" width="${w}" height="${h}" rx="10" class="syl ${cls}"/>` + ls.map((l, j) => T(x + w / 2, y + (j - (ls.length - 1) / 2) * lh, l, { s: fs, w: 800 })).join('');
}
tpl.pairs = p => {
  const s = Seq(), it = p.it, n = it.length, gap = Math.min(46, 200 / n), y0 = 124 - (n - 1) * gap / 2;
  const need = it.some(t => !isAr(t[0]) && wrap(t[0], 19).length > 1 || !isAr(t[1]) && wrap(t[1], 19).length > 1);
  const h = need ? Math.min(gap - 4, 40) : Math.min(gap - 6, 34);
  if (p.h) s.step(p.h.join(W('and')) + '.', T(98, 14, p.h[0], { s: 14, w: 800, c: 'mut' }) + T(302, 14, p.h[1], { s: 14, w: 800, c: 'mut' }));
  it.forEach((t, i) => {
    const y = y0 + i * gap;
    s.step(`${t[0]}: ${t[1]}.`, `<g class="nw">${pbox(8, y, 180, h, t[0], 's0')}</g><path d="M190 ${y}H210" class="arc nw-d" style="--len:30"/><g class="nw"${dl(3)}>${pbox(212, y, 180, h, t[1], 's1')}</g>`);
  });
  return s.steps;
};

/* Generic idea cards (built from mindmap nodes) */
tpl.cards = p => {
  const s = Seq();
  p.it.forEach((t, i) => {
    s.reset('');
    s.step(`${t[0]}. ${t[1]}${t[2] ? '. ' + W('ex') + ': ' + t[2] : ''}`,
      `<g class="nw"><rect x="20" y="14" width="360" height="212" rx="20" class="card"/><circle cx="48" cy="42" r="16" class="num"/>${T(48, 43, i + 1, { s: 15, w: 800, f: '#fff' })}${TW(200, 62, t[0], 26, { s: 24, w: 800 })}${TW(200, 124, t[1], 40, { s: 15 })}${t[2] ? TW(200, 190, t[2], 34, { s: 17, w: 800, c: 'acc' }) : ''}</g>`, false);
  });
  return s.steps;
};

function make(name, params, L, lang) {
  LG = lang === 'en' ? 'en' : 'ms';
  const f = tpl[name] || tpl.cards;
  try { return f(params, L); } catch (e) { console.error('anim', name, e); return [{ say: '', svg: '' }]; }
}
window.JBAnim = { make, T, TW, esc, isAr, wrap };
})();
