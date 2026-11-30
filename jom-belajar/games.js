/* Jom Belajar — reward arcade. Four short original games (45 seconds each),
   unlocked with a ticket earned by finishing a quiz, review or placement check.
   Touch, mouse and keyboard. No game over: bumps only slow you down. */
(function () {
'use strict';
const LIST = [
  { id: 'roket', name: 'Roket Bintang', icon: '🚀', desc: 'Gerakkan roket, kutip bintang, elak batu angkasa.' },
  { id: 'katak', name: 'Lompat Katak', icon: '🐸', desc: 'Tekan untuk melompat dari daun ke daun. Kutip syiling.' },
  { id: 'kereta', name: 'Kereta Laju', icon: '🚦', desc: 'Tukar lorong, kutip minyak, elak kon.' },
  { id: 'gelembung', name: 'Pop Gelembung', icon: '🫧', desc: 'Pecahkan gelembung yang sama warna dengan sasaran.' }
];
const SECS = 45;
const rnd = (a, b) => a + Math.random() * (b - a);

function play(host, id, onEnd) {
  host.innerHTML = `<div class="arc"><div class="arc-top"><span class="arc-sc">⭐ <b id="gsc">0</b></span><span class="arc-tm">⏱ <b id="gtm">${SECS}</b></span><button class="ib sm" id="gx" aria-label="Berhenti">✕</button></div><canvas id="gcv"></canvas><p class="arc-help">${LIST.find(g => g.id === id).desc}</p></div>`;
  const cv = host.querySelector('#gcv'), cx = cv.getContext('2d'), scEl = host.querySelector('#gsc'), tmEl = host.querySelector('#gtm');
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  let W = 0, H = 0;
  const size = () => { W = Math.max(260, host.querySelector('.arc').clientWidth - 16); H = Math.round(Math.min(window.innerHeight * 0.62, W * 1.15, 560)); cv.width = W * dpr; cv.height = H * dpr; cv.style.width = W + 'px'; cv.style.height = H + 'px'; cx.setTransform(dpr, 0, 0, dpr, 0, 0); };
  size();
  const S = { score: 0, t0: performance.now(), left: SECS, px: null, tap: false, keys: {}, over: false };
  const G = GAMES[id](S, () => ({ W, H }));
  const onPtr = e => { const r = cv.getBoundingClientRect(); S.px = (e.clientX - r.left); S.py = (e.clientY - r.top); };
  const down = e => { onPtr(e); S.tap = true; e.preventDefault(); };
  cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', onPtr);
  const kd = e => { S.keys[e.key] = true; if (e.key === ' ' || e.key === 'ArrowUp') { S.tap = true; e.preventDefault(); } if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') S.keyStep = e.key === 'ArrowLeft' ? -1 : 1; };
  const ku = e => { S.keys[e.key] = false; };
  window.addEventListener('keydown', kd); window.addEventListener('keyup', ku); window.addEventListener('resize', size);
  let last = performance.now(), raf = 0;
  function stop(done) {
    if (S.over) return; S.over = true; cancelAnimationFrame(raf);
    window.removeEventListener('keydown', kd); window.removeEventListener('keyup', ku); window.removeEventListener('resize', size);
    onEnd && onEnd(S.score, done);
  }
  host.querySelector('#gx').onclick = () => stop(false);
  function frame(now) {
    if (!host.isConnected) return stop(false);
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    S.left = Math.max(0, SECS - (now - S.t0) / 1000);
    G.update(dt); S.tap = false; S.keyStep = 0;
    cx.clearRect(0, 0, W, H); G.draw(cx);
    scEl.textContent = S.score; tmEl.textContent = Math.ceil(S.left);
    if (S.left <= 0) return stop(true);
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  return { stop: () => stop(false) };
}

function txt(cx, s, x, y, size, col) { cx.font = `${size}px system-ui, "Apple Color Emoji", "Segoe UI Emoji", sans-serif`; cx.textAlign = 'center'; cx.textBaseline = 'middle'; if (col) cx.fillStyle = col; cx.fillText(s, x, y); }
/* top-down race car */
function car(cx, x, y, w) {
  const h = w * 1.7, r = w * 0.22;
  cx.fillStyle = '#212529'; [[-1, -0.3], [1, -0.3], [-1, 0.3], [1, 0.3]].forEach(([sx, sy]) => cx.fillRect(x + sx * w * 0.5 - w * 0.12, y + sy * h - h * 0.1, w * 0.24, h * 0.2));
  cx.fillStyle = '#e03131'; cx.beginPath(); cx.roundRect(x - w * 0.4, y - h / 2, w * 0.8, h, r); cx.fill();
  cx.fillStyle = '#a5d8ff'; cx.beginPath(); cx.roundRect(x - w * 0.28, y - h * 0.22, w * 0.56, h * 0.22, 4); cx.fill();
  cx.fillStyle = '#fff'; cx.fillRect(x - w * 0.05, y - h / 2, w * 0.1, h);
  cx.fillStyle = '#ffd43b'; cx.fillRect(x - w * 0.34, y - h / 2 + 2, w * 0.14, 5); cx.fillRect(x + w * 0.2, y - h / 2 + 2, w * 0.14, 5);
}
function pop(list, x, y, s, col) { list.push({ x, y, s, col, t: 0.8 }); }
function drawPops(cx, list, dt) { for (let i = list.length - 1; i >= 0; i--) { const p = list[i]; p.t -= dt; p.y -= 40 * dt; cx.globalAlpha = Math.max(0, p.t / 0.8); txt(cx, p.s, p.x, p.y, 20, p.col || '#fff'); cx.globalAlpha = 1; if (p.t <= 0) list.splice(i, 1); } }

const GAMES = {
  /* Steer a rocket, collect stars, dodge space rocks */
  roket(S, dim) {
    const o = [], pops = [], stars = Array.from({ length: 50 }, () => ({ x: Math.random(), y: Math.random(), z: rnd(0.3, 1) }));
    let x = 0.5, stun = 0, spawn = 0, dtl = 0;
    return {
      update(dt) {
        dtl = dt; const { W, H } = dim(); const speed = 1 + (SECS - S.left) / 30;
        if (S.px != null) x += (S.px / W - x) * Math.min(1, dt * 10);
        if (S.keys.ArrowLeft) x -= dt * 0.9; if (S.keys.ArrowRight) x += dt * 0.9; x = Math.max(0.06, Math.min(0.94, x));
        stun = Math.max(0, stun - dt);
        spawn -= dt; if (spawn <= 0) { spawn = rnd(0.35, 0.7) / speed; o.push({ x: rnd(0.06, 0.94), y: -0.05, k: Math.random() < 0.65 ? 'star' : 'rock', v: rnd(0.25, 0.4) * speed }); }
        stars.forEach(s => { s.y += dt * 0.08 * s.z * speed; if (s.y > 1) s.y = 0; });
        for (let i = o.length - 1; i >= 0; i--) {
          const it = o[i]; it.y += it.v * dt;
          if (Math.abs(it.x - x) * W < 30 && Math.abs(it.y * H - (H - 60)) < 28) {
            if (it.k === 'star') { S.score += 1; pop(pops, it.x * W, it.y * H, '+1', '#ffd43b'); } else if (!stun) { stun = 1; pop(pops, x * W, H - 90, 'Aduh!', '#ff8787'); }
            o.splice(i, 1); continue;
          }
          if (it.y > 1.1) o.splice(i, 1);
        }
      },
      draw(cx) {
        const { W, H } = dim(); const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0b1033'); g.addColorStop(1, '#2b1b5a'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
        stars.forEach(s => { cx.fillStyle = `rgba(255,255,255,${s.z * 0.8})`; cx.fillRect(s.x * W, s.y * H, s.z * 2, s.z * 2); });
        o.forEach(it => txt(cx, it.k === 'star' ? '⭐' : '🪨', it.x * W, it.y * H, 30));
        cx.globalAlpha = stun ? 0.6 + 0.3 * Math.sin(performance.now() / 60) : 1; txt(cx, '🚀', x * W, H - 60, 44); cx.globalAlpha = 1;
        drawPops(cx, pops, dtl);
      }
    };
  },
  /* Tap to jump between moving lily pads, collect coins */
  katak(S, dim) {
    const pads = [], coins = [], pops = [];
    let fy = 0, vy = 0, onPad = null, scroll = 0, dtl = 0, gx = 0.25, splash = 0;
    const addPad = px => { pads.push({ x: px, w: rnd(0.14, 0.22) }); if (Math.random() < 0.7) coins.push({ x: px + rnd(0.05, 0.12), y: rnd(0.35, 0.55) }); };
    for (let i = 0; i < 6; i++) addPad(0.15 + i * 0.3);
    return {
      update(dt) {
        dtl = dt; const { H } = dim(); const speed = 0.16 + (SECS - S.left) / 400; scroll = speed;
        pads.forEach(p => p.x -= speed * dt); coins.forEach(c => c.x -= speed * dt);
        while (pads.length && pads[0].x + pads[0].w < -0.1) pads.shift();
        if (pads[pads.length - 1].x < 1.2) addPad(pads[pads.length - 1].x + rnd(0.26, 0.36));
        const groundY = 0.72;
        if (S.tap && onPad) { vy = -1.15; onPad = null; }
        if (!onPad) {
          vy += 2.6 * dt; fy += vy * dt;
          if (fy >= groundY) {
            const pad = pads.find(p => gx >= p.x - 0.02 && gx <= p.x + p.w + 0.02);
            if (pad && vy > 0) { fy = groundY; vy = 0; onPad = pad; }
            else if (fy > 0.95) { splash = 0.6; pop(pops, gx * dim().W, groundY * H, 'Plup!', '#a5d8ff'); const next = pads.find(p => p.x > gx - 0.05) || pads[0]; fy = 0.3; vy = 0; onPad = null; next && (next.x = Math.min(next.x, gx - 0.02)); }
          }
        } else if (gx > onPad.x + onPad.w + 0.03) { onPad = null; }
        splash = Math.max(0, splash - dt);
        for (let i = coins.length - 1; i >= 0; i--) { const c = coins[i]; if (Math.abs(c.x - gx) < 0.05 && Math.abs(c.y - fy) < 0.08) { S.score += 2; pop(pops, c.x * dim().W, c.y * H, '+2', '#ffd43b'); coins.splice(i, 1); } else if (c.x < -0.1) coins.splice(i, 1); }
      },
      draw(cx) {
        const { W, H } = dim(); const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#d0ebff'); g.addColorStop(0.62, '#a5d8ff'); g.addColorStop(0.63, '#4dabf7'); g.addColorStop(1, '#1971c2'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
        pads.forEach(p => { cx.fillStyle = '#40c057'; cx.beginPath(); cx.ellipse((p.x + p.w / 2) * W, 0.76 * H, p.w * W / 2, 14, 0, 0, Math.PI * 2); cx.fill(); cx.fillStyle = '#2f9e44'; cx.fillRect((p.x + p.w / 2) * W - 2, 0.76 * H - 14, 4, 14); });
        coins.forEach(c => txt(cx, '🪙', c.x * W, c.y * H, 26));
        txt(cx, '🐸', gx * W, fy * H - 4, 40);
        if (!onPad && S.left > SECS - 3) txt(cx, 'Tekan untuk melompat!', W / 2, 40, 18, '#1b1640');
        drawPops(cx, pops, dtl);
      }
    };
  },
  /* Three-lane racer: switch lanes, collect fuel, avoid cones */
  kereta(S, dim) {
    const items = [], pops = [];
    let lane = 1, lx = 1, spawn = 0, stun = 0, road = 0, dtl = 0;
    return {
      update(dt) {
        dtl = dt; const { W } = dim(); const speed = 0.5 + (SECS - S.left) / 60;
        if (S.tap && S.px != null) lane = Math.max(0, Math.min(2, lane + (S.px < W / 2 ? -1 : 1)));
        if (S.keyStep) lane = Math.max(0, Math.min(2, lane + S.keyStep));
        lx += (lane - lx) * Math.min(1, dt * 12); stun = Math.max(0, stun - dt); road = (road + dt * speed * (stun ? 0.4 : 1)) % 1;
        spawn -= dt; if (spawn <= 0) { spawn = rnd(0.45, 0.8) / speed; items.push({ l: Math.floor(Math.random() * 3), y: -0.05, k: Math.random() < 0.6 ? 'fuel' : 'cone' }); }
        for (let i = items.length - 1; i >= 0; i--) {
          const it = items[i]; it.y += dt * speed * (stun ? 0.4 : 1);
          if (it.l === lane && Math.abs(it.y - 0.82) < 0.05) { if (it.k === 'fuel') { S.score += 1; pop(pops, (it.l + 0.5) / 3 * W, it.y * dim().H, '+1', '#ffd43b'); } else if (!stun) { stun = 0.8; pop(pops, (lane + 0.5) / 3 * W, 0.75 * dim().H, 'Perlahan!', '#ffa94d'); } items.splice(i, 1); continue; }
          if (it.y > 1.1) items.splice(i, 1);
        }
      },
      draw(cx) {
        const { W, H } = dim(); cx.fillStyle = '#69db7c'; cx.fillRect(0, 0, W, H); cx.fillStyle = '#495057'; cx.fillRect(W * 0.04, 0, W * 0.92, H);
        cx.fillStyle = '#f8f9fa'; for (let l = 1; l < 3; l++) for (let y = -1; y < 12; y++) cx.fillRect(W * 0.04 + l * W * 0.92 / 3 - 3, ((y + road * 2) / 10) * H, 6, H / 22);
        const X = l => W * 0.04 + (l + 0.5) * W * 0.92 / 3;
        items.forEach(it => txt(cx, it.k === 'fuel' ? '⛽' : '🚧', X(it.l), it.y * H, 32));
        cx.globalAlpha = stun ? 0.6 : 1; car(cx, X(lx), 0.82 * H, Math.min(46, W * 0.11)); cx.globalAlpha = 1;
        if (S.left > SECS - 3) txt(cx, 'Tekan kiri atau kanan', W / 2, 36, 18, '#fff');
        drawPops(cx, pops, dtl);
      }
    };
  },
  /* Pop only bubbles matching the target colour */
  gelembung(S, dim) {
    const COLS = [['#ff6b6b', 'merah'], ['#4dabf7', 'biru'], ['#51cf66', 'hijau'], ['#ffd43b', 'kuning']];
    const bub = [], pops = [];
    let target = 0, spawn = 0, change = 6, dtl = 0;
    return {
      update(dt) {
        dtl = dt; const { W, H } = dim();
        change -= dt; if (change <= 0) { change = 8; target = (target + 1 + Math.floor(Math.random() * 3)) % 4; }
        spawn -= dt; if (spawn <= 0) { spawn = rnd(0.25, 0.5); bub.push({ x: rnd(0.08, 0.92), y: 1.1, r: rnd(22, 36), c: Math.random() < 0.4 ? target : Math.floor(Math.random() * 4), v: rnd(0.12, 0.22), w: rnd(0, 6) }); }
        bub.forEach(b => { b.y -= b.v * dt; b.w += dt * 2; });
        if (S.tap && S.px != null) {
          for (let i = bub.length - 1; i >= 0; i--) { const b = bub[i], bx = b.x * W + Math.sin(b.w) * 8, by = b.y * H; if (Math.hypot(S.px - bx, S.py - by) < b.r + 8) { if (b.c === target) { S.score += 1; pop(pops, bx, by, '+1', COLS[b.c][0]); } else pop(pops, bx, by, 'Bukan ' + COLS[b.c][1], '#adb5bd'); bub.splice(i, 1); break; } }
        }
        for (let i = bub.length - 1; i >= 0; i--) if (bub[i].y < -0.1) bub.splice(i, 1);
      },
      draw(cx) {
        const { W, H } = dim(); const g = cx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#e7f5ff'); g.addColorStop(1, '#99e9f2'); cx.fillStyle = g; cx.fillRect(0, 0, W, H);
        bub.forEach(b => { const bx = b.x * W + Math.sin(b.w) * 8, by = b.y * H; cx.fillStyle = COLS[b.c][0]; cx.globalAlpha = 0.85; cx.beginPath(); cx.arc(bx, by, b.r, 0, Math.PI * 2); cx.fill(); cx.globalAlpha = 1; cx.fillStyle = 'rgba(255,255,255,.7)'; cx.beginPath(); cx.arc(bx - b.r / 3, by - b.r / 3, b.r / 4, 0, Math.PI * 2); cx.fill(); });
        cx.fillStyle = 'rgba(255,255,255,.9)'; cx.fillRect(0, 0, W, 46); cx.fillStyle = COLS[target][0]; cx.beginPath(); cx.arc(W / 2 - 70, 23, 14, 0, Math.PI * 2); cx.fill();
        txt(cx, 'Pecahkan: ' + COLS[target][1], W / 2 + 20, 24, 19, '#1b1640');
        drawPops(cx, pops, dtl);
      }
    };
  }
};
window.JBGames = { LIST, play, SECS };
})();
