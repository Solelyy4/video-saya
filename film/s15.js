/* Babak 15 — Pertarungan Teknologi (07:00–07:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  var bars = '';
  var bx = [110, 205, 315, 425, 535, 645, 735];
  for (var i = 0; i < bx.length; i++) {
    bars += '<div class="barrier bb' + i + '" style="left:' + bx[i] + 'px;top:520px;width:20px;height:460px;"></div>';
  }

  /* nota muzik untuk mod hiburan */
  var notes = '';
  var np = [[1150, 560], [1260, 470], [1390, 520], [1530, 470], [1660, 560], [1210, 650], [1470, 640], [1610, 660]];
  for (var n = 0; n < np.length; n++) {
    notes += '<div class="note nn' + n + '" style="left:' + np[n][0] + 'px;top:' + np[n][1] + 'px;opacity:0;"></div>';
  }

  var html =
  '<div class="cam">' +
    B.caveSet() +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,24,.4),rgba(4,8,24,0) 30%,rgba(4,8,24,0) 72%,rgba(4,8,24,.44));z-index:2;"></div>' +
    /* aura penjaga */
    '<div class="abs pgAura" style="left:1120px;top:250px;width:580px;height:780px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,140,70,.3),rgba(255,140,70,0) 68%);opacity:.8;z-index:3;"></div>' +
    '<div class="abs disco" style="left:960px;top:420px;width:900px;height:660px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,127,217,.32) 0%,rgba(120,235,255,.22) 42%,rgba(120,235,255,0) 70%);opacity:0;z-index:3;"></div>' +
    /* konsol butang */
    '<div class="ctrlBox" style="position:absolute;left:1060px;top:640px;width:150px;height:300px;z-index:9;">' +
      '<div class="abs" style="left:0;top:80px;width:150px;height:220px;border-radius:20px 20px 14px 14px;background:linear-gradient(180deg,#5a70a4,#26365e);box-shadow:inset 0 8px 0 rgba(255,255,255,.2),inset -12px 0 0 rgba(0,0,0,.24),0 10px 0 rgba(0,0,0,.3);"></div>' +
      '<div class="abs" style="left:24px;top:170px;width:102px;height:56px;border-radius:10px;background:linear-gradient(180deg,#0c1a3a,#07102a);box-shadow:inset 0 0 0 3px #3a4e8e;"></div>' +
      '<div class="abs bxScr" style="left:34px;top:190px;width:22px;height:16px;border-radius:4px;background:#ff5a5a;box-shadow:0 0 10px rgba(255,90,90,.8);"></div>' +
      '<div class="abs" style="left:62px;top:190px;width:50px;height:16px;border-radius:4px;background:repeating-linear-gradient(90deg,#35d6ff 0 8px,rgba(0,0,0,0) 8px 14px);"></div>' +
      '<div class="abs btnGlow" style="left:14px;top:6px;width:122px;height:122px;border-radius:50%;background:radial-gradient(circle,rgba(255,90,80,.65),rgba(255,90,80,0) 68%);opacity:.55;"></div>' +
      '<div class="abs" style="left:8px;top:0;width:134px;height:134px;border-radius:50%;border:7px solid #6f84b4;box-shadow:inset 0 0 0 5px #2a3a64,0 8px 0 rgba(0,0,0,.3);"></div>' +
      '<div class="abs bigBtn" style="left:30px;top:22px;width:90px;height:90px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#ffb0a0 0%,#ff4a3a 46%,#b01c1c 100%);box-shadow:inset -8px -10px 0 rgba(80,0,0,.35),0 0 24px rgba(255,80,60,.65);"></div>' +
      '<div class="abs" style="left:52px;top:100px;width:46px;height:8px;border-radius:4px;background:rgba(255,255,255,.5);"></div>' +
    '</div>' +
    /* kabel konsol ke penjaga */
    '<div class="abs" style="left:1200px;top:868px;width:190px;height:12px;border-radius:6px;background:linear-gradient(180deg,#4a5c8c,#24305a);"></div>' +
    /* Robot Penjaga */
    '<div class="pgW" style="position:absolute;left:1320px;top:520px;width:300px;height:420px;transform:scale(1.12);transform-origin:50% 100%;z-index:10;">' + B.penjaga('left:0;top:0;') + '</div>' +
    /* port sambungan pada badan penjaga */
    '<div class="abs portGlow" style="left:1400px;top:670px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle,rgba(255,127,217,.55),rgba(255,127,217,0) 68%);opacity:.35;z-index:11;"></div>' +
    '<div class="abs port" style="left:1448px;top:726px;width:64px;height:76px;border-radius:16px;background:linear-gradient(180deg,#14224a,#0a1230);box-shadow:inset 0 0 0 5px #7c8fc0,0 0 20px rgba(255,127,217,.5);z-index:12;">' +
      '<div class="abs" style="left:15px;top:15px;width:34px;height:46px;border-radius:8px;background:repeating-linear-gradient(180deg,#ff7fd9 0 6px,#35d6ff 6px 12px);box-shadow:0 0 14px rgba(255,127,217,.8);"></div>' +
    '</div>' +
    /* percikan di port */
    '<div class="abs spark cyan spP0" style="left:1452px;top:700px;width:20px;height:20px;opacity:0;z-index:15;"></div>' +
    '<div class="abs spark cyan spP1" style="left:1496px;top:688px;width:16px;height:16px;opacity:0;z-index:15;"></div>' +
    '<div class="abs spark cyan spP2" style="left:1508px;top:760px;width:18px;height:18px;opacity:0;z-index:15;"></div>' +
    '<div class="abs spark spP3" style="left:1436px;top:790px;width:16px;height:16px;opacity:0;z-index:15;"></div>' +
    /* panel holo KIKO */
    '<div class="abs holoPad" style="left:1110px;top:470px;width:210px;height:150px;border-radius:16px;background:linear-gradient(180deg,rgba(16,48,96,.88),rgba(8,26,64,.92));box-shadow:0 0 0 4px rgba(90,225,255,.75),0 0 28px rgba(70,210,255,.6);opacity:0;z-index:14;">' +
      '<div class="abs" style="left:18px;top:18px;width:174px;height:10px;border-radius:5px;background:rgba(120,235,255,.7);box-shadow:0 26px 0 rgba(120,235,255,.45),0 52px 0 rgba(120,235,255,.3);"></div>' +
      '<div class="abs padFill" style="left:18px;top:98px;width:0px;height:14px;border-radius:7px;background:linear-gradient(90deg,#35d6ff,#7dffd8);box-shadow:0 0 14px rgba(90,225,255,.8);"></div>' +
      '<div class="abs" style="left:18px;top:98px;width:174px;height:14px;border-radius:7px;box-shadow:inset 0 0 0 2px rgba(120,235,255,.5);"></div>' +
      '<div class="abs" style="left:28px;top:124px;width:14px;height:14px;border-radius:50%;background:#7dffd8;box-shadow:40px 0 0 #ffcf4a,80px 0 0 #ff7fd9,120px 0 0 #35d6ff;"></div>' +
    '</div>' +
    /* garis sambungan Sara → KIKO */
    '<div class="abs linkBeam" style="left:600px;top:700px;width:800px;height:8px;border-radius:4px;background:repeating-linear-gradient(90deg,rgba(120,240,255,.9) 0 30px,rgba(120,240,255,.12) 30px 52px);box-shadow:0 0 16px rgba(120,240,255,.7);transform-origin:0 50%;opacity:0;z-index:6;"></div>' +
    /* kanak-kanak */
    '<div class="kDanW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('danial', 'left:150px;top:662px;transform:scale(.9);') + '</div>' +
    '<div class="kAmirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('amir', 'left:320px;top:644px;transform:scale(.92);') + '</div>' +
    '<div class="kSaraW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('sara', 'left:492px;top:650px;transform:scale(.92);') + '</div>' +
    /* KIKO */
    '<div class="kikoWrap" style="position:absolute;left:700px;top:290px;width:156px;height:150px;transform:scale(.88);z-index:16;">' + B.kiko('left:0;top:0;') + '</div>' +
    /* palang tenaga */
    '<div class="barrierW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:30;">' + bars + '</div>' +
    '<div class="abs barrierFlash" style="left:40px;top:500px;width:800px;height:480px;border-radius:40px;background:radial-gradient(ellipse,rgba(255,90,70,.55),rgba(255,90,70,0) 70%);opacity:0;z-index:29;"></div>' +
    /* sinar zap dari penjaga */
    '<div class="abs zapA" style="left:380px;top:608px;width:1080px;height:10px;border-radius:5px;background:linear-gradient(90deg,#ff4a3a,#ffe08a,#ff4a3a);box-shadow:0 0 22px rgba(255,90,70,.9);transform-origin:0 50%;transform:rotate(10.4deg);opacity:0;z-index:13;"></div>' +
    /* lampu disko & nota */
    '<div class="abs discoBall" style="left:1420px;top:30px;width:86px;height:86px;border-radius:50%;background:repeating-linear-gradient(45deg,#e8f8ff 0 8px,#8fd8ff 8px 16px,#ff9fe0 16px 24px,#ffe08a 24px 32px);box-shadow:0 0 30px rgba(160,230,255,.8),inset -10px -10px 0 rgba(40,60,120,.3);opacity:0;z-index:18;"></div>' +
    '<div class="notesW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:20;">' + notes + '</div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    /* kamera */
    tl.fromTo(q('.cam'), { scale: 1.03, x: 0, y: 0 }, { scale: 1.03, x: -10, y: 0, duration: 6.4, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.16, x: -240, y: 10, duration: 2.4, ease: 'sine.inOut' }, T + 6.4);
    tl.to(q('.cam'), { scale: 1.22, x: -320, y: 20, duration: 2.2, ease: 'sine.inOut' }, T + 9.4);
    tl.to(q('.cam'), { scale: 1.12, x: -100, y: 8, duration: 2.6, ease: 'sine.inOut' }, T + 14.0);
    tl.to(q('.cam'), { scale: 1.16, x: 110, y: 4, duration: 2.6, ease: 'sine.inOut' }, T + 22.6);
    tl.to(q('.cam'), { scale: 1.1, x: -90, y: 0, duration: 2.2, ease: 'sine.inOut' }, T + 27.8);

    tl.set(q('.zapA'), { opacity: 0 }, T);
    tl.set(q('.holoPad'), { opacity: 0, scale: 0.5, transformOrigin: '50% 50%' }, T);
    tl.set(q('.linkBeam'), { opacity: 0 }, T);
    tl.set(q('.disco'), { opacity: 0 }, T);
    tl.set(q('.discoBall'), { opacity: 0, transformOrigin: '50% 0%' }, T);
    tl.set(q('.barrierFlash'), { opacity: 0 }, T);
    tl.set(q('.pgAura'), { opacity: 0.8 }, T);

    tl.to(q('.pgAura'), { opacity: 1, scale: 1.05, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 14, immediateRender: false }, T);
    tl.to(q('.portGlow'), { opacity: 0.8, scale: 1.1, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T);

    /* ===== 420–426: Amir memberi gangguan ===== */
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.2, ease: 'back.out(2)' }, T + 0.45);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: -150, duration: 0.35, ease: 'back.out(2)' }, T + 0.5);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: 140, duration: 0.35, ease: 'back.out(2)' }, T + 0.5);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: -110, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 15 }, T + 0.9);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: 100, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 15 }, T + 0.9);
    tl.to(q('.kAmirW'), { y: -18, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 12 }, T + 0.6);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: -8, duration: 0.35, ease: 'back.out(2)' }, T + 0.45);
    B.brows(tl, q, '.kAmirW .amir', true, T + 0.5, 10);

    /* penjaga mengesan Amir, 421 electric */
    tl.to(q('.pgW .pg-head'), { rotation: 6, duration: 0.35, ease: 'back.out(2)' }, T + 0.8);
    tl.to(q('.pgW .pg-arm.l'), { rotation: 34, duration: 0.4, ease: 'back.out(2)' }, T + 0.9);
    tl.to(q('.pgW .pg-core'), { scale: 1.16, duration: 0.12, ease: 'sine.out', yoyo: true, repeat: 5 }, T + 1.0);
    tl.to(q('.pgW .pg-eye'), { scaleY: 1.4, scaleX: 1.3, duration: 0.2 }, T + 0.9);
    tl.to(q('.pgW .pg-eye'), { backgroundColor: '#ff3a3a', boxShadow: '0 0 14px #ff3a3a, 0 0 34px rgba(255,58,58,.75)', duration: 0.3 }, T + 1.0);
    /* 422 zap ke arah palang */
    tl.to(q('.zapA'), { opacity: 1, duration: 0.08 }, T + 2.0);
    tl.to(q('.zapA'), { opacity: 0.3, duration: 0.08, yoyo: true, repeat: 2 }, T + 2.1);
    tl.to(q('.zapA'), { opacity: 0, duration: 0.15 }, T + 2.5);
    tl.to(q('.barrierFlash'), { opacity: 0.95, duration: 0.1 }, T + 2.1);
    tl.to(q('.barrierFlash'), { opacity: 0, duration: 0.35 }, T + 2.25);
    tl.to(q('.barrierW .barrier'), { x: 5, duration: 0.05, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T + 2.1);
    tl.to(q('.barrierW .barrier'), { x: 0, duration: 0.1 }, T + 2.5);
    /* 424 boing: Amir terpelanting ke belakang */
    tl.to(q('.kAmirW'), { x: -34, duration: 0.22, ease: 'power2.out' }, T + 3.95);
    tl.to(q('.kAmirW'), { y: 0, duration: 0.1 }, T + 4.0);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: 0, duration: 0.3 }, T + 4.3);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 6, duration: 0.3 }, T + 4.2);
    B.sad(tl, q, '.kAmirW .amir', true, T + 4.4);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 0.7, scaleX: 1.2, duration: 0.2 }, T + 4.4);

    /* Sara & Danial memerhati */
    B.look(tl, q, '.kSaraW .sara', 8, -4, T + 0.6, 0.35);
    B.look(tl, q, '.kDanW .danial', 8, -4, T + 0.6, 0.35);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 5, duration: 0.35 }, T + 0.6);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 5, duration: 0.35 }, T + 0.7);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1.4, scaleX: 0.9, duration: 0.2, ease: 'back.out(2)' }, T + 2.1);
    tl.to(q('.kSaraW .sara .k-mouth'), { scaleY: 1.4, scaleX: 0.9, duration: 0.2, ease: 'back.out(2)' }, T + 2.1);
    tl.to(q('.kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 3.6);

    /* ===== 426–430: KIKO meluncur ke port penjaga ===== */
    B.kikoMood(tl, q, 'scan', T + 5.9);
    tl.to(q('.kikoWrap'), { x: 630, duration: 2.6, ease: 'power1.inOut' }, T + 6.0);
    tl.to(q('.kikoWrap'), { y: -46, duration: 0.5, ease: 'sine.out' }, T + 6.0);
    tl.to(q('.kikoWrap'), { y: 360, duration: 2.1, ease: 'power2.inOut' }, T + 6.5);
    tl.to(q('.kikoWrap'), { rotation: 18, duration: 0.6, ease: 'sine.out' }, T + 6.0);
    tl.to(q('.kikoWrap'), { rotation: 0, duration: 0.5, ease: 'sine.inOut' }, T + 7.7);
    tl.to(q('.portGlow'), { scale: 1.5, opacity: 1, duration: 0.25, ease: 'back.out(2)' }, T + 8.55);
    tl.to(q('.port'), { scale: 1.12, duration: 0.18, ease: 'back.out(2)' }, T + 8.55);
    tl.to(q('.port'), { scale: 1, duration: 0.25 }, T + 8.78);
    tl.to(q('.spP0, .spP1, .spP2, .spP3'), { opacity: 1, scale: 1.5, duration: 0.15, ease: 'sine.out' }, T + 8.55);
    tl.to(q('.spP0, .spP1, .spP2, .spP3'), { opacity: 0, scale: 0.4, duration: 0.45, ease: 'sine.in' }, T + 8.72);
    /* Sara melangkah, mengangkat tangan mengawal KIKO */
    tl.to(q('.kSaraW'), { x: 34, duration: 0.4, ease: 'power2.out' }, T + 8.0);
    B.walk(tl, q, '.kSaraW .sara', T + 8.0, 0.45, 0.22);
    tl.to(q('.kSaraW .sara .k-leg, .kSaraW .sara .k-arm'), { rotation: 0, duration: 0.2 }, T + 8.5);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -96, duration: 0.35, ease: 'back.out(2)' }, T + 7.4);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -112, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 13 }, T + 8.0);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 8, duration: 0.35 }, T + 7.5);
    B.brows(tl, q, '.kSaraW .sara', true, T + 7.5, 9);
    tl.to(q('.kDanW'), { x: 26, duration: 0.4, ease: 'power2.out' }, T + 9.8);
    B.walk(tl, q, '.kDanW .danial', T + 9.8, 0.45, 0.22);
    tl.to(q('.kDanW .danial .k-leg, .kDanW .danial .k-arm'), { rotation: 0, duration: 0.2 }, T + 10.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 8, duration: 0.35 }, T + 9.8);

    /* 430–431: palang tenaga turun */
    tl.to(q('.barrierW .barrier'), { scaleY: 0, autoAlpha: 0, duration: 0.5, stagger: 0.05, ease: 'back.in(1.6)', transformOrigin: '50% 100%' }, T + 10.4);

    /* ===== 431.2–436: Danial berlari ke konsol ===== */
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -70, duration: 0.3 }, T + 11.1);
    tl.to(q('.kDanW'), { x: 696, duration: 4.5, ease: 'none' }, T + 11.3);
    B.walk(tl, q, '.kDanW .danial', T + 11.4, 4.2, 0.2);
    tl.to(q('.kDanW'), { y: -44, duration: 0.35, ease: 'power2.out' }, T + 15.0);
    tl.to(q('.kDanW'), { y: 0, duration: 0.3, ease: 'power2.in' }, T + 15.35);
    tl.to(q('.kDanW .danial .k-leg, .kDanW .danial .k-arm'), { rotation: 0, duration: 0.2 }, T + 15.85);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -106, duration: 0.3, ease: 'back.out(2)' }, T + 16.9);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 4, duration: 0.3 }, T + 16.9);

    /* 432.6 scan / 433.2 holo: KIKO menggodam */
    tl.to(q('.linkBeam'), { opacity: 1, duration: 0.3 }, T + 12.2);
    tl.to(q('.linkBeam'), { opacity: 0.45, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 12.6);
    tl.to(q('.kikoWrap'), { x: 634, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 2 }, T + 12.5);
    B.kikoMood(tl, q, 'scan', T + 12.4);
    tl.to(q('.pgW .pg-body'), { x: 4, duration: 0.06, yoyo: true, repeat: 13, ease: 'sine.inOut' }, T + 12.6);
    tl.to(q('.holoPad'), { opacity: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, T + 13.2);
    tl.to(q('.padFill'), { width: 158, duration: 2.6, ease: 'sine.inOut' }, T + 13.5);

    /* 434.2 electric: percikan bertenaga */
    tl.to(q('.spP0, .spP1, .spP2, .spP3'), { opacity: 1, scale: 1.6, duration: 0.14, ease: 'sine.out' }, T + 14.2);
    tl.to(q('.spP0, .spP1, .spP2, .spP3'), { opacity: 0, scale: 0.4, duration: 0.4, ease: 'sine.in' }, T + 14.36);
    tl.to(q('.pgW'), { x: -5, duration: 0.055, yoyo: true, repeat: 7, ease: 'sine.inOut' }, T + 14.2);
    tl.to(q('.pgW'), { x: 0, duration: 0.1 }, T + 14.7);
    /* 435.2 clink: KIKO masuk sepenuhnya */
    tl.to(q('.kikoWrap'), { y: 368, duration: 0.25, ease: 'power2.out' }, T + 15.2);
    tl.to(q('.portGlow'), { opacity: 1, scale: 1.7, duration: 0.2, ease: 'sine.out' }, T + 15.2);
    tl.to(q('.portGlow'), { opacity: 0.7, scale: 1.2, duration: 0.3 }, T + 15.42);

    /* ===== 436.5–439: Danial menekan butang ===== */
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -52, duration: 0.22, ease: 'power2.in' }, T + 17.2);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: 6, duration: 0.22 }, T + 17.2);
    tl.to(q('.bigBtn'), { scale: 0.9, y: 7, duration: 0.12, ease: 'power2.in' }, T + 17.6);
    tl.to(q('.btnGlow'), { opacity: 1, scale: 1.4, duration: 0.15 }, T + 17.6);
    tl.to(q('.bxScr'), { backgroundColor: '#7dffd8', boxShadow: '0 0 12px rgba(125,255,216,.9)', duration: 0.2 }, T + 17.65);
    tl.to(q('.holoPad'), { opacity: 0, scale: 0.6, duration: 0.3 }, T + 17.7);
    tl.to(q('.linkBeam'), { opacity: 0, duration: 0.3 }, T + 17.7);

    /* penjaga membeku seketika */
    tl.to(q('.pgW'), { x: 0, duration: 0.1 }, T + 17.7);
    tl.to(q('.pgW .pg-arm.l'), { rotation: 0, duration: 0.25 }, T + 17.75);
    tl.to(q('.pgW .pg-head'), { rotation: 0, duration: 0.25 }, T + 17.75);
    tl.to(q('.pgW .pg-eye'), { backgroundColor: '#7dffd8', boxShadow: '0 0 16px #7dffd8, 0 0 36px rgba(125,255,216,.7)', scaleY: 0.6, scaleX: 1.3, duration: 0.25, ease: 'back.out(2)' }, T + 17.95);

    /* Danial melompat ke belakang, terkejut */
    tl.to(q('.kDanW'), { x: 600, duration: 0.7, ease: 'back.out(1.4)' }, T + 18.2);
    tl.to(q('.kDanW .danial .k-arm.r, .kDanW .danial .k-torso'), { rotation: 0, duration: 0.3 }, T + 18.2);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1.7, scaleX: 0.85, duration: 0.2, ease: 'back.out(2)' }, T + 18.4);
    B.brows(tl, q, '.kDanW .danial', true, T + 18.4, 11);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -8, duration: 0.3, ease: 'back.out(2)' }, T + 18.4);

    /* ===== 438.2: mod hiburan aktif! ===== */
    tl.to(q('.discoBall'), { opacity: 1, duration: 0.4, ease: 'back.out(2)' }, T + 18.2);
    tl.to(q('.discoBall'), { rotation: 14, duration: 0.55, ease: 'sine.inOut', yoyo: true, repeat: 19 }, T + 18.5);
    tl.to(q('.disco'), { opacity: 0.9, duration: 0.6, ease: 'sine.out' }, T + 18.2);
    tl.to(q('.disco'), { opacity: 0.35, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 11, immediateRender: false }, T + 18.8);
    tl.to(q('.pgW .pg-eye'), { backgroundColor: '#ff7fd9', boxShadow: '0 0 16px #ff7fd9, 0 0 36px rgba(255,127,217,.75)', scaleY: 1.15, scaleX: 1.2, duration: 0.25 }, T + 18.2);
    tl.to(q('.pgW .pg-core'), { boxShadow: '0 0 0 12px #1c2742, 0 0 0 18px #55688c, 0 0 46px 18px rgba(120,235,255,.85)', duration: 0.3 }, T + 18.2);
    tl.to(q('.pgAura'), { background: 'radial-gradient(ellipse, rgba(255,127,217,.36), rgba(120,235,255,0) 68%)', duration: 0.5 }, T + 18.2);
    /* tarian penjaga */
    tl.to(q('.pgW'), { y: -16, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 37, immediateRender: false }, T + 18.3);
    tl.to(q('.pgW'), { rotation: -6, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 27, immediateRender: false }, T + 18.3);
    tl.to(q('.pgW .pg-arm.l'), { rotation: -118, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 27, immediateRender: false }, T + 18.3);
    tl.to(q('.pgW .pg-arm.r'), { rotation: 102, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 27, immediateRender: false }, T + 18.3);
    tl.to(q('.pgW .pg-head'), { rotation: 9, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 27, immediateRender: false }, T + 18.3);
    tl.to(q('.pgW .pg-leg.l'), { rotation: -8, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 27, immediateRender: false }, T + 18.3);
    tl.to(q('.pgW .pg-leg.r'), { rotation: 8, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 27, immediateRender: false }, T + 18.3);
    tl.to(q('.pgW .pg-core'), { scale: 1.14, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 37, immediateRender: false }, T + 18.3);

    /* nota muzik terapung */
    for (var c = 0; c < 4; c++) {
      var tc = T + 18.5 + c * 2.65;
      for (var k = 0; k < np.length; k++) {
        var sel = '.notesW .nn' + k;
        var ts = tc + k * 0.11;
        tl.fromTo(q(sel), { autoAlpha: 0, y: 40, scale: 0.5 }, { autoAlpha: 1, y: -70, scale: 1, duration: 0.85, ease: 'sine.out', immediateRender: false }, ts);
        tl.to(q(sel), { autoAlpha: 0, y: -190, duration: 1.1, ease: 'sine.in' }, ts + 0.85);
      }
    }

    /* k15a Danial 439.4–442.68 */
    tl.to(q('.kikoWrap'), { y: 330, duration: 0.5, ease: 'back.out(1.6)' }, T + 19.6);
    B.say(tl, q, '.kDanW .danial .k-mouth', T + 19.4, 3.25);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.15 }, T + 19.15);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -5, duration: 0.3 }, T + 19.4);
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: -40, duration: 0.35, ease: 'back.out(2)' }, T + 20.2);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -30, duration: 0.35, ease: 'back.out(2)' }, T + 20.2);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: -3, duration: 0.3 }, T + 20.2);
    tl.to(q('.kDanW'), { x: 570, duration: 0.5, ease: 'power2.out' }, T + 21.2);
    tl.to(q('.kAmirW'), { x: 10, duration: 0.4, ease: 'power2.out' }, T + 20.6);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.2, ease: 'back.out(2)' }, T + 20.4);

    /* k15b Sara 443.4–447.45 */
    tl.to(q('.kSaraW .sara .k-head'), { rotation: -4, duration: 0.3, ease: 'back.out(2)' }, T + 23.1);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -84, duration: 0.35, ease: 'back.out(2)' }, T + 23.15);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -104, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 23.7);
    tl.to(q('.kSaraW .sara .k-arm.l'), { rotation: 24, duration: 0.35, ease: 'back.out(2)' }, T + 23.2);
    B.say(tl, q, '.kSaraW .sara .k-mouth', T + 23.4, 3.95);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 0, duration: 0.3 }, T + 23.7);
    B.brows(tl, q, '.kSaraW .sara', true, T + 23.15, 9);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 3, duration: 0.35 }, T + 23.5);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r, .kDanW .danial .k-torso'), { rotation: 0, duration: 0.35 }, T + 23.6);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 23.9);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 23.4);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: -140, duration: 0.35, ease: 'back.out(2)' }, T + 24.4);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: -112, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 24.9);
    B.sad(tl, q, '.kDanW .danial', true, T + 24.6);
    B.sad(tl, q, '.kAmirW .amir', false, T + 24.4);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.35 }, T + 27.2);
    tl.to(q('.kSaraW .sara .k-arm.l'), { rotation: 0, duration: 0.35 }, T + 27.2);

    /* 446.2 beep: KIKO gembira; 448.2 chime; 449.0 sparkle */
    B.kikoMood(tl, q, 'happy', T + 26.0);
    tl.to(q('.kikoWrap'), { y: 344, duration: 0.22, ease: 'sine.out' }, T + 26.2);
    tl.to(q('.kikoWrap'), { y: 330, duration: 0.3, ease: 'sine.out' }, T + 26.42);
    tl.to(q('.kikoWrap'), { rotation: 7, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 27.0);
    tl.to(q('.discoBall'), { y: -10, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 28.2);
    tl.to(q('.spark.spP0, .spark.spP2'), { opacity: 1, scale: 1.4, duration: 0.2, ease: 'sine.out' }, T + 29.0);
    tl.to(q('.spark.spP0, .spark.spP2'), { opacity: 0, duration: 0.4 }, T + 29.3);

    /* Danial & Amir mula ketawa kecil di hujung babak */
    tl.to(q('.kAmirW .amir .k-torso'), { y: -7, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 28.4);
    B.sad(tl, q, '.kDanW .danial', false, T + 28.2);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1.35, scaleX: 1.05, duration: 0.25 }, T + 28.3);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
