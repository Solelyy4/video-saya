/* Scene 05 — Bandar Kucing (80–100s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function bldg(x, w, top, c1, c2, cols, rows, seed, hue) {
    var r = B.rng(seed), out = '<div class="abs" style="left:' + x + 'px;top:' + top + 'px;width:' + w + 'px;height:' + (1080 - top) + 'px;' +
      'border-radius:16px 16px 0 0;background:linear-gradient(180deg,' + c1 + ' 0%,' + c2 + ' 100%);' +
      'box-shadow:inset 0 8px 0 rgba(255,255,255,.10), inset 0 0 0 3px rgba(130,170,255,.16)">' +
      '<div style="position:absolute;left:0;top:0;width:100%;height:22px;border-radius:16px 16px 0 0;background:linear-gradient(180deg,rgba(180,220,255,.30),rgba(180,220,255,0))"></div>' +
      '<div style="position:absolute;left:18px;right:18px;top:34px;display:grid;grid-template-columns:repeat(' + cols + ',1fr);gap:16px 14px">';
    for (var i = 0; i < cols * rows; i++) {
      var lit = r() > 0.3;
      var bg = hue ? hue : '#ffd978';
      if (lit) { bg = ['#ffd978', '#ffe9b0', '#7fe6ff', '#ff9fd8'][Math.floor(r() * 4)]; }
      out += '<i style="display:block;height:20px;border-radius:4px;background:' + (lit ? bg : 'rgba(10,18,50,.65)') +
        ';opacity:' + (lit ? (0.65 + r() * 0.35).toFixed(2) : '1') + ';box-shadow:' + (lit ? '0 0 10px rgba(255,220,140,.35)' : 'none') + '"></i>';
    }
    out += '</div></div>';
    return out;
  }

  function fcar(left, top, sc, c1, c2, id) {
    return '<div class="fcar fc' + id + '" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:220px;height:90px;transform:scale(' + sc + ')">' +
      '<div class="abs" style="left:0;top:64px;width:220px;height:22px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(120,220,255,.55) 0%,rgba(120,220,255,0) 72%)"></div>' +
      '<div class="abs" style="left:10px;top:28px;width:190px;height:46px;border-radius:26px 38px 20px 20px;background:linear-gradient(180deg,' + c1 + ' 0%,' + c2 + ' 100%);box-shadow:inset 0 7px 0 rgba(255,255,255,.35),inset 0 -8px 0 rgba(0,0,60,.25),0 6px 0 rgba(0,0,40,.3)"></div>' +
      '<div class="abs" style="left:64px;top:6px;width:100px;height:50px;border-radius:44px 50px 12px 12px;background:linear-gradient(180deg,#d6f4ff 0%,#6fb6ee 55%,#2a5aa8 100%);border:5px solid ' + c1 + ';box-shadow:inset 8px 8px 0 rgba(255,255,255,.45)"></div>' +
      '<div class="abs" style="left:186px;top:42px;width:16px;height:13px;border-radius:50%;background:#fff7c0;box-shadow:0 0 14px #ffe27a"></div>' +
      '<div class="abs" style="left:6px;top:44px;width:12px;height:11px;border-radius:50%;background:#ff6a7a;box-shadow:0 0 10px #ff5a6a"></div>' +
      '<div class="abs" style="left:44px;top:68px;width:32px;height:26px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#4a5270,#12162a 70%)"></div>' +
      '<div class="abs" style="left:136px;top:68px;width:32px;height:26px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#4a5270,#12162a 70%)"></div>' +
    '</div>';
  }

  function neon(left, top, w, h, c) {
    return '<div class="abs" style="left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + Math.min(18, h / 2) + 'px;' +
      'background:' + c + ';box-shadow:0 0 22px ' + c + ', inset 0 0 0 4px rgba(255,255,255,.35);opacity:.92"></div>';
  }

  var r2 = B.rng(505), stars = B.stars(70, 1920, 520, 506, 4);

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#0a0f30 0%,#1b1a58 32%,#3a2280 60%,#6a2a8a 82%,#a23a8a 100%)"></div>' +
    stars +
    '<div class="abs" style="left:1380px;top:60px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,180,230,.45) 0%,rgba(200,120,255,.16) 46%,rgba(160,90,255,0) 72%)"></div>' +
    '<div class="abs" style="left:1470px;top:110px;width:230px;height:230px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff6e0 0%,#ffd0c0 40%,#ff9ac8 78%,#d86ab0 100%);box-shadow:0 0 60px rgba(255,160,220,.5)"></div>' +
    /* bangunan latar */
    bldg(20, 230, 380, '#232a66', '#141a48', 4, 8, 51, '#7fe6ff') +
    bldg(280, 180, 470, '#2a2270', '#181448', 3, 7, 52, '#ff9fd8') +
    bldg(482, 260, 300, '#1f2c72', '#121a4e', 4, 9, 53, '#ffe27a') +
    bldg(760, 200, 520, '#30247a', '#1a1650', 3, 6, 54, '#7fe6ff') +
    bldg(980, 250, 250, '#1c2a6c', '#101646', 4, 10, 55, '#ffe27a') +
    bldg(1250, 220, 440, '#2b2278', '#18144e', 4, 8, 56, '#ff9fd8') +
    bldg(1480, 240, 330, '#1d2c74', '#121a52', 4, 9, 57, '#7fe6ff') +
    bldg(1730, 220, 460, '#2a2270', '#161246', 3, 7, 58, '#ffe27a') +
    /* papan tanda neon */
    neon(520, 340, 180, 34, '#ff5fa8') + neon(560, 392, 100, 26, '#5fe6ff') +
    neon(1010, 290, 190, 38, '#ffd45a') + neon(1046, 344, 120, 24, '#ff7fd0') +
    neon(1290, 480, 150, 30, '#5fe6ff') + neon(1510, 370, 180, 36, '#ff7fd0') +
    neon(1760, 500, 140, 28, '#7dffc0') +
    /* tanda kaki kucing neon */
    '<div class="abs" style="left:1150px;top:110px;width:120px;height:120px;border-radius:50%;border:10px solid #ffe27a;box-shadow:0 0 26px rgba(255,220,120,.8),inset 0 0 26px rgba(255,220,120,.5)"></div>' +
    '<div class="abs" style="left:1158px;top:74px;width:34px;height:34px;border-radius:50%;background:#ffe27a;box-shadow:0 0 18px rgba(255,220,120,.8)"></div>' +
    '<div class="abs" style="left:1198px;top:50px;width:34px;height:34px;border-radius:50%;background:#ffe27a;box-shadow:0 0 18px rgba(255,220,120,.8)"></div>' +
    '<div class="abs" style="left:1242px;top:74px;width:34px;height:34px;border-radius:50%;background:#ffe27a;box-shadow:0 0 18px rgba(255,220,120,.8)"></div>' +

    /* kereta terbang */
    fcar(-250, 150, 0.85, '#5fe6ff', '#2a6ad8', 1) +
    fcar(1500, 250, 0.7, '#ffb85c', '#e8702a', 2) +
    fcar(300, 560, 0.62, '#ff8fd0', '#c83a9a', 3) +

    /* jalan & kaki lima */
    '<div class="abs" style="left:0;top:820px;width:1920px;height:260px;background:linear-gradient(180deg,#2a2866 0%,#1a1a48 38%,#0e0f2e 100%)"></div>' +
    '<div class="abs" style="left:0;top:812px;width:1920px;height:18px;background:linear-gradient(180deg,#8fe6ff 0%,#ff7fd0 100%);box-shadow:0 0 26px rgba(140,220,255,.55)"></div>' +
    '<div class="abs" style="left:140px;top:900px;width:520px;height:12px;border-radius:6px;background:rgba(160,200,255,.25)"></div>' +
    '<div class="abs" style="left:1160px;top:950px;width:600px;height:14px;border-radius:7px;background:rgba(160,200,255,.2)"></div>' +
    '<div class="abs" style="left:620px;top:990px;width:360px;height:12px;border-radius:6px;background:rgba(255,160,220,.22)"></div>' +

    /* tiang lampu neon */
    '<div class="abs" style="left:70px;top:430px;width:16px;height:400px;border-radius:8px;background:linear-gradient(90deg,#3a3f7a,#1c2050)"></div>' +
    '<div class="abs" style="left:20px;top:420px;width:116px;height:26px;border-radius:13px;background:#ffd45a;box-shadow:0 0 30px rgba(255,212,90,.8)"></div>' +
    '<div class="abs" style="left:1840px;top:470px;width:16px;height:360px;border-radius:8px;background:linear-gradient(90deg,#3a3f7a,#1c2050)"></div>' +
    '<div class="abs" style="left:1790px;top:460px;width:116px;height:26px;border-radius:13px;background:#ff7fd0;box-shadow:0 0 30px rgba(255,127,208,.8)"></div>' +

    /* kios perlumbaan (muncul 17.8 s) */
    '<div class="kios" style="position:absolute;left:930px;top:380px;width:250px;height:450px;opacity:0">' +
      '<div class="abs" style="left:16px;top:214px;width:218px;height:232px;border-radius:26px 26px 14px 14px;background:linear-gradient(180deg,#4a58a8 0%,#2a3480 55%,#171e58 100%);box-shadow:inset 0 10px 0 rgba(255,255,255,.2),inset -10px 0 0 rgba(5,10,50,.3),0 14px 0 rgba(4,8,30,.4)"></div>' +
      '<div class="abs" style="left:70px;top:270px;width:110px;height:110px;border-radius:50%;background:radial-gradient(circle at 40% 34%,#5fe6ff 0%,#2a8ae0 55%,#14409a 100%);box-shadow:inset 0 6px 0 rgba(255,255,255,.35),0 0 26px rgba(95,230,255,.55)"></div>' +
      '<div class="abs" style="left:104px;top:296px;width:42px;height:58px;border-radius:50% 50% 36% 36%;background:linear-gradient(180deg,#ffffff,#d6f4ff);transform:rotate(18deg)"></div>' +
      '<div class="abs" style="left:58px;top:118px;width:130px;height:46px;border-radius:16px;background:linear-gradient(180deg,#fff2c0 0%,#ffc94a 100%);box-shadow:0 8px 0 rgba(60,30,0,.3);transform:rotate(-3deg)"></div>' +
      '<div class="kbtn" style="position:absolute;left:22px;top:0;width:206px;height:140px;border-radius:103px 103px 30px 30px;background:radial-gradient(circle at 38% 26%,#ff9a9a 0%,#f0303c 42%,#a80e20 100%);box-shadow:inset 0 12px 0 rgba(255,255,255,.35),0 12px 0 rgba(70,0,10,.35),0 0 46px rgba(255,70,90,.6);transform-origin:50% 100%">' +
        '<div class="abs" style="left:38px;top:26px;width:130px;height:44px;border-radius:22px;background:linear-gradient(180deg,rgba(255,255,255,.6),rgba(255,255,255,.05))"></div>' +
      '</div>' +
    '</div>' +

    /* watak */
    '<div class="gsh" style="left:494px;top:852px;width:280px;height:48px"></div>' +
    B.bobo('left:540px;top:486px;transform:scale(1.14)') +
    '<div class="gsh" style="left:790px;top:800px;width:180px;height:36px;opacity:.6"></div>' +
    B.piko('left:780px;top:520px;transform:scale(1.06)') +
    '<div class="gsh" style="left:1190px;top:800px;width:300px;height:46px;opacity:.7"></div>' +
    /* kucing berpakaian sut */
    '<div class="catwrap" style="position:absolute;left:1230px;top:398px;width:240px;height:354px">' +
      '<div class="cat" style="left:0;top:0;transform:scale(1.16)">' +
        '<div class="cat-tail"></div>' +
        '<div class="cat-arm l"></div>' +
        '<div class="cat-arm r"></div>' +
        '<div class="cat-leg l"></div><div class="cat-leg r"></div>' +
        '<div class="cat-shoe l"></div><div class="cat-shoe r"></div>' +
        '<div class="cat-body"></div>' +
        '<div class="cat-shirt"></div>' +
        '<div class="cat-lapel l"></div><div class="cat-lapel r"></div>' +
        '<div class="cat-tie"></div>' +
        '<div class="cat-btn" style="top:232px"></div><div class="cat-btn" style="top:260px"></div>' +
        '<div class="cat-head">' +
          '<div class="cat-ear l"></div><div class="cat-ear r"></div>' +
          '<div class="cat-face">' +
            '<div class="cat-stripe a"></div><div class="cat-stripe b"></div><div class="cat-stripe c"></div>' +
            '<div class="cat-eye l"><div class="cat-pupil"></div></div>' +
            '<div class="cat-eye r"><div class="cat-pupil"></div></div>' +
            '<div class="cat-cheek l"></div><div class="cat-cheek r"></div>' +
            '<div class="cat-whisk l1"></div><div class="cat-whisk l2"></div>' +
            '<div class="cat-whisk r1"></div><div class="cat-whisk r2"></div>' +
            '<div class="cat-nose"></div>' +
            '<div class="cat-mouth"></div>' +
          '</div>' +
        '</div>' +
        '<div class="cat-tray">' +
          '<div class="tr-steam a"></div><div class="tr-steam b"></div>' +
          '<div class="tr-cup"></div><div class="tr-coffee"></div>' +
          '<div class="tr-plate"></div>' +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;
    /* kamera */
    tl.fromTo(q('.cam'), { scale: 1.1, x: 24, y: 14 }, { scale: 1.0, x: 0, y: 0, duration: 3.4, ease: 'power2.out' }, T);
    tl.to(q('.cam'), { scale: 1.05, x: -22, y: 0, duration: 13.6, ease: 'sine.inOut' }, T + 3.4);
    tl.to(q('.cam'), { scale: 1.09, x: -56, y: 6, duration: 3.0, ease: 'sine.inOut' }, T + 17.0);

    /* kereta terbang melintas */
    tl.fromTo(q('.fc1'), { x: 0 }, { x: 2500, duration: 6.2, ease: 'none', repeat: 2 }, T + 0.3);
    tl.fromTo(q('.fc2'), { x: 0 }, { x: -2400, duration: 7.4, ease: 'none', repeat: 1 }, T + 4.4);
    tl.fromTo(q('.fc3'), { x: 0 }, { x: 2400, duration: 8.6, ease: 'none', repeat: 1 }, T + 1.6);

    /* papan neon berkelip lembut */
    tl.to(q('.star-dot'), { opacity: 0.35, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 15, immediateRender: false }, T + 0.2);

    /* Bobo & Piko mendarat */
    tl.fromTo(q('.bobo'), { y: -420, rotation: -10 }, { y: 0, rotation: 0, duration: 1.7, ease: 'power3.out' }, T + 0.5);
    tl.fromTo(q('.piko'), { y: -340, x: 80, rotation: 12 }, { y: 0, x: 0, rotation: 0, duration: 1.9, ease: 'power3.out' }, T + 0.7);
    tl.to(q('.bobo'), { scaleX: 1.24, scaleY: 0.86, duration: 0.12, ease: 'power2.out' }, T + 2.2);
    tl.to(q('.bobo'), { scaleX: 1.14, scaleY: 1.04, duration: 0.5, ease: 'elastic.out(1,0.45)' }, T + 2.32);
    tl.to(q('.bobo'), { scaleX: 1.14, scaleY: 1.14, duration: 0.3, ease: 'sine.out' }, T + 2.82);
    tl.to(q('.piko'), { y: -16, duration: 1.05, ease: 'sine.inOut', yoyo: true, repeat: 13, immediateRender: false }, T + 3.0);
    tl.to(q('.p-glow'), { scaleX: 1.14, opacity: 0.7, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 14, immediateRender: false }, T + 3.0);

    /* kucing masuk dari kanan */
    tl.fromTo(q('.catwrap'), { x: 600, opacity: 0 }, { x: 0, opacity: 1, duration: 2.2, ease: 'power3.out' }, T + 2.7);
    tl.to(q('.catwrap'), { y: -10, duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 4.6);
    tl.to(q('.cat-tail'), { rotation: 12, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 15, immediateRender: false }, T + 2.7);
    tl.to(q('.tr-steam'), { y: -16, opacity: 0.4, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 11, immediateRender: false }, T + 3.6);

    /* dialog 1: Kucing (5.2 s) */
    B.look(tl, q, 'bobo', 8, -2, T + 3.6, 0.4);
    B.brows(tl, q, true, 10, T + 3.8);
    B.pikoMood(tl, q, 'wow', T + 3.8, 0.3);
    B.look(tl, q, 'piko', 8, 0, T + 3.7, 0.35);
    tl.to(q('.cat-arm.r'), { rotation: -46, duration: 0.5, ease: 'back.out(2)' }, T + 4.8);
    tl.to(q('.cat-tray'), { y: 34, x: -58, duration: 0.5, ease: 'back.out(2)' }, T + 4.85);
    B.say(tl, q, 'kucing', T + 5.2, 3.7);
    tl.to(q('.cat-pupil'), { x: 3, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 5.2);
    tl.to(q('.cat-eye'), { scaleY: 0.15, duration: 0.1, ease: 'power2.in' }, T + 9.5);
    tl.to(q('.cat-eye'), { scaleY: 1, duration: 0.14, ease: 'power2.out' }, T + 9.62);
    B.blink(tl, q, 'bobo', T + 10.2);

    /* Bobo menjawab (12.6 s) */
    B.pikoMood(tl, q, 'normal', T + 11.8, 0.35);
    B.look(tl, q, 'bobo', 6, -3, T + 12.2, 0.4);
    B.say(tl, q, 'bobo', T + 12.6, 4.79);
    tl.to(q('.b-arm.l'), { rotation: 62, duration: 0.35, ease: 'back.out(2)' }, T + 12.5);
    tl.to(q('.b-arm.l'), { rotation: 30, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 13.2);
    tl.to(q('.b-arm.r'), { rotation: -36, duration: 0.4, ease: 'back.out(2)' }, T + 14.6);
    tl.to(q('.bobo'), { rotation: 3, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 13.0);
    B.look(tl, q, 'kucing', 0, 0, T + 12.8, 0.3);
    tl.to(q('.cat-mouth'), { scaleY: 1, duration: 0.2, ease: 'back.out(2)' }, T + 17.0);
    tl.to(q('.cat-mouth'), { scaleY: 0.35, duration: 0.2, ease: 'power2.out' }, T + 17.7);
    tl.to(q('.b-arm.l'), { rotation: 10, duration: 0.4, ease: 'power2.out' }, T + 17.8);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 0.4, ease: 'power2.out' }, T + 17.8);

    /* kios perlumbaan muncul (17.6 s) */
    tl.fromTo(q('.kios'), { opacity: 0, y: 420 }, { opacity: 1, y: 0, duration: 1.0, ease: 'back.out(1.5)' }, T + 17.5);
    tl.to(q('.kbtn'), { scale: 1.05, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 18.5);
    B.look(tl, q, 'bobo', 10, 2, T + 17.9, 0.35);
    B.look(tl, q, 'piko', 9, 2, T + 17.9, 0.3);
    B.pikoMood(tl, q, 'panic', T + 18.1, 0.25);
    B.brows(tl, q, true, 20, T + 18.0);
    tl.to(q('.bobo'), { x: 140, duration: 0.8, ease: 'power2.inOut' }, T + 18.3);
    tl.to(q('.b-arm.r'), { rotation: -104, duration: 0.5, ease: 'back.out(2)' }, T + 18.9);
    /* tekan butang */
    tl.to(q('.kbtn'), { scaleY: 0.72, scaleX: 1.08, duration: 0.12, ease: 'power2.in' }, T + 19.28);
    tl.to('#flash', { opacity: 0.6, duration: 0.08, ease: 'power1.in' }, T + 19.34);
    tl.to('#flash', { opacity: 0, duration: 0.3, ease: 'power1.out' }, T + 19.42);
    tl.to(q('.bobo'), { y: -34, duration: 0.22, ease: 'power2.out' }, T + 19.3);
    tl.to(q('.b-mouth'), { scaleY: 1, duration: 0.14, ease: 'back.out(2)' }, T + 19.3);
    tl.to(q('.piko'), { y: -50, x: -26, duration: 0.32, ease: 'power2.out' }, T + 19.32);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
