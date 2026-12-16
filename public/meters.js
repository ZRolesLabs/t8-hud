'use strict';
// T8 HUD live meters (display.meters, off by default): a strip under the track that draws the T8's own
// level readings. Eversolo firmware 1.6.40 and later answers two read-only questions on the same local
// API as everything else: getSpectrumData (20 bands) and getVuData (left and right level). The bridge
// (or the TV app) asks the T8 and hands the answers over at /t8/levels; this file only draws them.
// Nothing here is simulated: on older firmware, or when the T8 sends no readings, the strip stays hidden.
// Eversolo does not document the units or the band frequencies, so the meters carry no dB or Hz labels.
(function () {
  const STYLES = ['tubes', 'needles', 'skyline', 'tape'];
  const C = { neon: '#c86bff', cyan: '#33e6ff', ice: '#dffbff', magenta: '#e535c8', violet: '#7b2ff0', amber: '#ffa53d', hot: '#ff7a3d', tower: '#0d0818', street: '#07050c' };
  const N = 20;
  const m = {
    style: 'off', feed: false, active: false, supported: false, checked: false, polling: false, lastOk: 0, retryAt: 0, last: 0,
    tgt: new Float32Array(N), cur: new Float32Array(N), peak: new Float32Array(N),
    tl: 0, tr: 0, l: 0, r: 0, nl: 0, nr: 0,
    specMax: 45, vuMax: 130,   // the largest readings seen so far set the top of the scale
  };
  const $ = id => document.getElementById(id);
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const clamp = v => Math.max(0, Math.min(1, v));

  // a skin (skins.js) draws the same readings its own way: it asks for them with setFeed, strip or no strip
  const wanted = () => m.style !== 'off' || m.feed;
  function show() {
    const on = m.style !== 'off' && m.supported;
    $('meters').hidden = !on;
    $('meters').dataset.style = m.style;
    $('stage').classList.toggle('has-meters', on);
  }

  function take(j) {
    const s = j.s, v = j.v;
    if (s && s.available !== false && Array.isArray(s.spectrum) && s.spectrum.length) {
      const n = s.spectrum.length;
      for (let i = 0; i < N; i++) {
        const x = Number(s.spectrum[Math.min(n - 1, Math.floor(i * n / N))]) || 0;
        if (x > m.specMax) m.specMax = x;
        m.tgt[i] = clamp(x / m.specMax);
      }
    } else m.tgt.fill(0);
    if (v && v.available !== false) {
      const l = Number(v.leftVoltage) || 0, r = Number(v.rightVoltage) || 0;
      m.vuMax = Math.max(m.vuMax, l, r);
      m.tl = clamp(l / m.vuMax); m.tr = clamp(r / m.vuMax);
    } else { m.tl = 0; m.tr = 0; }
  }

  async function poll() {
    if (m.polling) return;
    m.polling = true;
    while (m.active && wanted()) {
      if (Date.now() < m.retryAt) { await sleep(1000); continue; }
      let j = null;
      try { const r = await fetch('/t8/levels', { cache: 'no-store' }); j = r.ok ? await r.json() : { off: true }; } catch (e) { j = null; }
      if (j && j.ok) {
        m.lastOk = Date.now(); m.checked = true;
        if (!m.supported) { m.supported = true; show(); }
        take(j);
        await sleep(20);
      } else if (j && j.off) {
        // this T8 has no level readings (older firmware) or is not answering: hide, and look again in a while
        m.supported = false; m.checked = true; show();
        m.retryAt = Date.now() + 30000;
      } else await sleep(250); // the first answers are on their way
    }
    m.polling = false;
  }

  // ---------- drawing ----------
  // Every style fills the same box (about 3.4 : 1). Regions are x, y, width, height in canvas pixels.
  let cache = {};
  function tubeGrad(g, y, h) {
    const k = 'tube' + Math.round(y) + '|' + Math.round(h);
    if (!cache[k]) { const x = g.createLinearGradient(0, y + h, 0, y); x.addColorStop(0, C.violet); x.addColorStop(0.55, C.neon); x.addColorStop(1, C.cyan); cache[k] = x; }
    return cache[k];
  }
  function bars(g, x0, y0, w, h, peaks) {
    const pitch = w / N, bw = pitch * 0.72, base = y0 + h, min = Math.max(1, h * 0.03);
    g.fillStyle = tubeGrad(g, y0, h);
    for (let i = 0; i < N; i++) { const bh = Math.max(min, m.cur[i] * h); g.fillRect(x0 + i * pitch, base - bh, bw, bh); }
    if (!peaks) return;
    g.fillStyle = C.amber;
    for (let i = 0; i < N; i++) g.fillRect(x0 + i * pitch, base - Math.max(min, m.peak[i] * h) - h * 0.045, bw, Math.max(1, h * 0.028));
  }
  function vuBars(g, x0, y0, w, h, col, hot) {
    const lab = h * 0.46, segs = 28, bx = x0 + lab * 1.2, pitch = (w - lab * 1.2) / segs, bh = h * 0.34;
    g.font = `700 ${lab}px "JetBrains Mono", monospace`; g.textBaseline = 'middle'; g.textAlign = 'left';
    for (const [t, v, y] of [['L', m.l, y0 + h * 0.24], ['R', m.r, y0 + h * 0.76]]) {
      g.fillStyle = C.amber; g.fillText(t, x0, y);
      const lit = Math.round(v * segs);
      for (let k = 0; k < segs; k++) {
        g.fillStyle = k < lit ? (k >= segs - 4 ? hot : col) : 'rgba(255,255,255,.07)';
        g.fillRect(bx + k * pitch, y - bh / 2, pitch * 0.74, bh);
      }
    }
  }
  function gauge(g, x, y, w, H, v, label) {
    const lw = Math.max(1, H * 0.015), cx = x + w / 2, cy = y + H * 1.1, R = H * 0.92, A = 0.86, up = -Math.PI / 2;
    g.save();
    g.beginPath(); g.rect(x, y, w, H); g.clip();
    g.fillStyle = 'rgba(26,20,36,.92)'; g.fillRect(x, y, w, H);
    g.strokeStyle = 'rgba(255,165,61,.6)'; g.lineWidth = lw; g.strokeRect(x + lw / 2, y + lw / 2, w - lw, H - lw);
    g.strokeStyle = C.amber; g.lineWidth = H * 0.02;
    g.beginPath(); g.arc(cx, cy, R, up - A, up + A); g.stroke();
    g.strokeStyle = C.magenta; g.lineWidth = H * 0.05;
    g.beginPath(); g.arc(cx, cy, R * 0.985, up + A * 0.55, up + A); g.stroke();
    g.strokeStyle = C.amber; g.lineWidth = Math.max(1, H * 0.012);
    g.beginPath();
    for (let t = 0; t <= 10; t++) { const a = up - A + 2 * A * t / 10, r0 = R * (t % 5 ? 0.94 : 0.89); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); }
    g.stroke();
    g.fillStyle = C.amber; g.font = `700 ${H * 0.2}px "JetBrains Mono", monospace`; g.textAlign = 'left'; g.textBaseline = 'top';
    g.fillText(label, x + H * 0.1, y + H * 0.09);
    const a = up - A + 2 * A * clamp(v), nx = cx + Math.cos(a) * R * 0.97, ny = cy + Math.sin(a) * R * 0.97;
    g.lineCap = 'round';
    g.strokeStyle = 'rgba(51,230,255,.3)'; g.lineWidth = H * 0.07; g.beginPath(); g.moveTo(cx, cy); g.lineTo(nx, ny); g.stroke();
    g.strokeStyle = C.ice; g.lineWidth = Math.max(1.5, H * 0.022); g.beginPath(); g.moveTo(cx, cy); g.lineTo(nx, ny); g.stroke();
    g.restore();
  }

  const draw = {
    // glowing purple-to-cyan tubes with amber peak markers; cyan L/R bars underneath
    tubes(g, W, H) {
      bars(g, 0, H * 0.04, W, H * 0.64, true);
      vuBars(g, 0, H * 0.76, W, H * 0.24, C.cyan, C.magenta);
    },
    // twin needles on amber glass, a slim spectrum underneath
    needles(g, W, H) {
      const gap = W * 0.03, gw = (W - gap) / 2, gh = H * 0.76;
      gauge(g, 0, 0, gw, gh, m.nl, 'L');
      gauge(g, gw + gap, 0, gw, gh, m.nr, 'R');
      bars(g, 0, H * 0.82, W, H * 0.18, false);
    },
    // the Sprawl at night: towers rise with the music (low notes in the middle), the sun swells with
    // loudness, amber street lights run out left and right with the two channels
    skyline(g, W, H) {
      const loud = (m.l + m.r) / 2, cx = W / 2, street = H * 0.07, maxH = H - street - H * 0.06;
      if (!cache.sun) { const x = g.createLinearGradient(0, 0, 0, H); x.addColorStop(0, C.amber); x.addColorStop(0.6, C.magenta); x.addColorStop(1, C.violet); cache.sun = x; }
      g.globalAlpha = 0.35 + 0.6 * loud; g.fillStyle = cache.sun;
      g.beginPath(); g.arc(cx, H * 0.95, H * (0.7 + 0.14 * loud), Math.PI, 0); g.fill();
      g.globalAlpha = 1;
      const T = N * 2, tw = W / T, roof = Math.max(1, H * 0.014), rowH = H * 0.075, winW = tw * 0.14, winH = rowH * 0.42;
      for (let k = 0; k < T; k++) {
        const i = k < N ? N - 1 - k : k - N;
        const h = Math.max(H * 0.05, m.cur[i] * maxH), x = k * tw + tw * 0.08, w = tw * 0.84, y = H - street - h;
        g.fillStyle = C.tower; g.fillRect(x, y, w, h);
        g.fillStyle = 'rgba(255,165,61,.85)';
        for (let fy = H - street - rowH * 0.8, row = 0; fy > y + roof * 2; fy -= rowH, row++) {
          for (let c = 0; c < 3; c++) if ((k * 7 + c * 3 + row) % 5) g.fillRect(x + w * (0.16 + c * 0.27), fy, winW, winH);
        }
        g.fillStyle = C.cyan; g.fillRect(x, y, w, roof);
      }
      g.fillStyle = C.street; g.fillRect(0, H - street, W, street);
      const lh = street * 0.38, ly = H - street / 2 - lh / 2;
      g.fillStyle = C.amber;
      g.fillRect(cx - m.l * cx, ly, m.l * cx, lh);
      g.fillRect(cx, ly, m.r * cx, lh);
    },
    // chunky amber blocks, like a video recorder's on-screen display
    tape(g, W, H) {
      const pitch = W / N, rows = 7, top = H * 0.02, rh = H * 0.66 / rows;
      for (let i = 0; i < N; i++) {
        const lit = Math.round(m.cur[i] * rows), pk = Math.min(rows - 1, Math.round(m.peak[i] * rows) - 1);
        for (let r = 0; r < rows; r++) {
          g.fillStyle = r < lit ? C.amber : r === pk ? 'rgba(255,165,61,.5)' : 'rgba(255,165,61,.07)';
          g.fillRect(i * pitch, top + (rows - 1 - r) * rh + rh * 0.14, pitch * 0.76, rh * 0.72);
        }
      }
      vuBars(g, 0, H * 0.76, W, H * 0.24, C.amber, C.hot);
    },
  };

  // called every animation frame by app.js
  function frame(now) {
    const dt = Math.min(100, now - (m.last || now)); m.last = now;
    if (!wanted() || !m.supported) return;
    if (!m.active || Date.now() - m.lastOk > 1500) { m.tgt.fill(0); m.tl = 0; m.tr = 0; } // paused or no fresh reading: fall to rest
    const up = 1 - Math.exp(-dt / 22), down = 1 - Math.exp(-dt / 120), ndl = 1 - Math.exp(-dt / 85);
    for (let i = 0; i < N; i++) {
      m.cur[i] += (m.tgt[i] - m.cur[i]) * (m.tgt[i] > m.cur[i] ? up : down);
      m.peak[i] = Math.max(m.cur[i], m.peak[i] - dt * 0.00035);
    }
    m.l += (m.tl - m.l) * (m.tl > m.l ? up : down); m.r += (m.tr - m.r) * (m.tr > m.r ? up : down);
    m.nl += (m.tl - m.nl) * ndl; m.nr += (m.tr - m.nr) * ndl; // needles swing with a little weight
    if (m.style === 'off') return; // readings for a skin only: no strip to draw
    const cv = $('meterCv'), box = cv.getBoundingClientRect(), k = Math.min(window.devicePixelRatio || 1, 1.5);
    const W = Math.round(box.width * k), H = Math.round(box.height * k);
    if (!W || !H) return;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; cache = {}; }
    const g = cv.getContext('2d');
    g.clearRect(0, 0, W, H);
    (draw[m.style] || draw.tubes)(g, W, H);
  }

  window.T8M = {
    STYLES,
    setStyle(s) {
      const next = STYLES.includes(s) ? s : 'off';
      // a new choice starts fresh: the wait after "no readings" must not hold up a style that was just switched on
      if (next !== m.style) m.retryAt = 0;
      m.style = next; cache = {}; show();
      if (m.active) poll();
    },
    setActive(on) { m.active = !!on; if (m.active && wanted()) poll(); },
    // skins.js: keep the readings coming without the strip under the cover
    setFeed(on) { on = !!on; if (on !== m.feed) { m.feed = on; m.retryAt = 0; if (m.active && wanted()) poll(); } },
    // the smoothed readings, 0 to 1: 20 bands, their peaks, left and right level, and the weighted needles
    read() { return { supported: m.supported, checked: m.checked, cur: m.cur, peak: m.peak, l: m.l, r: m.r, nl: m.nl, nr: m.nr }; },
    frame,
  };
})();
