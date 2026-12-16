'use strict';
// T8 HUD skins (display.skin, "standard" by default): four retro player looks that replace the standard screen.
// Picked on the setup page (Look → Skin) or with Skin in the Google TV app's remote menu.
// Same rule as the rest of the HUD: everything shown is a real T8 field or your own setup. The spectrum, the
// level meters, the needles, the slider knobs and the skyline all ride the T8's own 20-band spectrum and left
// and right level (firmware 1.6.40 or later, see meters.js). On older firmware, and in the preview, they rest
// at zero and say why. The T8 sends no EQ settings and no volume when its output is fixed, so no skin has a
// volume knob or an EQ: a FIXED OUT lamp says the output is fixed, and the sliders are a level bank, not an EQ.
// Each skin is laid out on a 1280 x 720 board and scaled to the screen as a whole.
(function () {
  const N = 20, BW = 1280, BH = 720;
  const SKINS = { chrome: 'Chrome Classic', gold: 'Gold Deck', neon: 'Neon Classic', sprawl: 'ZRL Sprawl' };
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const mmss = ms => { const s = Math.max(0, Math.floor((ms || 0) / 1000)); return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const MONO = "'JetBrains Mono',monospace", DISP = "'Big Shoulders Display','Arial Narrow',sans-serif", BODY = "'Archivo',Arial,sans-serif";
  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');

  // ---------- colours for the two classic windows ----------
  const CLASSIC = {
    chrome: {
      bg: 'radial-gradient(ellipse at 50% 40%,#16233f,#05070d 75%)',
      frame: 'linear-gradient(160deg,#f4f7fb 0%,#9aa6b8 18%,#e9eef5 34%,#7d889a 52%,#dfe6ef 70%,#8c97aa 100%)',
      framesh: '0 30px 80px rgba(0,0,0,.7),inset 0 2px 0 #fff,inset 0 -3px 6px rgba(0,0,0,.35)',
      titlec: '#1b2433', lcd: '#050806', lcdsh: 'inset 0 3px 10px rgba(0,0,0,.9),0 1px 0 rgba(255,255,255,.7)',
      ink: '#7dff8f', dim: '#3d8a48', glow: '#2bd94a', artedge: '#2a3a2c', seg: 6,
      bar: 'linear-gradient(0deg,#1fbf3a,#c8f23a 55%,#ffb02e 80%,#ff5a2a)', peak: '#e9ffe0',
      groove: '#3a4352', fill: 'linear-gradient(90deg,#5d6b80,#c9d3e0)', knob: 'linear-gradient(180deg,#ffffff,#b5c0cf 50%,#8592a6)', knobsh: '0 2px 4px rgba(0,0,0,.5),inset 0 1px 0 #fff',
      btn: 'linear-gradient(180deg,#eef2f7,#a9b4c4)', btnsh: '0 2px 3px rgba(0,0,0,.45),inset 0 1px 0 #fff', btntext: '#0e1a10', btnoff: '#5a6473', lampon: '#38ff5c', lampoff: '#4a5361', labelc: '#1b2433', bank: 'linear-gradient(180deg,#c9d2de,#8d99ab)',
    },
    neon: {
      bg: '#07050c',
      frame: 'linear-gradient(180deg,#1a1424,#0d0818)', framesh: '0 0 0 2px #c86bff,0 0 30px rgba(200,107,255,.45),0 0 80px rgba(229,53,200,.25)',
      titlec: '#f4dcff', lcd: '#0a0712', lcdsh: 'inset 0 0 0 1px #3a2358,inset 0 0 24px rgba(123,47,240,.25)',
      ink: '#dffbff', dim: '#a99bc4', glow: '#33e6ff', artedge: '#c86bff', seg: 0,
      bar: 'linear-gradient(0deg,#7b2ff0,#c86bff 55%,#e535c8)', peak: '#33e6ff',
      groove: '#2c1846', fill: 'linear-gradient(90deg,#7b2ff0,#33e6ff)', knob: '#dffbff', knobsh: '0 0 10px #33e6ff',
      btn: '#120a1e', btnsh: 'inset 0 0 0 1px #3a2358', btntext: '#33e6ff', btnoff: '#a99bc4', lampon: '#33e6ff', lampoff: '#3a2358', labelc: '#ffa53d', bank: '#120a1e',
    },
  };

  // spectrum bars: each bar is full height and clipped from the top, so the colour ramp stays put
  function bars(id, h, w, gap, fill, peak, seg) {
    const segs = seg ? `repeating-linear-gradient(0deg,transparent 0 ${seg - 2}px,rgba(0,0,0,.6) ${seg - 2}px ${seg}px),` : '';
    return `<div class="sk-bars" data-bars="${id}" aria-hidden="true" style="height:${h}px;gap:${gap}px">` +
      rep(N, () => `<div style="width:${w}px;height:${h}px"><i style="background:${segs}${fill}"></i>${peak ? `<b style="background:${peak}"></b>` : ''}</div>`) + '</div>';
  }
  const lamp = (f, lab, t) => `<div class="sk-lamp" data-lamp="${f}" style="--on:${t.btntext};--off:${t.btnoff};--lon:${t.lampon};--loff:${t.lampoff};background:${t.btn};box-shadow:${t.btnsh}"><span></span>${lab}</div>`;
  const pill = (f, lab, t) => `<div class="sk-pill" data-lamp="${f}" style="--on:${t.btntext};--off:${t.btnoff};background:${t.btn};box-shadow:${t.btnsh}">${lab}</div>`;

  function classic(key) {
    const t = CLASSIC[key];
    return `<div class="sk-board sk-classic" style="background:${t.bg};--ink:${t.ink};--dim:${t.dim};--glow:${t.glow};--labelc:${t.labelc}">
<div class="sk-frame" style="background:${t.frame};box-shadow:${t.framesh}">
<div class="sk-titlebar" style="color:${t.titlec}"><div class="sk-name">T8 HUD · ${SKINS[key].toUpperCase()}</div><div class="sk-where"><span data-f="where"></span><span class="sk-clock" data-f="clock"></span></div></div>
<div class="sk-lcd" style="background:${t.lcd};box-shadow:${t.lcdsh}">
<div class="sk-art" style="width:200px;height:200px;box-shadow:0 0 0 2px ${t.artedge}"><img data-art alt=""><span data-noart>NO ART</span></div>
<div class="sk-read">
<div class="sk-time"><span data-f="glyph"></span><span class="sk-big" data-f="pos"></span></div>
<div class="sk-dim" data-f="of"></div>
<div class="sk-boxes" data-f="boxes"></div>
<div class="sk-track"><span class="sk-t1" data-f="title"></span><span class="sk-t2" data-f="artistAlbum"></span></div>
</div>
<div class="sk-spec">${bars('lcd', 180, 21, 4, t.bar, t.peak, t.seg)}<div class="sk-cap" data-f="specCap">T8 SPECTRUM · 20 BANDS</div></div>
</div>
<div class="sk-seek"><span data-f="pos"></span><div class="sk-groove" style="background:${t.groove}"><i data-fill style="background:${t.fill}"></i><b data-knob style="background:${t.knob};box-shadow:${t.knobsh}"></b></div><span data-f="dur"></span></div>
<div class="sk-row">
<div class="sk-group">${lamp('play', 'PLAY', t)}${lamp('pause', 'PAUSE', t)}${lamp('idle', 'IDLE', t)}</div>
<div class="sk-group sk-pills">${pill('eq', 'EQ', t)}${pill('dsp', 'DSP', t)}${pill('mqa', 'MQA', t)}${pill('rg', 'RG', t)}</div>
<div class="sk-lamp sk-out" data-lamp="out" style="--on:${t.btntext};--off:${t.btnoff};--lon:${t.lampon};--loff:${t.lampoff};background:${t.btn};box-shadow:${t.btnsh}"><span></span><em data-f="out"></em></div>
</div>
<div class="sk-lower">
<div class="sk-bank" style="background:${t.bank};box-shadow:${t.lcdsh}">
<div class="sk-sliders" data-sliders>${rep(N, () => `<div><i style="background:${t.groove}"></i><b style="background:${t.knob};box-shadow:${t.knobsh}"></b></div>`)}</div>
<div class="sk-banklab">LEVEL BANK · KNOBS RIDE THE SAME 20 T8 BANDS (NOT AN EQ)</div>
</div>
<div class="sk-notes" style="background:${t.lcd};box-shadow:${t.lcdsh}"><div class="sk-nh">ALBUM NOTES</div><div data-f="notes"></div></div>
</div>
</div></div>`;
  }

  // ---------- Gold Deck ----------
  function vuSvg(side) {
    let ticks = '';
    for (let a = -50; a <= 50; a += 10) {
      const r = x => (x * Math.PI) / 180, s = Math.sin(r(a)), c = Math.cos(r(a));
      ticks += `<line x1="${(100 + 70 * s).toFixed(1)}" y1="${(110 - 70 * c).toFixed(1)}" x2="${(100 + 80 * s).toFixed(1)}" y2="${(110 - 80 * c).toFixed(1)}" stroke="${a > 25 ? '#b3261e' : '#3a2e1a'}" stroke-width="2"/>`;
    }
    return `<div class="sk-vu"><svg width="200" height="122" viewBox="0 0 200 122" aria-hidden="true"><rect x="2" y="2" width="196" height="118" rx="8" fill="#f3e6c4" stroke="#6b5530" stroke-width="2"/>${ticks}` +
      `<text x="100" y="92" text-anchor="middle" font-family="JetBrains Mono" font-size="13" fill="#3a2e1a">VU</text><g data-needle="${side}" style="transform-origin:100px 112px"><line x1="100" y1="112" x2="100" y2="26" stroke="#1a1208" stroke-width="2.5"/></g><circle cx="100" cy="112" r="6" fill="#2a2010"/></svg>` +
      `<div class="sk-vulab">${side === 'l' ? 'LEFT' : 'RIGHT'}</div></div>`;
  }
  // Gold Deck's dial: a gauge, not a control. Its needle points at the real sample rate of what is playing,
  // PCM from 44.1 to 384 kHz on a log scale, then DSD64 to DSD512.
  const RATE_MARKS = [['44.1', 44100], ['96', 96000], ['192', 192000], ['384', 384000], ['64', 2822400], ['128', 5644800], ['256', 11289600], ['512', 22579200]];
  const DIAL_A = 125; // the scale runs from -125 to +125 degrees
  function rateAngle(hz) {
    if (!hz) return -DIAL_A - 12; // nothing playing: the needle rests below the scale
    const n = RATE_MARKS.length, step = 2 * DIAL_A / (n - 1);
    let i = 0;
    while (i < n - 2 && hz >= RATE_MARKS[i + 1][1]) i++;
    const a = RATE_MARKS[i][1], b = RATE_MARKS[i + 1][1];
    const f = Math.max(0, Math.min(1, Math.log(hz / a) / Math.log(b / a)));
    return -DIAL_A + step * (i + (i === 3 ? (hz >= b ? 1 : 0) : f)); // PCM above 384k stays on 384; DSD snaps to its mark
  }
  function rateDial() {
    const n = RATE_MARKS.length, step = 2 * DIAL_A / (n - 1), r = x => (x * Math.PI) / 180;
    let marks = '';
    RATE_MARKS.forEach(([lab], i) => {
      const a = -DIAL_A + step * i, s = Math.sin(r(a)), c = Math.cos(r(a)), dsd = i >= 4;
      marks += `<line x1="${(105 + 72 * s).toFixed(1)}" y1="${(105 - 72 * c).toFixed(1)}" x2="${(105 + 84 * s).toFixed(1)}" y2="${(105 - 84 * c).toFixed(1)}" stroke="${dsd ? '#7a1f14' : '#3b2a0e'}" stroke-width="3"/>` +
        `<text x="${(105 + 58 * s).toFixed(1)}" y="${(109 - 58 * c).toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="13" fill="${dsd ? '#7a1f14' : '#3b2a0e'}">${lab}</text>`;
    });
    for (let k = 0; k < (n - 1) * 4; k++) { if (k % 4 === 0) continue; const a = -DIAL_A + step * k / 4, s = Math.sin(r(a)), c = Math.cos(r(a)); marks += `<line x1="${(105 + 78 * s).toFixed(1)}" y1="${(105 - 78 * c).toFixed(1)}" x2="${(105 + 84 * s).toFixed(1)}" y2="${(105 - 84 * c).toFixed(1)}" stroke="#5c4a2a" stroke-width="1.5"/>`; }
    return `<svg class="sk-rdial" width="210" height="210" viewBox="0 0 210 210" aria-hidden="true"><defs><radialGradient id="skGoldFace" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff6dc"/><stop offset=".55" stop-color="#e9d3a2"/><stop offset="1" stop-color="#b8975c"/></radialGradient></defs>` +
      `<circle cx="105" cy="105" r="102" fill="#8f6f38"/><circle cx="105" cy="105" r="96" fill="url(#skGoldFace)" stroke="#6b5530" stroke-width="2"/>${marks}` +
      `<text x="74" y="128" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="11" letter-spacing="1" fill="#5c4a2a">kHz</text><text x="136" y="128" text-anchor="middle" font-family="JetBrains Mono" font-weight="700" font-size="11" letter-spacing="1" fill="#7a1f14">DSD</text>` +
      `<g data-rate style="transform-origin:105px 105px;transform:rotate(${-DIAL_A - 12}deg)"><line x1="105" y1="118" x2="105" y2="30" stroke="#1a1208" stroke-width="3" stroke-linecap="round"/></g><circle cx="105" cy="105" r="9" fill="#2a2010"/><circle cx="105" cy="105" r="3" fill="#b8975c"/></svg>`;
  }

  function gold() {
    return `<div class="sk-board sk-gold">
<div class="sk-plate">
<div class="sk-gtitle"><div>T8 HUD · GOLD DECK</div><div class="sk-where"><span data-f="where"></span><span class="sk-clock" data-f="clock"></span></div></div>
<div class="sk-gmid">
<div class="sk-sel">${rateDial()}<div class="sk-glab" data-f="rateNow"></div><div class="sk-glab2">SAMPLE RATE</div></div>
<div class="sk-crt">
<div class="sk-crt1"><span data-f="posdur"></span><span data-f="fmtline"></span></div>
<div class="sk-crt2"><div class="sk-art" style="width:120px;height:120px"><img data-art alt=""><span data-noart>NO ART</span></div><div class="sk-crtspec">${bars('crt', 120, 18, 4, 'linear-gradient(0deg,#20c070,#e8d84a 60%,#ff7a3d)', '#fff3c4', 0)}<div class="sk-crtnote" data-f="specWhy"></div></div></div>
<div class="sk-crt3"><span data-f="title"></span> <em data-f="dashArtistAlbum"></em></div>
<div class="sk-crtbar"><i data-fill></i></div>
</div>
<div class="sk-vus">${vuSvg('l')}${vuSvg('r')}</div>
</div>
<div class="sk-leds">
<div class="sk-ledg"><span class="sk-ledh">INPUT</span><span data-f="inLeds"></span></div>
<div class="sk-ledg"><span class="sk-ledh">OUTPUT</span><span data-f="outLeds"></span></div>
<div class="sk-ledg" data-f="flagLeds"></div>
</div>
</div></div>`;
  }

  // ---------- ZRL Sprawl ----------
  function sprawl() {
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const rain = rep(60, () => `<div style="left:${Math.floor(rnd() * 1270)}px;top:${Math.floor(rnd() * 600)}px;height:${20 + Math.floor(rnd() * 30)}px"></div>`);
    const cols = ['#c86bff', '#33e6ff', '#e535c8'];
    const towers = rep(N, i => { const c = cols[i % 3]; return `<div style="--c:${c};--c4:${c}66"><i><u></u></i><b></b></div>`; });
    const tube = (lab, side, c) => `<div class="sk-tube"><span>${lab}</span><div><i data-vu="${side}" style="background:${c};box-shadow:0 0 12px ${c}"></i></div></div>`;
    return `<div class="sk-board sk-sprawl">
<div class="sk-rain" aria-hidden="true">${rain}</div>
<div class="sk-sky" data-towers aria-hidden="true">${towers}</div>
<div class="sk-fade" aria-hidden="true"></div>
<div class="sk-ztop">
<div class="sk-art" style="width:300px;height:300px"><img data-art alt=""><span data-noart>NO ART</span></div>
<div class="sk-zinfo">
<div class="sk-znow" data-f="nowWhere"></div>
<div class="sk-ztitle"></div>
<div class="sk-zartist" data-f="artist"></div>
<div class="sk-zalbum" data-f="album"></div>
<div class="sk-chips" data-f="chips"></div>
</div>
</div>
<div class="sk-zfmt"><div class="sk-zk">FORMAT<span class="sk-clock" data-f="clock"></span></div><div class="sk-zbig" data-f="codec"></div><div data-f="fmt1"></div><div data-f="fmt2"></div><div class="sk-zdim" data-f="fmt3"></div></div>
<div class="sk-zprog">
<div class="sk-ztimes"><span data-f="pos"></span><span data-f="dur"></span></div>
<div class="sk-zbar"><i data-fill></i></div>
<div class="sk-tubes">${tube('L', 'l', '#33e6ff')}${tube('R', 'r', '#e535c8')}</div>
</div>
<div class="sk-zfoot"><span data-f="specCapZ">SKYLINE = THE T8'S 20 SPECTRUM BANDS</span><br>UN-ENSHITTIFIED · LOCAL ONLY</div>
</div>`;
  }

  const BUILD = { chrome: () => classic('chrome'), neon: () => classic('neon'), gold, sprawl };

  // ---------- state ----------
  let key = 'standard', root = null, refs = null, artSrc = null, scale = 0, lastMin = -1;
  const SEEN_KEY = 't8hud-skinSources';
  let seen = []; try { seen = JSON.parse(localStorage.getItem(SEEN_KEY) || '[]').filter(x => typeof x === 'string').slice(-5); } catch (e) { seen = []; }

  function collect() {
    const q = s => [...root.querySelectorAll(s)];
    const f = {};
    for (const el of q('[data-f]')) (f[el.dataset.f] = f[el.dataset.f] || []).push(el);
    refs = {
      f, art: q('[data-art]'), noart: q('[data-noart]'), fill: q('[data-fill]'), knob: q('[data-knob]'),
      lamps: q('[data-lamp]'),
      bars: q('[data-bars] > div').map(d => ({ bar: d.firstElementChild, peak: d.children[1] || null, h: d.offsetHeight || parseFloat(d.style.height) })),
      sliders: q('[data-sliders] > div > b'),
      towers: q('[data-towers] > div').map(d => ({ body: d.firstElementChild, cap: d.children[1] })),
      needles: q('[data-needle]'), vu: q('[data-vu]'), rate: q('[data-rate]')[0] || null,
      txt: {}, html: {}, last: {},
    };
  }
  function setText(k, v) { v = v == null ? '' : String(v); if (refs.txt[k] === v) return; refs.txt[k] = v; for (const el of refs.f[k] || []) el.textContent = v; }
  function setHTML(k, v) { if (refs.html[k] === v) return; refs.html[k] = v; for (const el of refs.f[k] || []) el.innerHTML = v; }

  function fit() {
    if (!root) return;
    const st = $('stage'), k = st.clientWidth / BW;
    if (k && k !== scale) { scale = k; root.firstElementChild.style.transform = `scale(${k})`; }
  }

  function use(next, cfg) {
    next = SKINS[next] ? next : 'standard';
    const st = $('stage');
    if (next === key && (next === 'standard' || root)) return;
    key = next;
    if (root) { root.remove(); root = null; refs = null; }
    st.classList.toggle('skinned', key !== 'standard');
    st.dataset.skin = key;
    if (window.T8M && T8M.setFeed) T8M.setFeed(key !== 'standard');
    if (key === 'standard') return;
    root = document.createElement('div');
    root.className = 'skin';
    root.id = 'skin';
    root.innerHTML = BUILD[key]();
    st.insertBefore(root, $('idle'));
    artSrc = null; scale = 0; lastMin = -1;
    collect(); fit();
  }

  // ZRL Sprawl's neon title: as big as it can be in up to two lines (three once it is small), then cut with …
  function fitTitle(title) {
    const el = root.querySelector('.sk-ztitle');
    if (!el || el.dataset.fit === title) return;
    el.dataset.fit = title;
    const fits = (px, lines) => { el.style.fontSize = px + 'px'; return el.scrollHeight < px * (lines + 0.5); };
    el.textContent = title;
    for (const [px, lines] of [[64, 2], [54, 2], [46, 3], [40, 3]]) if (fits(px, lines)) return;
    let n = title.length;
    while (n > 1 && !fits(40, 3)) { n--; el.textContent = title.slice(0, n).trimEnd() + '…'; }
  }

  // ---------- what each skin shows (all from the normalized T8 state and your setup) ----------
  function rateTxt(hz) { return hz ? +(hz / 1000).toFixed(1) + ' kHz' : null; } // kHz throughout, as on a player's display (DSD64 = 2822.4 kHz)
  function codecOf(f) { return f.family === 'pcm' ? (f.container && f.container !== 'PCM' ? f.container : 'PCM') : (f.codecLabel || f.container || '—'); }
  function chansTxt(c) { return c === 2 ? 'STEREO' : c === 1 ? 'MONO' : c ? c + ' CH' : null; }
  const OUTS = [['I²S', 'I²S'], ['USB', 'USB'], ['Coax', 'COAX'], ['Optical', 'OPT'], ['AES/EBU', 'AES']];

  function render(S, cfg) {
    if (!root || !S) return;
    const f = S.format || {}, t = S.track || { title: '', artist: '', album: '', provenance: [] }, o = S.output || {}, v = S.volume || {}, fl = S.flags || {};
    const srcs = cfg.sources || {};
    const label = S.source && S.source.label;
    const srcName = (label && srcs[label] && srcs[label].name) || label || '—';
    if (label && !seen.includes(label)) { seen.push(label); seen = seen.slice(-5); try { localStorage.setItem(SEEN_KEY, JSON.stringify(seen)); } catch (e) { /* private mode */ } }
    const preview = new URLSearchParams(location.search).has('preview');
    const dev = (S.device && S.device.name) || 'T8';
    setText('where', preview ? 'PREVIEW · SAMPLE TRACK, NOT YOUR T8' : `${dev} · ${srcName}${o.interface ? ' → ' + o.interface : ''}`.toUpperCase());
    setText('nowWhere', preview ? 'PREVIEW · SAMPLE TRACK' : `NOW PLAYING · ${srcName}${o.interface ? ' → ' + o.interface : ''}`.toUpperCase());
    setText('title', t.title);
    fitTitle(t.title || '');
    setText('artist', t.artist);
    setText('album', t.album);
    setText('artistAlbum', [t.artist, t.album].filter(Boolean).join(' · '));
    setText('dashArtistAlbum', [t.artist, t.album].filter(Boolean).length ? '— ' + [t.artist, t.album].filter(Boolean).join(' · ') : '');
    const codec = codecOf(f), rate = rateTxt(f.rateHz), kbps = f.kbps ? Math.round(f.kbps) + ' kbps' : null;
    const bits = f.bits ? f.bits + ' bit' : null, ch = f.channels ? f.channels + ' ch' : null;
    setText('codec', codec);
    setHTML('boxes', [[kbps, 0], [rate, 0], [codec, 1], [chansTxt(f.channels), 1]].filter(x => x[0]).map(([x, on]) => `<span class="${on ? 'on' : ''}">${esc(x)}</span>`).join(''));
    setText('fmtline', [codec, rate, bits].filter(Boolean).join(' · '));
    setText('fmt1', [rate, bits, ch].filter(Boolean).join(' · ') || '—');
    setText('fmt2', [kbps, f.container !== codec ? f.container : null].filter(Boolean).join(' · '));
    const out = v.mute ? 'MUTED' : v.locked ? 'FIXED OUT' : v.display ? 'VOL ' + v.display : 'VOL —';
    setText('out', out);
    setText('fmt3', [fl.eq ? (cfg.display.eqLabel || 'EQ') + ' on' : 'EQ off', fl.dsp ? 'DSP on' : null, v.mute ? 'muted' : v.locked ? 'fixed out' : v.display ? 'vol ' + v.display : null].filter(Boolean).join(' · '));
    const prov = (t.provenance || []).slice(0, 5);
    setHTML('notes', prov.length ? prov.map((x, i) => `<div class="sk-nl"><span>${i + 1}.</span><span>${esc(x)}</span></div>`).join('') : '<div class="sk-nl sk-none">No notes from the T8 for this track</div>');
    setHTML('chips', prov.map(x => `<span>${esc(x)}</span>`).join(''));
    // lamps: only what is really on is lit
    const lit = { play: S.state === 'playing', pause: S.state === 'paused', idle: S.state === 'idle' || !S.track, eq: !!fl.eq, dsp: !!fl.dsp, mqa: !!fl.mqa, rg: !!fl.replayGain, out: !!(v.locked || v.mute) };
    for (const el of refs.lamps) el.classList.toggle('on', !!lit[el.dataset.lamp]);
    setText('glyph', S.state === 'playing' ? '▶' : S.state === 'paused' ? 'II' : '■');
    // Gold Deck: the input LEDs list the sources this T8 has played from (and any you named in setup)
    if (refs.rate) {
      const hz = S.track && S.state !== 'idle' ? f.rateHz : 0;
      refs.rate.style.transform = `rotate(${rateAngle(hz).toFixed(1)}deg)`;
      setText('rateNow', hz ? (f.family === 'dsd' ? (f.codecLabel || 'DSD') + ' · ' : '') + rateTxt(hz) : '—');
    }
    if (refs.f.inLeds) {
      const list = [...new Set([...seen, ...Object.keys(srcs), label].filter(Boolean))];
      while (list.length > 5) list.splice(list.findIndex(x => x !== label), 1);
      const short = x => String((srcs[x] && srcs[x].name) || x).replace(/ connect$/i, '').toUpperCase();
      const led = (lab, on) => `<span class="sk-led${on ? ' on' : ''}"><i></i>${esc(lab)}</span>`;
      setHTML('inLeds', list.map(x => led(short(x), x === label)).join(''));
      const outs = OUTS.slice();
      if (o.interface && !outs.some(x => x[0] === o.interface)) outs.push([o.interface, String(o.interface).toUpperCase()]);
      setHTML('outLeds', outs.map(([k, lab]) => led(lab, k === o.interface)).join(''));
      setHTML('flagLeds', [[v.mute ? 'MUTED' : v.locked ? 'FIXED OUT' : 'VOL ' + (v.display || '—'), !!(v.locked || v.mute)], ['EQ', fl.eq], ['DSP', fl.dsp], ['MQA', fl.mqa], ['RG', !!fl.replayGain]].map(([l, on]) => led(l, on)).join(''));
    }
    // cover art: the same picture the standard screen loads
    if (S.art !== artSrc) {
      artSrc = S.art;
      for (const n of refs.noart) n.hidden = !!artSrc;
      for (const img of refs.art) {
        img.classList.remove('ready');
        if (!artSrc) { img.removeAttribute('src'); continue; }
        img.onload = () => img.classList.add('ready');
        img.onerror = () => { for (const n of refs.noart) n.hidden = false; };
        img.src = artSrc;
      }
    }
  }

  // ---------- every frame: playhead, clock and the T8's live readings ----------
  function frame(S, pos, cfg) {
    if (!root) return;
    fit();
    const dur = (S && S.duration) || 0;
    setText('pos', mmss(pos));
    setText('dur', mmss(dur));
    setText('of', 'of ' + mmss(dur));
    setText('posdur', mmss(pos) + ' / ' + mmss(dur));
    const q = dur ? Math.max(0, Math.min(1, pos / dur)) : 0;
    const pct = (q * 100).toFixed(2) + '%';
    if (refs.last.q !== pct) {
      refs.last.q = pct;
      for (const el of refs.fill) el.style.width = pct;
      for (const el of refs.knob) el.style.left = `calc(${pct} - 16px)`;
    }
    const d = new Date(), mi = d.getHours() * 60 + d.getMinutes();
    if (mi !== lastMin) { lastMin = mi; setText('clock', cfg.display.showClock === false ? '' : String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0')); }
    const R = window.T8M && T8M.read ? T8M.read() : null;
    const preview = new URLSearchParams(location.search).has('preview');
    const ok = !!(R && R.supported);
    // not asked yet (nothing has played since the page opened): no excuse to show, the bars just rest
    const why = ok ? '' : preview ? 'NO METERS IN THE PREVIEW (SAMPLE TRACK)' : R && R.checked ? 'NO T8 READINGS · NEEDS FIRMWARE 1.6.40+' : '';
    setText('specCap', why || 'T8 SPECTRUM · 20 BANDS');
    setText('specWhy', why);
    setText('specCapZ', why || "SKYLINE = THE T8'S 20 SPECTRUM BANDS");
    const cur = ok ? R.cur : null, peak = ok ? R.peak : null;
    const lv = i => (cur ? Math.max(0, Math.min(1, cur[i % N])) : 0);
    const pk = i => (peak ? Math.max(0, Math.min(1, peak[i % N])) : 0);
    refs.bars.forEach((b, j) => {
      const i = j % N, top = ((1 - lv(i)) * 100).toFixed(1);
      b.bar.style.clipPath = `inset(${top}% 0 0 0)`;
      if (b.peak) b.peak.style.transform = `translateY(${(-pk(i) * b.h).toFixed(1)}px)`;
    });
    refs.sliders.forEach((k, i) => { k.style.transform = `translateY(${((1 - lv(i)) * 118).toFixed(1)}px)`; });
    refs.towers.forEach((tw, i) => {
      const h = 50 + 250 * lv(i), top = ((1 - h / 300) * 100).toFixed(1);
      tw.body.style.clipPath = `inset(${top}% 0 0 0)`;
      tw.cap.style.transform = `translateY(${(300 - h).toFixed(1)}px)`;
    });
    const L = ok ? R.l : 0, Rr = ok ? R.r : 0;
    for (const n of refs.needles) n.style.transform = `rotate(${(-50 + 100 * Math.max(0, Math.min(1, n.dataset.needle === 'l' ? (ok ? R.nl : 0) : (ok ? R.nr : 0)))).toFixed(1)}deg)`;
    for (const t of refs.vu) t.style.width = (Math.max(0, Math.min(1, t.dataset.vu === 'l' ? L : Rr)) * 100).toFixed(1) + '%';
  }

  // a late web font changes the title's size: fit it again once fonts have loaded
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => {
    const el = root && root.querySelector('.sk-ztitle');
    if (el && el.dataset.fit != null) { const t = el.dataset.fit; el.dataset.fit = '\u0000'; fitTitle(t); }
  });

  window.T8Skin = { SKINS, use, render, frame, fit, active: () => key !== 'standard', key: () => key };
  addEventListener('resize', fit);
})();
