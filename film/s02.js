/* Babak 02 — Objek Misteri (00:30–01:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  var sparks = '';
  var sp = [[-150, -60], [-90, -130], [-20, -170], [60, -150], [130, -90], [160, 0], [110, 70], [-40, 90], [-120, 30]];
  for (var i = 0; i < sp.length; i++) {
    sparks += '<div class="spark cyan sK' + i + '" style="left:1640px;top:470px;width:22px;height:22px;"></div>';
  }

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;">' +
      B.warungEnv(
        /* semak tempat objek terhempas */
        '<div class="bush bushR" style="left:1520px;top:470px;transform:scale(1.35);"></div>' +
        '<div class="bush" style="left:1660px;top:560px;transform:scale(1.05);"></div>'
      ) +
      B.warungTable(1120, 800, 1, 'rice') +
      /* objek bercahaya meluncur merentasi langit */
      '<div class="obj" style="position:absolute;left:-200px;top:60px;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#ffffff 0%,#9ff4ff 45%,#3ab8ff 100%);box-shadow:-70px 0 50px 18px rgba(120,230,255,.55),-150px 0 90px 30px rgba(120,230,255,.3),0 0 40px 14px rgba(150,240,255,.8);z-index:8;"></div>' +
      '<div class="impact" style="position:absolute;left:1560px;top:390px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,#ffffff 0%,#a8f6ff 35%,rgba(90,220,255,0) 70%);opacity:0;z-index:8;"></div>' +
      '<div class="sparks" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:9;">' + sparks + '</div>' +
    '</div>' +
    /* kanak-kanak duduk (di belakang meja) */
    '<div class="kSara" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:2;">' + B.kid('sara', 'left:1502px;top:652px;transform:scale(.82);') + '</div>' +
    '<div class="kAmir" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:2;">' + B.kid('amir', 'left:895px;top:652px;transform:scale(.82);') + '</div>' +
    '<div class="kDan" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:2;">' + B.kid('danial', 'left:1010px;top:652px;transform:scale(.82);') + '</div>' +
    /* pelari (di depan meja) */
    '<div class="rAmir" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:6;visibility:hidden;">' + B.kid('amir', 'left:646px;top:592px;transform:scale(.82);') + '</div>' +
    '<div class="rDan" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:6;visibility:hidden;">' + B.kid('danial', 'left:764px;top:592px;transform:scale(.82);') + '</div>' +
    '<div class="rSara" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:6;visibility:hidden;">' + B.kid('sara', 'left:1270px;top:592px;transform:scale(.82);') + '</div>' +
  '</div>';

  function run(tl, q, root, t, dur, dist) {
    tl.to(q(root), { x: dist, duration: dur, ease: 'sine.in' }, t);
    B.walk(tl, q, root + ' .kid', t, dur, 0.17);
    tl.to(q(root + ' .kid'), { y: -14, duration: 0.16, ease: 'sine.out', yoyo: true, repeat: Math.round(dur / 0.16) - 1, immediateRender: false }, t);
  }

  function anim(tl, q, t0, L) {
    var T = t0;

    /* kamera dekat dengan meja, kemudian tarik keluar */
    tl.fromTo(q('.cam'), { scale: 1.25, x: -225, y: -120 }, { scale: 1.25, x: -225, y: -120, duration: 0.01 }, T);
    tl.to(q('.cam'), { scale: 1.0, x: 0, y: 0, duration: 1.8, ease: 'power2.inOut' }, T + 6.4);
    tl.to(q('.cam'), { scale: 1.06, x: -34, y: -14, duration: 6.0, ease: 'sine.inOut' }, 52.0);
    tl.to(q('.cam'), { scale: 1.0, x: 0, y: 0, duration: 2.6, ease: 'sine.inOut' }, 57.6);

    /* ----- makan pagi (0–2.6) ----- */
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 1.5, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.2);
    tl.to(q('.kDan .danial .k-head'), { rotation: 6, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.2);
    tl.to(q('.kDan .danial .k-arm.r'), { rotation: -64, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 2, immediateRender: false }, T + 0.1);
    tl.to(q('.kAmir .amir .k-arm.r'), { rotation: -58, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, T + 0.3);
    tl.to(q('.kSara .sara .k-head'), { rotation: -5, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, T + 0.4);
    B.look(tl, q, '.kSara .sara', -4, 1, T + 0.2);
    B.look(tl, q, '.kDan .danial', 0, 3, T + 0.2);
    B.look(tl, q, '.kAmir .amir', 4, 1, T + 0.2);
    tl.to(q('.kDan .danial .k-head'), { rotation: 0, duration: 0.2 }, T + 1.5);

    /* ----- objek meluncur 2.5–4.2 lalu terhempas ----- */
    tl.to(q('.obj'), { autoAlpha: 1, duration: 0.01 }, T + 2.5);
    tl.fromTo(q('.obj'), { left: -200, top: 80 }, { left: 1610, top: 430, duration: 1.55, ease: 'power1.in' }, T + 2.5);
    tl.to(q('.obj'), { rotation: 560, duration: 1.55, ease: 'none' }, T + 2.5);
    tl.to(q('.obj'), { autoAlpha: 0, duration: 0.08 }, T + 4.02);
    tl.to(q('.bushR'), { rotation: 7, duration: 0.11, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, T + 4.02);
    tl.to(q('.bushR'), { rotation: 0, duration: 0.2 }, T + 4.95);
    tl.fromTo(q('.impact'), { opacity: 0, scale: 0.2 }, { opacity: 1, scale: 1.6, duration: 0.22, ease: 'power2.out' }, T + 4.02);
    tl.to(q('.impact'), { opacity: 0, scale: 2.4, duration: 0.7, ease: 'power1.out' }, T + 4.26);
    for (var s = 0; s < sp.length; s++) {
      tl.fromTo(q('.sK' + s), { x: 0, y: 0, opacity: 0, scale: 1 }, { opacity: 1, scale: 1, duration: 0.05 }, T + 4.05);
      tl.to(q('.sK' + s), { x: sp[s][0] * 2.4, y: sp[s][1] * 2.4 - 40, opacity: 0, scale: 0.3, duration: 0.9, ease: 'power2.out' }, T + 4.06);
    }
    tl.to(q('.obj'), { autoAlpha: 0, duration: 0.01 }, T + 4.2);

    /* ----- kanak-kanak tersentak & pandang ke semak (4.2–6.4) ----- */
    var lookR = T + 4.2;
    B.look(tl, q, '.kAmir .amir', 7, -4, lookR, 0.25);
    B.look(tl, q, '.kSara .sara', 7, -4, lookR, 0.25);
    B.look(tl, q, '.kDan .danial', 7, -4, lookR, 0.25);
    tl.to(q('.kAmir .amir .k-head, .kSara .sara .k-head, .kDan .danial .k-head'), { rotation: 10, y: -4, duration: 0.3, ease: 'back.out(2)' }, lookR);
    tl.to(q('.kAmir .amir .k-mouth, .kSara .sara .k-mouth, .kDan .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.2, ease: 'back.out(2)' }, lookR);
    tl.to(q('.kDan .danial .k-torso'), { y: -16, duration: 0.2, ease: 'power2.out' }, lookR);
    tl.to(q('.kDan .danial .k-torso'), { y: 0, duration: 0.3, ease: 'bounce.out' }, lookR + 0.2);
    B.brows(tl, q, '.kAmir .amir', true, lookR, 10);
    B.brows(tl, q, '.kSara .sara', true, lookR, 9);
    B.brows(tl, q, '.kDan .danial', true, lookR, 10);
    tl.to(q('.kAmir .amir .k-head, .kSara .sara .k-head, .kDan .danial .k-head'), { rotation: 0, y: 0, duration: 0.5, ease: 'sine.inOut' }, T + 5.6);
    tl.to(q('.kAmir .amir .k-mouth, .kSara .sara .k-mouth, .kDan .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 5.4);

    /* ----- dialog k02a: Amir 7.4–9.9 ----- */
    B.look(tl, q, '.kAmir .amir', -6, 0, T + 7.2);
    tl.to(q('.kAmir .amir .k-head'), { rotation: -8, duration: 0.35, ease: 'back.out(2)' }, T + 7.2);
    B.say(tl, q, '.kAmir .amir .k-mouth', T + 7.4, 2.3);
    tl.to(q('.kAmir .amir .k-arm.l'), { rotation: 34, duration: 0.4, ease: 'back.out(2)' }, T + 7.5);
    B.look(tl, q, '.kDan .danial', -6, 0, T + 7.5);
    B.look(tl, q, '.kSara .sara', -5, 0, T + 7.8);
    tl.to(q('.kAmir .amir .k-arm.l'), { rotation: 0, duration: 0.4 }, T + 9.6);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 0, duration: 0.4 }, T + 9.9);
    B.brows(tl, q, '.kAmir .amir', false, T + 9.9);

    /* ----- dialog k02b: Sara 10.6–15.75 ----- */
    B.look(tl, q, '.kSara .sara', 5, -3, T + 10.4);
    tl.to(q('.kSara .sara .k-head'), { rotation: 8, duration: 0.35, ease: 'back.out(2)' }, T + 10.4);
    B.say(tl, q, '.kSara .sara .k-mouth', T + 10.6, 4.9);
    tl.to(q('.kSara .sara .k-arm.r'), { rotation: -78, duration: 0.4, ease: 'back.out(2)' }, T + 10.9);
    tl.to(q('.kSara .sara .k-arm.r'), { rotation: -98, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 12.0);
    tl.to(q('.kSara .sara .k-arm.r'), { rotation: 0, duration: 0.45, ease: 'sine.inOut' }, T + 15.2);
    tl.to(q('.kSara .sara .k-head'), { rotation: 0, duration: 0.4 }, T + 15.6);
    B.look(tl, q, '.kAmir .amir', 6, -2, T + 10.6);
    B.look(tl, q, '.kDan .danial', 6, -2, T + 10.8);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 7, duration: 0.4 }, T + 10.8);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 0, duration: 0.4 }, T + 14.2);
    tl.to(q('.kDan .danial .k-head'), { rotation: 6, duration: 0.4 }, T + 11.0);
    tl.to(q('.kDan .danial .k-head'), { rotation: 0, duration: 0.4 }, T + 14.0);

    /* ----- dialog k02c: Danial 16.0–19.5 ----- */
    B.look(tl, q, '.kDan .danial', -6, 2, T + 15.8);
    tl.to(q('.kDan .danial .k-head'), { rotation: -6, duration: 0.35 }, T + 15.8);
    B.say(tl, q, '.kDan .danial .k-mouth', T + 16.0, 3.0);
    B.sad(tl, q, '.kDan .danial', true, T + 16.0);
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: 52, duration: 0.4, ease: 'back.out(2)' }, T + 16.1);
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: 34, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 17.2);
    tl.to(q('.kAmir .amir .k-head'), { rotation: -6, duration: 0.4 }, T + 16.2);
    B.look(tl, q, '.kAmir .amir', -6, 1, T + 16.1);
    B.look(tl, q, '.kSara .sara', -5, 1, T + 16.2);
    tl.to(q('.kSara .sara .k-head'), { rotation: -6, duration: 0.4 }, T + 16.2);
    tl.to(q('.kSara .sara .k-head'), { rotation: 6, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 18.6);
    tl.to(q('.kSara .sara .k-head'), { rotation: 0, duration: 0.3 }, T + 20.4);
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: 0, duration: 0.4 }, T + 19.6);
    B.sad(tl, q, '.kDan .danial', false, T + 19.9);
    tl.to(q('.kDan .danial .k-head'), { rotation: 0, duration: 0.4 }, T + 19.9);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 0, duration: 0.4 }, T + 19.9);

    /* ----- Amir bangun & berlari 20.2– ----- */
    B.look(tl, q, '.kAmir .amir', 6, -2, T + 20.2);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 9, duration: 0.4, ease: 'back.out(2)' }, T + 20.2);
    B.brows(tl, q, '.kAmir .amir', false, T + 20.5);
    tl.to(q('.kAmir .amir .k-brow.l'), { rotation: 14, y: 3, duration: 0.25 }, T + 20.3);
    /* bertukar ke pose berdiri */
    tl.set(q('.kAmir'), { autoAlpha: 0 }, T + 20.55);
    tl.set(q('.rAmir'), { autoAlpha: 1 }, T + 20.55);
    tl.fromTo(q('.rAmir .kid'), { y: 30, scale: 0.82 }, { y: 0, duration: 0.35, ease: 'back.out(2)' }, T + 20.55);
    tl.to(q('.rAmir .amir .k-arm.r'), { rotation: -58, duration: 0.4, ease: 'back.out(2)' }, T + 20.6);
    tl.to(q('.rAmir .amir .k-arm.l'), { rotation: -30, duration: 0.4, ease: 'back.out(2)' }, T + 20.6);
    tl.to(q('.rAmir .amir .k-head'), { rotation: 10, duration: 0.35 }, T + 20.6);
    tl.to(q('.kDan .danial .k-head'), { rotation: 8, duration: 0.4 }, T + 20.8);
    B.look(tl, q, '.kDan .danial', 6, -1, T + 20.7);
    B.look(tl, q, '.kSara .sara', 6, -1, T + 20.8);
    tl.to(q('.kSara .sara .k-head'), { rotation: 8, duration: 0.4 }, T + 20.9);

    /* Amir berlari keluar ke kanan */
    tl.to(q('.rAmir .amir .k-arm.r'), { rotation: 0, duration: 0.2 }, T + 21.9);
    tl.to(q('.rAmir .amir .k-arm.l'), { rotation: 0, duration: 0.2 }, T + 21.9);
    run(tl, q, '.rAmir', T + 22.0, 5.2, 1520);

    /* Danial & Sara bangun dan mengejar */
    tl.set(q('.kDan'), { autoAlpha: 0 }, T + 23.2);
    tl.set(q('.rDan'), { autoAlpha: 1 }, T + 23.2);
    tl.fromTo(q('.rDan .kid'), { y: 30 }, { y: 0, duration: 0.3, ease: 'back.out(2)' }, T + 23.2);
    tl.to(q('.rDan .danial .k-arm.l, .rDan .danial .k-arm.r'), { rotation: -120, duration: 0.25, ease: 'back.out(2)' }, T + 23.3);
    tl.to(q('.rDan .danial .k-arm.l, .rDan .danial .k-arm.r'), { rotation: 0, duration: 0.25 }, T + 23.9);
    run(tl, q, '.rDan', T + 24.0, 5.0, 1380);
    tl.set(q('.kSara'), { autoAlpha: 0 }, T + 24.0);
    tl.set(q('.rSara'), { autoAlpha: 1 }, T + 24.0);
    tl.fromTo(q('.rSara .kid'), { y: 30 }, { y: 0, duration: 0.3, ease: 'back.out(2)' }, T + 24.0);
    run(tl, q, '.rSara', T + 25.0, 4.8, 1000);

    /* makcik terkejut & pandang ke kanan */
    B.look(tl, q, '.makcik', 5, -2, T + 4.3);
    tl.to(q('.makcik .k-arm.l, .makcik .k-arm.r'), { rotation: -70, duration: 0.35, ease: 'back.out(2)' }, T + 4.3);
    tl.to(q('.makcik .k-arm.l, .makcik .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 5.4);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
