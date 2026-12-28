/* Teras filem: pembantu, watak Bobo & Piko, dialog, zarah deterministik. */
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

  /* ---------- Bobo ---------- */
  B.bobo = function (style, extraClass) {
    return '<div class="bobo ch ' + (extraClass || '') + '" style="' + style + '">' +
      '<div class="b-pack"></div>' +
      '<div class="b-body"></div>' +
      '<div class="b-pocket"></div>' +
      '<div class="b-strap l"></div><div class="b-strap r"></div>' +
      '<div class="b-hood"></div>' +
      '<div class="b-arm l"><div class="sleeve"></div><div class="paw"></div></div>' +
      '<div class="b-arm r"><div class="sleeve"></div><div class="paw"></div></div>' +
      '<div class="b-head">' +
        '<div class="b-ear l"></div><div class="b-ear r"></div>' +
        '<div class="b-face">' +
          '<div class="b-patch l"></div><div class="b-patch r"></div>' +
          '<div class="b-brow l"></div><div class="b-brow r"></div>' +
          '<div class="b-eye l"><div class="b-pupil"></div></div>' +
          '<div class="b-eye r"><div class="b-pupil"></div></div>' +
          '<div class="b-cheek l"></div><div class="b-cheek r"></div>' +
          '<div class="b-nose"></div>' +
          '<div class="b-mouth"><i></i></div>' +
        '</div>' +
      '</div>' +
      '<div class="b-leg l"></div><div class="b-leg r"></div>' +
      '<div class="b-shoe l"></div><div class="b-shoe r"></div>' +
    '</div>';
  };

  /* ---------- Piko ---------- */
  B.piko = function (style) {
    return '<div class="piko ch" style="' + style + '">' +
      '<div class="p-glow"></div><div class="p-jet"></div>' +
      '<div class="p-antenna"></div><div class="p-bulb"></div>' +
      '<div class="p-arm l"></div><div class="p-arm r"></div>' +
      '<div class="p-body">' +
        '<div class="p-spec"></div>' +
        '<div class="p-visor">' +
          '<div class="p-eye l"></div><div class="p-eye r"></div><div class="p-mouth"></div>' +
        '</div>' +
        '<div class="p-lamp l"></div><div class="p-lamp r"></div>' +
      '</div>' +
    '</div>';
  };

  /* ---------- Naga mini (dino) ---------- */
  B.dino = function (style, cup) {
    return '<div class="dino ch" style="' + style + '">' +
      '<div class="dino-tail"></div>' +
      '<div class="dino-wing l"></div><div class="dino-wing r"></div>' +
      '<div class="dino-leg l"></div><div class="dino-leg r"></div>' +
      '<div class="dino-body"></div><div class="dino-belly"></div>' +
      '<div class="dino-head">' +
        '<div class="dino-skull"></div>' +
        '<div class="dino-horn l"></div><div class="dino-horn r"></div><div class="dino-spike a"></div>' +
        '<div class="dino-eye l"><div class="dino-pupil"></div></div>' +
        '<div class="dino-eye r"><div class="dino-pupil"></div></div>' +
        '<div class="dino-brow l"></div><div class="dino-brow r"></div>' +
        '<div class="dino-snout"></div>' +
        '<div class="dino-nostril l"></div><div class="dino-nostril r"></div>' +
        '<div class="dino-mouth"></div>' +
        '<div class="dino-cheek l"></div><div class="dino-cheek r"></div>' +
      '</div>' +
      (cup ? '<div class="dino-cup">' +
        '<div class="dc-steam a"></div><div class="dc-steam b"></div>' +
        '<div class="dc-saucer"></div><div class="dc-body"></div><div class="dc-tea"></div>' +
      '</div>' : '') +
    '</div>';
  };

  /* ---------- zarah & bintang ---------- */
  B.stars = function (n, w, h, seed, maxSize) {
    var r = B.rng(seed || 7), out = '', i, s;
    maxSize = maxSize || 5;
    for (i = 0; i < n; i++) {
      s = (1 + r() * maxSize).toFixed(1);
      out += '<div class="star-dot" style="left:' + (r() * w).toFixed(0) + 'px;top:' + (r() * h).toFixed(0) +
        'px;width:' + s + 'px;height:' + s + 'px;opacity:' + (0.35 + r() * 0.65).toFixed(2) + '"></div>';
    }
    return out;
  };

  B.bubbles = function (n, x0, y0, w, h, seed, minS, maxS) {
    var r = B.rng(seed || 11), out = '', i, s;
    minS = minS || 14; maxS = maxS || 60;
    for (i = 0; i < n; i++) {
      s = (minS + r() * (maxS - minS)).toFixed(1);
      out += '<div class="bubble bub" style="left:' + (x0 + r() * w).toFixed(0) + 'px;top:' + (y0 + r() * h).toFixed(0) +
        'px;width:' + s + 'px;height:' + s + 'px;opacity:' + (0.35 + r() * 0.5).toFixed(2) + '"></div>';
    }
    return out;
  };

  B.sparkles = function (n, x0, y0, w, h, seed, size) {
    var r = B.rng(seed || 13), out = '', i, s;
    size = size || 26;
    for (i = 0; i < n; i++) {
      s = (size * (0.5 + r() * 0.9)).toFixed(1);
      out += '<div class="spark spk" style="left:' + (x0 + r() * w).toFixed(0) + 'px;top:' + (y0 + r() * h).toFixed(0) +
        'px;width:' + s + 'px;height:' + s + 'px;opacity:' + (0.5 + r() * 0.5).toFixed(2) + '"></div>';
    }
    return out;
  };

  /* ---------- dialog (lip-sync anggaran berasaskan tempoh suara) ---------- */
  B.mouthSel = { bobo: '.b-mouth', piko: '.p-mouth', kucing: '.cat-mouth', dino: '.dino-mouth' };

  B.say = function (tl, q, who, start, dur) {
    var sel = q(B.mouthSel[who] || '.b-mouth');
    var flaps = Math.max(3, Math.round(dur / 0.17));
    var d = dur / (flaps * 2 - 1);
    if (who === 'piko') {
      tl.to(sel, { scaleY: 2.4, duration: d, ease: 'sine.inOut', yoyo: true, repeat: flaps * 2 - 2, immediateRender: false }, start);
      tl.to(sel, { scaleY: 1, duration: 0.1, ease: 'sine.out' }, start + dur);
      tl.to(q('.p-body'), { y: -3, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: Math.floor(dur / 0.4), immediateRender: false }, start);
    } else {
      tl.to(sel, { scaleY: 1, duration: d, ease: 'sine.inOut', yoyo: true, repeat: flaps * 2 - 2, immediateRender: false }, start);
      tl.to(sel, { scaleY: 0.35, duration: 0.1, ease: 'sine.out' }, start + dur);
      var head = q(who === 'dino' ? '.dino-head' : who === 'kucing' ? '.cat-head' : '.b-head');
      tl.to(head, { rotation: 2.2, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: Math.floor(dur / 0.48) * 2, immediateRender: false }, start + 0.05);
    }
  };

  B.look = function (tl, q, who, x, y, t, d) {
    if (who === 'bobo') {
      tl.to(q('.b-pupil'), { x: x, y: y, duration: d || 0.35, ease: 'power2.out' }, t);
    } else if (who === 'piko') {
      tl.to(q('.p-eye'), { x: x * 0.8, duration: d || 0.3, ease: 'power2.out' }, t);
    }
  };

  B.blink = function (tl, q, who, t) {
    if (who === 'bobo') {
      tl.to(q('.b-eye'), { scaleY: 0.12, duration: 0.08, ease: 'power2.in' }, t);
      tl.to(q('.b-eye'), { scaleY: 1, duration: 0.12, ease: 'power2.out' }, t + 0.09);
    } else if (who === 'piko') {
      tl.to(q('.p-eye'), { scaleY: 0.15, duration: 0.08, ease: 'power2.in' }, t);
      tl.to(q('.p-eye'), { scaleY: 1, duration: 0.12, ease: 'power2.out' }, t + 0.09);
    }
  };

  B.brows = function (tl, q, show, tilt, t) {
    tl.to(q('.b-brow'), { opacity: show ? 1 : 0, duration: 0.2 }, t);
    if (show) {
      tl.to(q('.b-brow.l'), { rotation: -(tilt || 0), duration: 0.2 }, t);
      tl.to(q('.b-brow.r'), { rotation: (tilt || 0), duration: 0.2 }, t);
    }
  };

  B.pikoMood = function (tl, q, mood, t, dur) {
    var eyes = q('.p-eye'), mouth = q('.p-mouth');
    dur = dur || 0.25;
    if (mood === 'panic') {
      tl.to(eyes, { scaleX: 1.25, scaleY: 0.65, rotation: 0, duration: dur, ease: 'back.out(2)' }, t);
      tl.to(mouth, { scaleX: 1.5, scaleY: 2.0, duration: dur }, t);
    } else if (mood === 'happy') {
      tl.to(eyes, { scaleX: 1.15, scaleY: 0.55, duration: dur, ease: 'back.out(2)' }, t);
      tl.to(eyes + '.l', { rotation: -8, duration: dur }, t);
      tl.to(eyes + '.r', { rotation: 8, duration: dur }, t);
      tl.to(mouth, { scaleX: 1.3, scaleY: 1.6, duration: dur }, t);
    } else if (mood === 'wow') {
      tl.to(eyes, { scaleX: 1.3, scaleY: 1.35, rotation: 0, duration: dur, ease: 'back.out(2)' }, t);
      tl.to(mouth, { scaleX: 0.8, scaleY: 2.6, duration: dur }, t);
    } else {
      tl.to(eyes, { scaleX: 1, scaleY: 1, rotation: 0, duration: dur, ease: 'power2.out' }, t);
      tl.to(mouth, { scaleX: 1, scaleY: 1, duration: dur }, t);
    }
  };

  /* ---------- gelembung / kilau berulang ---------- */
  B.floatLoop = function (tl, q, sel, amp, dur, start, repeat) {
    tl.to(q(sel), { y: '-' + amp, duration: dur, ease: 'sine.inOut', yoyo: true, repeat: repeat, immediateRender: false }, start);
  };

  window.__bm = B;
})();
