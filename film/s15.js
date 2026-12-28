/* Scene 15 — Tetamu daripada TV (280–300s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* ---------- bilik (sama dengan S14) ---------- */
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

    /* TV: ruang tamu mini + naga bertanam teh */
    '<div class="tv" style="left:1376px;top:196px;width:450px;height:316px;z-index:8">' +
      '<div class="frame"></div>' +
      '<div class="screen">' +
        '<div class="tvoff"></div>' +
        '<div class="tvimg"></div>' +
        '<div class="scr-room">' +
          '<div class="scr-win"></div>' +
          '<div class="scr-frame"></div>' +
          '<div style="position:absolute;left:22px;top:126px;width:84px;height:122px">' +
            '<div style="position:absolute;left:14px;top:24px;width:56px;height:40px;border-radius:26px 26px 8px 8px;background:linear-gradient(180deg,#ffe9a8,#ffc94a)"></div>' +
            '<div style="position:absolute;left:38px;top:62px;width:8px;height:46px;border-radius:4px;background:#6a5a4a"></div>' +
            '<div style="position:absolute;left:20px;top:106px;width:44px;height:10px;border-radius:5px;background:#54402c"></div>' +
          '</div>' +
          '<div class="scr-dino">' + B.dino('left:0;top:0;transform:scale(0.6);transform-origin:0 0', true) + '</div>' +
        '</div>' +
        '<div class="tvglare"></div>' +
      '</div>' +
      '<div class="stand"></div>' +
      '<div class="led" style="background:#5dff8a;box-shadow:0 0 14px #5dff8a"></div>' +
    '</div>' +

    /* meja sisi */
    '<div class="gsh" style="left:1370px;top:942px;width:280px;height:40px;z-index:4;opacity:.75"></div>' +
    '<div class="table" style="left:1360px;top:790px;width:280px;height:170px;z-index:6">' +
      '<div class="leg" style="left:24px"></div><div class="leg" style="left:234px"></div>' +
      '<div class="top"></div>' +
    '</div>' +
    '<div class="remote" style="left:1329px;top:355px;transform:rotate(82deg);z-index:13"></div>' +

    /* naga di luar TV */
    '<div class="gsh dsh" style="left:1060px;top:860px;width:250px;height:42px;opacity:0;z-index:9"></div>' +
    '<div class="dwrap" style="position:absolute;left:1050px;top:560px;width:260px;height:322px;transform-origin:50% 100%;z-index:14">' +
      B.dino('left:0;top:0;transform:none;z-index:1', true) +
    '</div>' +

    /* watak */
    '<div class="gsh" style="left:330px;top:812px;width:270px;height:42px;opacity:.45;z-index:9"></div>' +
    '<div class="bwrap" style="position:absolute;left:350px;top:520px;width:220px;height:300px;transform-origin:50% 100%;z-index:12">' +
      B.bobo('left:0;top:0;transform:scale(1.22);z-index:1') +
    '</div>' +
    '<div class="gsh" style="left:1148px;top:566px;width:150px;height:30px;opacity:.35;z-index:9"></div>' +
    '<div class="pwrap" style="position:absolute;left:1140px;top:350px;width:160px;height:186px;transform-origin:50% 60%;z-index:12">' +
      B.piko('left:0;top:0;transform:scale(1.15);z-index:1') +
    '</div>' +
  '</div>';

  var html = '<div class="cam">' + room + '</div>';

  function anim(tl, q, t0) {
    var T = t0;

    /* keadaan awal: TV hidup, naga dalam TV */
    tl.set(q('.scr-room'), { opacity: 1 }, T);
    tl.set(q('.scr-dino'), { opacity: 1 }, T);
    tl.set(q('.tvoff'), { opacity: 0 }, T);
    tl.set(q('.tvimg'), { opacity: 0 }, T);
    tl.set(q('.tvglow'), { opacity: 0.85 }, T);
    tl.set(q('.dwrap'), { autoAlpha: 0 }, T);

    /* kamera: lembut, kemudian push-in perlahan ke wajah */
    tl.fromTo(q('.cam'), { scale: 1.0, x: 0, y: 0 }, { scale: 1.03, x: -10, y: -2, duration: 9.6, ease: 'sine.inOut' }, T + 0.2);
    tl.to(q('.cam'), { scale: 1.15, x: 36, y: 14, duration: 8.6, ease: 'sine.inOut' }, T + 10.2);

    /* cahaya TV berdenyut lembut */
    tl.to(q('.tvglow'), { opacity: 0.68, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, T + 0.5);

    /* naga dalam TV menyeruput teh */
    tl.to(q('.scr-dino .dino-cup'), { x: -62, y: -34, rotation: -14, duration: 0.55, ease: 'sine.inOut' }, T + 0.25);
    tl.to(q('.scr-dino .dino-head'), { rotation: -5, duration: 0.3, ease: 'sine.inOut' }, T + 0.7);
    tl.to(q('.scr-dino .dino-cup'), { x: 0, y: 0, rotation: 0, duration: 0.55, ease: 'sine.inOut' }, T + 1.25);
    tl.to(q('.scr-dino .dino-head'), { rotation: 0, duration: 0.3, ease: 'sine.inOut' }, T + 1.5);

    /* watak & Piko mengapung */
    tl.to(q('.room .piko'), { y: -16, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 16, immediateRender: false }, T + 0.2);
    tl.to(q('.room .p-glow'), { scaleX: 1.14, opacity: 0.65, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 14, immediateRender: false }, T + 0.3);
    tl.to(q('.room .bobo'), { y: -7, duration: 1.35, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, T + 0.4);
    B.look(tl, q, 'bobo', 9, -3, T + 0.4, 0.5);
    B.look(tl, q, 'piko', 8, -1, T + 0.5, 0.4);
    B.brows(tl, q, true, 12, T + 0.6);
    B.pikoMood(tl, q, 'wow', T + 0.5, 0.3);

    /* ================= 1.9 s: TV berkilau — naga melangkah keluar ================= */
    tl.to(q('.tvglow'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, T + 1.95);
    tl.fromTo(q('.dwrap'), { x: 421, y: -443, scale: 0.62, rotation: -6, autoAlpha: 0 }, { x: 421, y: -443, scale: 0.64, rotation: 0, autoAlpha: 1, duration: 0.35, ease: 'power1.out' }, T + 2.0);
    tl.to(q('.scr-dino'), { opacity: 0, duration: 0.25, ease: 'power1.out' }, T + 2.05);
    tl.set(q('.scr-dino'), { autoAlpha: 0 }, T + 2.4);
    tl.to(q('.dwrap'), { x: 0, y: 0, scale: 0.98, duration: 1.8, ease: 'power2.inOut' }, T + 2.55);
    tl.to(q('.dwrap'), { rotation: -6, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 2.55);
    tl.to(q('.tvglow'), { opacity: 0.8, duration: 2.0, ease: 'sine.inOut' }, T + 2.5);

    /* pendaratan & cawan bergegar */
    tl.to(q('.dsh'), { opacity: 0.5, duration: 0.3, ease: 'power1.out' }, T + 4.2);
    tl.to(q('.dwrap'), { scaleX: 1.06, scaleY: 0.86, duration: 0.12, ease: 'power2.out' }, T + 4.35);
    tl.to(q('.dwrap'), { scaleX: 0.98, scaleY: 0.98, duration: 0.55, ease: 'elastic.out(1, 0.4)' }, T + 4.47);
    tl.to(q('.dwrap .dino-cup'), { y: -6, rotation: 4, duration: 0.14, ease: 'sine.out' }, T + 4.38);
    tl.to(q('.dwrap .dino-cup'), { y: 0, rotation: 0, duration: 0.3, ease: 'bounce.out' }, T + 4.52);

    /* naga melihat sekeliling */
    tl.to(q('.dwrap .dino-eye'), { scaleY: 0.14, duration: 0.09, ease: 'power2.in' }, T + 4.7);
    tl.to(q('.dwrap .dino-eye'), { scaleY: 1, duration: 0.14, ease: 'power2.out' }, T + 4.8);
    tl.to(q('.dwrap .dino-pupil'), { x: -9, duration: 0.4, ease: 'sine.inOut' }, T + 4.95);
    tl.to(q('.dwrap .dino-pupil'), { x: 6, duration: 0.5, ease: 'sine.inOut' }, T + 5.35);

    /* ================= DIALOG 1: naga (5.4 s, 2.67 s) ================= */
    B.look(tl, q, 'bobo', 9, 3, T + 5.1, 0.45);
    B.brows(tl, q, true, 16, T + 5.0);
    B.pikoMood(tl, q, 'wow', T + 4.9, 0.3);
    B.look(tl, q, 'piko', -6, 6, T + 5.2, 0.4);
    tl.to(q('.dwrap .dino-pupil'), { x: -8, duration: 0.5, ease: 'sine.inOut' }, T + 6.3);
    tl.to(q('.dwrap .dino-pupil'), { x: 4, duration: 0.5, ease: 'sine.inOut' }, T + 8.3);
    B.say(tl, q, 'dino', T + 5.4, 2.67);
    tl.to(q('.dwrap .dino-wing.l'), { rotation: -40, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 5.5);
    tl.to(q('.dwrap .dino-wing.r'), { rotation: 40, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 5.5);
    tl.to(q('.dwrap .dino-cheek.l'), { opacity: 1, duration: 0.4, ease: 'power1.out' }, T + 5.8);
    tl.to(q('.dwrap .dino-cheek.r'), { opacity: 1, duration: 0.4, ease: 'power1.out' }, T + 5.8);
    B.blink(tl, q, 'bobo', T + 8.3);
    B.pikoMood(tl, q, 'normal', T + 8.8, 0.35);
    B.look(tl, q, 'bobo', 6, 6, T + 8.6, 0.45);

    /* 8.9 s: naga menyeruput teh dengan tenang */
    tl.to(q('.tvglow'), { opacity: 0.68, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, T + 8.2);
    tl.to(q('.dwrap .dino-cup'), { x: -62, y: -34, rotation: -14, duration: 0.55, ease: 'sine.inOut' }, T + 8.95);
    tl.to(q('.dwrap .dino-head'), { rotation: -4, duration: 0.3, ease: 'sine.inOut' }, T + 9.45);
    tl.to(q('.dwrap .dino-cup'), { x: 0, y: 0, rotation: 0, duration: 0.55, ease: 'sine.inOut' }, T + 10.15);
    tl.to(q('.dwrap .dino-head'), { rotation: 0, duration: 0.3, ease: 'sine.inOut' }, T + 10.7);

    /* 11.0 s: Bobo & Piko bertukar pandangan */
    B.look(tl, q, 'bobo', 9, -1, T + 11.0, 0.35);
    B.look(tl, q, 'piko', -8, 0, T + 11.1, 0.35);
    tl.to(q('.room .bwrap'), { rotation: 2.5, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 11.0);
    tl.to(q('.dwrap .dino-pupil'), { x: -2, y: 2, duration: 0.5, ease: 'sine.inOut' }, T + 11.0);
    B.blink(tl, q, 'piko', T + 11.9);

    /* kedua-duanya memandang TV */
    B.look(tl, q, 'bobo', 9, -2, T + 12.1, 0.4);
    B.look(tl, q, 'piko', 8, -1, T + 12.2, 0.35);

    /* ================= DIALOG 2: Bobo (13.0 s, 2.58 s) ================= */
    B.brows(tl, q, true, 10, T + 12.6);
    B.say(tl, q, 'bobo', T + 13.0, 2.58);
    tl.to(q('.room .b-arm.r'), { rotation: -78, duration: 0.5, ease: 'back.out(2)' }, T + 14.75);
    tl.to(q('.room .b-arm.r'), { rotation: -10, duration: 0.55, ease: 'power2.out' }, T + 15.7);
    B.look(tl, q, 'piko', -8, 0, T + 12.7, 0.35);
    B.pikoMood(tl, q, 'normal', T + 13.0, 0.3);
    B.look(tl, q, 'piko', 8, -1, T + 15.4, 0.35);

    /* ================= 16.05 s: Piko terbang & tekan butang ================= */
    tl.to(q('.room .pwrap'), { x: 60, y: -6, duration: 0.65, ease: 'power2.inOut' }, T + 16.05);
    tl.to(q('.remote'), { x: 60, y: -6, duration: 0.65, ease: 'power2.inOut' }, T + 16.05);
    tl.to(q('.room .p-arm.r'), { rotation: -94, duration: 0.28, ease: 'back.out(2)' }, T + 16.5);
    tl.to(q('.remote'), { x: 66, duration: 0.07, ease: 'power2.out' }, T + 16.84);
    tl.to(q('.remote'), { x: 60, duration: 0.12, ease: 'power2.out' }, T + 16.92);

    /* ================= 16.9 s: TV dimatikan ================= */
    tl.to(q('.scr-room'), { opacity: 0.18, duration: 0.06, ease: 'none' }, T + 16.86);
    tl.to(q('.scr-room'), { opacity: 0.7, duration: 0.06, ease: 'none' }, T + 16.92);
    tl.to(q('.scr-room'), { opacity: 0, duration: 0.28, ease: 'power2.out' }, T + 16.98);
    tl.to(q('.tvoff'), { opacity: 1, duration: 0.28, ease: 'power2.out' }, T + 16.98);
    tl.to(q('.tvglow'), { opacity: 0, duration: 0.4, ease: 'power2.out' }, T + 16.94);
    tl.to(q('.led'), { backgroundColor: '#3d2230', boxShadow: 'none', duration: 0.3, ease: 'power2.out' }, T + 16.9);

    /* reaksi & naga terus menyeruput teh */
    B.look(tl, q, 'piko', 8, -1, T + 17.2, 0.35);
    B.look(tl, q, 'bobo', 9, -2, T + 17.3, 0.4);
    B.brows(tl, q, false, 0, T + 17.6);
    tl.to(q('.room .p-arm.r'), { rotation: 0, duration: 0.5, ease: 'power2.out' }, T + 17.6);
    tl.to(q('.room .p-arm.l'), { rotation: 0, duration: 0.5, ease: 'power2.out' }, T + 17.6);
    B.pikoMood(tl, q, 'normal', T + 17.5, 0.35);
    B.blink(tl, q, 'bobo', T + 17.9);
    B.blink(tl, q, 'bobo', T + 18.7);
    tl.to(q('.dwrap .dino-cup'), { x: -62, y: -34, rotation: -14, duration: 0.55, ease: 'sine.inOut' }, T + 17.35);
    tl.to(q('.dwrap .dino-head'), { rotation: -4, duration: 0.3, ease: 'sine.inOut' }, T + 17.85);
    tl.to(q('.dwrap .dino-cup'), { x: 0, y: 0, rotation: 0, duration: 0.55, ease: 'sine.inOut' }, T + 18.55);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
