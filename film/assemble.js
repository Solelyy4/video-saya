/* Himpun semua babak, sari kata, transisi dan garis masa utama. */
(function () {
  'use strict';
  var B = window.__bm;
  var film = document.getElementById('film');
  var SCENES = window.__scenes || [];
  var DUR = 600;
  var SLEN = 30;

  var LINES = [
    ['k01a', 'danial', 5.20, 9.94, 'Cepatlah! Nanti nasi lemak Mak Cik Timah habis!'],
    ['k01b', 'amir', 10.40, 14.15, 'Kau ni, pagi-pagi dah fikir pasal makanan.'],
    ['k01c', 'danial', 14.40, 18.59, 'Sarapan itu penting untuk masa depan negara.'],
    ['k02a', 'amir', 37.40, 39.91, 'Korang nampak benda tadi?'],
    ['k02b', 'sara', 40.60, 45.75, 'Itu bukan burung. Cara pergerakannya terlalu pantas.'],
    ['k02c', 'danial', 46.00, 49.52, 'Kita habiskan nasi lemak dulu boleh tak?'],
    ['k03a', 'kiko', 69.60, 74.77, 'Memulakan semula sistem. Lokasi tidak dikenal pasti.'],
    ['k03b', 'amir', 75.40, 78.37, 'Wah, robot boleh bercakap!'],
    ['k03c', 'danial', 79.00, 82.30, 'Robot ni boleh buat roti canai tak?'],
    ['k03d', 'kiko', 83.20, 87.39, 'Permintaan tidak berkaitan dengan fungsi utama.'],
    ['k04a', 'sara', 96.00, 99.78, 'Isyarat ni datang dari bengkel Tok Rahim.'],
    ['k04b', 'amir', 100.80, 103.05, 'Jom kita pergi tengok!'],
    ['k04c', 'danial', 104.00, 108.69, 'Kenapa semua benda misteri mesti jauh daripada warung?'],
    ['k05a', 'rahim', 128.00, 132.21, 'Eh! Macam mana kamu semua jumpa robot ni?'],
    ['k05b', 'amir', 134.20, 137.17, 'Dia jatuh dari langit, Tok.'],
    ['k05c', 'rahim', 138.40, 144.58, 'Hmm... nampaknya kamu dah terjumpa sesuatu yang sepatutnya dirahsiakan.'],
    ['k06a', 'danial', 164.00, 167.11, 'Tok sebenarnya ejen rahsia ke?!'],
    ['k06b', 'rahim', 168.40, 173.74, 'Bukan. Tok cuma jurutera yang suka mencipta benda pelik.'],
    ['k06c', 'sara', 174.60, 178.38, 'Teknologi dekat sini memang luar biasa!'],
    ['k07a', 'rahim', 186.80, 190.34, 'Kristal tenaga mesin ni telah hilang.'],
    ['k07b', 'sara', 191.60, 195.53, 'Berapa lama sebelum ia menjadi tidak stabil?'],
    ['k07c', 'kiko', 196.00, 200.55, 'Anggaran masa berbaki: enam minit tiga puluh saat.'],
    ['k07d', 'danial', 201.40, 205.71, 'Kenapa masalah besar selalu ada kiraan masa?'],
    ['k08a', 'amir', 224.00, 227.83, 'Eh! Macam mana nak matikan benda ni?'],
    ['k08b', 'danial', 229.00, 234.29, 'Bagus! Lepas ni kau boleh kumpulkan semua sudu warung.'],
    ['k09a', 'sara', 250.00, 252.34, 'Isyarat semakin kuat!'],
    ['k09b', 'amir', 253.20, 255.37, 'Kita hampir sampai!'],
    ['k09c', 'danial', 256.60, 259.90, 'Boleh berhenti beli air kelapa kejap?'],
    ['k09d', 'duo', 261.20, 262.68, 'Tak boleh!'],
    ['k10a', 'danial', 276.00, 280.67, 'Aku suka durian, tapi bukan durian yang boleh terbang!'],
    ['k10b', 'kiko', 281.40, 285.23, 'Objek berduri dikesan dari tiga arah.'],
    ['k10c', 'amir', 286.20, 288.11, 'Semua tunduk!'],
    ['k11a', 'amir', 303.60, 306.65, 'Hei! Pulangkan benda tu!'],
    ['k11b', 'sara', 306.90, 309.35, 'Jangan takutkan dia!'],
    ['k11c', 'danial', 309.60, 312.09, 'Cuba tawarkan pisang!'],
    ['k11d', 'danial', 322.40, 325.75, 'Eh, pandai betul dia berniaga!'],
    ['k12a', 'sara', 342.40, 345.17, 'Amir! Pegang kuat-kuat!'],
    ['k12b', 'amir', 346.40, 348.98, 'Terima kasih, Sara!'],
    ['k12c', 'danial', 350.80, 355.97, 'Aku rasa tanah yang rata lebih sesuai dengan personaliti aku!'],
    ['k13a', 'sara', 367.00, 369.39, 'Cantiknya tempat ni!'],
    ['k13b', 'kiko', 370.60, 374.21, 'Kandungan mineral luar biasa dikesan.'],
    ['k13c', 'danial', 375.20, 378.48, 'Ada tak mineral yang boleh dimakan?'],
    ['k13d', 'kiko', 379.60, 381.85, 'Tidak disarankan.'],
    ['k14a', 'penjaga', 395.60, 398.25, 'Akses tidak dibenarkan.'],
    ['k14b', 'amir', 400.00, 403.18, 'Kami cuma nak ambil kristal tu!'],
    ['k14c', 'danial', 404.60, 408.29, 'Kami pelajar sekolah yang tidak berbahaya!'],
    ['k15a', 'danial', 439.40, 442.68, 'Aku rasa aku dah rosakkan dia.'],
    ['k15b', 'sara', 443.40, 447.45, 'Bukan rosak. Kau aktifkan mod hiburan!'],
    ['k16a', 'kiko', 465.00, 469.74, 'Amaran. Mesin tenaga semakin tidak stabil.'],
    ['k16b', 'amir', 470.20, 474.75, 'Kita dah dapat kristal. Sekarang kita kena balik!'],
    ['k17a', 'rahim', 486.60, 490.50, 'Cepat! Sistem tak boleh bertahan lama!'],
    ['k17b', 'sara', 492.00, 494.89, 'Kami dalam perjalanan, Tok!'],
    ['k17c', 'danial', 496.60, 501.22, 'Kenapa aku rasa macam tengah duduk dalam permainan video?!'],
    ['k18a', 'sara', 516.40, 519.82, 'Danial, tarik tuil sebelah kiri!'],
    ['k18b', 'danial', 520.60, 523.35, 'Kiri aku atau kiri kau?!'],
    ['k18c', 'sara', 523.60, 525.22, 'Kiri kau!'],
    ['k18d', 'amir', 526.00, 527.55, 'Dah masuk!'],
    ['k19a', 'rahim', 545.00, 551.76, 'Kamu semua berjaya sebab bekerjasama. Teknologi sahaja tak mencukupi.'],
    ['k19b', 'amir', 553.60, 557.86, 'Maksudnya kami dah boleh jadi pasukan misi rahsia?'],
    ['k19c', 'rahim', 558.80, 561.86, 'Kalau kerja sekolah kamu dah siap.'],
    ['k20a', 'kiko', 577.20, 583.31, 'Amaran. Objek tidak dikenal pasti semakin menghampiri planet ini.'],
    ['k20b', 'amir', 584.00, 585.84, 'Misi baharu?'],
    ['k20c', 'danial', 586.20, 590.20, 'Boleh tak bagi aku habiskan roti canai dulu?!'],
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

  tl.set('#fade', { opacity: 0 }, 0);
  tl.set('#flash', { opacity: 0 }, 0);
  tl.set('#endBlack', { opacity: 0 }, 0);
  tl.set('#opening', { opacity: 0, autoAlpha: 0 }, 0);
  /* kad tajuk di atas establishing shot */
  tl.set('#opening', { autoAlpha: 1 }, 0.55);
  tl.to('#opening', { opacity: 1, duration: 0.7, ease: 'power2.out' }, 0.55);
  tl.to('#opening', { opacity: 0, duration: 0.8, ease: 'power2.inOut' }, 3.7);
  tl.set('#opening', { autoAlpha: 0 }, 4.5);
  tl.set('#s01', { autoAlpha: 1 }, 0);

  for (var j = 0; j < SCENES.length; j++) {
    var sid = 's' + ('0' + (j + 1)).slice(-2);
    var q = (function (sid) {
      return function (sel) { return '#' + sid + ' ' + sel; };
    })(sid);
    var t0 = j * SLEN;
    try {
      SCENES[j].anim(tl, q, t0, SLEN);
    } catch (e) {
      if (window.console && console.error) { console.error('Ralat babak ' + sid, e); }
    }
  }

  /* ---------- transisi lembut (dip ke gelap) di setiap sempadan babak ---------- */
  for (var k = 1; k < SCENES.length; k++) {
    var b = k * SLEN;
    var prev = '#s' + ('0' + k).slice(-2);
    var next = '#s' + ('0' + (k + 1)).slice(-2);
    tl.to('#fade', { opacity: 1, duration: 0.34, ease: 'power2.in' }, b - 0.34);
    tl.set(prev, { autoAlpha: 0 }, b - 0.02);
    tl.set(next, { autoAlpha: 1 }, b - 0.01);
    tl.to('#fade', { opacity: 0, duration: 0.42, ease: 'power2.out' }, b + 0.02);
  }

  /* ---------- sari kata ---------- */
  for (var m = 0; m < LINES.length; m++) {
    var lnm = LINES[m];
    var sel = '#cap' + ('0' + (m + 1)).slice(-2);
    tl.fromTo(sel, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.2, ease: 'power2.out' }, lnm[2]);
    tl.to(sel, { opacity: 0, y: -6, duration: 0.2, ease: 'power2.in' }, lnm[3] - 0.18);
  }

  /* ---------- penutup: pudar ke hitam, tamat tepat 600 s ---------- */
  tl.to('#endBlack', { opacity: 1, duration: 2.2, ease: 'power2.inOut' }, 597.2);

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
