/* Babak 19 — Kampung Kembali Normal (09:00–09:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* ---------- bendera kampung ---------- */
  var flags = '';
  var fcol = ['#ff6a5a', '#ffcf4a', '#5ac8ff', '#7dffa8', '#ff9ad8', '#ffb86a'];
  for (var f = 0; f < 16; f++) {
    var fx = 36 + f * 120;
    var fy = 46 + Math.round(52 * Math.sin(Math.PI * f / 15));
    var fa = (f - 7.5) * 0.8;
    flags += '<div class="s19Flag" style="left:' + fx + 'px;top:' + fy + 'px;width:28px;height:36px;border-radius:4px 4px 52% 52% / 4px 4px 74% 74%;background:' + fcol[f % fcol.length] + ';box-shadow:inset -5px -5px 0 rgba(0,0,0,.14),0 3px 0 rgba(0,0,0,.12);transform-origin:50% 0;transform:rotate(' + fa.toFixed(1) + 'deg) scaleY(0);opacity:0;z-index:9;"></div>';
  }

  /* ---------- kilau di sekitar bengkel & KIKO ---------- */
  var wsp = '', wspP = [[1470, 360], [1560, 300], [1620, 420], [1720, 330], [1790, 440], [1500, 470]];
  for (var w = 0; w < wspP.length; w++) {
    wsp += '<div class="abs spark cyan wSp' + w + '" style="left:' + wspP[w][0] + 'px;top:' + wspP[w][1] + 'px;width:26px;height:26px;opacity:0;z-index:16;"></div>';
  }
  var ksp = '', kspP = [[1150, 250], [1220, 190], [1300, 230], [1380, 200], [1430, 290], [1180, 360], [1340, 380]];
  for (var k = 0; k < kspP.length; k++) {
    ksp += '<div class="abs spark kSp' + k + '" style="left:' + kspP[k][0] + 'px;top:' + kspP[k][1] + 'px;width:24px;height:24px;opacity:0;z-index:16;"></div>';
  }

  /* ---------- bengkel Tok Rahim (luaran) ---------- */
  var shed =
    '<div class="s19Shed" style="position:absolute;left:1300px;top:350px;width:600px;height:640px;z-index:4;">' +
      '<div class="abs" style="left:20px;top:200px;width:560px;height:400px;border-radius:8px;background:linear-gradient(180deg,#f0d9b4,#d2b48a);box-shadow:inset -14px -14px 0 rgba(80,50,20,.16);"></div>' +
      '<div class="abs" style="left:0;top:96px;width:600px;height:150px;border-radius:30px 30px 10px 10px;background:repeating-linear-gradient(90deg,#b0472e 0 34px,#983a24 34px 40px);box-shadow:inset 0 12px 0 rgba(255,255,255,.16),0 12px 0 rgba(0,0,0,.22);"></div>' +
      '<div class="abs" style="left:250px;top:248px;width:180px;height:352px;border-radius:8px;background:linear-gradient(180deg,#7a5836,#5a3e24);box-shadow:inset 0 0 0 8px #8f6a42,inset 0 30px 0 rgba(0,0,0,.12);"></div>' +
      '<div class="abs" style="left:286px;top:420px;width:16px;height:46px;border-radius:8px;background:#ffcf4a;box-shadow:0 0 0 4px #8a6a3a;"></div>' +
      '<div class="abs" style="left:60px;top:270px;width:140px;height:120px;border-radius:10px;background:linear-gradient(180deg,#bfe7ff,#e8f7ff);box-shadow:inset 0 0 0 10px #8a6a42;"></div>' +
      '<div class="abs" style="left:126px;top:270px;width:8px;height:120px;background:#8a6a42;"></div>' +
      '<div class="abs" style="left:60px;top:326px;width:140px;height:8px;background:#8a6a42;"></div>' +
      '<div class="abs s19Sign" style="left:110px;top:14px;width:380px;height:66px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#3a4f8a,#1e2c56);box-shadow:0 0 0 4px #6f84b4,0 8px 0 rgba(0,0,0,.25);font-size:29px;font-weight:800;letter-spacing:2px;color:#ffe9a8;text-shadow:0 3px 0 rgba(0,0,0,.4);white-space:nowrap;">BENGKEL TOK RAHIM</div>' +
      '<div class="abs s19Lamp" style="left:280px;top:220px;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 40% 34%,#fffbe0,#ffe27a 55%,#ffb03a 100%);box-shadow:0 0 26px 10px rgba(255,220,120,.55);"></div>' +
    '</div>';

  /* ---------- panel kerja sekolah ---------- */
  var hwHolo =
    '<div class="abs hwHolo" style="left:820px;top:118px;width:400px;height:230px;border-radius:18px;background:linear-gradient(180deg,rgba(20,52,96,.95),rgba(8,24,60,.97));box-shadow:0 0 0 4px rgba(255,207,74,.85),0 0 34px rgba(255,180,70,.55),inset 0 0 0 2px rgba(255,255,255,.14);opacity:0;transform-origin:50% 100%;z-index:22;">' +
      '<div class="abs hlabel" style="left:0;top:14px;width:100%;height:46px;font-size:30px;color:#ffe08a;letter-spacing:3px;text-shadow:0 2px 0 rgba(0,0,0,.4);">KERJA SEKOLAH</div>' +
      '<div class="abs" style="left:36px;top:78px;width:22px;height:22px;border-radius:6px;background:#ff5a4a;box-shadow:0 0 10px rgba(255,90,70,.7);"></div>' +
      '<div class="abs" style="left:72px;top:76px;width:250px;height:14px;border-radius:7px;background:rgba(160,225,255,.75);box-shadow:0 42px 0 rgba(160,225,255,.55),0 84px 0 rgba(160,225,255,.4);"></div>' +
      '<div class="abs" style="left:36px;top:120px;width:22px;height:22px;border-radius:6px;background:#ffcf4a;box-shadow:0 42px 0 #ffcf4a;"></div>' +
      '<div class="abs hlabel" style="left:20px;top:172px;width:360px;height:40px;font-size:24px;color:#ff8a7a;letter-spacing:2px;text-shadow:0 2px 0 rgba(0,0,0,.4);">BELUM SIAP!</div>' +
      '<div class="abs" style="left:0;top:0;width:100%;height:100%;border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.1),rgba(255,255,255,0) 40%);pointer-events:none;"></div>' +
    '</div>';

  var html =
  '<div class="cam">' +
    B.sky('morning') +
    '<div class="abs" style="left:0;top:800px;width:1920px;height:280px;background:linear-gradient(180deg,#8fd05a 0%,#5aa83e 50%,#3f8a32 100%);box-shadow:inset 0 14px 0 rgba(255,255,240,.2);"></div>' +
    /* bukit kecil & awan bergerak */
    '<div class="abs" style="left:-120px;top:640px;width:900px;height:260px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#8fd8a0 0%,#5aa86e 70%,rgba(90,168,110,0) 100%);opacity:.8;z-index:1;"></div>' +
    '<div class="abs" style="left:1050px;top:660px;width:1000px;height:240px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#88d29a 0%,#56a26a 70%,rgba(86,162,106,0) 100%);opacity:.8;z-index:1;"></div>' +
    B.house(60, 430, .68, 0) + B.house(470, 500, .52, 2) +
    B.tree(650, 500, .95, false) + B.tree(1310, 500, .82, true) + B.tree(1840, 520, .9, false) + B.tree(30, 540, .74, true) +
    /* jalan kampung */
    '<div class="abs" style="left:0;top:884px;width:1920px;height:140px;background:linear-gradient(180deg,#c8ae86 0%,#a5875c 100%);box-shadow:inset 0 12px 0 rgba(255,255,255,.16);z-index:2;"></div>' +
    '<div class="abs" style="left:20px;top:948px;width:1880px;height:12px;border-radius:6px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 90px,rgba(255,255,255,0) 90px 180px);z-index:2;"></div>' +
    flags +
    /* basikal melintas */
    '<div class="bikeWrap" style="position:absolute;left:-300px;top:742px;width:240px;height:160px;transform:scale(.72);transform-origin:50% 100%;z-index:5;">' +
      B.bike('left:0;top:0;') +
      '<div class="abs" style="left:150px;top:6px;width:62px;height:38px;border-radius:6px 6px 16px 16px;background:repeating-linear-gradient(90deg,#c8955a 0 12px,#a5763f 12px 16px);box-shadow:inset 0 6px 0 rgba(255,255,255,.2);"></div>' +
    '</div>' +
    '<div class="abs bellRing" style="left:170px;top:748px;width:56px;height:56px;border-radius:50%;border:6px solid #ffe08a;box-shadow:0 0 20px rgba(255,220,120,.8);opacity:0;z-index:7;"></div>' +
    /* burung */
    '<div class="abs birdy b1" style="left:0;top:196px;width:48px;height:20px;transform:scale(1.2);opacity:0;z-index:3;"></div>' +
    '<div class="abs birdy b2" style="left:0;top:268px;width:40px;height:17px;transform:scale(1.1);opacity:0;z-index:3;"></div>' +
    '<div class="abs birdy b3" style="left:0;top:168px;width:44px;height:18px;transform:scale(1.15);opacity:0;z-index:3;"></div>' +
    shed +
    /* Tok Rahim */
    '<div class="kRahimW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('rahim', 'left:190px;top:612px;transform:scale(1.0);') + '</div>' +
    /* kanak-kanak */
    '<div class="kAmirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('amir', 'left:740px;top:644px;transform:scale(.92);') + '</div>' +
    '<div class="kSaraW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('sara', 'left:900px;top:650px;transform:scale(.92);') + '</div>' +
    '<div class="kDanW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('danial', 'left:1060px;top:662px;transform:scale(.9);') + '</div>' +
    /* KIKO */
    '<div class="kikoWrap" style="position:absolute;left:1230px;top:270px;width:156px;height:150px;transform:scale(.88);z-index:10;">' + B.kiko('left:0;top:0;') + '</div>' +
    /* panel kerja sekolah */
    hwHolo +
    ksp + wsp +
    /* cahaya lembut */
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 30% 10%,rgba(255,240,180,.26),rgba(255,240,180,0) 55%);z-index:17;pointer-events:none;"></div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    /* ---------- keadaan awal ---------- */
    tl.set(q('.s19Flag'), { scaleY: 0, autoAlpha: 0 }, T);
    tl.set(q('.kSp, .wSp'), { autoAlpha: 0 }, T);
    tl.set(q('.hwHolo'), { autoAlpha: 0, scale: 0.4 }, T);
    tl.set(q('.b1, .b2, .b3'), { autoAlpha: 0 }, T);
    tl.set(q('.bellRing'), { autoAlpha: 0, scale: 0.4 }, T);
    tl.set(q('.kAmirW'), { x: 0, y: 0 }, T);
    tl.set(q('.kDanW'), { x: 0, y: 0 }, T);
    tl.set(q('.kikoWrap'), { x: 0, y: 0, rotation: 0 }, T);

    /* ---------- kamera ---------- */
    tl.fromTo(q('.cam'), { scale: 1.06, x: -24, y: 0 }, { scale: 1.03, x: 0, y: 0, duration: 5.2, ease: 'sine.out' }, T);
    tl.to(q('.cam'), { scale: 1.05, x: -34, y: 4, duration: 5.2, ease: 'sine.inOut' }, T + 5.0);
    tl.to(q('.cam'), { scale: 1.07, x: -62, y: 10, duration: 3.4, ease: 'sine.inOut' }, T + 10.4);
    tl.to(q('.cam'), { scale: 1.03, x: -8, y: 0, duration: 2.6, ease: 'sine.inOut' }, T + 14.0);
    tl.to(q('.cam'), { scale: 1.08, x: -66, y: 12, duration: 3.4, ease: 'sine.inOut' }, T + 17.0);
    tl.to(q('.cam'), { scale: 1.04, x: -20, y: 4, duration: 4.0, ease: 'sine.inOut' }, T + 21.0);
    tl.to(q('.cam'), { scale: 1.06, x: -44, y: 8, duration: 4.0, ease: 'sine.inOut' }, T + 25.2);

    /* ---------- awan ---------- */
    tl.to(q('.cam .sky .c1'), { x: 70, duration: 30, ease: 'none' }, T);
    tl.to(q('.cam .sky .c2'), { x: -60, duration: 30, ease: 'none' }, T);
    tl.to(q('.cam .sky .c3'), { x: 50, duration: 30, ease: 'none' }, T);

    /* ---------- 540.4 sparkle: bendera & cahaya pulih ---------- */
    tl.to(q('.s19Flag'), { scaleY: 1, autoAlpha: 1, duration: 0.42, stagger: 0.045, ease: 'back.out(2)' }, T + 0.4);
    tl.to(q('.s19Flag'), { rotation: '+=5', duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 15, stagger: 0.06, immediateRender: false }, T + 1.2);
    for (var w = 0; w < wspP.length; w++) {
      var tw = T + 0.4 + w * 0.07;
      tl.set(q('.wSp' + w), { autoAlpha: 1, scale: 0.5, y: 0 }, tw);
      tl.to(q('.wSp' + w), { scale: 1.3, y: -44, duration: 0.4, ease: 'sine.out' }, tw);
      tl.to(q('.wSp' + w), { autoAlpha: 0, y: -96, duration: 0.9, ease: 'sine.in' }, tw + 0.4);
    }

    /* ---------- 541.2 chime: lampu bengkel menyala ---------- */
    tl.set(q('.s19Lamp'), { opacity: 0.35, scale: 0.9 }, T);
    tl.to(q('.s19Lamp'), { opacity: 1, scale: 1.25, duration: 0.25, ease: 'sine.out' }, T + 1.2);
    tl.to(q('.s19Lamp'), { scale: 1.0, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 1.45);
    tl.to(q('.s19Sign'), { scale: 1.05, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 1.25);

    /* ---------- kanak-kanak memandang ke arah bengkel dahulu ---------- */
    B.look(tl, q, '.kAmirW .amir', 7, -2, T + 0.3, 0.35);
    B.look(tl, q, '.kSaraW .sara', 7, -2, T + 0.3, 0.35);
    B.look(tl, q, '.kDanW .danial', 7, -2, T + 0.3, 0.35);
    tl.to(q('.kAmirW .amir .k-head, .kSaraW .sara .k-head, .kDanW .danial .k-head'), { rotation: 6, duration: 0.4, ease: 'back.out(2)' }, T + 0.3);
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.35, scaleX: 0.95, duration: 0.25, ease: 'back.out(2)' }, T + 0.5);
    B.brows(tl, q, '.kAmirW .amir', true, T + 0.4, 9);
    B.brows(tl, q, '.kSaraW .sara', true, T + 0.4, 9);
    B.brows(tl, q, '.kDanW .danial', true, T + 0.4, 9);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 4, duration: 0.4 }, T + 0.4);

    /* ---------- 542.0 bikebell: basikal melintas ---------- */
    tl.fromTo(q('.bikeWrap'), { x: 0 }, { x: 2620, duration: 3.1, ease: 'none' }, T + 1.35);
    tl.to(q('.bikeWrap .bk-wheel'), { rotation: 1080, duration: 3.1, ease: 'none' }, T + 1.35);
    tl.to(q('.bikeWrap'), { y: -5, duration: 0.14, ease: 'sine.inOut', yoyo: true, repeat: 21, immediateRender: false }, T + 1.4);
    tl.set(q('.bellRing'), { autoAlpha: 1, scale: 0.4 }, T + 2.0);
    tl.to(q('.bellRing'), { scale: 1.5, autoAlpha: 0, duration: 0.42, ease: 'sine.out' }, T + 2.0);
    tl.set(q('.bellRing'), { autoAlpha: 1, scale: 0.4 }, T + 2.28);
    tl.to(q('.bellRing'), { scale: 1.6, autoAlpha: 0, duration: 0.45, ease: 'sine.out' }, T + 2.28);
    /* Rahim melambai ke arah basikal */
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -118, duration: 0.35, ease: 'back.out(2)' }, T + 2.1);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -136, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 2.5);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: 0, duration: 0.4, ease: 'sine.out' }, T + 3.75);
    /* kanak-kanak toleh basikal sekejap */
    B.look(tl, q, '.kDanW .danial', 8, 0, T + 1.5, 0.3);
    B.look(tl, q, '.kSaraW .sara', 8, 0, T + 1.5, 0.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 9, duration: 0.3 }, T + 1.5);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -4, duration: 0.35 }, T + 3.4);

    /* ---------- 544.0 bird + semua menoleh kepada Rahim ---------- */
    tl.set(q('.b1'), { autoAlpha: 1, x: 0, y: 0 }, T + 3.9);
    tl.to(q('.b1'), { x: 2020, duration: 3.2, ease: 'none' }, T + 3.9);
    tl.to(q('.b1'), { y: -18, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 3.9);
    tl.set(q('.b1'), { autoAlpha: 0 }, T + 7.15);
    /* 547.2 bird kedua */
    tl.set(q('.b2'), { autoAlpha: 1, x: 0, y: 0 }, T + 7.1);
    tl.to(q('.b2'), { x: 2060, duration: 3.3, ease: 'none' }, T + 7.1);
    tl.to(q('.b2'), { y: 16, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 7.1);
    tl.set(q('.b2'), { autoAlpha: 0 }, T + 10.45);

    /* semua menoleh ke kiri (Rahim) */
    B.look(tl, q, '.kAmirW .amir', -7, -1, T + 3.9, 0.35);
    B.look(tl, q, '.kSaraW .sara', -7, -1, T + 3.9, 0.35);
    B.look(tl, q, '.kDanW .danial', -7, -1, T + 3.9, 0.35);
    tl.to(q('.kAmirW .amir .k-head, .kSaraW .sara .k-head, .kDanW .danial .k-head'), { rotation: -6, duration: 0.38, ease: 'back.out(2)' }, T + 3.9);
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.1, scaleX: 1, duration: 0.3 }, T + 4.1);
    B.brows(tl, q, '.kAmirW .amir', false, T + 4.0, 9);
    B.brows(tl, q, '.kSaraW .sara', false, T + 4.0, 9);
    B.brows(tl, q, '.kDanW .danial', false, T + 4.0, 9);

    /* ---------- k19a: Rahim 545.0–551.76 ---------- */
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 0, duration: 0.4 }, T + 4.7);
    B.brows(tl, q, '.kRahimW .rahim', true, T + 4.9, 8);
    B.say(tl, q, '.kRahimW .rahim .k-mouth', T + 5.0, 6.65);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -58, duration: 0.4, ease: 'back.out(2)' }, T + 5.1);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -82, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 5.6);
    tl.to(q('.kRahimW .rahim .k-arm.l'), { rotation: 32, duration: 0.42, ease: 'back.out(2)' }, T + 6.6);
    tl.to(q('.kRahimW .rahim .k-arm.l'), { rotation: 16, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 7.1);
    tl.to(q('.kRahimW .rahim .k-torso'), { rotation: 4, duration: 0.5, ease: 'sine.inOut' }, T + 6.2);
    tl.to(q('.kRahimW .rahim .k-torso'), { rotation: 0, duration: 0.5, ease: 'sine.inOut' }, T + 10.4);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 5, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 5.8);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: 0, duration: 0.45, ease: 'sine.out' }, T + 11.0);
    tl.to(q('.kRahimW .rahim .k-arm.l'), { rotation: 0, duration: 0.45, ease: 'sine.out' }, T + 11.3);
    B.brows(tl, q, '.kRahimW .rahim', false, T + 11.6, 8);
    /* kanak-kanak mengangguk mendengar */
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 4, duration: 0.32, ease: 'sine.inOut' }, T + 7.4);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: -6, duration: 0.32, ease: 'sine.inOut' }, T + 7.72);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: -4, duration: 0.32 }, T + 8.1);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 2, duration: 0.34, ease: 'sine.inOut' }, T + 8.5);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: -6, duration: 0.34, ease: 'sine.inOut' }, T + 8.84);
    tl.to(q('.kSaraW .sara .k-mouth'), { scaleY: 1.45, scaleX: 0.95, duration: 0.25, ease: 'back.out(2)' }, T + 9.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 3, duration: 0.34, ease: 'sine.inOut' }, T + 9.0);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -5, duration: 0.34, ease: 'sine.inOut' }, T + 9.34);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1.4, scaleX: 0.95, duration: 0.25, ease: 'back.out(2)' }, T + 10.0);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1.35, scaleX: 0.95, duration: 0.25, ease: 'back.out(2)' }, T + 10.4);
    tl.to(q('.kSaraW .sara .k-mouth, .kDanW .danial .k-mouth, .kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.3 }, T + 11.7);

    /* ---------- 552.2 sparkle: KIKO ceria, semua menoleh ke KIKO ---------- */
    B.kikoMood(tl, q, 'happy', T + 12.05);
    tl.to(q('.kikoWrap'), { y: -24, duration: 0.24, ease: 'sine.out' }, T + 12.1);
    tl.to(q('.kikoWrap'), { y: 0, duration: 0.34, ease: 'sine.inOut' }, T + 12.34);
    tl.to(q('.kikoWrap'), { rotation: 8, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 12.7);
    tl.to(q('.kikoWrap'), { rotation: 0, duration: 0.3 }, T + 15.9);
    for (var k = 0; k < kspP.length; k++) {
      var tk = T + 12.2 + k * 0.06;
      tl.set(q('.kSp' + k), { autoAlpha: 1, scale: 0.5, y: 0 }, tk);
      tl.to(q('.kSp' + k), { scale: 1.25, y: -34, duration: 0.36, ease: 'sine.out' }, tk);
      tl.to(q('.kSp' + k), { autoAlpha: 0, y: -84, duration: 0.85, ease: 'sine.in' }, tk + 0.36);
    }
    /* heads ke KIKO */
    B.look(tl, q, '.kAmirW .amir', 6, -3, T + 12.5, 0.32);
    B.look(tl, q, '.kSaraW .sara', 6, -3, T + 12.5, 0.32);
    B.look(tl, q, '.kDanW .danial', 6, -3, T + 12.5, 0.32);
    tl.to(q('.kAmirW .amir .k-head, .kSaraW .sara .k-head, .kDanW .danial .k-head'), { rotation: 6, duration: 0.34, ease: 'back.out(2)' }, T + 12.5);
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.4, scaleX: 0.96, duration: 0.25, ease: 'back.out(2)' }, T + 12.7);
    B.brows(tl, q, '.kAmirW .amir', true, T + 12.5, 9);
    B.brows(tl, q, '.kSaraW .sara', true, T + 12.5, 9);
    B.brows(tl, q, '.kDanW .danial', true, T + 12.5, 9);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 6, duration: 0.4 }, T + 12.4);
    B.look(tl, q, '.kRahimW .rahim', 7, -2, T + 12.4, 0.35);
    tl.to(q('.kikoWrap'), { y: -10, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 13.0);
    tl.to(q('.kikoWrap'), { y: 0, duration: 0.3 }, T + 15.6);

    /* ---------- k19b: Amir 553.6–557.86 ---------- */
    tl.to(q('.kSaraW .sara .k-head, .kDanW .danial .k-head'), { rotation: -5, duration: 0.32 }, T + 13.35);
    B.look(tl, q, '.kSaraW .sara', -6, -1, T + 13.35, 0.32);
    B.look(tl, q, '.kDanW .danial', -6, -1, T + 13.35, 0.32);
    B.look(tl, q, '.kRahimW .rahim', 4, 0, T + 13.35, 0.35);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 4, duration: 0.4 }, T + 13.35);
    /* Amir melangkah ke depan */
    tl.to(q('.kAmirW'), { x: 44, duration: 0.36, ease: 'power2.out' }, T + 13.35);
    B.walk(tl, q, '.kAmirW .amir', T + 13.35, 0.38, 0.19);
    tl.to(q('.kAmirW .amir .k-leg, .kAmirW .amir .k-arm'), { rotation: 0, duration: 0.2 }, T + 13.75);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 5, duration: 0.3, ease: 'back.out(2)' }, T + 13.45);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.15 }, T + 13.4);
    B.say(tl, q, '.kAmirW .amir .k-mouth', T + 13.6, 4.2);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -104, duration: 0.35, ease: 'back.out(2)' }, T + 13.7);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -84, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 14.15);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: 26, duration: 0.35, ease: 'back.out(2)' }, T + 13.85);
    tl.to(q('.kAmirW .amir .k-torso'), { rotation: 4, duration: 0.35 }, T + 13.8);
    /* 556.2 pop: Amir melompat keriangan */
    tl.to(q('.kAmirW'), { y: -42, duration: 0.22, ease: 'power2.out' }, T + 16.15);
    tl.to(q('.kAmirW'), { y: 0, duration: 0.3, ease: 'power2.in' }, T + 16.37);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: 130, duration: 0.22, ease: 'back.out(2)' }, T + 16.12);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -132, duration: 0.22, ease: 'back.out(2)' }, T + 16.12);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1.65, scaleX: 0.92, duration: 0.2, ease: 'back.out(2)' }, T + 16.2);
    B.brows(tl, q, '.kAmirW .amir', true, T + 16.15, 11);
    tl.to(q('.kAmirW .amir .k-torso'), { rotation: 0, duration: 0.25 }, T + 16.15);
    tl.to(q('.kikoWrap'), { y: -22, duration: 0.16, ease: 'sine.out' }, T + 16.25);
    tl.to(q('.kikoWrap'), { y: 0, duration: 0.3, ease: 'sine.out' }, T + 16.41);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: 0, duration: 0.35, ease: 'sine.out' }, T + 17.4);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1.25, scaleX: 1, duration: 0.3 }, T + 17.8);
    tl.to(q('.kSaraW .sara .k-head, .kDanW .danial .k-head'), { rotation: 4, duration: 0.32, ease: 'sine.inOut' }, T + 16.2);
    tl.to(q('.kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.96, duration: 0.24, ease: 'back.out(2)' }, T + 16.25);
    tl.to(q('.kRahimW .rahim .k-mouth'), { scaleY: 1.3, scaleX: 1.05, duration: 0.28 }, T + 16.4);
    /* Amir melangkah ke tempat asal */
    tl.to(q('.kAmirW'), { x: 0, duration: 0.36, ease: 'power2.inOut' }, T + 18.1);
    B.walk(tl, q, '.kAmirW .amir', T + 18.1, 0.38, 0.19);
    tl.to(q('.kAmirW .amir .k-leg, .kAmirW .amir .k-arm'), { rotation: 0, duration: 0.2 }, T + 18.5);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: -4, duration: 0.32 }, T + 18.2);

    /* ---------- k19c: Rahim 558.8–561.86 ---------- */
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: -4, duration: 0.32, ease: 'back.out(2)' }, T + 18.7);
    tl.to(q('.kRahimW .rahim .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 18.65);
    B.say(tl, q, '.kRahimW .rahim .k-mouth', T + 18.8, 3.05);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -104, duration: 0.35, ease: 'back.out(2)' }, T + 18.72);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -122, duration: 0.14, ease: 'sine.out' }, T + 20.2);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -104, duration: 0.24, ease: 'sine.out' }, T + 20.34);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 2, duration: 0.16 }, T + 20.2);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: -4, duration: 0.26 }, T + 20.36);
    B.brows(tl, q, '.kRahimW .rahim', true, T + 20.15, 10);
    /* kanak-kanak terkesima, senyum lesap */
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 0.55, scaleX: 1.05, duration: 0.25, ease: 'sine.out' }, T + 20.45);
    tl.to(q('.kAmirW .amir .k-head, .kSaraW .sara .k-head, .kDanW .danial .k-head'), { rotation: 7, duration: 0.34, ease: 'sine.out' }, T + 20.5);
    tl.to(q('.kAmirW .amir .k-torso, .kSaraW .sara .k-torso, .kDanW .danial .k-torso'), { y: 6, duration: 0.35, ease: 'sine.out' }, T + 20.5);
    B.brows(tl, q, '.kAmirW .amir', false, T + 20.4, 9);
    B.brows(tl, q, '.kSaraW .sara', false, T + 20.4, 9);
    B.brows(tl, q, '.kDanW .danial', false, T + 20.4, 9);
    B.look(tl, q, '.kAmirW .amir', 0, 4, T + 20.6, 0.35);
    B.look(tl, q, '.kSaraW .sara', 0, 4, T + 20.6, 0.35);
    B.look(tl, q, '.kDanW .danial', 0, 4, T + 20.6, 0.35);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: 0, duration: 0.4, ease: 'sine.out' }, T + 21.25);
    B.brows(tl, q, '.kRahimW .rahim', false, T + 21.4, 10);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 0, duration: 0.35 }, T + 21.6);
    tl.to(q('.kRahimW .rahim .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 21.9);

    /* ---------- 563.2 pop: KIKO muncul dengan panel kerja sekolah ---------- */
    B.kikoMood(tl, q, 'normal', T + 23.05);
    tl.set(q('.hwHolo'), { autoAlpha: 1, scale: 0.35, y: 24 }, T + 23.2);
    tl.to(q('.hwHolo'), { scale: 1.05, y: 0, duration: 0.3, ease: 'back.out(2.2)' }, T + 23.2);
    tl.to(q('.hwHolo'), { scale: 1, duration: 0.2, ease: 'sine.out' }, T + 23.5);
    tl.to(q('.hwHolo'), { y: -6, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 23.75);
    tl.to(q('.kikoWrap'), { y: -18, duration: 0.2, ease: 'sine.out' }, T + 23.2);
    tl.to(q('.kikoWrap'), { y: 0, duration: 0.3, ease: 'sine.out' }, T + 23.4);
    tl.to(q('.kikoWrap'), { rotation: 6, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 23.5);
    tl.to(q('.kikoWrap'), { rotation: 0, duration: 0.3 }, T + 25.6);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 6, duration: 0.35 }, T + 23.3);
    B.look(tl, q, '.kRahimW .rahim', 6, -4, T + 23.3, 0.35);
    tl.to(q('.kRahimW .rahim .k-arm.l'), { rotation: -112, duration: 0.35, ease: 'back.out(2)' }, T + 23.4);
    tl.to(q('.kRahimW .rahim .k-arm.l'), { rotation: -96, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 2 }, T + 23.9);
    tl.to(q('.kRahimW .rahim .k-arm.l'), { rotation: 0, duration: 0.4 }, T + 25.1);
    /* Danial kempis */
    B.sad(tl, q, '.kDanW .danial', true, T + 23.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 12, duration: 0.4, ease: 'sine.out' }, T + 23.35);
    tl.to(q('.kDanW .danial .k-torso'), { y: 12, duration: 0.45, ease: 'sine.out' }, T + 23.35);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: 6, duration: 0.4 }, T + 23.4);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: 2, duration: 0.45 }, T + 23.4);
    /* Sara & Amir ikut runsing */
    B.sad(tl, q, '.kSaraW .sara', true, T + 23.5);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 9, duration: 0.38 }, T + 23.55);
    tl.to(q('.kSaraW .sara .k-torso'), { y: 9, duration: 0.4 }, T + 23.55);
    B.sad(tl, q, '.kAmirW .amir', true, T + 23.55);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: -8, duration: 0.38 }, T + 23.6);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: -138, duration: 0.35, ease: 'back.out(2)' }, T + 24.3);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: -118, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 24.65);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: -4, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 24.3);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: 0, duration: 0.35 }, T + 25.9);
    tl.to(q('.hwHolo'), { autoAlpha: 0, scale: 0.7, y: 16, duration: 0.4, ease: 'power1.in' }, T + 26.1);

    /* ---------- 565.2 bird ketiga ---------- */
    tl.set(q('.b3'), { autoAlpha: 1, x: 0, y: 0 }, T + 25.0);
    tl.to(q('.b3'), { x: 2040, duration: 3.2, ease: 'none' }, T + 25.0);
    tl.to(q('.b3'), { y: -16, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 25.0);
    tl.set(q('.b3'), { autoAlpha: 0 }, T + 28.3);

    /* ---------- 568.2 sparkle: KIKO berkelip ceria, anak-anak kembali bersemangat ---------- */
    B.kikoMood(tl, q, 'happy', T + 28.05);
    tl.to(q('.kikoWrap'), { y: -26, duration: 0.22, ease: 'sine.out' }, T + 28.1);
    tl.to(q('.kikoWrap'), { y: 0, duration: 0.32, ease: 'sine.inOut' }, T + 28.32);
    tl.to(q('.kikoWrap'), { rotation: 10, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 28.5);
    for (var k2 = 0; k2 < kspP.length; k2++) {
      var tk2 = T + 28.2 + k2 * 0.055;
      tl.set(q('.kSp' + k2), { autoAlpha: 1, scale: 0.5, y: 0 }, tk2);
      tl.to(q('.kSp' + k2), { scale: 1.25, y: -34, duration: 0.34, ease: 'sine.out' }, tk2);
      tl.to(q('.kSp' + k2), { autoAlpha: 0, y: -82, duration: 0.8, ease: 'sine.in' }, tk2 + 0.34);
    }
    B.sad(tl, q, '.kDanW .danial', false, T + 28.1);
    B.sad(tl, q, '.kSaraW .sara', false, T + 28.12);
    B.sad(tl, q, '.kAmirW .amir', false, T + 28.15);
    tl.to(q('.kDanW .danial .k-head, .kSaraW .sara .k-head, .kAmirW .amir .k-head'), { rotation: 0, duration: 0.36, ease: 'back.out(2)' }, T + 28.1);
    tl.to(q('.kDanW .danial .k-torso, .kSaraW .sara .k-torso, .kAmirW .amir .k-torso'), { y: 0, rotation: 0, duration: 0.38, ease: 'back.out(2)' }, T + 28.1);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: 0, duration: 0.3 }, T + 28.2);
    B.look(tl, q, '.kAmirW .amir', 6, -3, T + 28.2, 0.32);
    B.look(tl, q, '.kSaraW .sara', 6, -3, T + 28.2, 0.32);
    B.look(tl, q, '.kDanW .danial', 6, -3, T + 28.2, 0.32);
    B.brows(tl, q, '.kAmirW .amir', true, T + 28.2, 10);
    B.brows(tl, q, '.kSaraW .sara', true, T + 28.2, 9);
    B.brows(tl, q, '.kDanW .danial', true, T + 28.3, 9);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1.4, scaleX: 0.95, duration: 0.24, ease: 'back.out(2)' }, T + 28.35);
    tl.to(q('.kSaraW .sara .k-mouth'), { scaleY: 1.45, scaleX: 0.96, duration: 0.24, ease: 'back.out(2)' }, T + 28.4);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1.35, scaleX: 0.96, duration: 0.24, ease: 'back.out(2)' }, T + 28.45);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -104, duration: 0.32, ease: 'back.out(2)' }, T + 28.5);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -88, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 2 }, T + 28.85);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 6, duration: 0.3 }, T + 28.5);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 5, duration: 0.3 }, T + 28.55);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 5, duration: 0.35 }, T + 28.3);
    tl.to(q('.kRahimW .rahim .k-mouth'), { scaleY: 1.35, scaleX: 1.05, duration: 0.25 }, T + 28.4);
    tl.to(q('.kRahimW .rahim .k-arm.l'), { rotation: -46, duration: 0.35, ease: 'back.out(2)' }, T + 28.5);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
