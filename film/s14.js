/* Scene 14 — Pulang ke Rumah (260–280s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* ---------- terowong: gelang & garis laju ---------- */
  var rings = '';
  for (var i = 0; i < 9; i++) {
    rings += '<div class="tr tr' + i + ' t' + (i % 3 + 1) + '"></div>';
  }
  var streaks = '', rs = B.rng(1414);
  for (var s = 0; s < 18; s++) {
    var ang = rs() * Math.PI * 2, rad = 150 + rs() * 430;
    var sx = 960 + Math.cos(ang) * rad, sy = 540 + Math.sin(ang) * rad;
    var len = 70 + Math.floor(rs() * 140);
    streaks += '<div class="streak st' + s + '" style="left:' + Math.round(sx) + 'px;top:' + Math.round(sy) + 'px;width:' + len + 'px;transform:rotate(' + Math.round(ang * 180 / Math.PI) + 'deg)"></div>';
  }

  var tunHtml =
  '<div class="tun" style="position:absolute;left:0;top:0;width:1920px;height:1080px;overflow:hidden;z-index:60">' +
    '<div class="tunnel">' +
      '<div class="tspin">' + rings + streaks + '</div>' +
    '</div>' +
    '<div style="position:absolute;left:600px;top:180px;width:720px;height:720px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.85) 0%,rgba(255,240,160,.35) 26%,rgba(255,160,230,.18) 48%,rgba(120,140,255,0) 70%)"></div>' +
    '<div class="bwrap" style="position:absolute;left:720px;top:350px;width:220px;height:300px;z-index:5;transform-origin:50% 50%">' +
      B.bobo('left:0;top:0;transform:scale(1.2)') +
    '</div>' +
    '<div class="pwrap" style="position:absolute;left:1010px;top:430px;width:160px;height:186px;z-index:5;transform-origin:50% 50%">' +
      B.piko('left:0;top:0;transform:scale(1.15)') +
    '</div>' +
  '</div>';

  /* ---------- bilik ---------- */
  var room =
  '<div class="room" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:1">' +
    '<div class="abs room-wall" style="left:0;top:0;width:1920px;height:800px;z-index:0"></div>' +
    '<div class="abs wall-trim" style="z-index:1"></div>' +
    '<div class="abs wall-base" style="z-index:0"></div>' +
    '<div class="abs" style="left:0;top:922px;width:1920px;height:5px;background:rgba(60,30,10,.18);z-index:1"></div>' +
    '<div class="abs" style="left:0;top:1004px;width:1920px;height:5px;background:rgba(60,30,10,.18);z-index:1"></div>' +
    '<div class="abs" style="left:520px;top:842px;width:5px;height:70px;background:rgba(60,30,10,.14);z-index:1"></div>' +
    '<div class="abs" style="left:1180px;top:862px;width:5px;height:70px;background:rgba(60,30,10,.14);z-index:1"></div>' +

    /* tingkap */
    '<div class="window" style="left:130px;top:120px;width:430px;height:350px;z-index:2">' +
      '<div class="wsun"></div>' +
      '<div class="wcloud" style="left:56px;top:110px;width:140px"></div>' +
      '<div class="wcloud" style="left:248px;top:190px;width:112px"></div>' +
      '<div class="abs" style="left:0;top:252px;width:430px;height:120px;background:linear-gradient(180deg,#9fe28c 0%,#5fbe72 100%)"></div>' +
      '<div class="cross-v"></div><div class="cross-h"></div>' +
    '</div>' +
    '<div class="curtain-rod" style="left:66px;top:86px;width:566px;z-index:3"></div>' +
    '<div class="curtain" style="left:80px;top:98px;width:68px;height:400px;z-index:3"></div>' +
    '<div class="curtain" style="left:562px;top:98px;width:68px;height:400px;z-index:3"></div>' +

    /* gambar bingkai */
    '<div class="frame-pic" style="left:680px;top:160px;width:150px;height:190px;background:linear-gradient(180deg,#bfe7ff,#e8f7ff);z-index:1"></div>' +
    '<div class="abs" style="left:726px;top:232px;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ffd75a,#f08a17);z-index:2"></div>' +
    '<div class="frame-pic" style="left:870px;top:190px;width:120px;height:140px;background:linear-gradient(180deg,#ffe8b0,#ffd27a);z-index:1"></div>' +
    '<div class="abs" style="left:902px;top:224px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff,#ffb3c7);z-index:2"></div>' +

    /* pokok */
    '<div class="plant" style="left:18px;top:600px;width:110px;height:190px;z-index:3">' +
      '<div class="leaf" style="left:24px;top:6px;width:56px;height:92px;transform:rotate(-24deg)"></div>' +
      '<div class="leaf" style="left:52px;top:0;width:54px;height:96px;transform:rotate(12deg)"></div>' +
      '<div class="leaf" style="left:4px;top:44px;width:50px;height:82px;transform:rotate(-58deg)"></div>' +
      '<div class="pot"></div>' +
    '</div>' +

    '<div class="gsh" style="left:130px;top:836px;width:680px;height:56px;z-index:4"></div>' +
    /* sofa */
    '<div class="sofa" style="left:120px;top:560px;width:690px;height:300px;z-index:5">' +
      '<div class="back" style="left:12px;top:0;width:666px;height:200px"></div>' +
      '<div class="arm" style="left:0;top:100px;width:84px;height:170px"></div>' +
      '<div class="arm" style="left:606px;top:100px;width:84px;height:170px"></div>' +
      '<div class="seat" style="left:76px;top:168px;width:538px;height:130px"></div>' +
      '<div class="cushion" style="left:100px;top:112px;width:150px;height:118px;transform:rotate(-7deg)"></div>' +
      '<div class="cushion" style="left:486px;top:108px;width:150px;height:118px;transform:rotate(6deg)"></div>' +
    '</div>' +

    /* kabinet TV */
    '<div class="gsh" style="left:1326px;top:686px;width:548px;height:52px;z-index:4"></div>' +
    '<div class="abs" style="left:1330px;top:510px;width:540px;height:190px;border-radius:16px 16px 10px 10px;background:linear-gradient(180deg,#c98f55 0%,#a86e38 46%,#7c4c22 100%);box-shadow:inset 0 10px 0 rgba(255,255,255,.25),inset 0 -10px 0 rgba(50,25,5,.3),0 14px 0 rgba(30,15,5,.35);z-index:5">' +
      '<div style="position:absolute;left:22px;top:26px;width:238px;height:62px;border-radius:10px;background:linear-gradient(180deg,#b87c44,#96602e);box-shadow:inset 0 6px 0 rgba(255,255,255,.2),inset 0 -6px 0 rgba(50,25,5,.28)"></div>' +
      '<div style="position:absolute;left:280px;top:26px;width:238px;height:62px;border-radius:10px;background:linear-gradient(180deg,#b87c44,#96602e);box-shadow:inset 0 6px 0 rgba(255,255,255,.2),inset 0 -6px 0 rgba(50,25,5,.28)"></div>' +
      '<div style="position:absolute;left:118px;top:50px;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff0b8,#ffc63a 60%,#b8781a 100%);box-shadow:0 3px 0 rgba(40,20,0,.3)"></div>' +
      '<div style="position:absolute;left:376px;top:50px;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff0b8,#ffc63a 60%,#b8781a 100%);box-shadow:0 3px 0 rgba(40,20,0,.3)"></div>' +
      '<div style="position:absolute;left:22px;top:108px;width:496px;height:64px;border-radius:10px;background:linear-gradient(180deg,#b0763f,#8e5a2a);box-shadow:inset 0 6px 0 rgba(255,255,255,.18),inset 0 -6px 0 rgba(50,25,5,.28)"></div>' +
    '</div>' +

    /* cahaya TV */
    '<div class="tvglow" style="left:1080px;top:-70px;width:1000px;height:840px;z-index:6"></div>' +

    /* TV */
    '<div class="tv" style="left:1376px;top:196px;width:450px;height:316px;z-index:8">' +
      '<div class="frame"></div>' +
      '<div class="screen">' +
        '<div class="tvoff"></div>' +
        '<div class="tvimg">' +
          '<div class="tvswirl"></div>' +
          '<div class="tvring r1"></div><div class="tvring r2"></div>' +
          '<div class="tvscan"></div>' +
        '</div>' +
        '<div class="tvglare"></div>' +
      '</div>' +
      '<div class="stand"></div>' +
      '<div class="led" style="background:#3d2230;box-shadow:none"></div>' +
    '</div>' +

    /* meja sisi + alat kawalan */
    '<div class="gsh" style="left:1370px;top:942px;width:280px;height:40px;z-index:4;opacity:.75"></div>' +
    '<div class="table" style="left:1360px;top:790px;width:280px;height:170px;z-index:6">' +
      '<div class="leg" style="left:24px"></div><div class="leg" style="left:234px"></div>' +
      '<div class="top"></div>' +
    '</div>' +
    '<div class="remote" style="left:1456px;top:678px;z-index:13"></div>' +

    /* watak */
    '<div class="gsh" style="left:330px;top:812px;width:270px;height:42px;opacity:.45;z-index:9"></div>' +
    '<div class="bwrap" style="position:absolute;left:350px;top:520px;width:220px;height:300px;transform-origin:50% 100%;z-index:12">' +
      B.bobo('left:0;top:0;transform:scale(1.22);z-index:1') +
    '</div>' +
    '<div class="gsh" style="left:848px;top:704px;width:150px;height:30px;opacity:.35;z-index:9"></div>' +
    '<div class="pwrap" style="position:absolute;left:840px;top:500px;width:160px;height:186px;transform-origin:50% 60%;z-index:12">' +
      B.piko('left:0;top:0;transform:scale(1.15);z-index:1') +
    '</div>' +
  '</div>';

  var html = '<div class="cam">' + room + tunHtml + '</div>';

  function anim(tl, q, t0) {
    var T = t0;

    /* ================= TEROWONG (0–4.2 s) ================= */
    tl.to(q('.tspin'), { rotation: 46, duration: 4.2, ease: 'none' }, T);
    for (var i = 0; i < 9; i++) {
      tl.fromTo(q('.tr' + i), { scale: 0.05, opacity: 0 }, { scale: 2.35, opacity: 0.9, duration: 4.2, ease: 'power1.in', immediateRender: false }, T + 0.02 + i * 0.28);
    }
    for (var s = 0; s < 18; s++) {
      tl.fromTo(q('.st' + s), { opacity: 0, scaleX: 0.2 }, { opacity: 0.85, scaleX: 1.8, duration: 0.9, ease: 'power1.out', repeat: 2, immediateRender: false }, T + 0.05 + (s % 6) * 0.25);
      tl.to(q('.st' + s), { opacity: 0, duration: 0.25, ease: 'power1.in' }, T + 0.9 * 3 + 0.05 + (s % 6) * 0.25);
    }

    /* Bobo & Piko berpusing dalam terowong */
    tl.fromTo(q('.tun .bwrap'), { x: -80, y: -40, rotation: -24, scale: 0.92 }, { x: 70, y: 40, rotation: -384, scale: 1.58, duration: 4.12, ease: 'power1.in' }, T + 0.03);
    tl.fromTo(q('.tun .pwrap'), { x: 80, y: 50, rotation: 18, scale: 0.92 }, { x: -60, y: -30, rotation: 390, scale: 1.52, duration: 4.12, ease: 'power1.in' }, T + 0.05);
    tl.to(q('.tun .b-arm.l'), { rotation: 120, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 0.1);
    tl.to(q('.tun .b-arm.r'), { rotation: -120, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 0.1);
    tl.to(q('.tun .p-arm.l'), { rotation: 70, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 0.15);
    tl.to(q('.tun .p-arm.r'), { rotation: -70, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 0.15);
    tl.to(q('.tun .b-mouth'), { scaleY: 1, duration: 0.2, ease: 'back.out(2)' }, T + 0.2);
    B.pikoMood(tl, q, 'panic', T + 0.4, 0.3);

    /* kilat & pendaratan di ruang tamu */
    tl.to('#flash', { opacity: 1, duration: 0.16, ease: 'power1.in' }, T + 4.02);
    tl.to('#flash', { opacity: 0, duration: 0.55, ease: 'power1.out' }, T + 4.18);
    tl.set(q('.tun'), { autoAlpha: 0 }, T + 4.2);

    /* ================= KAMERA BILIK ================= */
    tl.fromTo(q('.cam'), { scale: 1.035, x: 18, y: 8 }, { scale: 1.0, x: 0, y: 0, duration: 4.2, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.045, x: -22, y: -2, duration: 6.2, ease: 'sine.inOut' }, T + 8.2);
    tl.to(q('.cam'), { scale: 1.085, x: -44, y: 2, duration: 5.4, ease: 'sine.inOut' }, T + 14.4);

    /* pendaratan Bobo di sofa */
    tl.fromTo(q('.room .bwrap'), { y: -640, rotation: -16 }, { y: 0, rotation: 0, duration: 0.8, ease: 'power2.in' }, T + 4.3);
    tl.to(q('.room .bwrap'), { scaleY: 0.84, scaleX: 1.08, duration: 0.12, ease: 'power2.out' }, T + 5.1);
    tl.to(q('.room .bwrap'), { scaleY: 1, scaleX: 1, duration: 0.6, ease: 'elastic.out(1, 0.38)' }, T + 5.22);

    /* pendaratan Piko */
    tl.fromTo(q('.room .pwrap'), { y: -760, rotation: 14 }, { y: 0, rotation: 0, duration: 0.95, ease: 'power2.in' }, T + 4.4);
    tl.to(q('.room .piko'), { y: -16, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 11, immediateRender: false }, T + 5.75);
    tl.to(q('.room .p-glow'), { scaleX: 1.14, opacity: 0.65, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 21, immediateRender: false }, T + 5.8);
    tl.to(q('.room .bobo'), { y: -7, duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 6.2);
    B.pikoMood(tl, q, 'wow', T + 5.55, 0.3);

    /* ================= DIALOG 1: Bobo (6.0 s, 2.87 s) ================= */
    B.brows(tl, q, true, 12, T + 5.7);
    B.look(tl, q, 'bobo', 7, -2, T + 5.6, 0.4);
    B.say(tl, q, 'bobo', T + 6.0, 2.87);
    tl.to(q('.room .b-arm.l'), { rotation: 126, duration: 0.4, ease: 'back.out(2)' }, T + 5.85);
    tl.to(q('.room .b-arm.r'), { rotation: -126, duration: 0.4, ease: 'back.out(2)' }, T + 5.85);
    tl.to(q('.room .b-arm.l'), { rotation: 108, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 6.35);
    tl.to(q('.room .b-arm.r'), { rotation: -108, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 6.35);
    tl.to(q('.room .b-arm.l'), { rotation: 10, duration: 0.5, ease: 'power2.out' }, T + 9.2);
    tl.to(q('.room .b-arm.r'), { rotation: -10, duration: 0.5, ease: 'power2.out' }, T + 9.2);
    B.brows(tl, q, false, 0, T + 9.8);
    B.look(tl, q, 'bobo', -8, 0, T + 10.2, 0.45);
    B.blink(tl, q, 'bobo', T + 10.9);

    /* ================= DIALOG 2: Piko (12.4 s, 3.72 s) ================= */
    B.pikoMood(tl, q, 'normal', T + 11.4, 0.3);
    B.look(tl, q, 'piko', -7, 0, T + 12.0, 0.35);
    B.say(tl, q, 'piko', T + 12.4, 3.72);
    tl.to(q('.room .p-arm.l'), { rotation: 34, duration: 0.4, ease: 'back.out(2)' }, T + 12.25);
    tl.to(q('.room .p-arm.r'), { rotation: -52, duration: 0.4, ease: 'back.out(2)' }, T + 12.25);
    tl.to(q('.room .p-arm.l'), { rotation: 18, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 6 }, T + 12.85);
    tl.to(q('.room .p-arm.r'), { rotation: -68, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 6 }, T + 12.85);
    B.look(tl, q, 'bobo', 8, -2, T + 12.5, 0.4);
    B.brows(tl, q, true, 8, T + 12.4);
    B.look(tl, q, 'bobo', 9, 0, T + 13.6, 0.45);
    B.brows(tl, q, false, 0, T + 14.2);
    B.blink(tl, q, 'bobo', T + 15.3);
    B.blink(tl, q, 'bobo', T + 16.05);

    /* ================= 16.4 s: Piko ambil alat kawalan ================= */
    tl.to(q('.room .pwrap'), { x: 300, y: -150, duration: 0.75, ease: 'power2.inOut' }, T + 16.4);
    tl.to(q('.room .p-arm.r'), { rotation: -88, duration: 0.45, ease: 'back.out(2)' }, T + 16.55);
    tl.to(q('.room .p-arm.l'), { rotation: 26, duration: 0.45, ease: 'back.out(2)' }, T + 16.55);
    tl.fromTo(q('.remote'), { x: 0, y: 0, rotation: 0, scale: 1 }, { x: -127, y: -323, rotation: 82, scale: 0.96, duration: 0.7, ease: 'power2.inOut' }, T + 16.75);
    tl.to(q('.remote'), { scale: 0.9, duration: 0.07, ease: 'power2.out' }, T + 17.47);
    tl.to(q('.remote'), { scale: 0.96, duration: 0.12, ease: 'power2.out' }, T + 17.54);

    /* ================= 17.5 s: TV menyala ================= */
    tl.to(q('.tvimg'), { opacity: 1, duration: 0.3, ease: 'power1.out' }, T + 17.5);
    tl.to(q('.tvoff'), { opacity: 0, duration: 0.3, ease: 'power1.out' }, T + 17.5);
    tl.to(q('.led'), { backgroundColor: '#5dff8a', boxShadow: '0 0 14px #5dff8a', duration: 0.3, ease: 'power1.out' }, T + 17.5);
    tl.to(q('.tvglow'), { opacity: 0.9, duration: 0.5, ease: 'power2.out' }, T + 17.5);
    tl.to(q('.tvglow'), { opacity: 0.68, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 2, immediateRender: false }, T + 18.0);
    tl.to(q('.tvswirl'), { rotation: 360, duration: 3.0, ease: 'none', repeat: 3 }, T + 17.5);
    tl.to(q('.tvring.r1'), { rotation: -360, duration: 6.0, ease: 'none', repeat: 1 }, T + 17.5);
    tl.to(q('.tvring.r2'), { rotation: 360, duration: 4.5, ease: 'none', repeat: 1 }, T + 17.5);
    tl.fromTo(q('.tvscan'), { y: 0 }, { y: 300, duration: 1.5, ease: 'none', repeat: 9, immediateRender: false }, T + 17.6);

    /* reaksi menonton */
    B.look(tl, q, 'piko', 8, -1, T + 17.6, 0.35);
    B.look(tl, q, 'bobo', 9, -3, T + 17.7, 0.4);
    B.brows(tl, q, true, 14, T + 17.7);
    B.pikoMood(tl, q, 'wow', T + 18.2, 0.3);
    B.blink(tl, q, 'bobo', T + 18.7);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
