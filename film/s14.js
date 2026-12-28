/* Babak 14 — Robot Penjaga (06:30–07:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* ---------- Shot A: monyet di pedestal, Robot Penjaga bangkit ---------- */
  var htmlA =
  '<div class="shot sA">' +
    '<div class="wA" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:50% 50%;">' +
      B.caveSet() +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,24,.38),rgba(4,8,24,0) 30%,rgba(4,8,24,0) 72%,rgba(4,8,24,.42));"></div>' +
      '<div class="abs" style="left:830px;top:470px;width:300px;height:360px;border-radius:50%;background:radial-gradient(ellipse,rgba(110,235,255,.25),rgba(110,235,255,0) 68%);"></div>' +
      /* rekahan lantai tempat penjaga bangkit */
      '<div class="abs crackGlow" style="left:1210px;top:886px;width:480px;height:96px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,160,90,.7),rgba(255,120,60,0) 70%);opacity:0.35;"></div>' +
      '<div class="abs crack" style="left:1250px;top:922px;width:400px;height:34px;border-radius:50%;background:#070b18;box-shadow:0 0 0 5px rgba(255,170,90,.45),0 0 36px rgba(255,140,70,.5);opacity:0.55;transform-origin:50% 50%;"></div>' +
      '<div class="abs pgGlow" style="left:1120px;top:420px;width:680px;height:560px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,160,80,.5),rgba(255,140,60,0) 68%);opacity:0;"></div>' +
      '<div class="abs pgRing" style="left:1200px;top:820px;width:500px;height:150px;border-radius:50%;border:10px solid rgba(255,180,100,.85);box-shadow:0 0 34px rgba(255,150,70,.8);opacity:0;"></div>' +
      /* monyet dengan kristal */
      '<div class="mkyA" style="position:absolute;left:835px;top:468px;width:118px;height:142px;transform:scale(1.05);z-index:6;">' + B.monkey('left:0;top:0;', 'holding') + '</div>' +
      /* Robot Penjaga */
      '<div class="pgWA" style="position:absolute;left:1310px;top:520px;width:300px;height:420px;transform:scale(1.15);transform-origin:50% 100%;z-index:10;">' + B.penjaga('left:0;top:0;') + '</div>' +
      '<div class="abs" style="left:1290px;top:930px;width:360px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.5),rgba(0,0,0,0) 70%);"></div>' +
    '</div>' +
  '</div>';

  /* ---------- Shot B: penjaga menghalang, imbasan & palang tenaga ---------- */
  var bars = '';
  var bx = [110, 205, 315, 425, 535, 645, 735];
  for (var i = 0; i < bx.length; i++) {
    bars += '<div class="barrier bb' + i + '" style="left:' + bx[i] + 'px;top:520px;width:20px;height:460px;transform-origin:50% 100%;transform:scaleY(0);"></div>';
  }

  var htmlB =
  '<div class="shot sB">' +
    B.caveSet() +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,24,.4),rgba(4,8,24,0) 30%,rgba(4,8,24,0) 72%,rgba(4,8,24,.44));"></div>' +
    /* aura penjaga */
    '<div class="abs pgAura" style="left:1130px;top:250px;width:580px;height:780px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,150,70,.34),rgba(255,150,70,0) 68%);opacity:0.7;"></div>' +
    /* jalur imbasan */
    '<div class="abs scanSpot" style="left:60px;top:560px;width:760px;height:440px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,110,90,.34),rgba(255,110,90,0) 70%);opacity:0;z-index:12;"></div>' +
    '<div class="abs scanBeam" style="left:470px;top:752px;width:980px;height:44px;border-radius:22px;background:linear-gradient(90deg,rgba(255,120,90,.03),rgba(255,130,90,.78));box-shadow:0 0 30px rgba(255,120,80,.55);transform-origin:100% 50%;opacity:0;z-index:12;"></div>' +
    /* Robot Penjaga */
    '<div class="pgW" style="position:absolute;left:1310px;top:520px;width:300px;height:420px;transform:scale(1.12);transform-origin:50% 100%;z-index:10;">' + B.penjaga('left:0;top:0;') + '</div>' +
    /* kanak-kanak */
    '<div class="kDanW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('danial', 'left:150px;top:662px;transform:scale(.9);') + '</div>' +
    '<div class="kAmirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('amir', 'left:320px;top:644px;transform:scale(.92);') + '</div>' +
    '<div class="kSaraW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('sara', 'left:492px;top:650px;transform:scale(.92);') + '</div>' +
    /* KIKO */
    '<div class="kikoWrap" style="position:absolute;left:700px;top:290px;width:156px;height:150px;transform:scale(.88);z-index:9;">' + B.kiko('left:0;top:0;') + '</div>' +
    /* palang tenaga */
    '<div class="barrierW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:30;">' + bars + '</div>' +
    '<div class="abs warnOverlay" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 50% 50%,rgba(255,40,40,0) 42%,rgba(255,40,40,.42) 100%);opacity:0;z-index:35;"></div>' +
  '</div>';

  var html = '<div class="cam">' + htmlA + htmlB + '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    tl.set(q('.sB'), { autoAlpha: 0 }, T);
    tl.set(q('.sA'), { autoAlpha: 1 }, T);

    /* ================= Shot A (0–5 s) ================= */
    tl.fromTo(q('.sA .wA'), { scale: 1.08, x: 26, y: 0 }, { scale: 1.0, x: 0, y: 0, duration: 5.2, ease: 'sine.out' }, T);
    tl.set(q('.pgWA'), { autoAlpha: 0, y: 280 }, T);
    tl.set(q('.pgGlow'), { opacity: 0, scale: 0.6 }, T);
    tl.set(q('.pgRing'), { opacity: 0, scale: 0.3 }, T);
    tl.set(q('.crack'), { scaleX: 0.25, opacity: 0.5 }, T);

    /* monyet menggoyang kristal 390.6 */
    tl.to(q('.mkyA'), { y: -12, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 0.2);
    tl.to(q('.mkyA .m-arm.r'), { rotation: -70, duration: 0.3, ease: 'back.out(2)' }, T + 0.35);
    tl.to(q('.mkyA .m-crystal'), { y: -6, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 0.3);

    /* 391.2 boom pertama: lantai bergetar */
    tl.to(q('.sA .wA'), { x: 12, duration: 0.06, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T + 1.2);
    tl.to(q('.sA .wA'), { x: 0, duration: 0.12 }, T + 1.58);
    tl.to(q('.crack'), { scaleX: 1, opacity: 1, duration: 0.4, ease: 'power2.out' }, T + 1.2);
    tl.to(q('.pgGlow'), { opacity: 0.8, scale: 0.9, duration: 0.5, ease: 'sine.out' }, T + 1.2);
    tl.to(q('.mkyA'), { y: -90, duration: 0.22, ease: 'power2.out' }, T + 1.2);
    tl.to(q('.mkyA'), { y: 0, duration: 0.3, ease: 'power2.in' }, T + 1.42);
    tl.to(q('.mkyA .m-arm.r'), { rotation: 20, duration: 0.3, ease: 'sine.out' }, T + 1.35);

    /* 392.2 electric: rekahan bercahaya */
    tl.to(q('.crackGlow'), { opacity: 1, scale: 1.12, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 2.2);

    /* 392.7 monyet melarikan diri ke kiri bersama kristal */
    tl.to(q('.mkyA'), { x: -220, duration: 0.42, ease: 'power1.in' }, T + 2.7);
    tl.to(q('.mkyA'), { y: -70, duration: 0.21, ease: 'power2.out' }, T + 2.7);
    tl.to(q('.mkyA'), { y: 0, duration: 0.21, ease: 'power2.in' }, T + 2.91);
    tl.to(q('.mkyA'), { x: -1050, duration: 1.5, ease: 'power1.in' }, T + 3.12);
    tl.to(q('.mkyA'), { y: -54, duration: 0.25, ease: 'power2.out' }, T + 3.2);
    tl.to(q('.mkyA'), { y: 0, duration: 0.25, ease: 'power2.in' }, T + 3.45);
    tl.to(q('.mkyA'), { y: -48, duration: 0.28, ease: 'power2.out' }, T + 3.9);
    tl.to(q('.mkyA'), { y: 0, duration: 0.28, ease: 'power2.in' }, T + 4.18);
    tl.to(q('.mkyA'), { autoAlpha: 0, duration: 0.25 }, T + 4.2);

    /* 392.9–394.5 penjaga bangkit dari lantai */
    tl.to(q('.pgWA'), { autoAlpha: 1, duration: 0.3 }, T + 2.9);
    tl.to(q('.pgWA'), { y: 0, duration: 1.55, ease: 'power2.out' }, T + 2.9);
    tl.to(q('.pgGlow'), { opacity: 1, scale: 1.1, duration: 0.9, ease: 'sine.out' }, T + 2.9);
    tl.to(q('.sA .wA'), { scale: 1.035, duration: 1.5, ease: 'power1.in' }, T + 2.9);

    /* 394.2 boom kedua: gelombang kejutan */
    tl.to(q('.sA .wA'), { x: 16, duration: 0.055, yoyo: true, repeat: 7, ease: 'sine.inOut' }, T + 4.2);
    tl.to(q('.sA .wA'), { x: 0, duration: 0.14 }, T + 4.66);
    tl.to(q('.pgRing'), { opacity: 1, scale: 1, duration: 0.25, ease: 'power2.out' }, T + 4.2);
    tl.to(q('.pgRing'), { opacity: 0, scale: 2.0, duration: 0.55, ease: 'power1.out' }, T + 4.45);
    tl.to(q('.pgWA .pg-eye'), { scaleY: 1.4, scaleX: 1.3, duration: 0.18, ease: 'back.out(2)' }, T + 4.42);
    tl.to(q('.pgWA .pg-arm.r'), { rotation: -24, duration: 0.4, ease: 'back.out(2)' }, T + 4.4);
    tl.to(q('.pgWA .pg-arm.l'), { rotation: 24, duration: 0.4, ease: 'back.out(2)' }, T + 4.4);

    /* peralihan ke Shot B */
    tl.to(q('.sA'), { autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, T + 4.75);
    tl.set(q('.sB'), { autoAlpha: 1 }, T + 5.0);
    tl.fromTo(q('.sB'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, T + 5.0);

    /* ================= Shot B (5–30 s) ================= */
    tl.fromTo(q('.sB .cave-set'), { scale: 1.05, x: 20 }, { scale: 1.0, x: 0, duration: 7.0, ease: 'sine.out' }, T + 5.0);
    tl.to(q('.sB .cave-set'), { scale: 1.07, x: -16, y: 12, duration: 18.0, ease: 'sine.inOut' }, T + 12.0);
    tl.to(q('.pgAura'), { opacity: 1, scale: 1.06, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 18, immediateRender: false }, T + 5.0);

    tl.set(q('.barrierW .barrier'), { autoAlpha: 0, scaleY: 0 }, T);
    tl.set(q('.scanSpot'), { opacity: 0 }, T);
    tl.set(q('.scanBeam'), { opacity: 0, scaleX: 0 }, T);

    /* k14a penjaga 395.6–398.25 */
    tl.to(q('.pgW'), { x: -40, duration: 0.5, ease: 'power2.out' }, T + 5.25);
    tl.to(q('.pgW .pg-head'), { rotation: -4, duration: 0.4, ease: 'back.out(2)' }, T + 5.3);
    tl.to(q('.pgW .pg-arm.r'), { rotation: -78, duration: 0.42, ease: 'back.out(2)' }, T + 5.45);
    tl.to(q('.pgW .pg-arm.l'), { rotation: 12, duration: 0.42, ease: 'back.out(2)' }, T + 5.45);
    tl.to(q('.pgW .pg-eye'), { scaleY: 1.35, scaleX: 1.25, duration: 0.22, ease: 'back.out(2)' }, T + 5.4);
    B.say(tl, q, '.pgW .pg-jaw', T + 5.6, 2.7);
    /* kanak-kanak tersentak */
    tl.to(q('.kSaraW .sara .k-head, .kAmirW .amir .k-head, .kDanW .danial .k-head'), { rotation: -8, duration: 0.22, ease: 'back.out(2)' }, T + 5.5);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.6, scaleX: 0.85, duration: 0.18, ease: 'back.out(2)' }, T + 5.5);
    tl.to(q('.kSaraW .sara .k-torso, .kDanW .danial .k-torso'), { x: -12, duration: 0.22, ease: 'power2.out' }, T + 5.5);
    tl.to(q('.kSaraW .sara .k-torso, .kDanW .danial .k-torso'), { x: 0, duration: 0.3, ease: 'sine.out' }, T + 5.72);
    B.brows(tl, q, '.kAmirW .amir', true, T + 5.5, 10);
    B.brows(tl, q, '.kSaraW .sara', true, T + 5.5, 10);
    B.brows(tl, q, '.kDanW .danial', true, T + 5.5, 10);
    B.look(tl, q, '.kAmirW .amir', 7, -5, T + 5.5, 0.3);
    B.look(tl, q, '.kSaraW .sara', 7, -5, T + 5.5, 0.3);
    B.look(tl, q, '.kDanW .danial', 7, -5, T + 5.5, 0.3);
    /* 397.2 zap: penjaga menunding */
    tl.to(q('.pgW .pg-arm.r'), { rotation: -96, duration: 0.12, ease: 'power2.out' }, T + 7.2);
    tl.to(q('.pgW .pg-arm.r'), { rotation: -78, duration: 0.3, ease: 'sine.out' }, T + 7.36);
    tl.to(q('.pgW .pg-core'), { scale: 1.18, duration: 0.14, ease: 'sine.out', yoyo: true, repeat: 1 }, T + 7.2);
    tl.to(q('.pgAura'), { opacity: 1, duration: 0.08 }, T + 7.2);

    /* k14b Amir 400.0–403.18 */
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 5, duration: 0.3, ease: 'back.out(2)' }, T + 9.85);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.15 }, T + 9.85);
    tl.to(q('.kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 10.0);
    B.say(tl, q, '.kAmirW .amir .k-mouth', T + 10.0, 3.15);
    tl.to(q('.kAmirW'), { x: 46, duration: 0.35, ease: 'power2.out' }, T + 10.35);
    B.walk(tl, q, '.kAmirW .amir', T + 10.35, 0.4, 0.2);
    tl.to(q('.kAmirW .amir .k-leg, .kAmirW .amir .k-arm'), { rotation: 0, duration: 0.2 }, T + 10.78);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -112, duration: 0.35, ease: 'back.out(2)' }, T + 10.7);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -88, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 11.25);
    B.brows(tl, q, '.kAmirW .amir', true, T + 10.0, 10);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: 0, duration: 0.3 }, T + 12.7);
    tl.to(q('.pgW .pg-arm.r'), { rotation: -84, duration: 0.3, ease: 'sine.inOut' }, T + 10.4);
    tl.to(q('.pgW .pg-head'), { rotation: -7, duration: 0.35, ease: 'back.out(2)' }, T + 10.4);
    tl.to(q('.pgW .pg-eye'), { scaleY: 1.15, scaleX: 1.1, duration: 0.25 }, T + 10.4);
    B.look(tl, q, '.kSaraW .sara', 7, -3, T + 10.6, 0.3);
    B.look(tl, q, '.kDanW .danial', 7, -3, T + 10.6, 0.3);

    /* k14c Danial 404.6–408.29 */
    tl.to(q('.kDanW .danial .k-head'), { rotation: 6, duration: 0.3, ease: 'back.out(2)' }, T + 14.45);
    B.say(tl, q, '.kDanW .danial .k-mouth', T + 14.6, 3.65);
    tl.to(q('.kDanW'), { x: 34, duration: 0.32, ease: 'power2.out' }, T + 14.8);
    B.walk(tl, q, '.kDanW .danial', T + 14.8, 0.36, 0.18);
    tl.to(q('.kDanW .danial .k-leg, .kDanW .danial .k-arm'), { rotation: 0, duration: 0.2 }, T + 15.18);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -136, duration: 0.35, ease: 'back.out(2)' }, T + 15.2);
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: -112, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 6 }, T + 15.65);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -156, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 6 }, T + 15.65);
    tl.to(q('.kDanW .danial .k-torso'), { y: -7, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 15.4);
    B.brows(tl, q, '.kDanW .danial', true, T + 14.6, 10);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: 0, duration: 0.35 }, T + 18.4);
    tl.to(q('.kDanW .danial .k-torso'), { y: 0, duration: 0.25 }, T + 18.5);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 0, duration: 0.3 }, T + 18.5);
    B.sad(tl, q, '.kDanW .danial', true, T + 18.4);
    B.sad(tl, q, '.kSaraW .sara', true, T + 18.3);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: -70, duration: 0.3, ease: 'back.out(2)' }, T + 18.2);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 4, duration: 0.35 }, T + 14.7);
    B.look(tl, q, '.kSaraW .sara', 7, -3, T + 14.7, 0.3);

    /* 407.2 imbasan penjaga */
    tl.to(q('.scanBeam'), { opacity: 0.9, scaleX: 1, duration: 0.35, ease: 'power2.out' }, T + 17.2);
    tl.to(q('.scanSpot'), { opacity: 0.85, duration: 0.5, ease: 'sine.out' }, T + 17.3);
    tl.to(q('.scanBeam'), { rotation: -5, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 13 }, T + 17.5);
    tl.to(q('.scanBeam'), { rotation: 0, duration: 0.4 }, T + 30.0);
    tl.to(q('.pgW .pg-head'), { rotation: -10, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 12 }, T + 17.5);
    tl.to(q('.pgW .pg-head'), { rotation: -4, duration: 0.4 }, T + 29.6);
    tl.to(q('.pgW .pg-emitter'), { scaleX: 1.25, scaleY: 1.25, duration: 0.25, ease: 'sine.out', yoyo: true, repeat: 1 }, T + 17.2);
    /* 408.0 beep */
    tl.to(q('.pgW .pg-eye'), { scaleY: 1.6, scaleX: 1.35, duration: 0.1, ease: 'sine.out' }, T + 18.0);
    tl.to(q('.pgW .pg-eye'), { scaleY: 1.25, scaleX: 1.2, duration: 0.18 }, T + 18.14);
    /* 409.4 imbas kedua */
    tl.to(q('.scanSpot'), { opacity: 1, duration: 0.25, ease: 'sine.out' }, T + 19.4);
    tl.to(q('.scanBeam'), { scaleY: 1.5, duration: 0.2, ease: 'sine.out', yoyo: true, repeat: 1 }, T + 19.4);
    tl.to(q('.kSaraW .sara .k-head, .kAmirW .amir .k-head, .kDanW .danial .k-head'), { rotation: 0, duration: 0.35 }, T + 19.6);

    /* 410.4 alarm: mata penjaga bertukar merah */
    tl.to(q('.pgW .pg-eye'), { backgroundColor: '#ff3a3a', boxShadow: '0 0 14px #ff3a3a, 0 0 34px rgba(255,58,58,.75)', duration: 0.3 }, T + 20.3);
    tl.to(q('.pgW .pg-core'), { boxShadow: '0 0 0 12px #1c2742, 0 0 0 18px #55688c, 0 0 44px 16px rgba(255,70,70,.8)', duration: 0.3 }, T + 20.3);
    tl.to(q('.pgAura'), { background: 'radial-gradient(ellipse, rgba(255,70,70,.42), rgba(255,70,70,0) 68%)', duration: 0.3 }, T + 20.3);
    tl.to(q('.warnOverlay'), { opacity: 0.85, duration: 0.22, ease: 'sine.out', yoyo: true, repeat: 3 }, T + 20.4);
    tl.to(q('.scanBeam'), { backgroundColor: '#ff5a5a', opacity: 0.95, duration: 0.3 }, T + 20.4);
    /* 412.4 beep */
    tl.to(q('.scanBeam'), { opacity: 0.35, duration: 0.18, ease: 'sine.out', yoyo: true, repeat: 3 }, T + 22.4);
    /* 414.2 electric: kanak-kanak menggeletar */
    tl.to(q('.kDanW .danial'), { x: 4, duration: 0.055, yoyo: true, repeat: 11, ease: 'sine.inOut' }, T + 24.2);
    tl.to(q('.kDanW .danial'), { x: 0, duration: 0.1 }, T + 24.86);
    tl.to(q('.kSaraW .sara'), { x: -4, duration: 0.055, yoyo: true, repeat: 9, ease: 'sine.inOut' }, T + 24.25);
    tl.to(q('.kSaraW .sara'), { x: 0, duration: 0.1 }, T + 24.8);
    tl.to(q('.kAmirW .amir'), { x: 4, duration: 0.055, yoyo: true, repeat: 9, ease: 'sine.inOut' }, T + 24.3);
    tl.to(q('.kAmirW .amir'), { x: 0, duration: 0.1 }, T + 24.85);
    tl.to(q('.sB .cave-set'), { x: 8, duration: 0.05, yoyo: true, repeat: 7, ease: 'sine.inOut' }, T + 24.2);
    tl.to(q('.sB .cave-set'), { x: -16, duration: 0.12 }, T + 24.6);
    /* 416.2 alarm lagi */
    tl.to(q('.warnOverlay'), { opacity: 0.95, duration: 0.2, ease: 'sine.out', yoyo: true, repeat: 2 }, T + 26.2);
    tl.to(q('.pgW .pg-arm.r'), { rotation: -92, duration: 0.25, ease: 'back.out(2)' }, T + 26.2);
    tl.to(q('.pgW .pg-arm.r'), { rotation: -78, duration: 0.3 }, T + 26.5);
    tl.to(q('.pgW .pg-head'), { rotation: -2, duration: 0.3 }, T + 26.4);

    /* 418.2 palang tenaga naik mengurung mereka */
    tl.to(q('.barrierW .barrier'), { autoAlpha: 1, duration: 0.12 }, T + 28.15);
    for (var b = 0; b < bx.length; b++) {
      tl.to(q('.barrierW .barrier.bb' + b), { scaleY: 1, duration: 0.5, ease: 'back.out(1.7)' }, T + 28.18 + b * 0.07);
    }
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: -140, duration: 0.3, ease: 'back.out(2)' }, T + 28.3);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: -128, duration: 0.3, ease: 'back.out(2)' }, T + 28.32);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -146, duration: 0.3, ease: 'back.out(2)' }, T + 28.34);
    tl.to(q('.kDanW'), { y: -26, duration: 0.2, ease: 'power2.out' }, T + 28.3);
    tl.to(q('.kDanW'), { y: 0, duration: 0.26, ease: 'power2.in' }, T + 28.5);
    tl.to(q('.kAmirW'), { y: -16, duration: 0.18, ease: 'power2.out' }, T + 28.34);
    tl.to(q('.kAmirW'), { y: 0, duration: 0.24, ease: 'power2.in' }, T + 28.52);
    tl.to(q('.kikoWrap'), { y: -34, duration: 0.22, ease: 'power2.out' }, T + 28.3);
    tl.to(q('.kikoWrap'), { y: 0, duration: 0.3, ease: 'sine.out' }, T + 28.52);
    B.kikoMood(tl, q, 'alert', T + 28.25);
    tl.to(q('.sB .cave-set'), { x: -8, duration: 0.05, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T + 28.2);
    tl.to(q('.sB .cave-set'), { x: -16, duration: 0.12 }, T + 28.52);
    tl.to(q('.warnOverlay'), { opacity: 0, duration: 0.9, ease: 'sine.out' }, T + 28.8);
    tl.to(q('.scanBeam'), { opacity: 0, duration: 0.5 }, T + 28.9);
    tl.to(q('.scanSpot'), { opacity: 0.3, duration: 0.6 }, T + 28.9);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
