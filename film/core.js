/* Teras filem: pembantu, watak, dialog dan set Kampung Seri Embun. */
(function () {
  'use strict';
  var B = {};

  /* ---------- PRNG deterministik ---------- */
  B.rng = function (seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      var t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  };
  B.clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ============================================================
     WATAK
     ============================================================ */
  B.kid = function (cls, style, extra) {
    return '<div class="ch kid ' + cls + ' ' + (extra || '') + '" style="' + (style || '') + '">' +
      '<div class="k-leg l"><div class="k-pant"></div><div class="k-shin"></div><div class="k-shoe"></div></div>' +
      '<div class="k-leg r"><div class="k-pant"></div><div class="k-shin"></div><div class="k-shoe"></div></div>' +
      '<div class="k-arm l"><div class="k-sleeve"></div><div class="k-fore"></div><div class="k-hand"></div></div>' +
      '<div class="k-arm r"><div class="k-sleeve"></div><div class="k-fore"></div><div class="k-hand"></div></div>' +
      '<div class="k-torso"><div class="k-shirt"></div><div class="k-collar"></div><div class="k-zip"></div>' +
        '<div class="k-bag"></div><div class="k-poke"></div></div>' +
      '<div class="k-head">' +
        '<div class="k-tudung-back"></div>' +
        '<div class="k-ear l"></div><div class="k-ear r"></div>' +
        '<div class="k-hair"></div>' +
        '<div class="k-face">' +
          '<div class="k-cheek l"></div><div class="k-cheek r"></div>' +
          '<div class="k-eye l"><div class="k-pupil"><div class="k-shine"></div></div></div>' +
          '<div class="k-eye r"><div class="k-pupil"><div class="k-shine"></div></div></div>' +
          '<div class="k-brow l"></div><div class="k-brow r"></div>' +
          '<div class="k-nose"></div>' +
          '<div class="k-mouth"><div class="k-tongue"></div></div>' +
        '</div>' +
        '<div class="k-tudung-band"></div>' +
        '<div class="k-tudung-drape l"></div><div class="k-tudung-drape r"></div>' +
        '<div class="k-glasses"><div class="k-glass l"></div><div class="k-glass r"></div><div class="k-bridge"></div></div>' +
        '<div class="k-moustache"></div>' +
      '</div>' +
    '</div>';
  };

  B.kiko = function (style, extra) {
    return '<div class="ch kiko ' + (extra || '') + '" style="' + (style || '') + '">' +
      '<div class="kk-antenna"><div class="kk-bulb"></div></div>' +
      '<div class="kk-jet"></div>' +
      '<div class="kk-arms l"></div><div class="kk-arms r"></div>' +
      '<div class="kk-body">' +
        '<div class="kk-edge"></div>' +
        '<div class="kk-panel t"></div>' +
        '<div class="kk-visor">' +
          '<div class="kk-eye l"></div><div class="kk-eye r"></div>' +
          '<div class="kk-mouth"></div>' +
        '</div>' +
        '<div class="kk-bolt l"></div><div class="kk-bolt r"></div>' +
      '</div>' +
      '<div class="kk-scanner"><div class="kk-lens"></div></div>' +
    '</div>';
  };

  B.penjaga = function (style, extra) {
    return '<div class="ch penjaga ' + (extra || '') + '" style="' + (style || '') + '">' +
      '<div class="pg-leg l"><div class="pg-foot"></div></div>' +
      '<div class="pg-leg r"><div class="pg-foot"></div></div>' +
      '<div class="pg-arm l"><div class="pg-shoulder"></div><div class="pg-fore"></div></div>' +
      '<div class="pg-arm r"><div class="pg-shoulder"></div><div class="pg-fore"></div></div>' +
      '<div class="pg-body"><div class="pg-core"></div><div class="pg-plate"></div></div>' +
      '<div class="pg-head"><div class="pg-crest"></div>' +
        '<div class="pg-visor"><div class="pg-eye l"></div><div class="pg-eye r"></div></div>' +
        '<div class="pg-jaw"></div></div>' +
      '<div class="pg-emitter"></div>' +
    '</div>';
  };

  B.monkey = function (style, extra) {
    return '<div class="ch monkey ' + (extra || '') + '" style="' + (style || '') + '">' +
      '<div class="m-tail"></div>' +
      '<div class="m-leg l"></div><div class="m-leg r"></div>' +
      '<div class="m-body"><div class="m-belly"></div></div>' +
      '<div class="m-arm l"></div><div class="m-arm r"></div>' +
      '<div class="m-head"><div class="m-ear l"></div><div class="m-ear r"></div>' +
        '<div class="m-face"><div class="m-eye l"><div class="m-pupil"></div></div>' +
        '<div class="m-eye r"><div class="m-pupil"></div></div>' +
        '<div class="m-nose"></div><div class="m-mouth"></div></div></div>' +
      '<div class="m-crystal"></div>' +
    '</div>';
  };

  B.crystal = function (cls, style) {
    return '<div class="crystal ' + (cls || '') + '" style="' + (style || '') + '">' +
      '<div class="cr-glow"></div><div class="cr-gem"></div><div class="cr-shine"></div></div>';
  };

  /* ============================================================
     PENGGERAK / ANIMASI
     ============================================================ */
  /* B.say: gerakan mulut untuk dialog. root = pemilih akar (cth '.amir' atau gabungan '.amir .k-mouth, .sara .k-mouth') */
  B.say = function (tl, q, sel, t, dur) {
    var m = q(sel);
    var n = Math.max(3, Math.round(dur / 0.11));
    var step = dur / n;
    tl.to(m, { scaleY: 1, scaleX: 1, duration: 0.08, ease: 'sine.out' }, t);
    for (var i = 0; i < n; i++) {
      var open = (i % 2 === 0) ? (1.7 + (i % 3) * 0.28) : 0.5;
      tl.to(m, {
        scaleY: open, scaleX: (i % 2 === 0) ? 1.08 : 0.94,
        duration: step * 0.5, ease: 'sine.inOut'
      }, t + i * step);
    }
    tl.to(m, { scaleY: 1, scaleX: 1, duration: 0.14, ease: 'sine.out' }, t + dur);
  };

  /* B.look: gerak anak mata (atau mata digital KIKO / monyet) */
  B.look = function (tl, q, root, x, y, t, dur) {
    dur = dur || 0.35;
    var sel = root + ' .k-pupil, ' + root + ' .kk-eye, ' + root + ' .m-pupil';
    tl.to(q(sel), { x: x, y: y, duration: dur, ease: 'sine.out' }, t);
  };

  /* B.blink: kelip mata */
  B.blink = function (tl, q, root, t) {
    var sel = root + ' .k-eye, ' + root + ' .kk-eye';
    tl.to(q(sel), { scaleY: 0.1, duration: 0.07, ease: 'power2.in' }, t);
    tl.to(q(sel), { scaleY: 1, duration: 0.12, ease: 'power2.out' }, t + 0.08);
  };

  /* B.brows: angkat/turun kening (kids) atau mata KIKO membesar */
  B.brows = function (tl, q, root, up, t, amt) {
    var a = (amt === undefined) ? 7 : amt;
    tl.to(q(root + ' .k-brow'), { y: up ? -a : 0, duration: 0.25, ease: 'sine.out' }, t);
  };

  /* B.kikoMood: nyatakan mood KIKO melalui mata digital & warna */
  B.kikoMood = function (tl, q, mode, t, dur) {
    dur = dur || 0.3;
    var eye = q('.kiko .kk-eye');
    var mouth = q('.kiko .kk-mouth');
    if (mode === 'normal') {
      tl.to(eye, { backgroundColor: '#58e7ff', boxShadow: '0 0 12px #58e7ff, 0 0 26px rgba(88,231,255,.55)', scaleY: 1, scaleX: 1, rotation: 0, y: 0, duration: dur, ease: 'sine.out' }, t);
      tl.to(mouth, { backgroundColor: '#58e7ff', duration: dur }, t);
    } else if (mode === 'happy') {
      tl.to(eye, { backgroundColor: '#7dffd8', boxShadow: '0 0 14px #7dffd8, 0 0 28px rgba(125,255,216,.6)', scaleY: 0.55, scaleX: 1.2, y: -2, duration: dur, ease: 'back.out(2)' }, t);
      tl.to(mouth, { backgroundColor: '#7dffd8', duration: dur }, t);
    } else if (mode === 'alert') {
      tl.to(eye, { backgroundColor: '#ffcf4a', boxShadow: '0 0 14px #ffcf4a, 0 0 28px rgba(255,207,74,.6)', scaleY: 1.25, scaleX: 1.25, duration: dur, ease: 'back.out(2)' }, t);
      tl.to(mouth, { backgroundColor: '#ffcf4a', duration: dur }, t);
    } else if (mode === 'scan') {
      tl.to(eye, { backgroundColor: '#8ff7ff', boxShadow: '0 0 16px #8ff7ff, 0 0 32px rgba(143,247,255,.65)', scaleY: 0.8, scaleX: 1.3, duration: dur, ease: 'sine.out' }, t);
    } else if (mode === 'sad') {
      tl.to(q('.kiko .kk-eye.l'), { rotation: 16, scaleY: 0.85, backgroundColor: '#6ea8d8', duration: dur, ease: 'sine.out' }, t);
      tl.to(q('.kiko .kk-eye.r'), { rotation: -16, scaleY: 0.85, backgroundColor: '#6ea8d8', duration: dur, ease: 'sine.out' }, t);
    }
  };

  /* B.walk: kitaran kaki & tangan (root = '.amir') */
  B.walk = function (tl, q, root, t, dur, step) {
    step = step || 0.26;
    var n = Math.max(2, Math.floor(dur / step));
    for (var i = 0; i < n; i++) {
      var fwd = (i % 2 === 0);
      var tt = t + i * step;
      tl.to(q(root + ' .k-leg.l'), { rotation: fwd ? 26 : -20, duration: step * 0.5, ease: 'sine.inOut' }, tt);
      tl.to(q(root + ' .k-leg.r'), { rotation: fwd ? -20 : 26, duration: step * 0.5, ease: 'sine.inOut' }, tt);
      tl.to(q(root + ' .k-arm.l'), { rotation: fwd ? -24 : 18, duration: step * 0.5, ease: 'sine.inOut' }, tt);
      tl.to(q(root + ' .k-arm.r'), { rotation: fwd ? 18 : -24, duration: step * 0.5, ease: 'sine.inOut' }, tt);
    }
  };

  /* B.float: apungan lembut berulang (yoyo) */
  B.float = function (tl, q, sel, t, amp, dur, reps) {
    tl.to(q(sel), { y: amp, duration: dur, ease: 'sine.inOut', yoyo: true, repeat: reps, immediateRender: false }, t);
  };

  /* B.sad: wajah kecewa (mulut terbalik, kening tunduk) */
  B.sad = function (tl, q, root, on, t) {
    tl.to(q(root + ' .k-mouth'), { rotation: on ? 180 : 0, scaleY: on ? 0.7 : 1, duration: 0.3, ease: 'sine.out' }, t);
    tl.to(q(root + ' .k-brow.l'), { rotation: on ? -16 : 0, y: on ? 3 : 0, duration: 0.3, ease: 'sine.out' }, t);
    tl.to(q(root + ' .k-brow.r'), { rotation: on ? 16 : 0, y: on ? 3 : 0, duration: 0.3, ease: 'sine.out' }, t);
  };

  /* ============================================================
     PENGGANTI LATAR & SET
     ============================================================ */
  B.sky = function (theme) {
    return '<div class="sky ' + (theme || 'morning') + '">' +
      '<div class="sun"></div>' +
      '<div class="cloud c1"></div><div class="cloud c2"></div><div class="cloud c3"></div>' +
      '<div class="hill h1"></div><div class="hill h2"></div><div class="hill h3"></div>' +
    '</div>';
  };

  B.paddy = function (left, top, width, height, extra) {
    return '<div class="paddy" style="left:' + left + 'px;top:' + top + 'px;width:' + width + 'px;height:' + height + 'px;' + (extra || '') + '"></div>';
  };

  B.coconut = function (left, top, scale, flip) {
    var fr = '';
    for (var i = 0; i < 7; i++) { fr += '<div class="frond f' + i + '"></div>'; }
    var sc = 'left:' + left + 'px;top:' + top + 'px;';
    if (scale) { sc += 'transform:scale(' + scale + ') scaleX(' + (flip ? -1 : 1) + ');'; }
    return '<div class="coco" style="' + sc + '">' +
      '<div class="coco-trunk"></div>' +
      '<div class="coco-top"><div class="coco-nut l"></div><div class="coco-nut r"></div>' + fr + '</div>' +
    '</div>';
  };

  B.house = function (left, top, scale, v) {
    v = v || 0;
    var walls = ['#f3ddb8', '#ead4b2', '#f7e6c8'][v % 3];
    var roofs = ['#a8442e', '#8d3a29', '#6f4b30'][v % 3];
    return '<div class="house hv' + (v % 3) + '" style="left:' + left + 'px;top:' + top + 'px;transform:scale(' + scale + ');">' +
      '<div class="hs-stilt a"></div><div class="hs-stilt b"></div><div class="hs-stilt c"></div>' +
      '<div class="hs-under"></div>' +
      '<div class="hs-body" style="background:linear-gradient(180deg,' + walls + ',#d9bd96)">' +
        '<div class="hs-door"></div>' +
        '<div class="hs-win l"></div><div class="hs-win r"></div>' +
      '</div>' +
      '<div class="hs-gable" style="background:linear-gradient(180deg,' + walls + ',#cfb28b)"></div>' +
      '<div class="hs-roof" style="background:linear-gradient(180deg,' + roofs + ',#5c2a1c)"></div>' +
      '<div class="hs-horn l"></div><div class="hs-horn r"></div>' +
      '<div class="hs-steps"></div>' +
    '</div>';
  };

  /* Rumah kampung lengkap dengan sawah, pokok kelapa dan bukit (babak 1, 19, 20) */
  B.kampungWide = function () {
    var s = B.sky('morning');
    s += B.coconut(180, 300, 0.9, false) + B.coconut(1650, 260, 1.05, true) + B.coconut(1330, 360, 0.72, true) + B.coconut(60, 420, 0.7, false);
    s += B.paddy(-40, 690, 2000, 260);
    s += B.house(520, 350, 0.9, 0) + B.house(900, 400, 0.72, 1) + B.house(120, 430, 0.8, 2);
    s += '<div class="road road-far"></div>' +
      '<div class="paddy-front"></div>' +
      B.coconut(1780, 470, 0.95, true) +
      '<div class="grass-front"></div>';
    return '<div class="set kampung">' + s + '</div>';
  };

  /* Warung Mak Cik Timah */
  B.warungSet = function () {
    var jars = '';
    var jc = ['#ffd76a', '#ff9a5a', '#8fe28a', '#f7b2d9', '#bfe4ff'];
    for (var i = 0; i < 5; i++) {
      jars += '<div class="w-jar" style="left:' + (58 + i * 88) + 'px;background:linear-gradient(180deg,#fff8,transparent),' + jc[i] + '"></div>';
    }
    var packets = '';
    for (var p = 0; p < 6; p++) {
      packets += '<div class="w-nasi" style="left:' + (330 + (p % 3) * 44) + 'px;top:' + (12 + Math.floor(p / 3) * 22) + 'px;transform:rotate(' + ((p % 3) * 8 - 8) + 'deg)"></div>';
    }
    return '<div class="warung">' +
      '<div class="w-roof"></div>' +
      '<div class="w-valance"></div>' +
      '<div class="w-sign"><span>WARUNG MAK CIK TIMAH</span></div>' +
      '<div class="w-post l"></div><div class="w-post r"></div>' +
      '<div class="w-back"></div>' +
      '<div class="w-shelf">' + jars + '</div>' +
      '<div class="w-menu m1"></div><div class="w-menu m2"></div>' +
      B.kid('makcik', 'left:360px;top:150px;transform:scale(1.12);z-index:3') +
      '<div class="w-counter">' +
        '<div class="w-counter-top"></div>' +
        '<div class="w-slats"></div>' +
        '<div class="w-pot"></div>' +
        '<div class="w-tray">' + packets + '</div>' +
        '<div class="w-kettle"></div>' +
        '<div class="w-plates"></div>' +
      '</div>' +
      '<div class="w-lamp"></div>' +
      '<div class="w-basket"></div>' +
    '</div>';
  };

  /* Meja makan warung + pinggan & makanan */
  B.warungTable = function (left, top, scale, food) {
    food = food || 'rice';
    var items = '';
    if (food === 'rice') {
      items += '<div class="plate p1"><div class="nasi"></div><div class="sambal"></div><div class="telur"></div></div>' +
        '<div class="plate p2"><div class="nasi"></div><div class="sambal"></div><div class="telur"></div></div>' +
        '<div class="plate p3"><div class="nasi"></div><div class="sambal"></div><div class="telur"></div></div>' +
        '<div class="cup c1"></div><div class="cup c2"></div>';
    } else {
      items += '<div class="plate p1"><div class="roti"></div><div class="kuah"></div></div>' +
        '<div class="plate p2"><div class="roti"></div><div class="kuah"></div></div>' +
        '<div class="plate p3"><div class="roti"></div><div class="kuah"></div></div>' +
        '<div class="cup c1"></div><div class="cup c2"></div>';
    }
    return '<div class="wtable" style="left:' + left + 'px;top:' + top + 'px;transform:scale(' + (scale || 1) + ');">' +
      '<div class="wt-top"></div>' + items +
      '<div class="wt-leg l"></div><div class="wt-leg r"></div>' +
      '<div class="wt-bench l"></div><div class="wt-bench r"></div>' +
    '</div>';
  };

  /* Bengkel Tok Rahim (luar: papan tanda; dalam: babak 5 & 6) */
  B.workshopSet = function () {
    var jars = '';
    for (var i = 0; i < 6; i++) {
      jars += '<div class="wk-jar" style="left:' + (16 + i * 56) + 'px;background:linear-gradient(180deg,#fff6,transparent),' + ['#ffcf6a', '#9be0ff', '#ff9c7a', '#b7f2a2', '#e2b8ff', '#ffe08a'][i] + '"></div>';
    }
    var tools = '';
    var tcol = ['#c9d4e2', '#e0b07a', '#d7dde8'];
    for (var k = 0; k < 4; k++) {
      tools += '<div class="wk-tool t' + k + '" style="left:' + (36 + k * 84) + 'px;background:linear-gradient(180deg,' + tcol[k % 3] + ',#7d8899)"></div>';
    }
    return '<div class="wk-set">' +
      '<div class="wk-wall"></div>' +
      '<div class="wk-floor"></div>' +
      '<div class="wk-beam"></div>' +
      '<div class="wk-window"><div class="wk-sky"></div><div class="wk-cross v"></div><div class="wk-cross h"></div></div>' +
      '<div class="wk-curtain l"></div><div class="wk-curtain r"></div>' +
      '<div class="wk-shelf s1"></div><div class="wk-shelf s2"></div>' +
      '<div class="wk-jarsrow">' + jars + '</div>' +
      '<div class="wk-peg"><div class="wk-peg-tools">' + tools + '</div></div>' +
      '<div class="wk-lamp"><div class="wk-lamp-cord"></div><div class="wk-lamp-shade"></div><div class="wk-lamp-glow"></div></div>' +
      '<div class="wk-bench"><div class="wk-bench-top"></div><div class="wk-bench-leg l"></div><div class="wk-bench-leg r"></div></div>' +
      '<div class="wk-radio"><div class="wk-radio-grill"></div><div class="wk-radio-dial"></div><div class="wk-radio-knob k1"></div><div class="wk-radio-knob k2"></div><div class="wk-radio-ant"></div></div>' +
      '<div class="wk-vice"></div>' +
      '<div class="wk-crate"><div class="wk-crate-line"></div></div>' +
      '<div class="wk-barrel"></div>' +
      '<div class="wk-cupboard"><div class="wk-cup-door l"></div><div class="wk-cup-door r"></div><div class="wk-cup-knob l"></div><div class="wk-cup-knob r"></div><div class="wk-cup-top"></div></div>' +
      '<div class="wk-lever"><div class="wk-lever-base"></div><div class="wk-lever-arm"></div><div class="wk-lever-knob"></div><div class="wk-lever-glow"></div></div>' +
      '<div class="wk-door"><div class="wk-door-panel t"></div><div class="wk-door-panel b"></div><div class="wk-door-knob"></div><div class="wk-door-bolt"></div></div>' +
      '<div class="wk-sign"><span>BENGKEL TOK RAHIM</span></div>' +
    '</div>';
  };

  /* Makmal bawah tanah */
  B.labSet = function () {
    var r = B.rng(77), dots = '';
    for (var i = 0; i < 16; i++) {
      dots += '<div class="lab-dot" style="left:' + Math.round(60 + r() * 1800) + 'px;top:' + Math.round(60 + r() * 660) + 'px;opacity:' + (0.25 + r() * 0.5).toFixed(2) + '"></div>';
    }
    return '<div class="lab-set">' +
      '<div class="lab-wall"></div>' +
      '<div class="lab-band"></div>' +
      '<div class="lab-panel p1"></div><div class="lab-panel p2"></div><div class="lab-panel p3"></div><div class="lab-panel p4"></div>' +
      '<div class="lab-floor"></div><div class="lab-floor-grid"></div><div class="lab-floor-glow"></div>' +
      '<div class="lab-pipes"><div class="lp p1"></div><div class="lp p2"></div><div class="lp p3"></div></div>' +
      '<div class="lab-shelf"><div class="lab-jar j1"></div><div class="lab-jar j2"></div><div class="lab-jar j3"></div><div class="lab-jar j4"></div><div class="lab-drone"></div></div>' +
      '<div class="lab-rack"><div class="rk-light l1"></div><div class="rk-light l2"></div><div class="rk-light l3"></div><div class="rk-light l4"></div><div class="rk-light l5"></div><div class="rk-light l6"></div></div>' +
      '<div class="lab-desk"><div class="ld-top"></div><div class="ld-leg l"></div><div class="ld-leg r"></div></div>' +
      '<div class="lab-screen s1"><div class="ls-bar b1"></div><div class="ls-bar b2"></div><div class="ls-bar b3"></div><div class="ls-line"></div></div>' +
      '<div class="lab-screen s2"><div class="ls-ring"></div><div class="ls-ring r2"></div></div>' +
      '<div class="lab-screen s3"><div class="ls-wave w1"></div><div class="ls-wave w2"></div></div>' +
      '<div class="lab-keyboard"></div><div class="lab-mug"></div>' +
      '<div class="lab-holo"><div class="lh-beam"></div><div class="lh-ring"></div><div class="lh-dots"></div></div>' +
      '<div class="lab-ceil l"></div><div class="lab-ceil r"></div>' +
      dots +
      '<div class="lab-sign">MAKMAL RAHSIA • TOK RAHIM</div>' +
    '</div>';
  };

  B.machine = function (style) {
    return '<div class="machine" style="' + (style || '') + '">' +
      '<div class="m-beam"></div>' +
      '<div class="m-top"></div>' +
      '<div class="m-arc l"></div><div class="m-arc r"></div>' +
      '<div class="m-pillar l"></div><div class="m-pillar r"></div>' +
      '<div class="m-chamber"><div class="m-glass"></div><div class="m-ring r1"></div><div class="m-ring r2"></div>' +
        '<div class="m-socket"><div class="m-socket-glow"></div></div></div>' +
      '<div class="m-arm l"></div><div class="m-arm r"></div>' +
      '<div class="m-gauge l"><div class="m-needle"></div></div><div class="m-gauge r"><div class="m-needle"></div></div>' +
      '<div class="m-base"><div class="m-base-strip"></div><div class="m-vent l"></div><div class="m-vent r"></div></div>' +
      '<div class="m-warn l"></div><div class="m-warn r"></div>' +
    '</div>';
  };

  /* Dusun durian */
  B.durian = function (left, top, scale, extra) {
    return '<div class="durian ' + (extra || '') + '" style="left:' + left + 'px;top:' + top + 'px;transform:scale(' + scale + ');">' +
      '<div class="du-body"><div class="du-spike s1"></div><div class="du-spike s2"></div><div class="du-spike s3"></div>' +
      '<div class="du-spike s4"></div><div class="du-spike s5"></div><div class="du-hi"></div></div>' +
      '<div class="du-stem"></div>' +
    '</div>';
  };

  B.durianTree = function (left, top, scale, seed, withFruit) {
    var r = B.rng(seed || 5);
    var blobs = '';
    var pos = [[0, 20, 250, 190], [140, 0, 230, 180], [-110, 60, 210, 170], [70, 110, 250, 170], [210, 80, 180, 150]];
    for (var i = 0; i < pos.length; i++) {
      var shade = ['#8fd670', '#7fcc6a', '#9ade78', '#74c464', '#a2e07e'][i % 5];
      blobs += '<div class="dt-blob" style="left:' + pos[i][0] + 'px;top:' + pos[i][1] + 'px;width:' + pos[i][2] + 'px;height:' + pos[i][3] + 'px;background:radial-gradient(circle at 36% 26%,' + shade + ' 0%,#4f9e4a 48%,#2c6e34 100%)"></div>';
    }
    var fruit = '';
    if (withFruit) {
      var fp = [[60, 260, 0.48], [200, 240, 0.55], [150, 330, 0.5], [300, 310, 0.42], [-10, 340, 0.44], [110, 400, 0.46]];
      for (var k = 0; k < fp.length; k++) {
        fruit += B.durian(fp[k][0], fp[k][1], fp[k][2]);
      }
    }
    return '<div class="dtree" style="left:' + left + 'px;top:' + top + 'px;transform:scale(' + scale + ');">' +
      '<div class="dt-trunk"></div><div class="dt-branch l"></div><div class="dt-branch r"></div>' +
      blobs + fruit +
    '</div>';
  };

  B.orchardSet = function (extraTrees) {
    var s = B.sky('morning');
    s += '<div class="or-hill"></div>' +
      '<div class="or-ground"></div>' +
      '<div class="or-path"></div>' +
      '<div class="bush" style="left:80px;top:760px;transform:scale(1.1)"></div>' +
      '<div class="bush" style="left:1640px;top:770px;transform:scale(1.25)"></div>' +
      '<div class="bush" style="left:1030px;top:730px;transform:scale(0.8)"></div>' +
      B.durianTree(120, 210, 1.0, 11, true) +
      B.durianTree(1380, 190, 1.05, 12, true) +
      B.durianTree(760, 280, 0.7, 13, true);
    if (extraTrees) { s += extraTrees; }
    return '<div class="set orchard">' + s + '</div>';
  };

  /* Jambatan gantung */
  B.bridgeSet = function () {
    var planks = '';
    var n = 16;
    for (var i = 0; i < n; i++) {
      var px = 500 + i * 58;
      var sag = Math.sin(Math.PI * (i + 0.5) / n);
      var py = 728 + sag * 28;
      planks += '<div class="br-plank" style="left:' + px + 'px;top:' + py.toFixed(1) + 'px;transform:rotate(' + ((i - 7.5) * -0.9).toFixed(2) + 'deg)"></div>';
    }
    var s = B.sky('day');
    s += '<div class="br-mtn l"></div><div class="br-mtn r"></div>' +
      '<div class="br-river"><div class="br-wave w1"></div><div class="br-wave w2"></div><div class="br-shine"></div></div>' +
      '<div class="cliff l"></div><div class="cliff r"></div>' +
      '<div class="br-sag"></div>' +
      '<div class="deck">' +
        '<div class="br-rope top"></div><div class="br-rope mid"></div>' + planks +
        '<div class="br-hang h1"></div><div class="br-hang h2"></div><div class="br-hang h3"></div><div class="br-hang h4"></div><div class="br-hang h5"></div><div class="br-hang h6"></div>' +
      '</div>' +
      '<div class="br-post l"><div class="br-post-cap"></div></div><div class="br-post r"><div class="br-post-cap"></div></div>' +
      '<div class="br-trees"><div class="bt t1"></div><div class="bt t2"></div></div>';
    return '<div class="set bridge">' + s + '</div>';
  };

  B.crysCluster = function (left, top, scale, color, seed) {
    var r = B.rng(seed || 3);
    var inner = '';
    for (var i = 0; i < 4; i++) {
      var h = 50 + Math.round(r() * 70);
      var w = 26 + Math.round(r() * 22);
      inner += '<div class="cr-shard" style="left:' + (i * 30) + 'px;top:' + (80 - h) + 'px;width:' + w + 'px;height:' + h + 'px;transform:rotate(' + (-18 + i * 12) + 'deg);background:linear-gradient(160deg,#ffffff 0%,' + color + ' 32%,' + color + ' 76%,rgba(0,0,0,.35) 100%)"></div>';
    }
    return '<div class="cryscl" style="left:' + left + 'px;top:' + top + 'px;transform:scale(' + scale + ');--cg:' + color + '">' +
      '<div class="cryscl-glow" style="background:radial-gradient(circle at 50% 60%,' + color + ' 0%,transparent 68%)"></div>' +
      inner + '</div>';
  };

  B.caveSet = function () {
    var r = B.rng(99), stals = '';
    var sx = [40, 210, 420, 640, 860, 1100, 1320, 1560, 1760, 1880];
    for (var i = 0; i < sx.length; i++) {
      var h = 120 + Math.round(r() * 200);
      var w = 60 + Math.round(r() * 70);
      stals += '<div class="stal" style="left:' + sx[i] + 'px;top:0;width:' + w + 'px;height:' + h + 'px;transform:rotate(' + ((r() - 0.5) * 10).toFixed(1) + 'deg)"></div>';
    }
    return '<div class="cave-set">' +
      '<div class="cave-bg"></div>' +
      '<div class="cave-wall l"></div><div class="cave-wall r"></div><div class="cave-wall t"></div>' +
      stals +
      '<div class="cave-beam b1"></div><div class="cave-beam b2"></div><div class="cave-beam b3"></div>' +
      '<div class="cave-floor"></div><div class="cave-path"></div>' +
      B.crysCluster(110, 640, 1.25, '#5ff3ff', 1) +
      B.crysCluster(430, 700, 0.85, '#ff7fd9', 2) +
      B.crysCluster(640, 610, 1.05, '#ffd86a', 3) +
      B.crysCluster(1010, 690, 0.8, '#9d8cff', 4) +
      B.crysCluster(1780, 620, 1.2, '#5ff3ff', 5) +
      B.crysCluster(1580, 720, 0.7, '#ff7fd9', 6) +
      '<div class="cave-mist m1"></div><div class="cave-mist m2"></div>' +
      '<div class="cave-ped"><div class="cp-base"></div><div class="cp-col"></div><div class="cp-top"></div><div class="cp-glow"></div></div>' +
    '</div>';
  };

  /* Kenderaan elektrik mini ciptaan Tok Rahim */
  B.buggy = function (style) {
    return '<div class="buggy" style="' + (style || '') + '">' +
      '<div class="bg-antenna"><div class="bg-flag"></div></div>' +
      '<div class="bg-rollbar"></div>' +
      '<div class="bg-body">' +
        '<div class="bg-hood"><div class="bg-stripe"></div></div>' +
        '<div class="bg-seat l"></div><div class="bg-seat r"></div>' +
        '<div class="bg-dash"></div>' +
        '<div class="bg-light l"></div><div class="bg-light r"></div>' +
        '<div class="bg-bumper"></div>' +
        '<div class="bg-logo">E-07</div>' +
      '</div>' +
      '<div class="bg-wheel l"><div class="bg-hub"></div></div>' +
      '<div class="bg-wheel r"><div class="bg-hub"></div></div>' +
      '<div class="bg-shadow"></div>' +
    '</div>';
  };

  /* Awan dialog/kesan kecil */
  B.holoPanel = function (cls, style, inner) {
    return '<div class="holo ' + (cls || '') + '" style="' + (style || '') + '"><div class="holo-in">' + (inner || '') + '</div></div>';
  };

  /* Basikal kanak-kanak */
  B.bike = function (style) {
    return '<div class="bike" style="' + (style || '') + '">' +
      '<div class="bk-wheel l"><div class="bk-hub"></div><div class="bk-spoke s1"></div><div class="bk-spoke s2"></div></div>' +
      '<div class="bk-wheel r"><div class="bk-hub"></div><div class="bk-spoke s1"></div><div class="bk-spoke s2"></div></div>' +
      '<div class="bk-frame"></div><div class="bk-frame b"></div><div class="bk-bar"></div>' +
      '<div class="bk-seat"></div><div class="bk-basket"></div><div class="bk-pedal"></div>' +
    '</div>';
  };

  /* Persekitaran warung penuh (babak 2, 19, 20) — sama dengan babak 1 shot C */
  B.warungEnv = function (trees) {
    var s = B.sky('morning');
    s += '<div class="abs" style="left:0;top:820px;width:1920px;height:260px;background:linear-gradient(180deg,#8fd05a 0%,#5aa83e 50%,#3f8a32 100%);box-shadow:inset 0 14px 0 rgba(255,255,240,.2);"></div>';
    s += '<div class="abs" style="left:860px;top:900px;width:1120px;height:110px;border-radius:50%;background:linear-gradient(180deg,#dcc298,#b89868);"></div>';
    s += B.tree(1650, 470, 1.15, false) + B.tree(1820, 560, 0.8, true);
    s += '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;">' + B.warungSet() +
      '<div class="abs" style="left:1470px;top:806px;width:420px;height:190px;border-radius:50%;background:radial-gradient(ellipse,rgba(40,60,20,.3),rgba(40,60,20,0) 70%);"></div>' +
      '</div>';
    s += '<div class="parked" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' +
      B.bike('left:40px;top:700px;transform:scale(.9);') +
      B.bike('left:190px;top:716px;transform:scale(.86);') +
      B.bike('left:330px;top:704px;transform:scale(.92);') +
      '</div>';
    s += trees || '';
    return s;
  };

  /* Pokok bulat mudah */
  B.tree = function (left, top, scale, flip) {
    var s = scale || 1;
    return '<div class="tree" style="left:' + left + 'px;top:' + top + 'px;transform:scale(' + (flip ? -s : s) + ',' + s + ');transform-origin:50% 100%;">' +
      '<div class="tr-trunk"></div><div class="tr-crown"></div><div class="tr-crown b"></div></div>';
  };

  window.__bm = B;
})();
