/* Himpun semua babak, sari kata, transisi dan garis masa utama. */
(function () {
  'use strict';
  var B = window.__bm;
  var film = document.getElementById('film');
  var SCENES = window.__scenes || [];
  var DUR = 300;

  var LINES = [
    ['s01a', 'bobo', 5.20, 9.98, 'Piko, sejak bila rumah kita ada pintu ke dimensi lain?'],
    ['s01b', 'piko', 12.00, 16.85, 'Saya rasa ini bukan sebahagian daripada perabot kita.'],
    ['s02a', 'bobo', 24.80, 29.59, 'Wah! Kalau ini mimpi, jangan kejutkan aku!'],
    ['s02b', 'piko', 32.00, 37.71, 'Amaran! Kandungan gula di planet ini sangat mencurigakan.'],
    ['s03a', 'bobo', 44.60, 48.90, 'Kenapa makanan dekat sini cuba makan kita pula?!'],
    ['s03b', 'piko', 53.20, 56.72, 'Lari dahulu! Fikir kemudian!'],
    ['s04a', 'bobo', 65.00, 68.72, 'Piko, ikan tu lupa cara berenang ke?'],
    ['s04b', 'piko', 72.80, 77.16, 'Secara saintifik, saya sudah berputus asa.'],
    ['s05a', 'kucing', 85.20, 89.25, 'Selamat datang. Kamu ada temu janji?'],
    ['s05b', 'bobo', 92.60, 97.74, 'Tak. Tapi kalau ada makanan percuma, saya ada masa.'],
    ['s06a', 'piko', 105.20, 110.00, 'Bobo! Kamu tahu cara memandu kapal angkasa?'],
    ['s06b', 'bobo', 112.80, 118.30, 'Tak tahu. Tapi dalam permainan video, aku selalu menang!'],
    ['s07a', 'bobo', 126.00, 128.55, 'Kenapa semuanya terbalik?'],
    ['s07b', 'piko', 133.20, 135.79, 'Mungkin kita yang terbalik.'],
    ['s08a', 'bobo', 145.40, 150.01, 'Cantiknya tempat ni. Macam dunia dalam mimpi.'],
    ['s08b', 'piko', 152.80, 157.64, 'Akhirnya, sebuah tempat yang tidak cuba mengejar kita.'],
    ['s09a', 'bobo', 166.00, 169.70, 'Comelnya! Api kau dah habis ke?'],
    ['s09b', 'piko', 173.20, 176.51, 'Ini naga edisi mesra alam.'],
    ['s10a', 'bobo', 185.40, 189.05, 'Eh, kenapa aku bergerak perlahan sangat?'],
    ['s10b', 'piko', 192.60, 196.63, 'Masa di sini tidak mempunyai jadual yang tetap.'],
    ['s11a', 'bobo', 205.40, 209.44, 'Aku tak pernah tengok sotong masak mi sebelum ni.'],
    ['s11b', 'piko', 212.60, 217.45, 'Dengan lapan tangan, dia mungkin chef paling produktif.'],
    ['s12a', 'bobo', 225.00, 230.26, 'Tempat ni tukar suasana lebih cepat daripada aku tukar baju!'],
    ['s12b', 'piko', 233.00, 237.72, 'Realiti nampaknya sedang mengalami masalah teknikal.'],
    ['s13a', 'piko', 245.20, 250.26, 'Bobo! Kita perlu pulang sebelum portal ini tertutup!'],
    ['s13b', 'bobo', 252.80, 257.39, 'Baiklah! Tapi boleh aku bawa sedikit gula-gula?'],
    ['s14a', 'bobo', 266.00, 269.22, 'Akhirnya! Rumah yang normal.'],
    ['s14b', 'piko', 272.40, 276.47, 'Saya tidak akan membuka pintu misteri lagi.'],
    ['s15a', 'dino', 285.40, 288.42, 'Maaf, ini rumah siapa?'],
    ['s15b', 'bobo', 293.00, 295.93, 'Piko... tutup televisyen.']
  ];

  /* ---------- bina DOM babak ---------- */
  for (var i = 0; i < SCENES.length; i++) {
    var id = 's' + ('0' + (i + 1)).slice(-2);
    var d = document.createElement('div');
    d.className = 'sc';
    d.id = id;
    d.innerHTML = SCENES[i].html;
    film.appendChild(d);
  }

  /* ---------- sari kata ---------- */
  var caps = document.getElementById('caps');
  for (var c = 0; c < LINES.length; c++) {
    var ln = LINES[c];
    var cd = document.createElement('div');
    cd.className = 'cap';
    cd.id = 'cap' + ('0' + (c + 1)).slice(-2);
    cd.innerHTML = '<span>' + ln[4] + '</span>';
    caps.appendChild(cd);
  }

  /* ---------- garis masa utama ---------- */
  var tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });

  tl.set('#portalWipe', { opacity: 0, scale: 0, rotation: 0 }, 0);
  tl.set('#flash', { opacity: 0 }, 0);
  tl.set('#endBlack', { opacity: 0 }, 0);
  tl.to('#opening', { opacity: 0, duration: 1.6, ease: 'power2.inOut' }, 0.2);
  tl.set('#opening', { autoAlpha: 0 }, 2.0);
  tl.set('#s01', { autoAlpha: 1 }, 0);

  for (var j = 0; j < SCENES.length; j++) {
    var sid = 's' + ('0' + (j + 1)).slice(-2);
    var q = (function (sid) {
      return function (sel) { return '#' + sid + ' ' + sel; };
    })(sid);
    var t0 = j * 20;
    try {
      SCENES[j].anim(tl, q, t0, 20);
    } catch (e) {
      if (window.console && console.error) { console.error('Ralat babak ' + sid, e); }
    }
  }

  /* ---------- transisi portal di setiap sempadan babak ---------- */
  for (var k = 1; k < SCENES.length; k++) {
    var b = k * 20;
    var prev = '#s' + ('0' + k).slice(-2);
    var next = '#s' + ('0' + (k + 1)).slice(-2);
    tl.set('#portalWipe', { opacity: 1, scale: 0, rotation: 0 }, b - 0.58);
    tl.to('#portalWipe', { scale: 9, duration: 0.52, ease: 'power2.in' }, b - 0.58);
    tl.to('#portalWipe', { rotation: 210, duration: 1.32, ease: 'none' }, b - 0.58);
    tl.set(prev, { autoAlpha: 0 }, b - 0.04);
    tl.set(next, { autoAlpha: 1 }, b - 0.05);
    tl.to('#flash', { opacity: 0.85, duration: 0.10, ease: 'power1.in' }, b - 0.09);
    tl.to('#flash', { opacity: 0, duration: 0.36, ease: 'power1.out' }, b + 0.02);
    tl.to('#portalWipe', { scale: 0, duration: 0.56, ease: 'power2.out' }, b + 0.24);
    tl.to('#portalWipe', { opacity: 0, duration: 0.16, ease: 'power1.in' }, b + 0.68);
  }

  /* ---------- sari kata ---------- */
  for (var m = 0; m < LINES.length; m++) {
    var lnm = LINES[m];
    var sel = '#cap' + ('0' + (m + 1)).slice(-2);
    tl.fromTo(sel, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' }, lnm[2]);
    tl.to(sel, { opacity: 0, y: -8, duration: 0.22, ease: 'power2.in' }, lnm[3] - 0.2);
  }

  /* ---------- penutup: pudar ke hitam, tamat tepat 300 s ---------- */
  tl.to('#endBlack', { opacity: 1, duration: 2.0, ease: 'power2.inOut' }, 297.5);

  window.__timelines = window.__timelines || {};
  window.__timelines.main = tl;

  /* pratonton pelayar: index.html?preview (atau ?preview&t=125) */
  if (location.search.indexOf('preview') !== -1) {
    var mT = /[?&]t=([0-9.]+)/.exec(location.search);
    if (mT) {
      tl.time(parseFloat(mT[1]));
    } else {
      var t0p = null;
      var tick = function (ts) {
        if (t0p === null) { t0p = ts; }
        tl.time(((ts - t0p) / 1000) % DUR);
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }
})();
