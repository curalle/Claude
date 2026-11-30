/* Jom Belajar — app shell: roles, student home, subject map, chapter (mindmap, learn,
   games, quiz), Recall help, placement check, spaced review, teacher dashboard. */
(function () {
'use strict';
const { make, esc, isAr } = window.JBAnim;
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const D = window.JBD || {};

/* ---------- people and subjects ---------- */
/* Learners come from config.js (window.JBCFG). Each: {id, name, short, year, col, av, cur}.
   named: false = profiles are school years, not children, so greetings leave out the name. */
const CFG = window.JBCFG || {};
const STU = CFG.learners || [];
const NAMED = CFG.named !== false;
const KEY = CFG.storageKey || 'jomBelajar.v1';
const SUB = {
  bm: { n: 'Bahasa Melayu', c: '#e03131', ic: 'bm' },
  en: { n: 'English', c: '#1971c2', ic: 'en' },
  mt: { n: 'Matematik', c: '#e67700', ic: 'mt' },
  sc: { n: 'Sains (Dwibahasa)', c: '#2b8a3e', ic: 'sc' },
  am: { n: 'Alam dan Manusia', c: '#2b8a3e', ic: 'am' },
  pi: { n: 'Pendidikan Islam', c: '#0b7285', ic: 'pi' }
};
const YSUB = { 1: ['bm', 'en', 'mt', 'am', 'pi'], 2: ['bm', 'en', 'mt', 'sc', 'pi'], 3: ['bm', 'en', 'mt', 'sc', 'pi'], 4: ['bm', 'en', 'mt', 'sc', 'pi'], 5: ['bm', 'en', 'mt', 'sc', 'pi'], 6: ['bm', 'en', 'mt', 'sc', 'pi'] };
/* The year below that has content loaded, for foundation chapters */
const LOWER = {}; [2, 3, 4, 5, 6].forEach(y => { for (let l = y - 1; l >= 1; l--) if (D[l]) { LOWER[y] = l; break; } });
const SUBLOW = { sc: 'am' }; /* only between Tahun 2+ Sains and Tahun 1 Alam dan Manusia */
const lowSubj = (s, ly) => ly === 1 && SUBLOW[s] ? SUBLOW[s] : s;
const TP = ['', 'TP1 Tahu', 'TP2 Tahu dan faham', 'TP3 Boleh buat', 'TP4 Boleh buat dengan beradab', 'TP5 Beradab terpuji', 'TP6 Beradab mithali'];

/* Give every chapter an id */
/* Merge lesson extensions from the plus-t*.js files:
   JBXQ.push([year, subject, chapterIndex, {sp, nota, n, ex, q, p}])  adds to a chapter
   JBXQ.push([year, subject, 'new', {...chapter}])                    adds a new chapter */
(window.JBXQ || []).forEach(([y, s, i, x]) => {
  D[y] = D[y] || {}; D[y][s] = D[y][s] || [];
  if (i === 'new') { D[y][s].push(x); return; }
  const c = D[y][s][i]; if (!c) { console.warn('JBX: no chapter', y, s, i); return; }
  if (x.sp) c.sp = x.sp;
  if (x.nota) c.nota = (c.nota || []).concat(x.nota);
  if (x.n) c.n = c.n.concat(x.n);
  if (x.q) c.q = (c.q || []).concat(x.q);
  if (x.p) c.p = (c.p || []).concat(x.p);
  if (x.ex) Object.entries(x.ex).forEach(([k, v]) => { const nd = c.n[+k]; if (nd) nd[3] = (nd[3] || []).concat(v); });
});
const ALL = {};
Object.keys(D).forEach(y => Object.keys(D[y]).forEach(s => D[y][s].forEach((c, i) => { c.id = `${y}-${s}-${i}`; c.year = +y; c.subj = s; c.idx = i; ALL[c.id] = c; })));
const chs = (y, s) => (D[y] && D[y][s]) || [];
const ownSubj = (s, y) => YSUB[y].find(k => k === s || SUBLOW[k] === s) || s;
const chById = id => ALL[id];

/* ---------- storage ---------- */
let DB = {};
try { DB = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { DB = {}; }
DB.set = Object.assign({ pin: '1234', dys: false, hc: false, rm: false, big: false, snd: true, sci: 'ms', auto: null }, DB.set || {});
DB.st = DB.st || {}; DB.imp = DB.imp || {};
let saveT = null;
const flush = () => { clearTimeout(saveT); saveT = null; try { localStorage.setItem(KEY, JSON.stringify(DB)); } catch (e) {} };
const save = () => { clearTimeout(saveT); saveT = setTimeout(flush, 150); };
/* Never lose the last change when the page is closed, reloaded or put in the background */
window.addEventListener('pagehide', () => { if (saveT) flush(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && saveT) flush(); });
const P = id => {
  /* Fill in missing fields in place, so every reference to a child's progress stays the same object */
  const d = { tickets: 0, best: {}, ch: {}, rev: [], plc: {}, stars: 0, streak: { d: '', n: 0 }, time: {}, recall: {}, replay: {}, badges: [], assign: [], hist: [], done: { d: '', k: [] } }, o = DB.st[id] || (DB.st[id] = {});
  for (const k in d) if (o[k] === undefined) o[k] = d[k];
  return o;
};
const stu = id => STU.find(s => s.id === id);

/* ---------- dates ---------- */
const fmtD = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const today = () => fmtD(new Date());
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return fmtD(d); };
const diffDays = (a, b) => Math.round((new Date(b + 'T12:00:00') - new Date(a + 'T12:00:00')) / 864e5);

/* ---------- language helpers ---------- */
const L = s => { if (typeof s !== 'string' || s.indexOf('||') < 0) return s; const p = s.split('||'); return DB.set.sci === 'en' ? (p[1] || p[0]) : p[0]; };
const deepL = o => Array.isArray(o) ? o.map(deepL) : (o && typeof o === 'object') ? Object.fromEntries(Object.entries(o).map(([k, v]) => [k, deepL(v)])) : L(o);
const chLang = ch => ch.subj === 'en' ? 'en' : (ch.subj === 'sc' && DB.set.sci === 'en') ? 'en' : 'ms';
const AR_RE = /([؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿][؀-ۿݐ-ݿﭐ-﷿ﹰ-﻿ً-ٟ\s]*)/g;
const H = s => esc(L(String(s ?? '')).replace(/(\d) (?=\d{3}\b)/g, '$1\u00a0')).replace(AR_RE, m => { const t = m.trimEnd(); return `<span class="ar" dir="rtl">${t}</span>${m.slice(t.length)}`; });

/* ---------- speech ---------- */
const TTS = {
  ok: 'speechSynthesis' in window, v: [], slow: false,
  init() { if (!this.ok) return; const f = () => { try { this.v = speechSynthesis.getVoices(); } catch (e) {} }; f(); try { speechSynthesis.addEventListener('voiceschanged', f); } catch (e) {} },
  voice(l) { const pref = { ms: ['ms-MY', 'ms', 'id-ID', 'id'], en: ['en-GB', 'en-US', 'en'], ar: ['ar-SA', 'ar'] }[l] || [l]; for (const p of pref) { const m = this.v.find(x => x.lang && x.lang.replace('_', '-').toLowerCase().startsWith(p.toLowerCase())); if (m) return m; } return null; },
  stop() { if (this.ok) try { speechSynthesis.cancel(); } catch (e) {} },
  say(text, lang = 'ms', done) {
    this.stop();
    let fired = false; const fin = () => { if (!fired) { fired = true; done && done(); } };
    const raw = String(text || '').replace(/\p{Extended_Pictographic}|️|[_•·]/gu, ' ');
    const len = raw.length;
    if (!this.ok || !DB.set.snd || !raw.trim()) { setTimeout(fin, Math.min(5000, 900 + len * 55)); return; }
    const ops = lang === 'en' ? { '×': ' times ', '÷': ' divided by ', '−': ' minus ', '=': ' equals ' } : { '×': ' darab ', '÷': ' bahagi ', '−': ' tolak ', '=': ' sama dengan ', '+': ' tambah ', '%': ' peratus' };
    const clean = raw.replace(/[×÷−=+%]/g, m => ops[m] || m).replace(/→/g, ', ').replace(/\s+/g, ' ');
    const segs = []; let last = 0; clean.replace(AR_RE, (m, _g, off) => { if (off > last) segs.push([clean.slice(last, off), lang]); segs.push([m, 'ar']); last = off + m.length; return m; });
    if (last < clean.length) segs.push([clean.slice(last), lang]);
    const rate = (cur.sid && stu(cur.sid).year === 1 ? 0.85 : 0.95) * (this.slow ? 0.72 : 1);
    const parts = segs.filter(s => s[0].trim());
    parts.forEach((sg, i) => {
      const u = new SpeechSynthesisUtterance(sg[0]);
      const v = this.voice(sg[1]); if (v) u.voice = v;
      u.lang = v ? v.lang : ({ ms: 'ms-MY', en: 'en-GB', ar: 'ar-SA' }[sg[1]]);
      u.rate = rate;
      if (i === parts.length - 1) { u.onend = fin; u.onerror = fin; }
      try { speechSynthesis.speak(u); } catch (e) { fin(); }
    });
    setTimeout(fin, 2500 + len * 110 / rate);
  }
};
TTS.init();

/* gentle sounds */
let AC = null;
function tone(kind) {
  if (!DB.set.snd) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const seq = kind === 'good' ? [[660, 0], [880, 0.12]] : kind === 'win' ? [[523, 0], [659, 0.12], [784, 0.24], [1046, 0.36]] : [[392, 0], [349, 0.16]];
    seq.forEach(([f, t]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, AC.currentTime + t); g.gain.exponentialRampToValueAtTime(0.18, AC.currentTime + t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + t + 0.25); o.connect(g).connect(AC.destination); o.start(AC.currentTime + t); o.stop(AC.currentTime + t + 0.3); });
  } catch (e) {}
}

