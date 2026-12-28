/* Babak 16 — Menyelamatkan Kristal (07:30–08:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* ================= Shot A: monyet memulangkan kristal (450–465) ================= */
  var htmlA =
  '<div class="shot sA">' +
    '<div class="wA" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:50% 50%;">' +
      B.caveSet() +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,24,.38),rgba(4,8,24,0) 30%,rgba(4,8,24,0) 72%,rgba(4,8,24,.42));"></div>' +
      /* aura kristal */
      '<div class="abs crysAura" style="left:600px;top:300px;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(120,240,255,.55),rgba(120,240,255,0) 68%);opacity:0;z-index:6;"></div>' +
      '<div class="abs scanRingA" style="left:680px;top:340px;width:280px;height:280px;border-radius:50%;border:6px dashed rgba(120,240,255,.85);box-shadow:0 0 26px rgba(120,240,255,.6);opacity:0;z-index:7;"></div>' +
      /* penjaga mesra */
      '<div class="abs pgAuraA" style="left:1130px;top:250px;width:580px;height:780px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,127,217,.26),rgba(255,150,70,0) 68%);opacity:.8;"></div>' +
      '<div class="pgWA" style="position:absolute;left:1320px;top:520px;width:300px;height:420px;transform:scale(1.12);transform-origin:50% 100%;z-index:10;">' + B.penjaga('left:0;top:0;') + '</div>' +
      /* kanak-kanak */
      '<div class="kSaraW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('sara', 'left:180px;top:650px;transform:scale(.92);') + '</div>' +
      '<div class="kAmirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('amir', 'left:360px;top:644px;transform:scale(.92);') + '</div>' +
      '<div class="kDanW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('danial', 'left:530px;top:662px;transform:scale(.9);') + '</div>' +
      /* buah untuk monyet */
      '<div class="abs fruit" style="left:86px;top:768px;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ffe08a,#ff9a2a 55%,#d85a1a 100%);box-shadow:inset -6px -8px 0 rgba(120,40,0,.25),0 5px 0 rgba(0,0,0,.2);z-index:13;">' +
        '<div class="abs" style="left:22px;top:-10px;width:20px;height:14px;border-radius:50% 50% 50% 0;background:#5fbe4a;transform:rotate(-24deg);"></div>' +
      '</div>' +
      /* monyet */
      '<div class="mkyA" style="position:absolute;left:0;top:790px;width:118px;height:142px;transform:scale(1.05);z-index:12;">' + B.monkey('left:0;top:0;', '') + '</div>' +
      /* kristal yang dipulangkan */
      '<div class="crHand" style="position:absolute;left:130px;top:690px;width:74px;height:96px;z-index:14;">' + B.crystal('', '') + '</div>' +
      /* KIKO */
      '<div class="sAko kiWrapA" style="position:absolute;left:760px;top:290px;width:156px;height:150px;transform:scale(.88);z-index:16;">' + B.kiko('left:0;top:0;') + '</div>' +
    '</div>' +
  '</div>';

  /* ================= Shot B: amaran & mereka melarikan diri (465–477) ================= */
  var htmlB =
  '<div class="shot sB">' +
    '<div class="wB" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:50% 50%;">' +
      B.caveSet() +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,24,.4),rgba(4,8,24,0) 30%,rgba(4,8,24,0) 72%,rgba(4,8,24,.44));"></div>' +
      '<div class="pgWB" style="position:absolute;left:1320px;top:520px;width:300px;height:420px;transform:scale(1.12);transform-origin:50% 100%;z-index:10;">' + B.penjaga('left:0;top:0;') + '</div>' +
      /* kanak-kanak */
      '<div class="rSara" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('sara', 'left:180px;top:650px;transform:scale(.92);') + '</div>' +
      '<div class="rAmir" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('amir', 'left:360px;top:644px;transform:scale(.92);') + '</div>' +
      '<div class="rDan" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('danial', 'left:530px;top:662px;transform:scale(.9);') + '</div>' +
      /* kristal di tangan Sara */
      '<div class="crS" style="position:absolute;left:250px;top:688px;width:74px;height:96px;transform:scale(.6);z-index:9;">' + B.crystal('', '') + '</div>' +
      /* KIKO */
      '<div class="kiWrapB" style="position:absolute;left:790px;top:290px;width:156px;height:150px;transform:scale(.88);z-index:16;">' + B.kiko('left:0;top:0;') + '</div>' +
      /* panel amaran KIKO */
      '<div class="abs alarmHolo" style="left:650px;top:100px;width:420px;height:170px;border-radius:18px;background:linear-gradient(180deg,rgba(80,12,20,.88),rgba(40,6,14,.92));box-shadow:0 0 0 4px rgba(255,90,80,.85),0 0 32px rgba(255,70,60,.6);opacity:0;z-index:17;">' +
        '<div class="abs hlabel" style="left:0;top:22px;width:100%;height:56px;font-size:44px;color:#ffd06a;letter-spacing:4px;text-shadow:0 3px 0 rgba(0,0,0,.4);">! AMARAN !</div>' +
        '<div class="abs ahBar" style="left:40px;top:104px;width:340px;height:22px;border-radius:11px;background:linear-gradient(90deg,#ff4a3a 0%,#ffcf4a 55%,rgba(255,207,74,.15) 100%);box-shadow:0 0 14px rgba(255,90,70,.7);"></div>' +
      '</div>' +
      /* habuk hembusan */
      '<div class="abs gust" style="left:960px;top:880px;width:560px;height:90px;border-radius:50%;background:radial-gradient(ellipse,rgba(210,230,255,.45),rgba(210,230,255,0) 70%);opacity:0;"></div>' +
    '</div>' +
  '</div>';

  /* ================= Shot C: buggy memecut keluar (477–480) ================= */
  var inCab =
    B.kid('danial', 'left:15px;top:-276px;transform:scale(.48);') +
    B.kid('sara', 'left:75px;top:-280px;transform:scale(.48);') +
    B.kid('amir', 'left:135px;top:-276px;transform:scale(.48);');
  var buggyHtml = B.buggy('left:0;top:0;').replace('<div class="bg-wheel l">', inCab + '<div class="bg-wheel l">');

  var streaks = '', sl = [[0, 180, 300], [0, 420, 220], [0, 700, 340], [0, 880, 260], [0, 1010, 320], [900, 120, 240], [1000, 520, 280], [1100, 920, 260], [1200, 300, 240]];
  for (var s = 0; s < sl.length; s++) {
    streaks += '<div class="streak sl sl' + s + '" style="left:' + sl[s][0] + 'px;top:' + sl[s][1] + 'px;width:' + sl[s][2] + 'px;height:10px;opacity:0;z-index:20;"></div>';
  }

  var htmlC =
  '<div class="shot sC">' +
    '<div class="wC" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:50% 50%;">' +
      B.caveSet() +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,24,.46),rgba(4,8,24,.05) 35%,rgba(4,8,24,.1) 68%,rgba(4,8,24,.5));z-index:3;"></div>' +
      '<div class="abs d0" style="left:200px;top:850px;width:180px;height:80px;border-radius:50%;background:radial-gradient(ellipse,rgba(210,225,255,.55),rgba(210,225,255,0) 70%);opacity:0;z-index:9;"></div>' +
      '<div class="abs d1" style="left:150px;top:820px;width:140px;height:64px;border-radius:50%;background:radial-gradient(ellipse,rgba(210,225,255,.45),rgba(210,225,255,0) 70%);opacity:0;z-index:9;"></div>' +
      '<div class="buggyW" style="position:absolute;left:80px;top:590px;width:560px;height:320px;transform:scale(1.04);transform-origin:50% 100%;z-index:10;">' + buggyHtml + '</div>' +
      streaks +
    '</div>' +
  '</div>';

  var html = '<div class="cam">' + htmlA + htmlB + htmlC + '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    tl.set(q('.sB'), { autoAlpha: 0 }, T);
    tl.set(q('.sC'), { autoAlpha: 0 }, T);
    tl.set(q('.sA'), { autoAlpha: 1 }, T);

    /* ================= Shot A ================= */
    tl.set(q('.mkyA'), { autoAlpha: 0, x: -200 }, T);
    tl.set(q('.fruit'), { autoAlpha: 1, x: 0, y: 0 }, T);
    tl.set(q('.crHand'), { autoAlpha: 0, x: 0, y: 0, scale: 1 }, T);
    tl.set(q('.scanRingA'), { opacity: 0 }, T);
    tl.set(q('.crysAura'), { opacity: 0, scale: 0.6 }, T);

    tl.fromTo(q('.sA .wA'), { scale: 1.04, x: -10, y: 0 }, { scale: 1.07, x: -20, y: 0, duration: 10.4, ease: 'sine.inOut' }, T);

    /* penjaga masih menari lembut, kemudian mesra */
    tl.to(q('.pgWA .pg-eye'), { backgroundColor: '#ff7fd9', boxShadow: '0 0 16px #ff7fd9, 0 0 36px rgba(255,127,217,.75)', duration: 0.3 }, T + 0.15);
    tl.to(q('.pgWA .pg-core'), { boxShadow: '0 0 0 12px #1c2742, 0 0 0 18px #55688c, 0 0 44px 16px rgba(255,127,217,.7)', duration: 0.3 }, T + 0.15);
    tl.to(q('.pgWA .pg-arm.l'), { rotation: -70, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.2);
    tl.to(q('.pgWA .pg-arm.r'), { rotation: 64, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.2);
    tl.to(q('.pgWA'), { rotation: -4, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.2);
    tl.to(q('.pgWA .pg-head'), { rotation: 8, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.2);
    tl.to(q('.pgWA .pg-arm.l, .pgWA .pg-arm.r'), { rotation: 0, duration: 0.4, ease: 'sine.out' }, T + 6.2);
    tl.to(q('.pgWA'), { rotation: 0, duration: 0.4 }, T + 6.2);
    tl.to(q('.pgWA .pg-head'), { rotation: 0, duration: 0.4 }, T + 6.2);
    /* 450.4 chime: kanak-kanak lega */
    tl.to(q('.kSaraW .sara .k-head, .kAmirW .amir .k-head'), { rotation: 4, duration: 0.35, ease: 'back.out(2)' }, T + 0.35);
    B.look(tl, q, '.kAmirW .amir', 7, -2, T + 0.4, 0.35);
    B.look(tl, q, '.kSaraW .sara', 7, -2, T + 0.4, 0.35);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1.4, scaleX: 0.9, duration: 0.22, ease: 'back.out(2)' }, T + 0.5);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1.35, scaleX: 0.9, duration: 0.22, ease: 'back.out(2)' }, T + 0.55);

    /* 451.0 boing: monyet mengintai dari kiri */
    tl.to(q('.mkyA'), { autoAlpha: 1, duration: 0.2 }, T + 1.0);
    tl.to(q('.mkyA'), { x: -92, duration: 0.42, ease: 'back.out(1.6)' }, T + 1.0);
    tl.to(q('.mkyA'), { y: -30, duration: 0.22, ease: 'sine.out' }, T + 1.0);
    tl.to(q('.mkyA'), { y: 0, duration: 0.22, ease: 'sine.in' }, T + 1.22);
    tl.to(q('.mkyA .m-arm.l'), { rotation: 44, duration: 0.35, ease: 'back.out(2)' }, T + 1.15);
    /* semua menoleh ke kiri */
    B.look(tl, q, '.kSaraW .sara', -6, 2, T + 1.1, 0.3);
    B.look(tl, q, '.kAmirW .amir', -6, 2, T + 1.1, 0.3);
    B.look(tl, q, '.kDanW .danial', -6, 2, T + 1.1, 0.3);
    tl.to(q('.kSaraW .sara .k-head, .kAmirW .amir .k-head, .kDanW .danial .k-head'), { rotation: -6, duration: 0.35 }, T + 1.1);
    tl.to(q('.kDanW .danial .k-mouth, .kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 1.5);

    /* Sara menghulurkan buah 452.6 */
    tl.to(q('.kSaraW .sara .k-arm.l'), { rotation: 74, duration: 0.45, ease: 'back.out(2)' }, T + 2.5);
    tl.to(q('.kSaraW .sara .k-torso'), { rotation: 4, duration: 0.45 }, T + 2.5);
    tl.to(q('.kSaraW .sara .k-mouth'), { scaleY: 1.3, scaleX: 1.1, duration: 0.25 }, T + 2.6);

    /* 453.2 monyet melompat mendekati buah */
    tl.to(q('.mkyA'), { x: 20, duration: 0.55, ease: 'sine.inOut' }, T + 2.85);
    tl.to(q('.mkyA'), { y: -52, duration: 0.28, ease: 'power2.out' }, T + 2.85);
    tl.to(q('.mkyA'), { y: 0, duration: 0.27, ease: 'power2.in' }, T + 3.13);
    tl.to(q('.mkyA .m-pupil'), { x: 4, y: -4, duration: 0.25 }, T + 3.1);

    /* 454.2 monyet merampas buah */
    tl.to(q('.fruit'), { x: -14, y: 38, duration: 0.36, ease: 'sine.inOut' }, T + 4.05);
    tl.to(q('.fruit'), { autoAlpha: 0, scale: 0.6, duration: 0.14 }, T + 4.42);
    tl.to(q('.mkyA .m-mouth'), { scaleY: 1.7, scaleX: 1.2, duration: 0.16, ease: 'sine.out' }, T + 4.42);
    tl.to(q('.mkyA .m-mouth'), { scaleY: 0.6, duration: 0.18 }, T + 4.66);
    tl.to(q('.mkyA .m-mouth'), { scaleY: 1.6, duration: 0.16 }, T + 4.9);
    tl.to(q('.mkyA .m-mouth'), { scaleY: 1, duration: 0.18 }, T + 5.2);
    tl.to(q('.mkyA .m-head'), { y: -6, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 4.42);
    tl.to(q('.kSaraW .sara .k-arm.l'), { rotation: 0, duration: 0.45, ease: 'sine.out' }, T + 4.6);
    tl.to(q('.kSaraW .sara .k-torso'), { rotation: 0, duration: 0.45 }, T + 4.6);
    /* 455.2 pop: monyet melompat girang */
    tl.to(q('.mkyA'), { y: -70, duration: 0.24, ease: 'power2.out' }, T + 5.15);
    tl.to(q('.mkyA'), { y: 0, duration: 0.26, ease: 'power2.in' }, T + 5.39);
    tl.to(q('.mkyA'), { rotation: -8, duration: 0.22, ease: 'sine.inOut' }, T + 5.15);
    tl.to(q('.mkyA'), { rotation: 6, duration: 0.24, ease: 'sine.inOut' }, T + 5.37);
    tl.to(q('.mkyA'), { rotation: 0, duration: 0.22 }, T + 5.61);
    tl.to(q('.kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.9, duration: 0.22, ease: 'back.out(2)' }, T + 5.2);

    /* 456.2 monyet menyerahkan kristal */
    tl.to(q('.mkyA .m-arm.r'), { rotation: -96, duration: 0.32, ease: 'back.out(2)' }, T + 6.05);
    tl.set(q('.crHand'), { autoAlpha: 1, x: 0, y: 0, scale: 1 }, T + 6.2);
    tl.fromTo(q('.crHand'), { scale: 0.4 }, { scale: 1.08, duration: 0.25, ease: 'back.out(2)' }, T + 6.2);
    tl.to(q('.crHand'), { x: 150, y: 44, duration: 0.7, ease: 'sine.inOut' }, T + 6.3);
    tl.to(q('.crHand'), { y: 36, duration: 0.22, ease: 'sine.inOut' }, T + 7.05);
    tl.to(q('.mkyA .m-arm.r'), { rotation: 0, duration: 0.35 }, T + 6.7);
    /* Sara menyambut */
    tl.to(q('.kSaraW .sara .k-arm.l'), { rotation: 36, duration: 0.4, ease: 'back.out(2)' }, T + 6.75);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -36, duration: 0.4, ease: 'back.out(2)' }, T + 6.8);
    tl.to(q('.kSaraW .sara .k-mouth'), { scaleY: 1.55, scaleX: 0.88, duration: 0.22, ease: 'back.out(2)' }, T + 7.05);
    B.brows(tl, q, '.kSaraW .sara', true, T + 7.05, 10);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 6, duration: 0.35 }, T + 7.0);
    B.sad(tl, q, '.kDanW .danial', true, T + 6.9);

    /* 457.2 sparkle / 458.2 chime: kristal bercahaya di tangan Sara */
    tl.to(q('.crHand'), { scale: 1.16, duration: 0.2, ease: 'sine.out' }, T + 7.2);
    tl.to(q('.crHand'), { scale: 1.06, duration: 0.25 }, T + 7.4);
    tl.to(q('.crHand'), { scale: 1.2, duration: 0.22, ease: 'sine.out' }, T + 8.2);
    tl.to(q('.crHand'), { scale: 1.08, duration: 0.25 }, T + 8.42);
    tl.to(q('.sA .wA'), { scale: 1.1, x: -36, duration: 1.2, ease: 'sine.inOut' }, T + 8.2);
    /* kanak-kanak kagum */
    B.look(tl, q, '.kSaraW .sara', 0, 5, T + 7.2, 0.3);
    B.look(tl, q, '.kAmirW .amir', -4, 3, T + 7.2, 0.3);
    B.look(tl, q, '.kDanW .danial', -5, 3, T + 7.2, 0.3);
    tl.to(q('.kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.88, duration: 0.22, ease: 'back.out(2)' }, T + 8.2);
    B.brows(tl, q, '.kAmirW .amir', true, T + 8.2, 10);
    B.brows(tl, q, '.kDanW .danial', true, T + 8.2, 10);
    B.sad(tl, q, '.kDanW .danial', false, T + 8.1);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 0, duration: 0.3 }, T + 7.4);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 4, duration: 0.35 }, T + 8.2);
    /* 459.2 sparkle: kristal mula terangkat */
    tl.to(q('.crHand'), { scale: 1.32, duration: 0.3, ease: 'sine.out' }, T + 9.2);
    tl.to(q('.crHand'), { y: 20, duration: 0.3, ease: 'sine.inOut' }, T + 9.2);

    /* 460.4–462.3: kristal terapung ke tengah & kamera mengezum */
    tl.to(q('.crHand'), { x: 590, y: -236, scale: 1.3, duration: 1.7, ease: 'sine.inOut' }, T + 10.6);
    tl.to(q('.crysAura'), { opacity: 0.9, scale: 1, duration: 1.0, ease: 'sine.out' }, T + 10.6);
    tl.to(q('.crHand'), { x: 630, y: -270, scale: 1.65, duration: 1.6, ease: 'sine.inOut' }, T + 12.3);
    tl.to(q('.sA .wA'), { scale: 1.5, x: 208, y: 61, duration: 1.6, ease: 'sine.inOut' }, T + 12.3);
    tl.to(q('.crHand'), { y: -282, rotation: 8, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 14.1);
    tl.to(q('.crysAura'), { opacity: 0.55, scale: 1.18, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 12.6);
    /* Sara melepaskan, tangan perlahan turun */
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.6, ease: 'sine.out' }, T + 10.6);
    tl.to(q('.kSaraW .sara .k-mouth'), { scaleY: 1.2, scaleX: 1, duration: 0.4 }, T + 11.8);
    tl.to(q('.kAmirW .amir .k-mouth, .kDanW .danial .k-mouth, .kSaraW .sara .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.4 }, T + 13.2);

    /* 461.4 KIKO mengimbas kristal */
    B.kikoMood(tl, q, 'scan', T + 11.1);
    tl.to(q('.kiWrapA'), { x: 20, y: 76, duration: 1.2, ease: 'sine.inOut' }, T + 11.2);
    tl.to(q('.kiWrapA'), { rotation: -8, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 12.3);
    tl.to(q('.scanRingA'), { opacity: 1, duration: 0.3 }, T + 11.4);
    tl.to(q('.scanRingA'), { rotation: 180, duration: 3.4, ease: 'none' }, T + 11.4);
    tl.to(q('.scanRingA'), { scale: 1.2, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 11.5);
    /* penjaga melambai mesra */
    tl.to(q('.pgWA .pg-arm.l'), { rotation: 30, duration: 0.7, ease: 'back.out(2)' }, T + 10.8);
    tl.to(q('.pgWA .pg-arm.l'), { rotation: 8, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 11.6);
    /* monyet melambai gembira */
    tl.to(q('.mkyA'), { x: 44, duration: 0.6, ease: 'sine.inOut' }, T + 8.2);
    tl.to(q('.mkyA'), { y: -26, duration: 0.22, ease: 'sine.out', yoyo: true, repeat: 5 }, T + 8.8);

    /* peralihan ke Shot B */
    tl.to(q('.sA'), { autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, T + 14.7);
    tl.set(q('.sB'), { autoAlpha: 1 }, T + 15.0);
    tl.fromTo(q('.sB'), { opacity: 0 }, { opacity: 1, duration: 0.3 }, T + 15.0);

    /* ================= Shot B (465–477) ================= */
    tl.set(q('.alarmHolo'), { opacity: 0, scale: 0.6, transformOrigin: '50% 100%' }, T);
    tl.set(q('.gust'), { opacity: 0 }, T);
    tl.fromTo(q('.sB .wB'), { scale: 1.04, x: 16 }, { scale: 1.0, x: 0, duration: 5.4, ease: 'sine.out' }, T + 15.0);
    tl.to(q('.sB .wB'), { scale: 1.06, x: -30, duration: 1.6, ease: 'sine.inOut' }, T + 20.6);
    tl.to(q('.sB .wB'), { scale: 1.03, x: -120, duration: 2.6, ease: 'sine.inOut' }, T + 24.0);

    /* penjaga mesra sejak awal */
    tl.to(q('.pgWB .pg-eye'), { backgroundColor: '#ff7fd9', boxShadow: '0 0 16px #ff7fd9, 0 0 36px rgba(255,127,217,.75)', duration: 0.2 }, T + 15.0);
    tl.to(q('.pgWB .pg-core'), { boxShadow: '0 0 0 12px #1c2742, 0 0 0 18px #55688c, 0 0 44px 16px rgba(255,127,217,.7)', duration: 0.2 }, T + 15.0);
    tl.to(q('.pgWB .pg-arm.l'), { rotation: -66, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 17.5);
    tl.to(q('.pgWB .pg-head'), { rotation: 6, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 8, immediateRender: false }, T + 17.5);
    /* KIKO amaran 465.0 */
    B.kikoMood(tl, q, 'alert', T + 14.9);
    tl.to(q('.kiWrapB'), { y: -14, duration: 0.22, ease: 'back.out(2)' }, T + 15.0);
    tl.to(q('.kiWrapB'), { x: -40, duration: 0.5, ease: 'sine.inOut' }, T + 15.2);
    tl.to(q('.alarmHolo'), { opacity: 1, scale: 1, duration: 0.3, ease: 'back.out(2)' }, T + 15.05);
    B.say(tl, q, '.kiWrapB .kiko .kk-mouth', T + 15.0, 4.65);
    tl.to(q('.kiWrapB .kiko .kk-mouth'), { scaleY: 2.0, duration: 0.12 }, T + 15.0);
    tl.to(q('.kiWrapB .kiko .kk-mouth'), { scaleY: 1, duration: 0.2 }, T + 19.8);
    /* 466.2 beep & 467.6 alarm berdenyut */
    tl.to(q('.alarmHolo'), { opacity: 0.55, duration: 0.14, yoyo: true, repeat: 3 }, T + 16.2);
    tl.to(q('.kiWrapB'), { rotation: 6, duration: 0.12, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 16.2);
    tl.to(q('.kiWrapB'), { rotation: 0, duration: 0.2 }, T + 17.3);
    tl.to(q('.ahBar'), { opacity: 0.35, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 17.6);
    /* kanak-kanak resah */
    tl.to(q('.rSara .sara .k-head, .rAmir .amir .k-head, .rDan .danial .k-head'), { rotation: 6, duration: 0.35 }, T + 15.1);
    B.brows(tl, q, '.rSara .sara', true, T + 15.1, 10);
    B.brows(tl, q, '.rAmir .amir', true, T + 15.1, 10);
    B.brows(tl, q, '.rDan .danial', true, T + 15.1, 10);
    tl.to(q('.rDan .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.88, duration: 0.2, ease: 'back.out(2)' }, T + 15.15);
    tl.to(q('.rSara .sara .k-arm.l, .rSara .sara .k-arm.r'), { rotation: -58, duration: 0.35, ease: 'back.out(2)' }, T + 15.2);
    tl.to(q('.rSara'), { x: -6, duration: 0.06, yoyo: true, repeat: 9, ease: 'sine.inOut' }, T + 17.6);
    tl.to(q('.crS'), { x: -6, duration: 0.06, yoyo: true, repeat: 9, ease: 'sine.inOut' }, T + 17.6);
    tl.to(q('.crS'), { rotation: 10, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, T + 15.5);

    /* k16b Amir 470.2–474.75 */
    tl.to(q('.rAmir .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.15 }, T + 20.0);
    B.say(tl, q, '.rAmir .amir .k-mouth', T + 20.2, 4.45);
    tl.to(q('.rAmir'), { x: 36, duration: 0.35, ease: 'power2.out' }, T + 20.4);
    B.walk(tl, q, '.rAmir .amir', T + 20.4, 0.36, 0.18);
    tl.to(q('.rAmir .amir .k-leg, .rAmir .amir .k-arm'), { rotation: 0, duration: 0.2 }, T + 20.8);
    tl.to(q('.rAmir .amir .k-arm.r'), { rotation: -116, duration: 0.35, ease: 'back.out(2)' }, T + 20.8);
    tl.to(q('.rAmir .amir .k-arm.r'), { rotation: -92, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 21.3);
    /* 470.6 whoosh: habuk berhembus */
    tl.to(q('.gust'), { opacity: 0.9, duration: 0.3 }, T + 20.5);
    tl.to(q('.gust'), { x: 360, opacity: 0, duration: 1.0, ease: 'power1.out' }, T + 20.8);
    tl.to(q('.rSara .sara .k-arm.l, .rSara .sara .k-arm.r'), { rotation: 0, duration: 0.35 }, T + 20.5);
    tl.to(q('.rDan .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 20.5);
    B.brows(tl, q, '.rSara .sara', false, T + 20.5, 10);
    B.brows(tl, q, '.rDan .danial', false, T + 20.5, 10);
    tl.to(q('.kiWrapB'), { x: 20, duration: 0.4, ease: 'sine.inOut' }, T + 20.4);
    tl.to(q('.alarmHolo'), { opacity: 0, duration: 0.4 }, T + 21.0);

    /* 473.1–477.0 semua berlari ke kanan */
    var runT = T + 23.05, runD = 3.9;
    tl.to(q('.rAmir .amir .k-arm.r'), { rotation: 0, duration: 0.25 }, runT);
    tl.to(q('.rAmir .amir .k-head, .rSara .sara .k-head, .rDan .danial .k-head'), { rotation: 5, duration: 0.3 }, runT);
    tl.to(q('.rSara'), { x: 1040, duration: runD, ease: 'power1.in' }, runT);
    tl.to(q('.rAmir'), { x: 1040, duration: runD, ease: 'power1.in' }, runT);
    tl.to(q('.rDan'), { x: 1040, duration: runD, ease: 'power1.in' }, runT + 0.1);
    tl.to(q('.crS'), { x: 1040, duration: runD, ease: 'power1.in' }, runT);
    tl.to(q('.kiWrapB'), { x: 1040, duration: runD - 0.25, ease: 'power1.in' }, runT + 0.3);
    B.walk(tl, q, '.rSara .sara', T + 23.08, 3.8, 0.22);
    B.walk(tl, q, '.rAmir .amir', T + 23.08, 3.8, 0.22);
    B.walk(tl, q, '.rDan .danial', T + 23.18, 3.7, 0.22);
    tl.to(q('.rSara'), { y: -12, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 8 }, runT);
    tl.to(q('.rAmir'), { y: -12, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 8 }, runT + 0.1);
    tl.to(q('.rDan'), { y: -12, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 8 }, runT + 0.2);
    tl.to(q('.crS'), { y: -16, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 8 }, runT);
    tl.to(q('.pgWB .pg-arm.l'), { rotation: 40, duration: 0.4, ease: 'back.out(2)' }, runT + 0.5);
    tl.to(q('.pgWB .pg-arm.l'), { rotation: 12, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, runT + 1.0);

    /* peralihan ke Shot C */
    tl.to(q('.sB'), { autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, T + 26.75);
    tl.set(q('.sC'), { autoAlpha: 1 }, T + 27.05);
    tl.fromTo(q('.sC'), { opacity: 0 }, { opacity: 1, duration: 0.25 }, T + 27.05);

    /* ================= Shot C (477–480): buggy memecut ================= */
    tl.fromTo(q('.buggyW'), { x: -40 }, { x: 2400, duration: 2.85, ease: 'power2.in' }, T + 27.1);
    tl.to(q('.buggyW'), { y: -8, duration: 0.12, ease: 'sine.inOut', yoyo: true, repeat: 11 }, T + 27.1);
    tl.to(q('.sC .bg-wheel'), { rotation: 900, duration: 2.85, ease: 'none' }, T + 27.1);
    tl.to(q('.sC .d0'), { opacity: 1, duration: 0.15 }, T + 27.1);
    tl.to(q('.sC .d0'), { opacity: 0, x: -260, scale: 1.8, duration: 0.9, ease: 'sine.out', repeat: 2 }, T + 27.3);
    tl.to(q('.sC .d1'), { opacity: 1, duration: 0.15 }, T + 27.3);
    tl.to(q('.sC .d1'), { opacity: 0, x: -220, scale: 1.6, duration: 0.8, ease: 'sine.out', repeat: 2 }, T + 27.5);
    for (var k = 0; k < sl.length; k++) {
      tl.to(q('.sC .sl' + k), { x: -460, opacity: 1, duration: 0.35, ease: 'sine.out' }, T + 27.2 + k * 0.09);
      tl.to(q('.sC .sl' + k), { opacity: 0, duration: 0.2 }, T + 27.55 + k * 0.09);
      tl.to(q('.sC .sl' + k), { x: 0, duration: 0.01 }, T + 27.75 + k * 0.09);
    }
    tl.to(q('.sC .wC'), { x: -20, duration: 2.8, ease: 'power1.in' }, T + 27.1);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
