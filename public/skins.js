'use strict';
// T8 HUD skins (display.skin, "standard" by default): four retro player looks that replace the standard screen.
// Picked on the setup page (Look → Skin) or with Skin in the Google TV app's remote menu.
// Same rule as the rest of the HUD: everything shown is a real T8 field or your own setup. The spectrum, the
// level meters, the needles, the slider knobs and the skyline all ride the T8's own 20-band spectrum and left
// and right level (firmware 1.6.40 or later, see meters.js). On older firmware, and in the preview, they rest
// at zero and say why. The T8 sends no EQ settings and no volume when its output is fixed, so no skin has a
// volume knob or an EQ: a FIXED OUT lamp says the output is fixed, and the sliders are a level bank, not an EQ.
// Each skin is laid out on a 1280 x 720 board and scaled to the screen as a whole.
// Christmas (4.25.12) is one skin with four tree styles (display.xmasTree): its tree lights, branches, baubles,
// star and snow ride the same T8 readings, and its round purple bauble carries the ZRL flask (Chris's call:
// the one place the flask sits on a viewing screen).
(function () {
  const N = 20, BW = 1280, BH = 720;
  const SKINS = { xmas: 'Christmas', chrome: 'Chrome Classic', gold: 'Gold Deck', neon: 'Neon Classic', sprawl: 'ZRL Sprawl' };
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

  // ---------- Christmas: one skin, four tree styles ----------
  const XTREES = { neon: 'Neon Pine', spec: 'Spectrum Tree', fire: 'Fireside', globe: 'Snow Globe' };
  const XCAP = { neon: "20 LIGHTS = THE T8'S 20 SPECTRUM BANDS · STAR = PEAK LEVEL", spec: "TREE = THE T8'S 20 BANDS · BASS AT THE BOTTOM", fire: 'BAUBLES GLOW WITH THE SPECTRUM', globe: 'LIGHTS = SPECTRUM · SNOW SWIRLS WITH THE LEVEL' };
  const starPath = (R, r) => rep(5, i => { const a1 = -Math.PI / 2 + i * 2 * Math.PI / 5, a2 = a1 + Math.PI / 5; return `${i ? 'L' : 'M'}${(Math.cos(a1) * R).toFixed(1)} ${(Math.sin(a1) * R).toFixed(1)} L${(Math.cos(a2) * r).toFixed(1)} ${(Math.sin(a2) * r).toFixed(1)}`; }) + 'Z';
  // the lights that move are soft gradients, not blur filters, so a TV can redraw them every frame
  const HALOS = ['#33e6ff', '#e535c8', '#ffa53d', '#c86bff', '#ffd25a', '#ff5a6a', '#5ad2ff', '#e0283a', '#f1c24a', '#f4efe0', '#ffe27a', '#ffd27a'];
  const halo = c => `url(#skXh${c.slice(1)})`;
  const XDEFS = `<defs>
<linearGradient id="skXliq" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e535c8"/><stop offset="1" stop-color="#7b2ff0"/></linearGradient>
<filter id="skXgl" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="skXgl2" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="skXsoft" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="14"/></filter>
<radialGradient id="skXorb" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#9b5cff"/><stop offset=".45" stop-color="#5a1fa8"/><stop offset="1" stop-color="#1c0838"/></radialGradient>
<radialGradient id="skXshine" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="skXcap" x1="0" x2="1"><stop offset="0" stop-color="#8a6a2a"/><stop offset=".5" stop-color="#f3d27a"/><stop offset="1" stop-color="#7a5a20"/></linearGradient>
${HALOS.map(c => `<radialGradient id="skXh${c.slice(1)}"><stop offset="0" stop-color="${c}"/><stop offset=".35" stop-color="${c}" stop-opacity=".85"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('')}
</defs>`;
  // the round purple bauble with the ZRL flask (the style guide's flask, drawn at bauble size)
  function flaskOrn(x, y, r, hook) {
    const k = (r * 1.24 / 330).toFixed(4);
    return `<g><line x1="${x}" y1="${y - r - hook}" x2="${x}" y2="${y - r - 6}" stroke="#d8c08a" stroke-width="1.5"/>
<circle cx="${x}" cy="${y}" r="${r * 1.25}" fill="#c86bff" opacity=".35" filter="url(#skXsoft)"/>
<circle cx="${x}" cy="${y}" r="${r}" fill="url(#skXorb)" stroke="#c86bff" stroke-width="2" stroke-opacity=".8"/>
<rect x="${x - r * 0.22}" y="${y - r - 8}" width="${r * 0.44}" height="10" rx="2" fill="url(#skXcap)"/>
<g transform="translate(${x} ${y}) scale(${k}) translate(0 25)" filter="url(#skXgl)"><path d="M-40 -60 V-160 Q-40 -172 -28 -172 H28 Q40 -172 40 -160 V-60 L130 95 Q145 125 110 125 H-110 Q-145 125 -130 95 Z" fill="none" stroke="#c86bff" stroke-width="18" stroke-linejoin="round"/><path d="M-66 -10 Q-50 -34 -33 -10 T0 -10 T33 -10 T66 -10 L118 90 Q126 108 104 108 H-104 Q-126 108 -118 90 Z" fill="url(#skXliq)"/><text x="0" y="96" text-anchor="middle" font-family="Big Shoulders Display" font-weight="800" font-size="170" fill="#f3eefe">Z</text><circle cx="-66" cy="50" r="10" fill="#fff" opacity=".7"/><circle cx="70" cy="74" r="7" fill="#fff" opacity=".7"/></g>
<ellipse cx="${x - r * 0.38}" cy="${y - r * 0.45}" rx="${r * 0.28}" ry="${r * 0.16}" fill="url(#skXshine)" transform="rotate(-30 ${x - r * 0.38} ${y - r * 0.45})"/></g>`;
  }
  // a light that rides one spectrum band: frame() sets its size and brightness
  const xLight = (x, y, c, band, R = 12) => `<g class="sk-xl" data-xl="${band}" style="transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${R * 1.8}" fill="${halo(c)}"/><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(R * 0.45).toFixed(1)}" fill="#fff" opacity=".8"/></g>`;
  // the star on top: its glow follows the peak level
  const xStar = (x, y, R, fill, stroke, glow) => `<g transform="translate(${x} ${y})"><circle class="sk-xstar" data-xstar r="${R * 2.4}" fill="${halo(glow)}"/><path d="${starPath(R, R * 0.42)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="3" filter="url(#skXgl2)"` : ''}/></g>`;
  function xSnow(n, x0, y0, w, h, op, s0) {
    let seed = s0; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    return rep(n, () => `<circle cx="${(x0 + rnd() * w).toFixed(0)}" cy="${(y0 + rnd() * h).toFixed(0)}" r="${(rnd() * 2 + 0.6).toFixed(1)}" fill="#fff" opacity="${(rnd() * op + 0.15).toFixed(2)}"/>`);
  }
  const xLamps = t => `${lamp('play', 'PLAY', t)}${lamp('pause', 'PAUSE', t)}${lamp('idle', 'IDLE', t)}<div class="sk-lamp" data-lamp="out" style="--on:${t.btntext};--off:${t.btnoff};--lon:${t.lampon};--loff:${t.lampoff};background:${t.btn};box-shadow:${t.btnsh}"><span></span><em data-f="out"></em></div>`;
  const xHead = (sub, c, c2) => `<div class="sk-xhead" style="color:${c}"><span>T8 HUD · ${XTREES[sub].toUpperCase()}</span><span class="sk-where" style="color:${c2}"><span data-f="where"></span><span class="sk-clock" data-f="clock"></span></span></div>`;
  const XT = {
    neon: { btn: '#0f0a1a', btnsh: 'inset 0 0 0 1px #2a1c40', btntext: '#33e6ff', btnoff: '#4a3a66', lampon: '#33e6ff', lampoff: '#2a1c40' },
    spec: { btn: '#11161a', btnsh: 'inset 0 0 0 1px #2a313a', btntext: '#5aff8a', btnoff: '#4a5560', lampon: '#5aff8a', lampoff: '#2a313a' },
    fire: { btn: '#3a0810', btnsh: 'inset 0 0 0 1px #7a5a20', btntext: '#ffd27a', btnoff: '#a07050', lampon: '#ffd27a', lampoff: '#5a2a20' },
    globe: { btn: '#0c1230', btnsh: 'inset 0 0 0 1px #26306a', btntext: '#5ad2ff', btnoff: '#4a5488', lampon: '#5ad2ff', lampoff: '#26306a' },
  };

  function xNeon() {
    const ax = 300, ay = 130, by = 575, hw = 230, at = t => ({ y: ay + (by - ay) * t, h: hw * t });
    const cols = ['#33e6ff', '#e535c8', '#ffa53d', '#c86bff'];
    let gar = '', lights = '', k = 0;
    for (let s = 0; s < 5; s++) {
      const t0 = 0.18 + s * 0.165, t1 = t0 + 0.12, A = at(t0), B = at(t1), left = s % 2 === 0;
      const x0 = ax + (left ? -A.h : A.h) * 0.95, x1 = ax + (left ? B.h : -B.h) * 0.95, y0 = A.y, y1 = B.y, cx = (x0 + x1) / 2, cy = Math.max(y0, y1) + 28;
      gar += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}" fill="none" stroke="#33e6ff" stroke-width="2.4" opacity=".55" filter="url(#skXgl)"/>`;
      for (let j = 0; j < 4; j++, k++) {
        const u = (j + 0.5) / 4, px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * cx + u * u * x1, py = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * cy + u * u * y1;
        lights += xLight(px, py, cols[k % 4], N - 1 - k); // treble at the top, bass at the bottom
      }
    }
    const boughs = rep(3, i => { const A = at(0.33 + i * 0.22); return `<path d="M${(ax - A.h * 0.98).toFixed(1)} ${A.y.toFixed(1)} L${(ax - A.h * 0.6).toFixed(1)} ${(A.y - 26).toFixed(1)} M${(ax + A.h * 0.98).toFixed(1)} ${A.y.toFixed(1)} L${(ax + A.h * 0.6).toFixed(1)} ${(A.y - 26).toFixed(1)}" stroke="#34e08a" stroke-width="4" opacity=".7" filter="url(#skXgl)"/>`; });
    return `<div class="sk-board sk-xmas sk-xneon">
<svg class="sk-xsvg" width="1280" height="720" aria-hidden="true">${XDEFS}
<rect width="1280" height="720" fill="#07050c"/><radialGradient id="skXhaze" cx=".25" cy="1" r=".8"><stop offset="0" stop-color="#3a1260" stop-opacity=".7"/><stop offset="1" stop-color="#07050c" stop-opacity="0"/></radialGradient><rect width="1280" height="720" fill="url(#skXhaze)"/>
${xSnow(140, 0, 0, 1280, 720, 0.5, 3)}
<rect y="640" width="1280" height="80" fill="#0b0814"/><line x1="0" y1="640" x2="1280" y2="640" stroke="#c86bff" stroke-width="2" opacity=".6" filter="url(#skXgl)"/>
<rect x="${ax - 26}" y="${by}" width="52" height="46" fill="#2a1a10" stroke="#ffa53d" stroke-width="2" opacity=".8"/>
<path d="M${ax} ${ay} L${ax + hw} ${by} L${ax - hw} ${by} Z" fill="#0d1a14" stroke="#34e08a" stroke-width="5" stroke-linejoin="round" filter="url(#skXgl2)"/>
${boughs}${gar}${lights}${xStar(ax, ay - 8, 30, '#ffe2a8', '#ffa53d', '#ffa53d')}${flaskOrn(ax + 8, 400, 56, 24)}
</svg>
<div class="sk-xcap" data-f="xcap" style="left:40px;top:676px;width:520px;text-align:center;color:#a99bc4"></div>
<div class="sk-xpos" style="left:620px;top:36px;width:620px">${xHead('neon', '#ffa53d', '#a99bc4')}</div>
<div class="sk-xpos sk-art" style="left:620px;top:84px;width:250px;height:250px;box-shadow:0 0 0 2px #c86bff,0 0 24px rgba(200,107,255,.55)"><img data-art alt=""><span data-noart>NO ART</span></div>
<div class="sk-xpos sk-xfmt" style="left:900px;top:84px;width:340px"><div class="sk-xk" style="color:#33e6ff">FORMAT</div><div class="sk-xbig" data-f="codec" style="color:#f4dcff;text-shadow:0 0 14px #c86bff"></div><div data-f="fmt1"></div><div data-f="fmt2"></div><div data-f="fmt3" style="color:#a99bc4"></div></div>
<div class="sk-xpos sk-xinfo" style="left:620px;top:360px;width:620px">
<div class="sk-xtitle" data-sizes="64,2 54,2 46,2 40,3" style="font-family:'Big Shoulders Display',sans-serif;font-weight:800;text-transform:uppercase;color:#f4dcff;text-shadow:0 0 3px #fff,0 0 12px #c86bff,0 0 24px #e535c8"></div>
<div class="sk-xartist" data-f="artist" style="color:#f3eefe"></div><div class="sk-xalbum" data-f="album" style="color:#a99bc4"></div>
<div class="sk-xbar" style="background:#241238;margin-top:16px"><i data-fill style="background:linear-gradient(90deg,#33e6ff,#e535c8);box-shadow:0 0 10px #33e6ff"></i></div>
<div class="sk-xtimes" style="color:#a99bc4"><span data-f="pos"></span><span data-f="dur"></span></div>
<div class="sk-xlamps">${xLamps(XT.neon)}</div>
</div></div>`;
  }

  function xSpec() {
    const cx = 290, top = 126, rh = 22;
    let rows = '';
    for (let i = 0; i < N; i++) { // the top branch is band 20 (treble), the bottom one band 1 (bass)
      const band = N - 1 - i, base = 22 + i * 10.8, y = top + i * rh;
      rows += `<rect x="${(cx - base).toFixed(1)}" y="${y}" width="${(base * 2).toFixed(1)}" height="${rh - 5}" rx="3" fill="#0b2016"/>` +
        `<g class="sk-xbr" data-xbar="${band}" style="transform-origin:${cx}px ${y}px"><rect x="${(cx - base).toFixed(1)}" y="${y}" width="${(base * 2).toFixed(1)}" height="${rh - 5}" rx="3" fill="hsl(${140 - i * 1.5},70%,${38 + (N - i) * 0.6}%)"/><rect x="${(cx - base).toFixed(1)}" y="${y}" width="${(base * 2).toFixed(1)}" height="4" rx="2" fill="#bfffd6" opacity=".45"/></g>`;
      if (i % 3 === 1) { const sx = (i % 2 ? 1 : -1) * base * 0.38; rows += `<circle cx="${(cx + sx).toFixed(1)}" cy="${y + (rh - 5) / 2}" r="5" fill="${['#ff4a5a', '#ffd25a', '#5ad2ff'][i % 3]}" stroke="#fff" stroke-opacity=".5"/>`; }
    }
    const yb = top + N * rh;
    return `<div class="sk-board sk-xmas sk-xspec">
<svg class="sk-xsvg" width="1280" height="720" aria-hidden="true">${XDEFS}
<linearGradient id="skXmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9edf2"/><stop offset=".5" stop-color="#b9c0ca"/><stop offset="1" stop-color="#d8dde4"/></linearGradient>
<rect width="1280" height="720" fill="#14181f"/>${xSnow(90, 0, 0, 1280, 720, 0.35, 5)}
<rect x="30" y="30" width="1220" height="660" rx="12" fill="url(#skXmet)" stroke="#6b7480" stroke-width="2"/>
${rep(80, i => `<line x1="30" x2="1250" y1="${36 + i * 8}" y2="${36 + i * 8}" stroke="#fff" stroke-opacity=".12"/>`)}
<rect x="56" y="70" width="468" height="596" rx="8" fill="#050a08" stroke="#3a4450" stroke-width="2"/>
${rows}<rect x="${cx - 22}" y="${yb}" width="44" height="34" fill="#4a2c18"/>
${xStar(cx, top - 20, 24, '#ffe27a', '', '#ffe27a')}${flaskOrn(cx + 4, top + N * rh * 0.52, 40, 16)}
<rect x="548" y="70" width="676" height="300" rx="8" fill="#050a08" stroke="#3a4450" stroke-width="2"/>
<rect x="548" y="390" width="676" height="276" rx="8" fill="#0a0d10" stroke="#3a4450" stroke-width="2"/>
</svg>
<div class="sk-xcap" data-f="xcap" style="left:56px;top:640px;width:468px;text-align:center;color:#5f8a70"></div>
<div class="sk-xpos" style="left:56px;top:40px;width:1168px">${xHead('spec', '#2a313a', '#3a434d')}</div>
<div class="sk-xpos sk-art" style="left:570px;top:92px;width:170px;height:170px"><img data-art alt=""><span data-noart>NO ART</span></div>
<div class="sk-xpos sk-xread" style="left:764px;top:88px;width:440px">
<div class="sk-time"><span data-f="glyph"></span><span class="sk-big" data-f="pos"></span></div>
<div class="sk-dim" data-f="of"></div>
<div class="sk-boxes" data-f="boxes"></div>
</div>
<div class="sk-xpos sk-xread" style="left:570px;top:280px;width:634px"><div class="sk-track"><span class="sk-t1" data-f="title"></span><span class="sk-t2" data-f="artistAlbum"></span></div></div>
<div class="sk-xpos" style="left:570px;top:414px;width:634px">
<div class="sk-xbar" style="background:#1a2228;height:8px"><i data-fill style="background:#5aff8a"></i></div>
<div class="sk-xtimes" style="color:#7aa88a"><span data-f="pos"></span><span data-f="dur"></span></div>
<div class="sk-xlamps">${xLamps(XT.spec)}</div>
<div class="sk-xlamps" style="margin-top:10px">${pill('eq', 'EQ', XT.spec)}${pill('dsp', 'DSP', XT.spec)}${pill('mqa', 'MQA', XT.spec)}${pill('rg', 'RG', XT.spec)}</div>
<div class="sk-xk" style="color:#6b7480;margin-top:16px">LEVEL</div>
${['l', 'r'].map(sd => `<div class="sk-xlvl"><span>${sd.toUpperCase()}</span><div><i data-vu="${sd}"></i></div></div>`).join('')}
</div></div>`;
  }

  function xFire() {
    const tx = 250, ty = 150, th = 380, tw = 175;
    let tree = '', orns = '';
    for (let i = 0; i < 4; i++) { const y0 = ty + i * th * 0.22, y1 = y0 + th * 0.36, w = tw * (0.35 + i * 0.22); tree += `<path d="M${tx} ${y0.toFixed(1)} L${(tx + w).toFixed(1)} ${y1.toFixed(1)} L${(tx - w).toFixed(1)} ${y1.toFixed(1)} Z" fill="#1f5a32" stroke="#2f7a46" stroke-width="2"/>`; }
    let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const oc = ['#e0283a', '#f1c24a', '#e0283a', '#f4efe0'];
    for (let i = 0; i < 16; i++) {
      const t = 0.18 + rnd() * 0.78, y = ty + t * th * 0.95, w = tw * (0.3 + t * 0.95) * 0.8, x = tx + (rnd() * 2 - 1) * w;
      orns += `<g class="sk-xl" data-xl="${Math.round(i * (N - 1) / 15)}" style="transform-origin:${x.toFixed(1)}px ${y.toFixed(1)}px"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="24" fill="${halo(oc[i % 4])}" opacity=".7"/></g><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="8" fill="${oc[i % 4]}" stroke="#fff" stroke-opacity=".25"/>`;
    }
    return `<div class="sk-board sk-xmas sk-xfire">
<svg class="sk-xsvg" width="1280" height="720" aria-hidden="true">${XDEFS}
<radialGradient id="skXfg" cx=".3" cy=".9" r=".9"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".35"/><stop offset="1" stop-color="#1a0806" stop-opacity="0"/></radialGradient>
<linearGradient id="skXface" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a1620"/><stop offset="1" stop-color="#4a0a12"/></linearGradient>
<rect width="1280" height="720" fill="#120606"/><rect width="1280" height="720" fill="url(#skXfg)"/>
<rect x="30" y="30" width="1220" height="660" rx="16" fill="url(#skXface)" stroke="#d6a84a" stroke-width="4"/>
<rect x="42" y="42" width="1196" height="636" rx="12" fill="none" stroke="#f1c24a" stroke-opacity=".35"/>
<rect x="60" y="84" width="380" height="580" rx="10" fill="#07130c" stroke="#d6a84a" stroke-width="3"/>
${xSnow(60, 64, 88, 372, 572, 0.6, 9)}
${tree}<rect x="${tx - 18}" y="${(ty + th * 0.94).toFixed(1)}" width="36" height="40" fill="#5a3418"/>${orns}
${xStar(tx, ty - 10, 22, '#ffd27a', '', '#ffd27a')}${flaskOrn(tx - 6, ty + th * 0.56, 42, 14)}
</svg>
<div class="sk-xcap" data-f="xcap" style="left:60px;top:636px;width:380px;text-align:center;color:#d6a84a"></div>
<div class="sk-xpos" style="left:60px;top:50px;width:1160px">${xHead('fire', '#f1c24a', '#f1c24acc')}</div>
<div class="sk-xpos sk-art" style="left:472px;top:84px;width:180px;height:180px;box-shadow:0 0 0 3px #d6a84a"><img data-art alt=""><span data-noart>NO ART</span></div>
<div class="sk-xpos sk-xinfo" style="left:680px;top:84px;width:540px;color:#f6ead0">
<div class="sk-xk" style="color:#f1c24a">NOW PLAYING</div>
<div class="sk-xtitle" data-sizes="46,2 40,2 34,2" style="font-family:'Playfair Display',serif;font-weight:700;color:#fff4dc;line-height:1.1"></div>
<div class="sk-xartist" data-f="artist"></div><div class="sk-xalbum" data-f="album" style="color:#e8c9a0"></div>
<div class="sk-xfmtl" data-f="fmtline" style="color:#f1c24a"></div><div class="sk-xfmtl" data-f="fmt3" style="color:#e8c9a0;margin-top:2px"></div>
</div>
<div class="sk-xpos" style="left:472px;top:336px;width:748px">
<div class="sk-xtimes" style="color:#e8c9a0;margin:0 0 6px"><span data-f="pos"></span><span data-f="dur"></span></div>
<div class="sk-xbar" style="background:#2a0a10;box-shadow:0 0 0 1px #d6a84a;height:8px"><i data-fill style="background:linear-gradient(90deg,#f1c24a,#ffe9a8)"></i></div>
<div class="sk-xlamps" style="margin-top:16px">${xLamps(XT.fire)}</div>
</div>
<div class="sk-xpos sk-xvus" style="left:472px;top:450px;width:748px">${vuSvg('l')}${vuSvg('r')}</div>
</div>`;
  }

  const GLOBE = { x: 330, y: 310, r: 230 };
  function xGlobe() {
    const { x: gx, y: gy, r: gr } = GLOBE;
    let tree = '', lights = '';
    for (let i = 0; i < 4; i++) { const y0 = gy - 150 + i * 52, y1 = y0 + 90, w = 40 + i * 34; tree += `<path d="M${gx} ${y0} L${gx + w} ${y1} L${gx - w} ${y1} Z" fill="#163f2a"/>`; }
    const lc = ['#ffd25a', '#ff5a6a', '#5ad2ff', '#c86bff'];
    for (let k = 0; k < N; k++) { const t = (k + 0.5) / N, y = gy - 120 + t * 200, w = (20 + t * 130) * 0.85; lights += xLight(gx + Math.sin(k * 2.1) * w, y, lc[k % 4], N - 1 - k, 9); }
    let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const flakes = rep(120, () => { const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * gr * 0.92; return `<circle cx="${(gx + Math.cos(a) * r).toFixed(1)}" cy="${(gy + Math.sin(a) * r).toFixed(1)}" r="${(rnd() * 2.4 + 0.8).toFixed(1)}" fill="#fff" opacity="${(rnd() * 0.6 + 0.3).toFixed(2)}"/>`; });
    return `<div class="sk-board sk-xmas sk-xglobe">
<svg class="sk-xsvg" width="1280" height="720" aria-hidden="true">${XDEFS}
<linearGradient id="skXsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#060a1c"/><stop offset="1" stop-color="#1b1446"/></linearGradient>
<radialGradient id="skXglass" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#2a3a7a" stop-opacity=".55"/><stop offset="1" stop-color="#0a0f2a" stop-opacity=".85"/></radialGradient>
<clipPath id="skXgc"><circle cx="${gx}" cy="${gy}" r="${gr}"/></clipPath>
<rect width="1280" height="720" fill="url(#skXsky)"/>${xSnow(120, 0, 0, 1280, 720, 0.45, 13)}
<circle cx="${gx}" cy="${gy}" r="${gr + 30}" fill="#5ad2ff" opacity=".12" filter="url(#skXsoft)"/>
<circle cx="${gx}" cy="${gy}" r="${gr}" fill="url(#skXglass)"/>
<g clip-path="url(#skXgc)"><ellipse cx="${gx}" cy="${gy + 170}" rx="200" ry="60" fill="#e8f0ff"/>${tree}<rect x="${gx - 14}" y="${gy + 46}" width="28" height="22" fill="#4a2c18"/>${lights}<g data-xswirl>${flakes}</g></g>
${xStar(gx, gy - 158, 18, '#ffe27a', '', '#ffe27a')}${flaskOrn(gx + 6, gy - 10, 36, 12)}
<circle cx="${gx}" cy="${gy}" r="${gr}" fill="none" stroke="#bfe6ff" stroke-opacity=".55" stroke-width="3"/>
<path d="M${gx - 150} ${gy - 150} A ${gr - 25} ${gr - 25} 0 0 1 ${gx - 30} ${gy - gr + 28}" stroke="#fff" stroke-opacity=".35" stroke-width="10" fill="none" stroke-linecap="round"/>
<path d="M${gx - 190} ${gy + gr - 40} L${gx + 190} ${gy + gr - 40} L${gx + 225} ${gy + gr + 70} L${gx - 225} ${gy + gr + 70} Z" fill="#3a1a5a" stroke="#c86bff" stroke-width="2"/>
<rect x="${gx - 170}" y="${gy + gr - 8}" width="340" height="44" rx="4" fill="#0a0612" stroke="#7b2ff0"/>
</svg>
<div class="sk-xpos sk-xbase" data-f="rateNow" style="left:${gx - 170}px;top:${gy + gr - 8}px;width:340px"></div>
<div class="sk-xcap" data-f="xcap" style="left:${gx - 225}px;top:${gy + gr + 46}px;width:450px;text-align:center;color:#a99bc4"></div>
<div class="sk-xpos" style="left:640px;top:44px;width:600px">${xHead('globe', '#5ad2ff', '#a9b4d8')}</div>
<div class="sk-xpos sk-art" style="left:640px;top:92px;width:230px;height:230px;box-shadow:0 0 0 2px rgba(191,230,255,.5)"><img data-art alt=""><span data-noart>NO ART</span></div>
<div class="sk-xpos sk-xfmt" style="left:896px;top:92px;width:344px;color:#dfe8ff"><div class="sk-xk" style="color:#5ad2ff">FORMAT</div><div class="sk-xbig" data-f="codec" style="color:#f3f6ff;text-shadow:0 0 14px #5ad2ff"></div><div data-f="fmt1"></div><div data-f="fmt2"></div><div data-f="fmt3" style="color:#a9b4d8"></div></div>
<div class="sk-xpos sk-xinfo" style="left:640px;top:346px;width:600px">
<div class="sk-xtitle" data-sizes="58,2 50,2 42,2 36,3" style="font-family:'Big Shoulders Display',sans-serif;font-weight:800;color:#f3f6ff;text-shadow:0 0 14px #5ad2ff"></div>
<div class="sk-xartist" data-f="artist" style="color:#dfe8ff"></div><div class="sk-xalbum" data-f="album" style="color:#a9b4d8"></div>
<div class="sk-xbar" style="background:#1b2350;margin-top:16px"><i data-fill style="background:linear-gradient(90deg,#5ad2ff,#c86bff)"></i></div>
<div class="sk-xtimes" style="color:#a9b4d8"><span data-f="pos"></span><span data-f="dur"></span></div>
<div class="sk-xlamps">${xLamps(XT.globe)}</div>
</div></div>`;
  }
  const XBUILD = { neon: xNeon, spec: xSpec, fire: xFire, globe: xGlobe };

  const BUILD = { chrome: () => classic('chrome'), neon: () => classic('neon'), gold, sprawl, xmas: sub => XBUILD[sub]() };

  // ---------- state ----------
  let key = 'standard', sub = '', root = null, refs = null, artSrc = null, scale = 0, lastMin = -1;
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
      xl: q('[data-xl]'), xbar: q('[data-xbar]'), xstar: q('[data-xstar]'), xswirl: q('[data-xswirl]')[0] || null, swirl: 0, tPrev: 0,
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
    const tree = next === 'xmas' ? (XTREES[cfg && cfg.display && cfg.display.xmasTree] ? cfg.display.xmasTree : 'neon') : '';
    const st = $('stage');
    if (next === key && tree === sub && (next === 'standard' || root)) return;
    key = next; sub = tree;
    if (root) { root.remove(); root = null; refs = null; }
    st.classList.toggle('skinned', key !== 'standard');
    st.dataset.skin = key;
    if (window.T8M && T8M.setFeed) T8M.setFeed(key !== 'standard');
    if (key === 'standard') return;
    root = document.createElement('div');
    root.className = 'skin';
    root.id = 'skin';
    root.innerHTML = BUILD[key](sub);
    st.insertBefore(root, $('idle'));
    artSrc = null; scale = 0; lastMin = -1;
    collect(); fit();
  }

  // ZRL Sprawl's neon title: as big as it can be in up to two lines (three once it is small), then cut with …
  // (Christmas titles do the same with their own sizes, from data-sizes "px,lines px,lines ...")
  function fitTitle(title) {
    const el = root.querySelector('.sk-ztitle, .sk-xtitle');
    if (!el || el.dataset.fit === title) return;
    el.dataset.fit = title;
    const steps = el.dataset.sizes ? el.dataset.sizes.split(' ').map(x => x.split(',').map(Number)) : [[64, 2], [54, 2], [46, 3], [40, 3]];
    const lh = parseFloat(getComputedStyle(el).lineHeight) / parseFloat(getComputedStyle(el).fontSize) || 1;
    const fits = (px, lines) => { el.style.fontSize = px + 'px'; return el.scrollHeight < px * lh * (lines + 0.5); };
    el.textContent = title;
    for (const [px, lines] of steps) if (fits(px, lines)) return;
    const [lpx, llines] = steps[steps.length - 1];
    let n = title.length;
    while (n > 1 && !fits(lpx, llines)) { n--; el.textContent = title.slice(0, n).trimEnd() + '…'; }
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
    if (!refs.rate && refs.f.rateNow) { const hz = S.track && S.state !== 'idle' ? f.rateHz : 0; setText('rateNow', hz ? [codec, rateTxt(hz)].join(' · ') : '—'); }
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
    if (key === 'xmas') xframe(lv, ok ? Math.max(0, Math.min(1, Math.max(L, Rr))) : 0, why);
  }
  // Christmas: lights and baubles brighten with their band, the branches of the Spectrum Tree grow with theirs,
  // the star glows with the peak level and the globe's snow swirls with it (and settles when the music stops)
  function xframe(lv, lvl, why) {
    setText('xcap', why || XCAP[sub]);
    for (const g of refs.xl) { const v = lv(+g.dataset.xl); g.style.opacity = (0.22 + 0.78 * v).toFixed(2); g.style.transform = `scale(${(0.45 + 0.75 * v).toFixed(3)})`; }
    for (const g of refs.xbar) g.style.transform = `scaleX(${(0.55 + 0.45 * lv(+g.dataset.xbar)).toFixed(3)})`;
    for (const c of refs.xstar) { c.style.opacity = (0.12 + 0.6 * lvl).toFixed(2); }
    if (refs.xswirl) {
      const now = performance.now(), dt = refs.tPrev ? Math.min(0.1, (now - refs.tPrev) / 1000) : 0;
      refs.tPrev = now; refs.swirl = (refs.swirl + dt * 70 * lvl) % 360;
      refs.xswirl.setAttribute('transform', `rotate(${refs.swirl.toFixed(2)} ${GLOBE.x} ${GLOBE.y})`);
    }
  }

  // a late web font changes the title's size: fit it again once fonts have loaded
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', () => {
    const el = root && root.querySelector('.sk-ztitle, .sk-xtitle');
    if (el && el.dataset.fit != null) { const t = el.dataset.fit; el.dataset.fit = '\u0000'; fitTitle(t); }
  });

  window.T8Skin = { SKINS, XTREES, use, render, frame, fit, active: () => key !== 'standard', key: () => key };
  addEventListener('resize', fit);
})();