/* ---------- pictures ---------- */
function avatar(kind, col, sz = 64) {
  const body = {
    sun: `<circle cx="32" cy="32" r="13" fill="#ffd43b"/>${Array.from({ length: 8 }, (_, i) => `<rect x="30" y="6" width="4" height="9" rx="2" fill="#ffd43b" transform="rotate(${i * 45} 32 32)"/>`).join('')}`,
    flower: `${Array.from({ length: 6 }, (_, i) => `<ellipse cx="32" cy="19" rx="7" ry="11" fill="#ffc9de" transform="rotate(${i * 60} 32 32)"/>`).join('')}<circle cx="32" cy="32" r="8" fill="#ffd43b"/>`,
    rocket: `<path d="M32 8c9 7 11 19 8 30H24c-3-11-1-23 8-30z" fill="#f1f3f5"/><circle cx="32" cy="24" r="5" fill="#74c0fc"/><path d="M24 38l-7 9 9-3zM40 38l7 9-9-3z" fill="#ff8787"/><path d="M28 40h8l-4 12z" fill="#ffd43b"/>`,
    star: `<path d="M32 12l6 13 14 2-10 10 2 14-12-7-12 7 2-14-10-10 14-2z" fill="#ffd43b"/>`,
    moon: `<path d="M38 14a18 18 0 1 0 12 26 14 14 0 1 1-12-26z" fill="#fff3bf"/>`,
    leaf: `<path d="M18 46C16 26 30 14 48 14c0 20-12 32-30 32z" fill="#b2f2bb"/><path d="M20 44L44 18" stroke="#2b8a3e" stroke-width="2.5"/>`,
    book: `<path d="M12 18c8-3 14-2 20 2v28c-6-4-12-5-20-2z" fill="#fff"/><path d="M52 18c-8-3-14-2-20 2v28c6-4 12-5 20-2z" fill="#e7f5ff"/><path d="M32 20v28" stroke="#495057" stroke-width="2"/>`
  }[kind];
  return `<svg class="av" width="${sz}" height="${sz}" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="32" fill="${col}"/>${body}</svg>`;
}
function subIcon(k) {
  const p = {
    bm: `<text x="24" y="31" text-anchor="middle" font-size="19" font-weight="800" style="fill:#fff;stroke:none">Aa</text>`,
    en: `<path d="M9 13h30v18H22l-8 6v-6H9z" fill="#fff"/><text x="24" y="27" text-anchor="middle" font-size="11" font-weight="800" fill="#1971c2">ABC</text>`,
    mt: `<text x="24" y="31" text-anchor="middle" font-size="17" font-weight="800" style="fill:#fff;stroke:none">1+2</text>`,
    sc: `<path d="M19 9h10M21 9v11l-9 15c-1 2 0 4 3 4h18c3 0 4-2 3-4l-9-15V9" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M15 31h18l3 5c0 1 0 2-2 2H14c-2 0-2-1-2-2z" fill="#fff"/>`,
    am: `<path d="M24 40V22" stroke="#fff" stroke-width="3"/><path d="M24 24c0-8 6-13 14-13 0 8-6 13-14 13zM24 28c0-7-5-11-12-11 0 7 5 11 12 11z" fill="#fff"/>`,
    pi: `<path d="M10 38h28v-9c0-7-6-12-14-16-8 4-14 9-14 16z" fill="#fff"/><path d="M24 6v6" stroke="#fff" stroke-width="2.5"/><rect x="21" y="29" width="6" height="9" rx="3" fill="${SUB.pi.c}"/>`
  }[k];
  return `<svg class="sic" viewBox="0 0 48 48" aria-hidden="true">${p}</svg>`;
}
function rnd(seed) { let s = seed % 2147483647 || 7; return () => (s = s * 16807 % 2147483647) / 2147483647; }
function tree(p, col) {
  const m = Object.values(p.ch).filter(c => (c.days || []).length >= 3).length, l = Object.values(p.ch).filter(c => c.seen && (c.days || []).length < 3).length;
  const r = rnd(42); let leaves = '';
  const spots = Array.from({ length: 60 }, () => { const a = r() * Math.PI * 2, d = Math.sqrt(r()); return [160 + Math.cos(a) * d * 118, 98 + Math.sin(a) * d * 70]; });
  for (let i = 0; i < Math.min(60, m + l); i++) { const [x, y] = spots[i]; leaves += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="10" ry="7" transform="rotate(${(r() * 80 - 40).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})" fill="${i < m ? '#37b24d' : '#b2f2bb'}" class="leaf" style="animation-delay:${(i * 0.015).toFixed(2)}s"/>`; }
  for (let i = 0; i < Math.min(m, 8); i++) { const [x, y] = spots[i * 7 % 60]; leaves += `<circle cx="${x}" cy="${y}" r="5" fill="#ff6b6b"/>`; }
  return `<svg viewBox="0 0 320 230" class="tree" role="img" aria-label="Pokok ilmu: ${m} bab dikuasai"><ellipse cx="160" cy="214" rx="130" ry="12" class="ground"/><path d="M150 214c4-40 2-70-6-96l14 4 12-4c-6 30-8 60-4 96z" fill="#a0522d"/><path d="M152 150c-20-12-38-28-48-46M166 140c18-14 34-30 42-50M158 120c0-20 4-40 2-60" stroke="#a0522d" stroke-width="8" fill="none" stroke-linecap="round"/><ellipse cx="160" cy="98" rx="132" ry="80" fill="${col}" opacity=".10"/>${leaves}</svg>`;
}

/* ---------- settings ---------- */
function applySettings() {
  const c = document.documentElement.classList, s = DB.set;
  c.toggle('dys', !!s.dys); c.toggle('hc', !!s.hc); c.toggle('rm', !!s.rm); c.toggle('big', !!s.big);
  if (cur.sid) document.documentElement.style.setProperty('--me', stu(cur.sid).col);
}
const autoRead = () => DB.set.auto ?? (cur.sid ? stu(cur.sid).year === 1 : false);

/* ---------- progress logic ---------- */
const chp = (p, id) => (p.ch[id] = p.ch[id] || { seen: 0, best: 0, days: [], tries: 0 });
const status = (p, id) => { const c = p.ch[id]; if (!c) return 'new'; if ((c.days || []).length >= 3) return 'done'; return c.seen ? 'learn' : 'new'; };
function touch(sid) {
  const p = P(sid), t = today();
  if (p.streak.d !== t) { const gap = p.streak.d ? diffDays(p.streak.d, t) : 99; p.streak.n = gap <= 2 ? p.streak.n + 1 : 1; p.streak.d = t; }
  if (p.done.d !== t) p.done = { d: t, k: [] };
  save();
}
const markDone = (sid, k) => { const p = P(sid); touch(sid); if (!p.done.k.includes(k)) p.done.k.push(k); save(); };
function addRev(p, key, ok) {
  const i = p.rev.findIndex(r => r.k === key);
  if (ok) { if (i >= 0) { const r = p.rev[i]; r.s++; if (r.s >= 3) p.rev.splice(i, 1); else r.due = addDays(today(), [1, 3, 7][r.s]); } }
  else { if (i >= 0) { p.rev[i].s = 0; p.rev[i].due = addDays(today(), 1); } else p.rev.push({ k: key, s: 0, due: addDays(today(), 1) }); }
}
const dueRev = p => p.rev.filter(r => r.due <= today() && chById(r.k.split(':')[0]));
const BADGES = {
  first: ['Kuiz pertama', '🎉'], m1: ['Bab pertama dikuasai', '🏅'], m5: ['5 bab dikuasai', '🥇'], m10: ['10 bab dikuasai', '🏆'],
  s3: ['3 hari berturut', '🔥'], s7: ['7 hari berturut', '🌟'], help: ['Berani minta bantuan', '🙋'], st50: ['50 bintang', '⭐'], st150: ['150 bintang', '💫'], rev: ['Juara ulang kaji', '🔁']
};
function checkBadges(sid) {
  const p = P(sid), got = [], m = Object.values(p.ch).filter(c => (c.days || []).length >= 3).length;
  const want = { first: p.hist.length >= 1, m1: m >= 1, m5: m >= 5, m10: m >= 10, s3: p.streak.n >= 3, s7: p.streak.n >= 7, help: Object.values(p.recall).reduce((a, b) => a + b, 0) >= 5, st50: p.stars >= 50, st150: p.stars >= 150, rev: (p.revDone || 0) >= 10 };
  Object.keys(want).forEach(k => { if (want[k] && !p.badges.includes(k)) { p.badges.push(k); got.push(k); } });
  save(); return got;
}
function nextCh(sid, s) {
  const p = P(sid), y = stu(sid).year, plc = p.plc[s] || {};
  const base = (plc.base || []).map(chById).filter(Boolean), own = chs(y, s);
  const startIdx = plc.start && chById(plc.start) && chById(plc.start).year === y ? chById(plc.start).idx : 0;
  return base.find(c => status(p, c.id) !== 'done') || own.slice(startIdx).find(c => status(p, c.id) !== 'done') || own.find(c => status(p, c.id) !== 'done');
}
function mission(sid) {
  const p = P(sid), y = stu(sid).year, list = [], subs = YSUB[y];
  const due = dueRev(p).length;
  if (due) list.push({ k: 'rev', t: `Ulang kaji ${Math.min(due, 8)} soalan`, s: 'Soalan yang perlu diingat semula', a: 'review' });
  const asg = p.assign.map(chById).filter(c => c && status(p, c.id) !== 'done');
  if (asg[0]) list.push({ k: 'quiz:' + asg[0].id, t: 'Tugasan cikgu: ' + L(asg[0].t), s: SUB[asg[0].subj].n, a: 'ch', id: asg[0].id, tab: 'learn' });
  const off = Math.floor(Date.now() / 864e5) % subs.length;
  for (let i = 0; i < subs.length && list.length < 3; i++) {
    const s = subs[(off + i) % subs.length], c = nextCh(sid, s);
    if (!c || list.some(x => x.id === c.id)) continue;
    list.push({ k: (status(p, c.id) === 'new' ? 'learn:' : 'quiz:') + c.id, t: (status(p, c.id) === 'new' ? 'Belajar: ' : 'Kuiz: ') + L(c.t), s: SUB[c.subj].n + (c.year !== y ? ` · Asas Tahun ${c.year}` : ''), a: 'ch', id: c.id, tab: status(p, c.id) === 'new' ? 'learn' : 'quiz' });
    if (list.length < 3 && i === 0) list.push({ k: 'game:' + c.id, t: 'Main: ' + L(c.t), s: 'Permainan 3 minit', a: 'ch', id: c.id, tab: 'game' });
  }
  return list.slice(0, 3);
}
function tpFor(p, y, s) {
  const own = chs(y, s); if (!own.length) return 0;
  const tried = own.filter(c => p.ch[c.id] && p.ch[c.id].seen); if (!tried.length) return 0;
  const sc = own.reduce((a, c) => { const x = p.ch[c.id]; if (!x) return a; return a + ((x.days || []).length >= 3 ? 1 : x.best * 0.6 + (x.days || []).length * 0.1); }, 0) / own.length;
  return Math.max(1, Math.min(6, 1 + Math.round(sc * 5)));
}

/* ---------- questions ---------- */
const TF = ['Betul', 'Salah', 'True', 'False'];
function normQ(ch, idx) {
  const t = ch.q[idx]; if (!t) return null;
  let o = t[1].map(L), a = t[2];
  if (!o.every(x => TF.includes(x))) { const ord = o.map((_, i) => i).sort(() => Math.random() - 0.5); a = ord.indexOf(a); o = ord.map(i => o[i]); }
  return { q: L(t[0]), o, a, h: L(t[3] || ''), x: L(t[4] || ''), fig: t[5] ? deepL(t[5]) : null, ch: ch.id, key: ch.id + ':' + idx };
}
function genQ(ch) {
  if (!ch.g || !window.JBGen.has(ch.g[0])) return null;
  const g = window.JBGen.gen(ch.g[0], ch.g[1]); if (!g) return null;
  return Object.assign(g, { ch: ch.id, key: ch.id + ':g' });
}
function qFromKey(k) {
  const [id, i] = k.split(':'), ch = chById(id); if (!ch) return null;
  return i === 'g' ? genQ(ch) : normQ(ch, +i);
}
function chQuestions(ch, n) {
  const out = [], idx = (ch.q || []).map((_, i) => i).sort(() => Math.random() - 0.5);
  const nGen = ch.g ? Math.max(Math.ceil(n / 2), n - idx.length) : 0;
  idx.slice(0, n - nGen).forEach(i => out.push(normQ(ch, i)));
  while (out.length < n && ch.g) { const g = genQ(ch); if (!g) break; out.push(g); }
  return out.filter(Boolean).sort(() => Math.random() - 0.5);
}
function chAnim(ch) {
  const lang = chLang(ch);
  if (ch.a) return make(ch.a[0], deepL(ch.a[1]), L, lang);
  return make('cards', { it: ch.n.map(n => n.map(L)) }, L, lang);
}
function figSvg(fig) {
  const st = make(fig[0], fig[1], L); const k = fig[2] == null ? st.length - 1 : Math.min(fig[2], st.length - 1);
  return `<div class="fig stage static"><svg viewBox="0 0 400 240" role="img" aria-label="Gambar soalan">${st[k].svg.replace(/\bnw(-\w)?\b/g, '')}</svg></div>`;
}

/* ---------- animation player ---------- */
const players = new Set();
function Player(host, steps, o = {}) {
  let i = 0, playing = false, timer = null, slow = !!o.slow, dead = false;
  host.innerHTML = `<div class="player"><div class="stage" style="--sp:${slow ? 2 : 1}"><svg viewBox="0 0 400 240" role="img" aria-label="Animasi penerangan"></svg></div>
    <p class="say" aria-live="polite"></p><div class="dots"></div>
    <div class="pctl"><button class="pb" data-k="re" aria-label="Ulang dari mula">⟲ Ulang</button><button class="pb" data-k="pr" aria-label="Langkah sebelum">◀</button><button class="pb main" data-k="pl">▶ Main</button><button class="pb" data-k="nx" aria-label="Langkah seterusnya">▶▶</button><button class="pb${slow ? ' on' : ''}" data-k="sl" aria-pressed="${slow}">🐢 Perlahan</button></div></div>`;
  const svg = host.querySelector('svg'), say = host.querySelector('.say'), dots = host.querySelector('.dots'), stage = host.querySelector('.stage'), btn = host.querySelector('[data-k=pl]');
  const upd = () => { btn.textContent = playing ? '⏸ Berhenti' : (i >= steps.length - 1 ? '⟲ Main semula' : '▶ Main'); dots.innerHTML = steps.map((_, k) => `<i class="${k < i ? 'p' : k === i ? 'c' : ''}"></i>`).join(''); };
  function show(k, speak = true) {
    if (dead) return; clearTimeout(timer); i = Math.max(0, Math.min(steps.length - 1, k));
    svg.innerHTML = steps[i].svg; say.textContent = steps[i].say; upd();
    if (i === steps.length - 1 && o.onEnd && !playing) o.onEnd();
    if (!speak) return;
    TTS.slow = slow;
    TTS.say(steps[i].say, o.lang || 'ms', () => {
      if (!playing || dead) return;
      timer = setTimeout(() => { if (i < steps.length - 1) show(i + 1); else { playing = false; upd(); o.onEnd && o.onEnd(); } }, 700 * (slow ? 1.8 : 1));
    });
  }
  host.querySelector('.pctl').addEventListener('click', e => {
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k;
    if (k === 'pl') { if (playing) { playing = false; TTS.stop(); clearTimeout(timer); upd(); } else { playing = true; if (i >= steps.length - 1) { o.onReplay && o.onReplay(); show(0); } else show(i); } }
    if (k === 'nx') { playing = false; show(i + 1); }
    if (k === 'pr') { playing = false; show(i - 1); }
    if (k === 're') { playing = false; o.onReplay && o.onReplay(); show(0); }
    if (k === 'sl') { slow = !slow; stage.style.setProperty('--sp', slow ? 2 : 1); b.classList.toggle('on', slow); b.setAttribute('aria-pressed', slow); show(i); }
  });
  const api = { stop() { dead = true; clearTimeout(timer); }, play() { playing = true; show(0); }, pause() { playing = false; clearTimeout(timer); upd(); } };
  if (o.sheet) sheetPlayers.add(api); else players.add(api);
  show(0, false);
  if (o.auto) api.play();
  return api;
}
const sheetPlayers = new Set();
const stopSheet = () => { sheetPlayers.forEach(p => p.stop()); sheetPlayers.clear(); };
const stopPlayers = () => { players.forEach(p => p.stop()); players.clear(); stopSheet(); TTS.stop(); };

/* ---------- router ---------- */
const cur = { sid: null, view: 'roles', args: {} };
const hist = [];
function go(view, args = {}, push = true) {
  stopPlayers(); closeSheet(); if (cur.game) { cur.game.stop(); cur.game = null; }
  if (push && cur.view) hist.push({ view: cur.view, args: cur.args });
  if (hist.length > 30) hist.shift();
  cur.view = view; cur.args = args; render(); window.scrollTo(0, 0);
}
function back() { stopPlayers(); closeSheet(); if (cur.game) { cur.game.stop(); cur.game = null; } const h = hist.pop(); if (h) { cur.view = h.view; cur.args = h.args; render(); window.scrollTo(0, 0); } else go('roles', {}, false); }
function render() { applySettings(); (V[cur.view] || V.roles)(cur.args); }
const V = {};

/* ---------- shared UI bits ---------- */
function bar(title, extra = '') {
  const s = cur.sid ? stu(cur.sid) : null, p = s ? P(s.id) : null;
  return `<header class="bar"><button class="bk" data-a="back" aria-label="Kembali">‹</button><div class="bt">${s ? avatar(s.av, s.col, 34) : ''}<span>${esc(title)}</span></div>${extra}${p ? `<span class="pill" title="Bintang">⭐ ${p.stars}</span><span class="pill" title="Hari berturut">🔥 ${p.streak.n}</span><button class="ib" data-a="settings" aria-label="Tetapan">⚙</button>` : ''}</header>`;
}
const recallBtn = () => `<button class="recall" data-a="recall"><span>💡</span> Bantu Saya</button>`;
function confetti() {
  if (DB.set.rm) return;
  const c = document.createElement('div'); c.className = 'confetti';
  c.innerHTML = Array.from({ length: 26 }, (_, i) => `<i style="left:${(i * 37) % 100}%;animation-delay:${(i % 7) * 0.08}s;background:${['#ffd43b', '#ff6b6b', '#51cf66', '#339af0', '#cc5de8'][i % 5]}"></i>`).join('');
  document.body.appendChild(c); setTimeout(() => c.remove(), 2200);
}
const PRAISE = ['Betul! Hebat!', 'Bagus sekali!', 'Pandai!', 'Syabas!', 'Tepat sekali!', 'Teruskan!'];
const PRAISE_EN = ['Correct! Great job!', 'Well done!', 'Super!', 'Excellent!', 'You got it!'];
const GENTLE = ['Hampir! Jom lihat semula.', 'Tak apa, kita belajar bersama.', 'Cuba lihat cara ini.'];

/* ---------- 1. role picker ---------- */
V.roles = () => {
  cur.sid = null;
  const me = DB.me && stu(DB.me);
  app.innerHTML = `<section class="hero">
    <svg class="scene" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky1)"/><stop offset="1" stop-color="var(--sky2)"/></linearGradient></defs>
      <rect width="1200" height="420" fill="url(#sky)"/>
      <circle cx="1010" cy="96" r="54" fill="#ffd43b"/><circle cx="1010" cy="96" r="78" fill="#ffd43b" opacity=".18"/>
      <g fill="#fff" opacity=".9"><ellipse cx="220" cy="90" rx="70" ry="22"/><ellipse cx="270" cy="76" rx="44" ry="26"/><ellipse cx="760" cy="60" rx="60" ry="18"/><ellipse cx="800" cy="50" rx="36" ry="20"/></g>
      <path d="M0 300C200 240 360 250 560 290S900 330 1200 260V420H0z" fill="#8ce99a"/>
      <path d="M0 350C260 300 520 330 760 350S1060 370 1200 330V420H0z" fill="#51cf66"/>
      <path d="M600 420C620 380 560 360 640 330S780 300 820 290" stroke="#fff3bf" stroke-width="34" fill="none" stroke-linecap="round"/>
      <g transform="translate(830 196)"><rect x="0" y="40" width="150" height="90" fill="#fff5f5"/><path d="M-12 44L75 0L162 44z" fill="#e03131"/><rect x="62" y="80" width="26" height="50" fill="#845ef7"/><rect x="18" y="60" width="26" height="22" fill="#74c0fc"/><rect x="106" y="60" width="26" height="22" fill="#74c0fc"/><rect x="73" y="-30" width="3" height="32" fill="#495057"/><path d="M76 -30h26l-6 8 6 8H76z" fill="#ffd43b"/></g>
      <g transform="translate(120 250)"><rect x="30" y="40" width="10" height="50" fill="#a0522d"/><circle cx="35" cy="30" r="38" fill="#37b24d"/><circle cx="20" cy="22" r="6" fill="#ff6b6b"/><circle cx="50" cy="36" r="6" fill="#ff6b6b"/></g>
      ${['A', 'ب', '3', 'B'].map((t, i) => `<text x="${520 + i * 72}" y="${250 + (i % 2) * 34}" font-size="54" font-weight="800" class="${t === 'ب' ? 'ar' : ''} float" fill="${['#e03131', '#0b7285', '#e67700', '#1971c2'][i]}" style="animation-delay:${i * 0.6}s">${t}</text>`).join('')}
    </svg>
    <div class="hero-t"><h1>Jom Belajar</h1><p>${NAMED ? 'Belajar sikit-sikit, setiap hari. Siapa yang belajar hari ini?' : 'Belajar sikit-sikit, setiap hari. Pilih tahun kamu.'}</p></div>
  </section>
  <section class="band roles">
    ${me ? `<button class="cont" data-a="pick" data-id="${me.id}" style="--c:${me.col}">${avatar(me.av, me.col, 48)}<span><b>Teruskan sebagai ${esc(me.short)}</b><small>Peranti ini</small></span><span class="go">›</span></button>` : ''}
    <div class="rgrid">${STU.map(s => { const p = P(s.id), m = Object.values(p.ch).filter(c => (c.days || []).length >= 3).length; return `<button class="rcard" data-a="pick" data-id="${s.id}" style="--c:${s.col}">${avatar(s.av, s.col, 76)}<span class="rn">${esc(s.name)}</span><span class="ry">${NAMED ? `Tahun ${s.year}` : esc(s.cur)}</span><span class="rs">⭐ ${p.stars} · ${m} bab dikuasai</span></button>`; }).join('')}
      <button class="rcard tch" data-a="teacher" style="--c:#495057">${avatar('book', '#495057', 76)}<span class="rn">Cikgu / Ibu Bapa</span><span class="ry">Papan pemuka</span><span class="rs">Perlu PIN</span></button></div>
    <p class="fine">Kemajuan disimpan dalam peranti ini. Tahun 1 mengikut Kurikulum Persekolahan 2027; tahun lain mengikut KSSR Semakan.</p>
  </section>`;
};

/* ---------- 2. student home ---------- */
V.home = () => {
  const s = stu(cur.sid), p = P(s.id), y = s.year, ms = mission(s.id), due = dueRev(p).length;
  const hr = new Date().getHours(), greet = 'Assalamualaikum';
  app.innerHTML = bar(s.name) + `<section class="band me">
    <div class="me-l"><h1>${NAMED ? `${greet}, ${esc(s.short)}!` : `${greet}!`}</h1><p class="lead">Tahun ${y} · ${s.cur} · ⭐ ${p.stars} bintang. ${p.streak.n > 1 ? `Sudah ${p.streak.n} hari berturut-turut. Teruskan!` : 'Misi hari ini cuma 10 hingga 15 minit.'}</p>
      <div class="mission"><h2>Misi hari ini</h2>${ms.length ? ms.map((m, i) => `<button class="mi${p.done.d === today() && p.done.k.includes(m.k) ? ' ok' : ''}" data-a="${m.a}" data-id="${m.id || ''}" data-tab="${m.tab || ''}"><span class="mn">${p.done.d === today() && p.done.k.includes(m.k) ? '✓' : i + 1}</span><span><b>${H(m.t)}</b><small>${esc(m.s)}</small></span><span class="go">›</span></button>`).join('') : '<p>Semua bab sudah dikuasai. MasyaAllah!</p>'}</div></div>
    <div class="me-r">${tree(p, s.col)}<p class="cap">${Object.keys(p.ch).length ? 'Pokok ilmu kamu: daun hijau tua = bab dikuasai, hijau muda = sedang belajar.' : 'Pokok ilmu kamu. Daun pertama akan tumbuh bila kamu mula belajar.'}</p></div></section>
  <section class="band"><h2 class="h2">Subjek</h2><div class="sgrid">${YSUB[y].map(k => { const list = chs(y, k), m = list.filter(c => status(p, c.id) === 'done').length, l = list.filter(c => status(p, c.id) === 'learn').length; return `<button class="scard" data-a="subj" data-s="${k}" style="--c:${SUB[k].c}">${subIcon(SUB[k].ic)}<span class="sn">${SUB[k].n}</span><span class="sp"><i style="width:${list.length ? (m / list.length * 100) : 0}%"></i><i class="l" style="width:${list.length ? (l / list.length * 100) : 0}%"></i></span><span class="sm">${m}/${list.length} bab dikuasai</span></button>`; }).join('')}</div>
  ${due ? `<button class="revb" data-a="review">🔁 ${due} soalan perlu diulang kaji hari ini <span class="go">›</span></button>` : ''}
  <button class="arcb" data-a="arcade"><span class="tk">🎮</span><span><b>Arked Ganjaran</b><small>${p.tickets ? `${p.tickets} tiket sedia untuk dimain` : 'Habiskan satu kuiz untuk dapat tiket'}</small></span><span class="go">›</span></button>
  <h2 class="h2">Lencana</h2><div class="badges">${Object.keys(BADGES).map(k => `<span class="bdg${p.badges.includes(k) ? ' got' : ''}" title="${BADGES[k][0]}"><b>${BADGES[k][1]}</b>${BADGES[k][0]}</span>`).join('')}</div></section>`;
};

/* ---------- 3. subject map ---------- */
V.subj = ({ s: s0 }) => {
  const st = stu(cur.sid), p = P(st.id), y = st.year, s = ownSubj(s0, y), list = chs(y, s), plc = p.plc[s] || {}, nx = nextCh(st.id, s);
  const lowY = LOWER[y], lowS = lowSubj(s, lowY), hasLow = lowY && chs(lowY, lowS).length;
  const base = (plc.base || []).map(chById).filter(Boolean);
  const node = (c, i, tag) => { const stt = status(p, c.id), d = (p.ch[c.id] || {}).days || []; return `<button class="node ${stt}${nx && nx.id === c.id ? ' next' : ''}" data-a="ch" data-id="${c.id}" style="--off:${Math.round(Math.sin(i * 1.1) * 18)}%"><span class="nc">${stt === 'done' ? '✓' : (tag || i + 1)}</span><span class="nt"><b>${H(c.t)}</b><small>${stt === 'done' ? 'Dikuasai' : stt === 'learn' ? `Sedang belajar · ${d.length}/3 hari` : 'Belum mula'}${nx && nx.id === c.id ? ' · ⭐ Mula di sini' : ''}</small></span><span class="go">›</span></button>`; };
  app.innerHTML = bar(SUB[s].n) + `<section class="band sh" style="--c:${SUB[s].c}">${subIcon(SUB[s].ic)}<div><h1>${SUB[s].n}</h1><p>Tahun ${y} · ${list.length} bab · ${list.filter(c => status(p, c.id) === 'done').length} dikuasai${s === 'sc' ? ' · BM & English' : ''}</p></div></section>
  <section class="band">
  ${!plc.done ? `<div class="plc"><div><h2>Jom cari titik mula kamu</h2><p>${hasLow ? '8 hingga 12 soalan pendek. Kalau perlu, kita mula dari asas Tahun ' + lowY + ' dahulu. Ini bukan ujian.' : '8 soalan pendek supaya kita tahu bab mana untuk mula. Ini bukan ujian.'}</p></div><div class="row"><button class="btn big" data-a="place" data-s="${s}">Mula ▶</button><button class="btn ghost" data-a="skipplc" data-s="${s}">Langkau</button></div></div>` : `<p class="note">Titik mula: <b>${plc.start && chById(plc.start) ? H(chById(plc.start).t) : 'Bab 1'}</b> <button class="lnk" data-a="place" data-s="${s}">Buat semula</button></p>`}
  ${base.length ? `<h2 class="h2">Asas dahulu · Tahun ${base[0].year}</h2><p class="note">Bab ini membantu kamu faham bab Tahun ${y} dengan lebih mudah.</p><div class="path">${base.map((c, i) => node(c, i, 'A' + (i + 1))).join('')}</div><h2 class="h2">Tahun ${y}</h2>` : ''}
  <div class="path">${list.map((c, i) => node(c, i)).join('')}</div>
  ${hasLow ? `<details class="low"><summary>Lihat bab asas Tahun ${lowY}</summary><div class="path">${chs(lowY, lowS).map((c, i) => node(c, i, 'A' + (i + 1))).join('')}</div></details>` : ''}
  </section>`;
};

/* ---------- 4. chapter ---------- */
const TABS = [['map', 'Peta Minda', '🧠'], ['nota', 'Nota', '📖'], ['learn', 'Belajar', '🎬'], ['game', 'Main', '🎮'], ['quiz', 'Kuiz', '✏️']];
V.ch = ({ id, tab = 'map', node }) => {
  const ch = chById(id), st = stu(cur.sid), p = P(st.id), c = chp(p, id);
  if (!c.seen) { c.seen = 1; save(); }
  touch(st.id);
  const lang = chLang(ch);
  app.innerHTML = bar(SUB[ch.subj].n, ch.subj === 'sc' ? `<button class="pill lang" data-a="sci">${DB.set.sci === 'en' ? 'EN → BM' : 'BM → EN'}</button>` : '') +
    `<section class="band chh" style="--c:${SUB[ch.subj].c}"><p class="kick">Bab ${ch.idx + 1}${ch.year !== st.year ? ` · Asas Tahun ${ch.year}` : ''}</p><h1>${H(ch.t)}</h1><div class="hd3">${[0, 1, 2].map(k => `<i class="${k < (c.days || []).length ? 'on' : ''}"></i>`).join('')}<span>${(c.days || []).length >= 3 ? 'Dikuasai!' : `Kuasai bab ini: lulus kuiz pada 3 hari berbeza (${(c.days || []).length}/3)`}</span></div>
    <nav class="tabs" role="tablist">${TABS.map(t => `<button role="tab" aria-selected="${t[0] === tab}" class="${t[0] === tab ? 'on' : ''}" data-a="tab" data-tab="${t[0]}"><span>${t[2]}</span>${t[1]}</button>`).join('')}</nav></section>
    <section class="band" id="tabc"></section>` + recallBtn();
  const host = $('#tabc');
  if (tab === 'nota') host.innerHTML = notaHtml(ch);
  if (tab === 'map') {
    host.innerHTML = `<div class="mm-wrap"><div class="mm">${mindmapSvg(ch)}</div><div class="mmd"><p class="note">Sentuh setiap kotak untuk belajar. Tekan 🔊 untuk dengar.</p><div class="mml">${ch.n.map((n, i) => `<button class="mmi" data-a="node" data-i="${i}"><b>${H(n[0])}</b></button>`).join('')}</div><div id="mmd"></div></div></div>`;
    if (node != null) showNode(ch, node);
  }
  if (tab === 'learn') {
    host.innerHTML = `<div class="learn"><div id="pl"></div><div class="try" id="try"><h2>Cuba ini</h2><p class="note">Tonton animasi dahulu, kemudian jawab satu soalan.</p><div id="tryq"></div></div></div>`;
    const steps = chAnim(ch);
    Player($('#pl'), steps, { lang, onReplay: () => { p.replay[id] = (p.replay[id] || 0) + 1; save(); }, onEnd: () => markDone(st.id, 'learn:' + id) });
    const q = ch.g && Math.random() < 0.6 ? genQ(ch) : normQ(ch, 0) || genQ(ch);
    if (q) miniQ($('#tryq'), q, ch);
  }
  if (tab === 'game') gamePicker(host, ch);
  if (tab === 'quiz') {
    const best = Math.round((c.best || 0) * 100);
    host.innerHTML = `<div class="qstart"><h2>Kuiz ${st.year === 1 ? '5' : '6'} soalan</h2><p>Tiada had masa. Tekan <b>💡 Bantu Saya</b> bila-bila masa; bintang kamu tidak akan berkurang.</p>${c.tries ? `<p class="note">Markah terbaik: ${best}% · Percubaan: ${c.tries}</p>` : ''}<button class="btn big" data-a="startquiz" data-id="${id}">Mula kuiz ▶</button></div>`;
  }
  cur.recallCtx = { ch };
};
function mindmapSvg(ch) {
  const n = ch.n, k = n.length, cx = 200, cy = 135, col = SUB[ch.subj].c;
  let m = '', g = '';
  n.forEach((t, i) => {
    const a = -Math.PI / 2 + i * 2 * Math.PI / k, x = cx + 138 * Math.cos(a), y = cy + 92 * Math.sin(a);
    m += `<path d="M${cx} ${cy}Q${(cx + x) / 2 + 12 * Math.sin(a)} ${(cy + y) / 2 - 12 * Math.cos(a)} ${x} ${y}" class="br nw-d" style="--len:200;stroke:${col};animation-delay:${(0.3 + i * 0.35).toFixed(2)}s"/>`;
    let lines = window.JBAnim.wrap(L(t[0]), 14), fs = 14, lh = 16;
    if (lines.length > 2) { lines = window.JBAnim.wrap(L(t[0]), 17); fs = 12; lh = 13.5; }
    const bh = Math.max(48, lines.length * lh + 16);
    g += `<g class="mn nw" data-a="node" data-i="${i}" style="animation-delay:${(0.5 + i * 0.35).toFixed(2)}s" tabindex="0" role="button" aria-label="${esc(L(t[0]))}"><rect x="${x - 60}" y="${y - bh / 2}" width="120" height="${bh}" rx="14" style="stroke:${col}"/>${lines.map((l, j) => `<text x="${x}" y="${y + (j - (lines.length - 1) / 2) * lh}" text-anchor="middle" dominant-baseline="middle" font-size="${fs}" font-weight="800"${isAr(l) ? ' class="ar" direction="rtl"' : ''}>${esc(l)}</text>`).join('')}</g>`;
  });
  let tl = window.JBAnim.wrap(L(ch.t), 15), tf = 14, tlh = 16;
  if (tl.length > 3) { tl = window.JBAnim.wrap(L(ch.t), 19); tf = 12; tlh = 13.5; }
  const ry = Math.max(38, tl.length * tlh / 2 + 12);
  return `<svg viewBox="0 0 400 270" class="stage mmsvg" role="img" aria-label="Peta minda ${esc(L(ch.t))}">${m}<g class="nw"><ellipse cx="${cx}" cy="${cy}" rx="78" ry="${ry}" fill="${col}"/>${tl.map((l, j) => `<text x="${cx}" y="${cy + (j - (tl.length - 1) / 2) * tlh}" text-anchor="middle" dominant-baseline="middle" font-size="${tf}" font-weight="800" style="fill:#fff;stroke:none">${esc(l)}</text>`).join('')}</g>${g}</svg>`;
}
function showNode(ch, i) {
  const nd = ch.n[i], n = nd.slice(0, 3).map(L), more = (nd[3] || []).map(L), box = $('#mmd'); if (!box) return;
  document.querySelectorAll('.mn, .mmi').forEach(e => e.classList.toggle('sel', +e.dataset.i === i));
  box.innerHTML = `<div class="nodecard" style="--c:${SUB[ch.subj].c}"><p class="kick">${i + 1} daripada ${ch.n.length}</p><h2>${H(n[0])}</h2><p class="big">${H(n[1])}</p>${n[2] ? `<div class="ex"><b>${ch.subj === 'en' ? 'Examples' : 'Contoh'}:</b><ul>${[n[2], ...more].map(e => `<li>${H(e)}</li>`).join('')}</ul></div>` : ''}<div class="row"><button class="btn ghost" data-a="speak" data-t="${esc(n.concat(more).join('. '))}">🔊 Dengar</button><button class="btn ghost" data-a="tab" data-tab="learn">🎬 Tonton animasi</button>${i < ch.n.length - 1 ? `<button class="btn" data-a="node" data-i="${i + 1}">Seterusnya ›</button>` : `<button class="btn" data-a="tab" data-tab="learn">Belajar ›</button>`}</div></div>`;
  if (autoRead()) TTS.say(n.concat(more).join('. '), chLang(ch));
}
/* Nota tab: learning standards covered + fuller notes with several examples each.
   Chapters without written notes get notes built from their mindmap. */
function notaHtml(ch) {
  const en = ch.subj === 'en', sp = (ch.sp || []).map(L);
  const secs = ch.nota ? ch.nota.map(x => [L(x[0]), L(x[1]), (x[2] || []).map(L), x[3] ? L(x[3]) : '']) : ch.n.map(nd => [L(nd[0]), L(nd[1]), [nd[2], ...(nd[3] || [])].filter(Boolean).map(L), '']);
  return `${sp.length ? `<div class="spbox"><h2>${en ? 'In this chapter you will learn to' : 'Dalam bab ini kamu belajar'}</h2><ul>${sp.map(x => `<li>${H(x)}</li>`).join('')}</ul></div>` : ''}
    <div class="notes">${secs.map((x, i) => `<article class="nsec" style="--c:${SUB[ch.subj].c}"><header><span class="nno">${i + 1}</span><h3>${H(x[0])}</h3><button class="ib sm" data-a="speak" data-t="${esc([x[0], x[1], ...x[2], x[3]].filter(Boolean).join('. '))}" aria-label="Dengar">🔊</button></header><p>${H(x[1])}</p>${x[2].length ? `<div class="exs">${x[2].map((e, k) => `<div class="exc"><span class="exn">${en ? 'Example' : 'Contoh'} ${k + 1}</span>${H(e)}</div>`).join('')}</div>` : ''}${x[3] ? `<p class="tip">💡 ${H(x[3])}</p>` : ''}</article>`).join('')}</div>
    <div class="row center"><button class="btn ghost" data-a="tab" data-tab="learn">🎬 Tonton animasi</button><button class="btn big" data-a="tab" data-tab="quiz">✏️ Cuba kuiz ›</button></div>`;
}
function miniQ(host, q, ch) {
  host.innerHTML = `<p class="qt">${H(q.q)} <button class="ib sm" data-a="speak" data-t="${esc(q.q + '. ' + q.o.join(', '))}" aria-label="Dengar soalan">🔊</button></p>${q.fig ? figSvg(q.fig) : ''}<div class="opts">${q.o.map((o, i) => `<button class="opt" data-i="${i}">${H(o)}</button>`).join('')}</div><p class="fb" aria-live="polite"></p>`;
  host.querySelector('.opts').addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b || host.dataset.done) return;
    const ok = +b.dataset.i === q.a; b.classList.add(ok ? 'good' : 'soft');
    if (ok) { host.dataset.done = 1; tone('good'); host.querySelector('.fb').innerHTML = `<b>${esc(ch.subj === 'en' ? PRAISE_EN[0] : PRAISE[0])}</b> ${H(q.x)} <button class="btn sm" data-a="tab" data-tab="quiz">Ke kuiz ›</button>`; P(cur.sid).stars++; save(); }
    else { tone('soft'); host.querySelector('.fb').innerHTML = `${esc(q.h || 'Cuba lagi. Tonton semula animasi.')}`; }
  });
}

/* ---------- quiz engine (chapter, review, placement) ---------- */
let Q = null;
function startQuiz(mode, items, extra = {}) { Q = Object.assign({ mode, items, i: 0, score: 0, res: [], helped: new Set() }, extra); go('quiz', { mode }); }
V.quiz = () => {
  if (!Q) return back();
  const q = Q.items[Q.i], ch = chById(q.ch), title = Q.mode === 'place' ? 'Cari titik mula' : Q.mode === 'review' ? 'Ulang kaji' : L(ch.t);
  app.innerHTML = bar(title) + `<section class="band quiz" style="--c:${SUB[ch.subj].c}">
    <div class="qprog">${Q.items.map((_, k) => `<i class="${k < Q.i ? (Q.res[k] ? 'g' : 's') : k === Q.i ? 'c' : ''}"></i>`).join('')}<span>${Q.i + 1} / ${Q.items.length}</span></div>
    ${Q.mode !== 'chapter' ? `<p class="kick">${SUB[ch.subj].n} · ${H(ch.t)}</p>` : ''}
    <div class="qcard"><p class="qt" id="qt">${H(q.q)}</p><button class="ib" data-a="speak" data-t="${esc(q.q + '. ' + q.o.join('. '))}" data-l="${chLang(ch)}" aria-label="Dengar soalan">🔊</button></div>
    ${q.fig ? figSvg(q.fig) : ''}
    <div class="opts${q.o.length === 2 ? ' two' : ''}" id="opts">${q.o.map((o, i) => `<button class="opt" data-a="ans" data-i="${i}">${H(o)}</button>`).join('')}</div>
    <div class="fbk" id="fbk" aria-live="polite"></div></section>` + recallBtn();
  cur.recallCtx = { ch, q };
  if (autoRead()) setTimeout(() => TTS.say(q.q + '. ' + q.o.join('. '), chLang(ch)), 300);
};
function answer(i) {
  const q = Q.items[Q.i]; if (Q.res[Q.i] != null) return;
  const ok = i === q.a, ch = chById(q.ch), p = P(cur.sid), en = chLang(ch) === 'en';
  Q.res[Q.i] = ok; if (ok) Q.score++;
  document.querySelectorAll('#opts .opt').forEach((b, k) => { b.disabled = true; if (k === q.a) b.classList.add('good'); else if (k === i) b.classList.add('soft'); });
  if (Q.mode !== 'place') { addRev(p, q.key, ok && !Q.helped.has(Q.i)); if (ok) p.stars++; }
  if (Q.mode === 'review' && ok) p.revDone = (p.revDone || 0) + 1;
  save();
  const fb = $('#fbk');
  if (ok) { tone('good'); const msg = (en ? PRAISE_EN : PRAISE)[Math.floor(Math.random() * 5)]; fb.innerHTML = `<div class="fb good"><span class="burst">⭐</span><div><b>${esc(msg)}</b>${q.x ? `<p>${H(q.x)}</p>` : ''}</div></div><button class="btn big" data-a="nextq">Seterusnya ›</button>`; if (Q.mode !== 'place') TTS.say(msg, en ? 'en' : 'ms'); }
  else {
    tone('soft'); const msg = Q.mode === 'place' ? 'Tak apa! Soalan ini membantu kita cari titik mula.' : GENTLE[Math.floor(Math.random() * 3)];
    fb.innerHTML = `<div class="fb soft"><span class="burst">🌱</span><div><b>${esc(msg)}</b><p>Jawapan: <b>${H(q.o[q.a])}</b>. ${H(q.x)}</p></div></div><div class="row">${Q.mode !== 'place' ? `<button class="btn ghost" data-a="showhow">🎬 Tengok cara</button>` : ''}<button class="btn big" data-a="nextq">Seterusnya ›</button></div>`;
    if (Q.mode !== 'place') TTS.say(msg + ' Jawapan: ' + q.o[q.a] + '. ' + (q.x || ''), chLang(ch));
  }
  fb.scrollIntoView({ behavior: DB.set.rm ? 'auto' : 'smooth', block: 'nearest' });
}
function nextQ() {
  if (Q.i < Q.items.length - 1) { Q.i++; stopPlayers(); closeSheet(); render(); window.scrollTo(0, 0); return; }
  if (Q.mode === 'place' && !Q.phase) {
    const wrong = Q.res.filter(r => !r).length;
    if (Q.low && Q.low.length && wrong >= Math.ceil(Q.items.length / 2)) { Q.phase = 1; Q.split = Q.items.length; Q.items = Q.items.concat(Q.low); Q.i++; stopPlayers(); render(); toast('Jom cuba beberapa soalan asas pula.'); return; }
  }
  finishQuiz();
}
function finishQuiz() {
  const st = stu(cur.sid), p = P(st.id), n = Q.items.length, sc = Q.score, pct = sc / n;
  let html = '';
  if (Q.mode === 'chapter') {
    const c = chp(p, Q.ch), prev = c.best || 0; c.tries++; c.best = Math.max(prev, pct);
    if (pct >= 0.8 && !(c.days || []).includes(today())) c.days = (c.days || []).concat(today());
    p.hist.push({ d: today(), ch: Q.ch, sc, n }); if (p.hist.length > 300) p.hist.shift();
    markDone(st.id, 'quiz:' + Q.ch);
    const dd = c.days.length, mastered = dd >= 3;
    const better = c.tries > 1 && pct > prev;
    html = `<h1>${mastered ? 'Bab dikuasai! 🏅' : pct >= 0.8 ? 'Syabas!' : 'Usaha yang bagus!'}</h1><p class="score">${sc} / ${n}</p>
      ${better ? `<p class="lead">Kamu bertambah baik: ${Math.round(prev * n)} → ${sc}!</p>` : ''}
      <p class="lead">${mastered ? 'Kamu sudah lulus bab ini pada 3 hari berbeza. Ilmu ini sudah melekat!' : pct >= 0.8 ? `Hari ${dd} daripada 3. Datang lagi esok untuk kuasai bab ini.` : 'Soalan yang sukar akan muncul semula dalam ulang kaji. Cuba tonton animasi sekali lagi.'}</p>
      <div class="row center"><button class="btn ghost" data-a="ch" data-id="${Q.ch}" data-tab="learn">🎬 Tonton semula</button><button class="btn" data-a="startquiz" data-id="${Q.ch}">Cuba lagi</button><button class="btn big" data-a="subj" data-s="${ownSubj(chById(Q.ch).subj, st.year)}">Bab lain ›</button></div>`;
    if (pct >= 0.8) { tone('win'); confetti(); }
  } else if (Q.mode === 'review') {
    markDone(st.id, 'rev');
    html = `<h1>Ulang kaji selesai!</h1><p class="score">${sc} / ${n}</p><p class="lead">Soalan yang betul akan datang semula selepas beberapa hari supaya kamu tidak lupa.</p><div class="row center"><button class="btn big" data-a="home">Ke laman utama ›</button></div>`;
    tone('win'); confetti();
  } else if (Q.mode === 'place') {
    const s = Q.subj, split = Q.split || Q.items.length, own = Q.items.slice(0, split), low = Q.items.slice(split);
    own.forEach((q, k) => { if (Q.res[k]) { chp(p, q.ch).seen = 1; } });
    const lowWrong = low.map((q, k) => Q.res[split + k] ? null : q.ch).filter(Boolean);
    const ownWrong = own.map((q, k) => Q.res[k] ? null : q.ch).filter(Boolean);
    const start = lowWrong[0] || ownWrong[0] || own[0].ch;
    p.plc[s] = { done: 1, start: ownWrong[0] || own[0].ch, base: lowWrong, date: today(), sc: Q.score, n };
    touch(st.id); save();
    const sc0 = chById(start);
    html = `<h1>Titik mula ditemui!</h1><p class="lead">Terima kasih kerana mencuba. Kamu akan mula di:</p><div class="startcard" style="--c:${SUB[s].c}"><p class="kick">${sc0.year !== st.year ? `Asas Tahun ${sc0.year}` : `Tahun ${st.year}`} · Bab ${sc0.idx + 1}</p><h2>${H(sc0.t)}</h2></div>
      ${lowWrong.length ? `<p class="note">Kita akan kukuhkan ${lowWrong.length} bab asas dahulu. Selepas itu bab Tahun ${st.year} akan jadi lebih mudah.</p>` : ''}
      <div class="row center"><button class="btn big" data-a="ch" data-id="${start}" data-tab="map">Mula belajar ›</button><button class="btn ghost" data-a="subj" data-s="${s}">Lihat semua bab</button></div>`;
  }
  checkBadges(st.id).forEach((b, i) => setTimeout(() => toast(`Lencana baharu: ${BADGES[b][1]} ${BADGES[b][0]}`), 600 + i * 1400));
  save();
  const mode = Q.mode; Q = null;
  stopPlayers();
  p.tickets = (p.tickets || 0) + 1; save();
  const ticket = `<div class="ticket"><span class="tk">🎟️</span><div><b>Kamu dapat 1 tiket permainan!</b><small>Tiket ada: ${p.tickets}. Satu tiket = satu permainan 45 saat.</small></div><button class="btn big" data-a="arcade">🎮 Main sekarang</button></div>`;
  app.innerHTML = bar('Keputusan') + `<section class="band result">${html}${ticket}</section>`;
  hist.push({ view: 'home', args: {} });
  cur.view = 'result'; cur.args = { mode };
}
V.result = () => go('home', {}, false);
function placementItems(s) {
  const st = stu(cur.sid), y = st.year, own = chs(y, s);
  const pickCh = (list, max) => { if (list.length <= max) return list; const out = []; for (let k = 0; k < max; k++) out.push(list[Math.round(k * (list.length - 1) / (max - 1))]); return out; };
  const qOf = c => (c.g && genQ(c)) || normQ(c, 0);
  const ownI = pickCh(own, 8).map(qOf).filter(Boolean);
  const ly = LOWER[y], ls = lowSubj(s, ly);
  const lowI = ly ? pickCh(chs(ly, ls), 5).map(qOf).filter(Boolean) : [];
  return { items: ownI, low: lowI };
}

/* ---------- Recall: "Bantu Saya" ---------- */
let sheet = null;
function closeSheet() { stopSheet(); if (sheet) { sheet.remove(); sheet = null; TTS.stop(); } }
function prereq(ch) {
  if (ch.pre && chById(ch.pre)) return chById(ch.pre);
  if (ch.idx > 0) return chs(ch.year, ch.subj)[ch.idx - 1];
  const ly = LOWER[ch.year]; if (!ly) return null;
  const l = chs(ly, lowSubj(ch.subj, ly)); return l[Math.min(l.length - 1, Math.max(0, ch.idx))] || null;
}
function openRecall() {
  const ctx = cur.recallCtx; if (!ctx) return;
  const { ch, q } = ctx, p = P(cur.sid);
  p.recall[ch.id] = (p.recall[ch.id] || 0) + 1; save();
  if (q && Q) Q.helped.add(Q.i);
  const pre = prereq(ch);
  players.forEach(pl => pl.pause()); TTS.stop();
  const steps = q ? [['read', '🔊', 'Bacakan soalan'], ['hint', '👉', 'Beri petunjuk'], ['ex', '🎬', 'Tunjuk contoh langkah demi langkah'], ['slow', '🐢', 'Belajar semula perlahan-lahan'], ['back', '🧱', 'Belajar asas dahulu']]
    : [['read', '🔊', 'Bacakan untuk saya'], ['slow', '🐢', 'Belajar semula perlahan-lahan'], ['back', '🧱', 'Belajar asas dahulu']];
  closeSheet();
  sheet = document.createElement('div'); sheet.className = 'sheet'; sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-label', 'Bantu Saya');
  sheet.innerHTML = `<div class="sh-in"><div class="sh-h"><h2>💡 Bantu Saya</h2><button class="ib" data-k="x" aria-label="Tutup">✕</button></div><p class="note">Minta bantuan itu bagus! Bintang kamu tidak berkurang. Mula dari langkah 1; kalau masih keliru, cuba langkah seterusnya.</p>
    <div class="sh-steps">${steps.map((s, i) => `<button class="hs${i === 0 ? ' next' : ''}" data-k="${s[0]}" data-n="${i}"><span class="hn">${i + 1}</span><span>${s[1]} ${s[2]}</span></button>`).join('')}</div><div class="sh-c" id="shc"></div></div>`;
  document.body.appendChild(sheet);
  const shc = sheet.querySelector('#shc');
  sheet.addEventListener('click', e => {
    if (e.target === sheet) return closeSheet();
    if (e.target.closest('.player')) return;
    const b = e.target.closest('[data-k]'); if (!b) return; const k = b.dataset.k;
    if (k === 'x' || k === 'back2') return closeSheet();
    if (k === 'go2') { closeSheet(); return go('ch', { id: pre.id, tab: 'learn' }); }
    if (b.dataset.n != null) { sheet.querySelectorAll('.hs').forEach(x => x.classList.remove('next', 'on')); b.classList.add('on'); const nx = sheet.querySelector(`.hs[data-n="${+b.dataset.n + 1}"]`); if (nx) nx.classList.add('next'); }
    stopSheet(); TTS.stop();
    const lang = chLang(ch);
    if (k === 'read') {
      const t = q ? q.q + '. Pilihan: ' + q.o.join(', ') + '.' : ch.n.map(n => L(n[0]) + '. ' + L(n[1])).join('. ');
      shc.innerHTML = `<div class="readbox"><p class="qt">${H(q ? q.q : ch.t)}</p>${q ? `<ol class="ro">${q.o.map(o => `<li>${H(o)}</li>`).join('')}</ol>` : ''}<button class="btn ghost" data-k="read">🔊 Dengar sekali lagi</button></div>`;
      TTS.slow = true; TTS.say(t, lang, () => { TTS.slow = false; });
    }
    if (k === 'hint') {
      shc.innerHTML = `<div class="hint"><span class="pointer">👉</span><p class="big">${H(q.h || 'Baca soalan perlahan-lahan. Cari perkataan penting. Buang pilihan yang pasti salah dahulu.')}</p></div>`;
      const qt = $('#qt'); if (qt) { qt.classList.add('glow'); setTimeout(() => qt.classList.remove('glow'), 3000); }
      TTS.say(q.h || 'Baca soalan perlahan-lahan.', lang);
    }
    if (k === 'ex') {
      shc.innerHTML = `<p class="kick">Contoh langkah demi langkah</p><div id="shp"></div>`;
      const st = q.an ? make(q.an[0], q.an[1], L, lang) : q.fig ? make(q.fig[0], q.fig[1], L, lang) : chAnim(ch);
      Player($('#shp', sheet), st, { lang, auto: true, sheet: 1 });
    }
    if (k === 'slow') {
      shc.innerHTML = `<p class="kick">Kita belajar semula, perlahan-lahan</p><div id="shp"></div><ul class="simple">${ch.n.map(n => `<li><b>${H(n[0])}</b>: ${H(n[1])}</li>`).join('')}</ul>`;
      p.replay[ch.id] = (p.replay[ch.id] || 0) + 1; save();
      Player($('#shp', sheet), chAnim(ch), { lang, slow: true, auto: true, sheet: 1 });
    }
    if (k === 'back') {
      if (!pre) { shc.innerHTML = `<p class="big">Ini bab yang paling asas. Minta cikgu atau ibu bapa tunjukkan dengan benda sebenar di rumah, kemudian cuba lagi. Kamu boleh!</p>`; return; }
      shc.innerHTML = `<p class="kick">Asas: ${H(pre.t)}${pre.year !== ch.year ? ` (Tahun ${pre.year})` : ''}</p><div id="shp"></div><div class="row"><button class="btn ghost" data-k="go2">Buka bab asas ini</button><button class="btn" data-k="back2">Kembali ke ${q ? 'soalan' : 'bab'} ›</button></div>`;
      Player($('#shp', sheet), chAnim(pre), { lang: chLang(pre), auto: true, sheet: 1 });
    }
  });
}

/* ---------- games ---------- */
function gamePicker(host, ch) {
  const gs = [['mem', '🃏', 'Padan Kad', 'Cari pasangan yang sepadan']];
  gs.push(['bal', '🎈', 'Letupkan Belon', 'Letupkan belon jawapan yang betul']);
  if (ch.s) gs.push(['sort', '🧺', 'Susun Ikut Kumpulan', 'Masukkan ke dalam bakul yang betul']);
  host.innerHTML = `<div class="gpick">${gs.map(g => `<button class="gcard" data-a="game" data-g="${g[0]}"><span class="ge">${g[1]}</span><b>${g[2]}</b><small>${g[3]}</small></button>`).join('')}</div><div id="game"></div>`;
}
function pairsOf(ch) {
  if (ch.p) return ch.p.map(x => x.map(L));
  const ps = ch.n.filter(n => n[2]).map(n => [L(n[0]), L(n[2])]);
  const short = ps.filter(p => p[0].length + p[1].length <= 60);
  return short.length >= 2 ? short : ps;
}
function gameMem(host, ch) {
  const k = stu(cur.sid).year === 1 ? 3 : 4, ps = pairsOf(ch).sort(() => Math.random() - 0.5).slice(0, k);
  if (ps.length < 2) { host.innerHTML = '<p class="note">Permainan ini belum ada untuk bab ini.</p>'; return; }
  const cards = ps.flatMap((p, i) => [{ t: p[0], i }, { t: p[1], i }]).sort(() => Math.random() - 0.5);
  let open = [], found = 0, moves = 0;
  host.innerHTML = `<p class="note">Buka dua kad. Kalau sepadan, ia kekal terbuka.</p><div class="mem${cards.length > 6 ? '' : ' six'}">${cards.map((c, j) => `<button class="mc" data-j="${j}" aria-label="Kad ${j + 1}"><span class="f">?</span><span class="b">${H(c.t)}</span></button>`).join('')}</div><p class="fb" id="gfb"></p>`;
  host.querySelector('.mem').addEventListener('click', e => {
    const b = e.target.closest('.mc'); if (!b || b.classList.contains('up') || open.length === 2) return;
    b.classList.add('up'); open.push(b); TTS.say(cards[+b.dataset.j].t, chLang(ch));
    if (open.length === 2) {
      moves++; const [x, y] = open;
      if (cards[+x.dataset.j].i === cards[+y.dataset.j].i) { tone('good'); x.classList.add('ok'); y.classList.add('ok'); open = []; found++; if (found === ps.length) { const p = P(cur.sid); p.stars += 2; save(); markDone(cur.sid, 'game:' + ch.id); tone('win'); confetti(); $('#gfb').innerHTML = `<b>Hebat! Semua pasangan dijumpai dalam ${moves} cubaan.</b> +2 ⭐ <button class="btn sm" data-a="game" data-g="mem">Main lagi</button>`; } }
      else setTimeout(() => { x.classList.remove('up'); y.classList.remove('up'); open = []; }, 1100);
    }
  });
}
function gameBal(host, ch) {
  let round = 0, got = 0; const N = 6;
  const pool = () => (ch.g && Math.random() < 0.7 ? genQ(ch) : normQ(ch, Math.floor(Math.random() * ch.q.length))) || genQ(ch);
  const y1 = stu(cur.sid).year === 1;
  function next() {
    if (round >= N) { const p = P(cur.sid); p.stars += 2; save(); markDone(cur.sid, 'game:' + ch.id); tone('win'); confetti(); host.innerHTML = `<div class="result"><h2>Tahniah! ${got} belon dipecahkan.</h2><p>+2 ⭐</p><button class="btn" data-a="game" data-g="bal">Main lagi</button></div>`; return; }
    const q = pool(); if (!q) { host.innerHTML = '<p class="note">Tiada soalan.</p>'; return; }
    round++;
    host.innerHTML = `<div class="balq"><span class="kick">Belon ${round}/${N}</span><p class="qt">${H(q.q)}</p><button class="ib sm" data-a="speak" data-t="${esc(q.q)}" data-l="${chLang(ch)}">🔊</button></div>${q.fig ? figSvg(q.fig) : ''}<div class="sky${y1 ? ' slow' : ''}">${q.o.map((o, i) => `<button class="bal b${i}" data-i="${i}" style="left:${8 + i * (84 / q.o.length)}%;animation-delay:${-i * 1.7}s"><span>${H(o)}</span></button>`).join('')}</div><p class="fb" id="bfb"></p>`;
    if (autoRead()) TTS.say(q.q, chLang(ch));
    host.querySelector('.sky').addEventListener('click', e => {
      const b = e.target.closest('.bal'); if (!b || b.classList.contains('pop')) return;
      if (+b.dataset.i === q.a) { tone('good'); b.classList.add('pop'); got++; $('#bfb').textContent = 'Pop! Betul!'; setTimeout(next, 900); }
      else { tone('soft'); b.classList.add('wob'); setTimeout(() => b.classList.remove('wob'), 600); $('#bfb').textContent = q.h || 'Cuba belon lain.'; }
    });
  }
  next();
}
function gameSort(host, ch) {
  const S = deepL(ch.s), it = S.it.slice().sort(() => Math.random() - 0.5); let k = 0, ok = 0;
  function draw() {
    if (k >= it.length) { const p = P(cur.sid); p.stars += 2; save(); markDone(cur.sid, 'game:' + ch.id); tone('win'); confetti(); host.innerHTML = `<div class="result"><h2>Semua sudah disusun!</h2><p>${ok} betul pada cubaan pertama. +2 ⭐</p><button class="btn" data-a="game" data-g="sort">Main lagi</button></div>`; return; }
    const t = it[k];
    host.innerHTML = `<div class="sortq"><span class="kick">${k + 1}/${it.length}</span><span class="se">${t[0]}</span><b>${H(t[1])}</b></div><div class="bins">${S.b.map((b, i) => `<button class="binb b${i}" data-i="${i}">${H(b)}</button>`).join('')}</div><p class="fb" id="sfb"></p>`;
    TTS.say(t[1], chLang(ch));
    let first = true;
    host.querySelector('.bins').addEventListener('click', e => {
      const b = e.target.closest('.binb'); if (!b) return;
      if (+b.dataset.i === t[2]) { tone('good'); if (first) ok++; b.classList.add('good'); k++; setTimeout(draw, 700); }
      else { first = false; tone('soft'); b.classList.add('wob'); setTimeout(() => b.classList.remove('wob'), 600); $('#sfb').textContent = 'Fikir semula. Cuba bakul yang satu lagi.'; }
    });
  }
  draw();
}

/* ---------- settings & export ---------- */
/* ---------- reward arcade ---------- */
V.arcade = () => {
  const p = P(cur.sid), G = window.JBGames;
  app.innerHTML = bar('Arked Ganjaran') + `<section class="band"><h1>Arked Ganjaran</h1><p class="lead">${p.tickets ? `Kamu ada <b>${p.tickets} tiket</b>. Pilih satu permainan.` : 'Tiada tiket lagi. Habiskan satu kuiz, ulang kaji atau ujian titik mula untuk mendapat tiket.'}</p>
    <div class="agrid">${G.LIST.map(g => `<button class="acard" data-a="playgame" data-g="${g.id}"${p.tickets ? '' : ' aria-disabled="true"'}><span class="ae">${g.icon}</span><b>${esc(g.name)}</b><small>${esc(g.desc)}</small><span class="ab">Rekod: ${(p.best || {})[g.id] || 0} ⭐</span></button>`).join('')}</div>
    <p class="note">Setiap permainan 45 saat. Belajar dahulu, kemudian main. 😊</p></section>`;
};
V.playgame = ({ g }) => {
  const p = P(cur.sid), G = window.JBGames, info = G.LIST.find(x => x.id === g);
  app.innerHTML = bar(info.name) + `<section class="band narrow"><div id="arcade"></div><div id="aresult"></div></section>`;
  cur.game = G.play($('#arcade'), g, (score, done) => {
    if (!$('#aresult')) return;
    p.best = p.best || {}; const rec = score > (p.best[g] || 0); if (rec) p.best[g] = score; p.stars += Math.min(5, Math.floor(score / 5)); flush();
    if (rec && score > 0) { tone('win'); confetti(); }
    $('#aresult').innerHTML = `<div class="result"><h2>${done ? 'Masa tamat!' : 'Permainan dihentikan'}</h2><p class="score">${score}</p><p class="lead">${rec && score ? 'Rekod baharu! 🏆' : `Rekod kamu: ${p.best[g] || 0}`}${score >= 5 ? ` · +${Math.min(5, Math.floor(score / 5))} ⭐` : ''}</p><div class="row center">${p.tickets ? `<button class="btn" data-a="arcade">Main lagi (${p.tickets} tiket)</button>` : ''}<button class="btn big" data-a="home">Sambung belajar ›</button></div></div>`;
    $('#aresult').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
};

V.settings = () => {
  const st = stu(cur.sid), s = DB.set;
  const tg = (k, l, d) => `<label class="tg"><input type="checkbox" id="set-${k}" data-set="${k}"${s[k] ? ' checked' : ''}><span><b>${l}</b><small>${d}</small></span></label>`;
  app.innerHTML = bar('Tetapan') + `<section class="band narrow"><h1>Tetapan</h1>
    ${tg('snd', 'Bunyi dan suara', 'Bacakan animasi dan soalan')}
    <label class="tg"><input type="checkbox" id="set-auto" data-set="auto"${autoRead() ? ' checked' : ''}><span><b>Bacakan soalan secara automatik</b><small>Sangat membantu murid yang masih belajar membaca</small></span></label>
    ${tg('dys', 'Fon mudah dibaca', 'Huruf lebih jelas dan jarak lebih luas')}
    ${tg('big', 'Tulisan besar', 'Semua tulisan lebih besar')}
    ${tg('hc', 'Kontras tinggi', 'Warna lebih tajam')}
    ${tg('rm', 'Kurangkan animasi', 'Gambar terus muncul tanpa bergerak')}
    ${st && st.year >= 4 ? `<label class="tg"><input type="checkbox" id="set-sci" data-set="sci"${s.sci === 'en' ? ' checked' : ''}><span><b>Sains dalam English</b><small>Science in English (Dwibahasa)</small></span></label>` : ''}
    ${st ? `<h2 class="h2">Hantar kemajuan kepada cikgu</h2><p class="note">Setiap murid guna peranti sendiri. Tekan butang ini, kemudian hantar kod kepada cikgu (contohnya melalui WhatsApp). Cikgu tampal kod di papan pemuka.</p><button class="btn" data-a="export">Buat kod kemajuan</button><div id="exp"></div>
    <h2 class="h2">Peranti ini</h2><label class="tg"><input type="checkbox" id="set-me" data-me="1"${DB.me === st.id ? ' checked' : ''}><span><b>Peranti ini ${NAMED ? 'milik' : 'untuk'} ${esc(st.short)}</b><small>Laman pertama akan tunjuk butang "Teruskan sebagai ${esc(st.short)}"</small></span></label>` : ''}
  </section>`;
};
function exportCode(id) {
  try { return 'JB1.' + btoa(unescape(encodeURIComponent(JSON.stringify({ id, at: today(), p: P(id) })))); } catch (e) { return ''; }
}
function importCode(code) {
  try { const o = JSON.parse(decodeURIComponent(escape(atob(code.trim().replace(/^JB1\./, ''))))); if (!stu(o.id)) throw 0; DB.imp[o.id] = { at: o.at, p: o.p }; save(); return stu(o.id); } catch (e) { return null; }
}

/* ---------- teacher ---------- */
V.teacher = () => {
  cur.sid = null;
  if (!cur.tOK) {
    app.innerHTML = bar('Cikgu / Ibu Bapa') + `<section class="band narrow center"><h1>Masukkan PIN</h1><p class="note">PIN asal ialah 1234. Tukar selepas masuk.</p><div class="pin" id="pin">${'<i></i>'.repeat(4)}</div><div class="keys">${[1, 2, 3, 4, 5, 6, 7, 8, 9, '⌫', 0, '✓'].map(k => `<button class="key" data-a="key" data-k="${k}">${k}</button>`).join('')}</div><p class="fb" id="pfb"></p></section>`;
    cur.pin = ''; return;
  }
  const card = s => {
    const loc = DB.st[s.id], imp = DB.imp[s.id], useImp = cur.src && cur.src[s.id] === 'imp' && imp, p = useImp ? imp.p : (loc || P(s.id));
    const y = s.year, wk = Array.from({ length: 7 }, (_, i) => addDays(today(), -i)), mins = Math.round(wk.reduce((a, d) => a + ((p.time || {})[d] || 0), 0) / 60);
    const tried = Object.entries(p.ch || {}).filter(([id, c]) => c.tries && chById(id)).map(([id, c]) => [chById(id), c]);
    const weak = tried.filter(([, c]) => (c.days || []).length < 3).sort((a, b) => a[1].best - b[1].best).slice(0, 5);
    const top = (o) => Object.entries(o || {}).filter(([id]) => chById(id)).sort((a, b) => b[1] - a[1]).slice(0, 3);
    return `<article class="tcard" style="--c:${s.col}"><header>${avatar(s.av, s.col, 48)}<div><h2>${esc(s.name)}</h2><p>Tahun ${y} · ${s.cur}</p></div>${imp ? `<div class="src"><button class="${useImp ? '' : 'on'}" data-a="src" data-id="${s.id}" data-v="loc">Peranti ini</button><button class="${useImp ? 'on' : ''}" data-a="src" data-id="${s.id}" data-v="imp">Kod ${esc(imp.at)}</button></div>` : ''}</header>
      <div class="kpi"><div><b>${mins}</b><small>minit minggu ini</small></div><div><b>${(p.streak || {}).n || 0}</b><small>hari berturut</small></div><div><b>${p.stars || 0}</b><small>bintang</small></div><div><b>${(p.rev || []).length}</b><small>soalan ulang kaji</small></div></div>
      <div class="scroll"><table><thead><tr><th>Subjek</th><th>Dikuasai</th><th>Anggaran TP</th><th>Titik mula</th></tr></thead><tbody>${YSUB[y].map(k => { const list = chs(y, k), m = list.filter(c => ((p.ch || {})[c.id] || {}).days && p.ch[c.id].days.length >= 3).length, tp = tpFor(p, y, k), pl = (p.plc || {})[k]; return `<tr><td>${SUB[k].n}</td><td>${m}/${list.length}</td><td>${tp ? TP[tp] : '—'}</td><td>${pl && pl.done ? (pl.base && pl.base.length ? `Asas T${chById(pl.base[0]).year} (${pl.base.length} bab)` : (chById(pl.start) ? 'Bab ' + (chById(pl.start).idx + 1) : '—')) : 'Belum'}</td></tr>`; }).join('')}</tbody></table></div>
      <div class="tcols"><div><h3>5 bab paling lemah</h3>${weak.length ? `<ol>${weak.map(([c, x]) => `<li>${H(c.t)} <small>${SUB[c.subj].n} · terbaik ${Math.round(x.best * 100)}%</small></li>`).join('')}</ol>` : '<p class="note">Belum ada data kuiz.</p>'}</div>
      <div><h3>Paling kerap tekan Bantu Saya</h3>${top(p.recall).length ? `<ol>${top(p.recall).map(([id, n]) => `<li>${H(chById(id).t)} <small>${n} kali</small></li>`).join('')}</ol>` : '<p class="note">Tiada lagi.</p>'}
      <h3>Animasi paling kerap diulang</h3>${top(p.replay).length ? `<ol>${top(p.replay).map(([id, n]) => `<li>${H(chById(id).t)} <small>${n} kali</small></li>`).join('')}</ol>` : '<p class="note">Tiada lagi.</p>'}</div></div>
      <div class="row"><button class="btn" data-a="report" data-id="${s.id}">Laporan mingguan</button><button class="btn ghost" data-a="assign" data-id="${s.id}">Tugaskan bab</button></div></article>`;
  };
  app.innerHTML = bar('Papan pemuka') + `<section class="band"><h1>Papan pemuka cikgu</h1><p class="lead">Data dari peranti ini, atau dari kod kemajuan yang dihantar oleh murid. Fokus pada "bab paling lemah" dan "Bantu Saya": itulah konsep yang perlu diajar semula dalam kelas.</p>
    <div class="tgrid">${STU.map(card).join('')}</div>
    <div class="tools"><div><h2 class="h2">Import kod kemajuan</h2><p class="note">Murid buka ⚙ Tetapan → "Buat kod kemajuan", kemudian hantar kod kepada anda.</p><textarea id="impc" rows="3" placeholder="Tampal kod JB1… di sini"></textarea><button class="btn" data-a="import">Import</button><p class="fb" id="ifb"></p></div>
    <div><h2 class="h2">Tukar PIN</h2><input id="newpin" inputmode="numeric" maxlength="6" placeholder="PIN baharu (4–6 digit)"><button class="btn ghost" data-a="setpin">Simpan PIN</button><p class="fb" id="nfb"></p>
    <h2 class="h2">Mula semula</h2><p class="note">Padam kemajuan seorang murid dalam peranti ini.</p><div class="row">${STU.map(s => `<button class="btn ghost sm" data-a="reset" data-id="${s.id}">${esc(s.short)}</button>`).join('')}</div><p class="fb" id="rfb"></p></div></div></section>`;
};
V.report = ({ id }) => {
  const s = stu(id), imp = DB.imp[id], p = cur.src && cur.src[id] === 'imp' && imp ? imp.p : P(id), y = s.year;
  const wk = Array.from({ length: 7 }, (_, i) => addDays(today(), -i)), from = wk[6];
  const qs = (p.hist || []).filter(h => h.d >= from), mins = Math.round(wk.reduce((a, d) => a + ((p.time || {})[d] || 0), 0) / 60);
  const lines = [`LAPORAN MINGGUAN: ${s.name}${NAMED ? ` (Tahun ${y})` : ''}`, `Tempoh: ${from} hingga ${today()}`, `Masa belajar: ${mins} minit · Kuiz: ${qs.length} · Bintang: ${p.stars || 0} · Hari berturut: ${(p.streak || {}).n || 0}`, ''];
  YSUB[y].forEach(k => {
    const list = chs(y, k), m = list.filter(c => ((p.ch || {})[c.id] || {}).days && p.ch[c.id].days.length >= 3).length, sq = qs.filter(h => chById(h.ch) && chById(h.ch).subj === (k) || (chById(h.ch) && chById(h.ch).subj === SUBLOW[k]));
    const avg = sq.length ? Math.round(sq.reduce((a, h) => a + h.sc / h.n, 0) / sq.length * 100) : null, tp = tpFor(p, y, k);
    lines.push(`${SUB[k].n}: ${m}/${list.length} bab dikuasai · ${sq.length} kuiz${avg != null ? ` · purata ${avg}%` : ''} · ${tp ? TP[tp] : 'TP belum dinilai'}`);
  });
  const weak = Object.entries(p.ch || {}).filter(([cid, c]) => c.tries && chById(cid) && (c.days || []).length < 3).sort((a, b) => a[1].best - b[1].best).slice(0, 3);
  lines.push('', 'Fokus minggu depan:', ...(weak.length ? weak.map(([cid, c]) => `- ${L(chById(cid).t)} (${SUB[chById(cid).subj].n}, terbaik ${Math.round(c.best * 100)}%)`) : ['- Teruskan misi harian.']));
  const help = Object.entries(p.recall || {}).filter(([cid]) => chById(cid)).sort((a, b) => b[1] - a[1]).slice(0, 3);
  if (help.length) lines.push('', 'Kerap minta bantuan:', ...help.map(([cid, n]) => `- ${L(chById(cid).t)} (${n} kali)`));
  lines.push('', 'Nota: TP ialah anggaran daripada aktiviti dalam aplikasi, bukan pentaksiran rasmi PBD.');
  const txt = lines.join('\n');
  app.innerHTML = bar('Laporan') + `<section class="band narrow"><pre class="report">${esc(txt)}</pre><div class="row"><button class="btn" data-a="print">Cetak</button><button class="btn ghost" data-a="copy">Salin teks</button><a class="btn ghost" href="https://wa.me/?text=${encodeURIComponent(txt)}" target="_blank" rel="noopener">Kongsi ke WhatsApp</a></div><p class="fb" id="cfb"></p></section>`;
  cur.reportTxt = txt;
};
V.assign = ({ id, s: sel }) => {
  const st = stu(id), p = P(id), subs = YSUB[st.year], s = sel || subs[0];
  app.innerHTML = bar('Tugaskan bab') + `<section class="band narrow"><h1>Tugasan untuk ${esc(st.short)}</h1><p class="note">Bab yang ditanda akan muncul dalam "Misi hari ini" murid. Tugasan disimpan dalam peranti ini, jadi buat tugasan pada peranti murid itu.</p>
    <nav class="tabs small">${subs.map(k => `<button class="${k === s ? 'on' : ''}" data-a="assign" data-id="${id}" data-s="${k}">${SUB[k].n}</button>`).join('')}</nav>
    <div class="alist">${chs(st.year, s).map(c => `<label class="tg"><input type="checkbox" id="as-${c.id}" data-asg="${c.id}"${p.assign.includes(c.id) ? ' checked' : ''}><span><b>Bab ${c.idx + 1}: ${H(c.t)}</b><small>${status(p, c.id) === 'done' ? 'Dikuasai' : status(p, c.id) === 'learn' ? 'Sedang belajar' : 'Belum mula'}</small></span></label>`).join('')}</div></section>`;
};

/* ---------- toast ---------- */
function toast(t) { const e = document.createElement('div'); e.className = 'toast'; e.textContent = t; document.body.appendChild(e); setTimeout(() => e.remove(), 3200); }

/* ---------- actions ---------- */
const A = {
  back, home: () => go('home'),
  pick: d => { cur.sid = d.id; cur.tOK = false; if (!DB.me) { DB.me = d.id; save(); } hist.length = 0; hist.push({ view: 'roles', args: {} }); go('home', {}, false); },
  teacher: () => go('teacher'),
  subj: d => go('subj', { s: d.s }),
  ch: d => go('ch', { id: d.id, tab: d.tab || 'map' }),
  tab: d => { stopPlayers(); closeSheet(); cur.args = Object.assign({}, cur.args, { tab: d.tab, node: null }); render(); },
  node: d => { if (cur.view === 'ch') showNode(chById(cur.args.id), +d.i); },
  speak: d => TTS.say(d.t, d.l || (cur.view === 'ch' ? chLang(chById(cur.args.id)) : 'ms')),
  sci: () => { DB.set.sci = DB.set.sci === 'en' ? 'ms' : 'en'; save(); stopPlayers(); render(); },
  recall: () => openRecall(),
  startquiz: d => { const ch = chById(d.id), items = chQuestions(ch, stu(cur.sid).year === 1 ? 5 : 6); if (!items.length) return toast('Soalan untuk bab ini akan ditambah.'); startQuiz('chapter', items, { ch: d.id }); },
  ans: d => answer(+d.i),
  nextq: () => nextQ(),
  showhow: () => { openRecall(); setTimeout(() => { const b = sheet && sheet.querySelector('[data-k=ex]'); if (b) b.click(); }, 50); },
  review: () => { const p = P(cur.sid), items = dueRev(p).slice(0, 8).map(r => qFromKey(r.k)).filter(Boolean); if (!items.length) return toast('Tiada ulang kaji hari ini.'); startQuiz('review', items); },
  place: d => { const { items, low } = placementItems(d.s); if (!items.length) return toast('Belum ada soalan.'); startQuiz('place', items, { subj: d.s, low }); },
  skipplc: d => { P(cur.sid).plc[d.s] = { done: 1, start: chs(stu(cur.sid).year, d.s)[0].id, base: [], skip: 1 }; save(); render(); },
  game: d => { const ch = chById(cur.args.id), h = $('#game'); document.querySelectorAll('.gcard').forEach(g => g.classList.toggle('on', g.dataset.g === d.g)); ({ mem: gameMem, bal: gameBal, sort: gameSort })[d.g](h, ch); h.scrollIntoView({ behavior: DB.set.rm ? 'auto' : 'smooth', block: 'start' }); },
  settings: () => go('settings'),
  arcade: () => go('arcade'),
  playgame: d => { const p = P(cur.sid); if (!(p.tickets > 0)) return toast('Habiskan satu kuiz untuk dapat tiket.'); p.tickets--; flush(); go('playgame', { g: d.g }); },
  export: () => { const c = exportCode(cur.sid); $('#exp').innerHTML = `<textarea readonly rows="4" id="expc">${esc(c)}</textarea><div class="row"><button class="btn sm" data-a="copyexp">Salin kod</button><a class="btn ghost sm" href="https://wa.me/?text=${encodeURIComponent('Kod kemajuan Jom Belajar (' + stu(cur.sid).short + '): ' + c)}" target="_blank" rel="noopener">Hantar ke WhatsApp</a></div>`; },
  copyexp: () => { const t = $('#expc'); t.select(); try { navigator.clipboard.writeText(t.value).then(() => toast('Kod disalin.'), () => toast('Tekan lama pada kod untuk salin.')); } catch (e) { toast('Tekan lama pada kod untuk salin.'); } },
  key: d => { const k = String(d.k); if (k === '⌫') cur.pin = cur.pin.slice(0, -1); else if (k === '✓') { if (cur.pin === DB.set.pin) { cur.tOK = true; render(); return; } $('#pfb').textContent = 'PIN salah. Cuba lagi.'; cur.pin = ''; } else if (cur.pin.length < 6) cur.pin += k; $('#pin').innerHTML = Array.from({ length: Math.max(4, cur.pin.length) }, (_, i) => `<i class="${i < cur.pin.length ? 'on' : ''}"></i>`).join(''); if (cur.pin === DB.set.pin) { cur.tOK = true; setTimeout(render, 200); } },
  src: d => { cur.src = cur.src || {}; cur.src[d.id] = d.v; render(); },
  report: d => go('report', { id: d.id }),
  assign: d => { if (cur.view === 'assign') { cur.args = { id: d.id, s: d.s }; render(); } else go('assign', { id: d.id }); },
  import: () => { const s = importCode($('#impc').value); $('#ifb').textContent = s ? `Kemajuan ${s.short} diimport. Pilih "Kod" pada kad ${s.short}.` : 'Kod tidak sah. Pastikan disalin sepenuhnya.'; if (s) { cur.src = cur.src || {}; cur.src[s.id] = 'imp'; setTimeout(render, 900); } },
  setpin: () => { const v = $('#newpin').value.trim(); if (!/^\d{4,6}$/.test(v)) { $('#nfb').textContent = 'PIN mesti 4 hingga 6 digit.'; return; } DB.set.pin = v; flush(); $('#nfb').textContent = 'PIN baharu disimpan.'; },
  reset: (d, b) => { if (b.dataset.sure) { delete DB.st[d.id]; save(); $('#rfb').textContent = `Kemajuan ${stu(d.id).short} dipadam.`; setTimeout(render, 900); } else { b.dataset.sure = 1; b.textContent = 'Pasti? Tekan sekali lagi'; } },
  print: () => { try { window.print(); } catch (e) {} $('#cfb').textContent = 'Jika tetingkap cetak tidak muncul, salin teks dan tampal ke dokumen.'; },
  copy: () => { try { navigator.clipboard.writeText(cur.reportTxt).then(() => { $('#cfb').textContent = 'Teks disalin.'; }, () => { $('#cfb').textContent = 'Pilih teks di atas dan salin.'; }); } catch (e) { $('#cfb').textContent = 'Pilih teks di atas dan salin.'; } }
};
app.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if (!b || !app.contains(b)) return;
  const f = A[b.dataset.a]; if (f) { e.preventDefault(); f(b.dataset, b); }
});
document.body.addEventListener('click', e => { const b = e.target.closest('.recall'); if (b && !app.contains(b)) openRecall(); });
app.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('g[data-a]')) { e.preventDefault(); A[e.target.dataset.a](e.target.dataset); } });
app.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.set) { const k = t.dataset.set; DB.set[k] = k === 'sci' ? (t.checked ? 'en' : 'ms') : t.checked; save(); applySettings(); }
  if (t.dataset.me) { DB.me = t.checked ? cur.sid : null; save(); }
  if (t.dataset.asg) { const p = P(cur.args.id), id = t.dataset.asg; p.assign = t.checked ? p.assign.concat(id) : p.assign.filter(x => x !== id); save(); }
});

/* time on task */
setInterval(() => {
  if (!cur.sid || document.visibilityState !== 'visible' || !['ch', 'quiz'].includes(cur.view)) return;
  const p = P(cur.sid), t = today(); p.time[t] = (p.time[t] || 0) + 15; save();
}, 15000);

render();
})();
