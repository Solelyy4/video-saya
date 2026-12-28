/* Scene 04 — Lautan Terapung (60–80s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function fish(left, top, sc, c1, c2, id) {
    return '<div class="fish f' + id + '" style="left:' + left + 'px;top:' + top + 'px;width:170px;height:96px;transform:scale(' + sc + ')">' +
      '<div class="ft" style="background:linear-gradient(135deg,' + c1 + ' 0%,' + c2 + ' 100%)"></div>' +
      '<div class="fb" style="background:radial-gradient(circle at 36% 28%,#ffffff 0%,' + c1 + ' 32%,' + c2 + ' 100%)"></div>' +
      '<div class="fw" style="background:linear-gradient(180deg,' + c1 + ' 0%,' + c2 + ' 100%)"></div>' +
      '<div class="fs"></div>' +
      '<div class="fe"></div>' +
    '</div>';
  }

  function islands(list) {
    var out = '';
    for (var i = 0; i < list.length; i++) {
      var o = list[i], w = o.w, h = Math.round(w * 0.56);
      out += '<div class="isl" style="position:absolute;left:' + o.x + 'px;top:' + o.y + 'px;width:' + w + 'px;height:' + (h + 150) + 'px">' +
        '<div style="position:absolute;left:-46px;top:54px;width:96px;height:' + Math.round(w * 0.5) + 'px;border-radius:40%;background:linear-gradient(180deg,' + o.r1 + ',' + o.r2 + ');transform:rotate(28deg)"></div>' +
        '<div style="position:absolute;left:' + (w - 70) + 'px;top:60px;width:90px;height:' + Math.round(w * 0.42) + 'px;border-radius:40%;background:linear-gradient(180deg,' + o.r1 + ',' + o.r2 + ');transform:rotate(-26deg)"></div>' +
        '<div style="position:absolute;left:' + Math.round(w * 0.06) + 'px;top:' + Math.round(h * 0.24) + 'px;width:' + Math.round(w * 0.88) + 'px;height:' + Math.round(h * 0.78) + 'px;border-radius:12% 12% 50% 50% / 8% 8% 96% 96%;' +
          'background:linear-gradient(180deg,' + o.r1 + ' 0%,' + o.r2 + ' 70%,#3a2258 100%);box-shadow:inset -16px -18px 0 rgba(20,8,50,.25),0 22px 0 rgba(20,10,60,.18)"></div>' +
        '<div style="position:absolute;left:0;top:20px;width:' + w + 'px;height:' + Math.round(h * 0.44) + 'px;border-radius:50% 50% 44% 44%;' +
          'background:radial-gradient(circle at 36% 24%,#eaffd0 0%,' + o.g1 + ' 34%,' + o.g2 + ' 100%);box-shadow:inset -12px -12px 0 rgba(10,70,50,.2),0 8px 0 rgba(20,10,60,.2)"></div>' +
        '<div style="position:absolute;left:' + Math.round(w * 0.44) + 'px;top:' + Math.round(h * 0.5) + 'px;width:18px;height:' + Math.round(h * 0.85) + 'px;border-radius:10px;background:linear-gradient(90deg,rgba(180,240,255,.85),rgba(120,200,255,0))"></div>' +
        '<div style="position:absolute;left:' + Math.round(w * 0.18) + 'px;top:' + Math.round(h * 0.54) + 'px;width:14px;height:44px;border-radius:7px;background:linear-gradient(180deg,#c79a62,#7a4a22)"></div>' +
        '<div style="position:absolute;left:' + Math.round(w * 0.18 - 34) + 'px;top:' + Math.round(h * 0.54 - 70) + 'px;width:82px;height:82px;border-radius:50%;background:radial-gradient(circle at 36% 28%,#d8ffb0 0%,' + o.g1 + ' 45%,' + o.g2 + ' 100%);box-shadow:0 8px 0 rgba(10,60,40,.25)"></div>' +
        '<div style="position:absolute;left:' + Math.round(w * 0.68) + 'px;top:' + Math.round(h * 0.58) + 'px;width:12px;height:38px;border-radius:6px;background:linear-gradient(180deg,#c79a62,#7a4a22)"></div>' +
        '<div style="position:absolute;left:' + Math.round(w * 0.68 - 26) + 'px;top:' + Math.round(h * 0.58 - 54) + 'px;width:64px;height:64px;border-radius:50%;background:radial-gradient(circle at 36% 28%,#fff0b0 0%,#ffb347 48%,#e8751a 100%);box-shadow:0 6px 0 rgba(110,50,0,.25)"></div>' +
      '</div>';
    }
    return out;
  }

  var isl = islands([
    { x: 90, y: 420, w: 430, g1: '#7de08f', g2: '#2f9a6a', r1: '#b58ae8', r2: '#6a44b8' },
    { x: 700, y: 250, w: 240, g1: '#8cf0c8', g2: '#2fa6a0', r1: '#8fb8f0', r2: '#4a62b8' },
    { x: 1470, y: 370, w: 370, g1: '#ffd67a', g2: '#e88a3a', r1: '#d6a2f0', r2: '#7a52c8' },
    { x: 1660, y: 690, w: 210, g1: '#8fe0ff', g2: '#3a8bd8', r1: '#a8c8f8', r2: '#5068c0' },
    { x: -60, y: 720, w: 300, g1: '#ff9fc8', g2: '#d85a9a', r1: '#c08ae8', r2: '#6a3aa8' }
  ]);

  /* paus bercahaya */
  var spots = '', rw = B.rng(414);
  for (var i = 0; i < 12; i++) {
    var sw = (10 + rw() * 16).toFixed(0);
    spots += '<div class="abs" style="left:' + (150 + rw() * 400).toFixed(0) + 'px;top:' + (120 + rw() * 170).toFixed(0) + 'px;width:' + sw + 'px;height:' + sw + 'px;border-radius:50%;' +
      'background:radial-gradient(circle,#ffffff 0%,#b8f4ff 45%,rgba(140,220,255,0) 72%);opacity:' + (0.5 + rw() * 0.5).toFixed(2) + '"></div>';
  }
  var whale =
    '<div class="whale" style="position:absolute;left:900px;top:90px;width:720px;height:380px">' +
      '<div class="abs" style="left:-130px;top:-100px;width:980px;height:600px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(120,200,255,.42) 0%,rgba(100,170,255,.16) 46%,rgba(100,170,255,0) 72%)"></div>' +
      '<div class="abs" style="left:16px;top:120px;width:180px;height:120px;border-radius:70% 10% 70% 10%;transform:rotate(-24deg);background:linear-gradient(120deg,#9adcff 0%,#3f8fee 55%,#1f4fc0 100%);box-shadow:inset 8px 8px 0 rgba(255,255,255,.22)"></div>' +
      '<div class="abs" style="left:30px;top:178px;width:150px;height:96px;border-radius:10% 70% 10% 70%;transform:rotate(12deg);background:linear-gradient(120deg,#6cc0ff 0%,#2f6fdc 60%,#173e9e 100%)"></div>' +
      '<div class="abs" style="left:312px;top:280px;width:160px;height:96px;border-radius:24% 70% 80% 40%;transform:rotate(24deg);background:linear-gradient(180deg,#7ccaff 0%,#2f78e0 70%,#1a48a8 100%);box-shadow:inset 6px 6px 0 rgba(255,255,255,.2)"></div>' +
      '<div class="abs" style="left:96px;top:74px;width:540px;height:256px;border-radius:50% 46% 46% 50% / 60% 60% 46% 46%;' +
        'background:radial-gradient(circle at 34% 24%,#e6f9ff 0%,#8fd6ff 20%,#4796f0 48%,#2158c4 76%,#102f7a 100%);' +
        'box-shadow:inset -26px -34px 0 rgba(8,26,90,.28),0 30px 0 rgba(10,30,90,.22),0 0 90px rgba(110,200,255,.5)"></div>' +
      '<div class="abs" style="left:168px;top:206px;width:430px;height:118px;border-radius:50%;background:linear-gradient(180deg,rgba(255,255,255,.82),rgba(190,230,255,.28));opacity:.55"></div>' +
      spots +
      '<div class="abs" style="left:190px;top:158px;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#ffffff,#e2f3ff 70%,#b8d4f0 100%);box-shadow:0 5px 0 rgba(8,26,80,.3)">' +
        '<div class="abs" style="left:14px;top:12px;width:20px;height:22px;border-radius:50%;background:radial-gradient(circle at 38% 34%,#3b4a66,#0c1424 70%)">' +
          '<div class="abs" style="left:4px;top:4px;width:7px;height:7px;border-radius:50%;background:#fff"></div></div></div>' +
      '<div class="abs" style="left:176px;top:214px;width:96px;height:48px;border:8px solid transparent;border-bottom-color:#0e2c6e;border-radius:50%"></div>' +
      '<div class="abs" style="left:252px;top:222px;width:26px;height:18px;border-radius:50%;background:rgba(255,130,160,.55)"></div>' +
      B.sparkles(12, 60, 20, 620, 330, 88, 24) +
    '</div>';

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#1b2a6e 0%,#4148a8 22%,#8a6fd0 46%,#f09ac2 70%,#ffd6b0 100%)"></div>' +
    B.stars(80, 1920, 620, 404, 4) +
    /* planet cincin */
    '<div class="abs" style="left:160px;top:70px;width:300px;height:300px">' +
      '<div class="abs" style="left:-70px;top:96px;width:440px;height:110px;border-radius:50%;border:22px solid rgba(255,220,160,.65);transform:rotate(-18deg)"></div>' +
      '<div class="abs" style="left:36px;top:36px;width:230px;height:230px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff3c8 0%,#ffc98a 30%,#e88a9a 62%,#8a58c8 100%);box-shadow:0 0 70px rgba(255,170,200,.4)"></div>' +
      '<div class="abs" style="left:36px;top:120px;width:230px;height:26px;border-radius:50%;background:rgba(255,255,255,.22)"></div>' +
      '<div class="abs" style="left:36px;top:168px;width:230px;height:22px;border-radius:50%;background:rgba(120,60,160,.25)"></div>' +
    '</div>' +
    /* awan lautan */
    '<div class="cloud" style="left:-80px;top:820px;width:520px;height:110px;background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,200,225,.6))"></div>' +
    '<div class="cloud" style="left:620px;top:900px;width:620px;height:120px;background:linear-gradient(180deg,rgba(255,255,255,.8),rgba(255,205,225,.55))"></div>' +
    '<div class="cloud" style="left:1380px;top:850px;width:560px;height:110px;background:linear-gradient(180deg,rgba(255,255,255,.85),rgba(255,205,225,.6))"></div>' +
    '<div class="islwrap" style="position:absolute;left:0;top:0;width:1920px;height:1080px">' + isl + '</div>' +
    whale +
    fish(240, 300, 0.95, '#ffc26a', '#f06a1e', 1) +
    fish(600, 500, 0.72, '#8ff0d8', '#1e9a9a', 2) +
    fish(1480, 250, 0.85, '#ff9fc8', '#c83a8a', 3) +
    fish(1720, 560, 0.68, '#d6c2ff', '#6a4ae0', 4) +
    fish(880, 640, 0.62, '#ffe36b', '#e09a1e', 5) +
    fish(60, 620, 0.78, '#9fe0ff', '#2a7ad6', 6) +
    /* watak terapung di atas papan biskut */
    '<div class="gsh" style="left:770px;top:806px;width:250px;height:40px;opacity:.4"></div>' +
    B.bobo('left:770px;top:470px;transform:scale(1.04)') +
    '<div class="board" style="left:790px;top:782px;width:214px;height:28px;transform:rotate(-5deg)">' +
      '<div class="abs" style="left:36px;top:6px;width:18px;height:14px;border-radius:50%;background:#5a3215"></div>' +
      '<div class="abs" style="left:132px;top:5px;width:16px;height:13px;border-radius:50%;background:#5a3215"></div>' +
    '</div>' +
    '<div class="gsh" style="left:1080px;top:760px;width:190px;height:34px;opacity:.35"></div>' +
    B.piko('left:1078px;top:520px;transform:scale(1.02)') +
    '<div class="board" style="left:1096px;top:730px;width:178px;height:24px;transform:rotate(4deg)">' +
      '<div class="abs" style="left:30px;top:5px;width:15px;height:12px;border-radius:50%;background:#5a3215"></div>' +
      '<div class="abs" style="left:112px;top:4px;width:14px;height:11px;border-radius:50%;background:#5a3215"></div>' +
    '</div>' +
    B.sparkles(16, 80, 120, 1760, 760, 405, 22) +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;
    /* kamera orbit (rotationY) + tarik jauh untuk pertunjukan dunia */
    tl.fromTo(q('.cam'), { transformPerspective: 1500, rotationY: 8, scale: 1.13, x: -24, y: 8 },
      { rotationY: 0, scale: 1.0, x: 0, y: 0, duration: 7.4, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { rotationY: -6, scale: 1.08, x: 20, y: -10, duration: 8.4, ease: 'sine.inOut' }, T + 7.4);
    tl.to(q('.cam'), { rotationY: 0, scale: 1.02, x: 0, y: 0, duration: 4.2, ease: 'sine.inOut' }, T + 15.8);

    /* paus terbang perlahan */
    tl.fromTo(q('.whale'), { x: 300 }, { x: -260, duration: 20, ease: 'none' }, T);
    tl.to(q('.whale'), { y: -34, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, T + 0.2);
    tl.to(q('.whale'), { rotation: -2, duration: 3.0, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.2);

    /* pulau terapung lembut */
    tl.to(q('.isl'), { y: -20, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: 6, immediateRender: false }, T + 0.4);
    tl.to(q('.islwrap'), { x: -60, duration: 20, ease: 'none' }, T);

    /* ikan-ikan berenang */
    var fs = ['.f1', '.f2', '.f3', '.f4', '.f5', '.f6'];
    for (var i = 0; i < fs.length; i++) {
      tl.to(q(fs[i]), { x: (i % 2 ? -1 : 1) * (150 + i * 30), duration: 3.2 + i * 0.4, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 0.3 + i * 0.2);
      tl.to(q(fs[i]), { y: (i % 2 ? 1 : -1) * (46 + i * 6), duration: 1.7 + i * 0.2, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 0.1 + i * 0.15);
      tl.to(q(fs[i]), { rotation: (i % 2 ? -1 : 1) * 8, duration: 2.3, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, T + 0.2 + i * 0.1);
    }

    /* Bobo & Piko terapung */
    tl.fromTo(q('.bobo'), { y: -420, rotation: -18 }, { y: 0, rotation: 0, duration: 2.4, ease: 'power2.out' }, T + 0.7);
    tl.fromTo(q('.piko'), { y: -380, x: 120, rotation: 16 }, { y: 0, x: 0, rotation: 0, duration: 2.6, ease: 'power2.out' }, T + 0.9);
    tl.to(q('.bobo'), { y: -22, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 3.2);
    tl.to(q('.piko'), { y: -18, duration: 1.15, ease: 'sine.inOut', yoyo: true, repeat: 11, immediateRender: false }, T + 3.7);
    tl.to(q('.p-glow'), { scaleX: 1.14, opacity: 0.7, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 13, immediateRender: false }, T + 3.0);
    tl.to(q('.board'), { y: -12, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: 10, immediateRender: false }, T + 3.2);

    /* dialog 1 (Bobo 5.0 s) */
    B.pikoMood(tl, q, 'wow', T + 3.4, 0.3);
    B.brows(tl, q, true, 14, T + 4.6);
    B.look(tl, q, 'bobo', -8, -4, T + 4.6, 0.4);
    B.look(tl, q, 'bobo', 4, -2, T + 6.7, 0.5);
    B.look(tl, q, 'bobo', 9, -1, T + 8.2, 0.45);
    B.say(tl, q, 'bobo', T + 5.0, 3.37);
    tl.to(q('.b-arm.r'), { rotation: -92, duration: 0.4, ease: 'back.out(2)' }, T + 5.0);
    tl.to(q('.b-arm.r'), { rotation: -62, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 2 }, T + 5.7);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 0.5, ease: 'power2.out' }, T + 8.6);
    B.blink(tl, q, 'bobo', T + 9.6);

    /* dialog 2 (Piko 12.8 s) */
    B.look(tl, q, 'piko', -5, 0, T + 12.4, 0.35);
    B.pikoMood(tl, q, 'panic', T + 12.5, 0.3);
    B.say(tl, q, 'piko', T + 12.8, 4.01);
    tl.to(q('.p-arm.l'), { rotation: -56, duration: 0.32, ease: 'back.out(2)' }, T + 12.8);
    tl.to(q('.p-arm.r'), { rotation: 56, duration: 0.32, ease: 'back.out(2)' }, T + 12.8);
    tl.to(q('.p-arm.l'), { rotation: -18, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 13.2);
    tl.to(q('.p-arm.r'), { rotation: 18, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 13.2);
    tl.to(q('.p-bulb'), { scale: 1.25, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 15 }, T + 12.8);
    B.look(tl, q, 'bobo', 9, -3, T + 13.0, 0.4);
    B.brows(tl, q, true, 4, T + 13.2);
    B.pikoMood(tl, q, 'normal', T + 17.3, 0.4);
    tl.to(q('.p-arm.l'), { rotation: 0, duration: 0.4, ease: 'power2.out' }, T + 17.3);
    tl.to(q('.p-arm.r'), { rotation: 0, duration: 0.4, ease: 'power2.out' }, T + 17.3);
    B.blink(tl, q, 'bobo', T + 18.2);

    /* kilau */
    tl.to(q('.spk'), { scale: 1.5, opacity: 0.3, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 0.6);

    /* bersedia untuk lompatan portal */
    tl.to(q('.bobo'), { y: -60, duration: 0.5, ease: 'power2.in' }, T + 19.0);
    tl.to(q('.piko'), { y: -54, duration: 0.5, ease: 'power2.in' }, T + 19.05);
    B.pikoMood(tl, q, 'wow', T + 19.0, 0.25);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
