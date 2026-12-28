/* Babak 10 — Hujan Durian (04:30–05:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* durian terapung di sekeliling kristal */
  var floatD = [
    [-330, 120, 0.9], [-210, 250, 0.7], [-390, 300, 0.8], [230, 110, 0.95], [360, 240, 0.72], [250, 320, 0.8],
    [-110, 60, 0.62], [140, 40, 0.7], [-300, 420, 0.6], [420, 380, 0.66]
  ];
  var floatHtml = '';
  for (var i = 0; i < floatD.length; i++) {
    floatHtml += '<div class="fdur fd' + i + '" style="position:absolute;left:' + floatD[i][0] + 'px;top:' + floatD[i][1] + 'px;">' + B.durian(0, 0, floatD[i][2]) + '</div>';
  }

  /* durian yang terbang menyerang dalam Shot C */
  var attack = [
    [-120, 180, 0.9, 760, 60, 500], [1560, 120, 0.85, 540, 120, 740], [1700, 420, 0.95, 480, 620, 300],
    [1900, 240, 0.8, 900, 460, 380], [-160, 520, 0.85, 620, 200, 660], [1650, 600, 0.9, 420, 40, 560]
  ];
  var atkHtml = '';
  for (var a = 0; a < attack.length; a++) {
    atkHtml += '<div class="atk a' + a + '" style="position:absolute;left:' + attack[a][0] + 'px;top:' + attack[a][1] + 'px;opacity:0;">' + B.durian(0, 0, attack[a][2]) + '</div>';
  }

  var html =
  '<div class="cam">' +
    B.orchardSet(
      '<div class="bush" style="left:260px;top:820px;transform:scale(0.8);"></div>' +
      '<div class="abs" style="left:960px;top:800px;width:620px;height:120px;border-radius:50%;background:radial-gradient(ellipse,rgba(80,220,255,.4) 0%,rgba(80,220,255,0) 68%);"></div>'
    ) +
    /* altar & kristal */
    '<div class="abs" style="left:860px;top:560px;width:360px;height:260px;">' +
      '<div class="abs" style="left:20px;top:200px;width:320px;height:56px;border-radius:50% 50% 18px 18px / 44% 44% 18px 18px;background:linear-gradient(180deg,#9aa2c0,#4a5480);box-shadow:inset 0 10px 0 rgba(255,255,255,.25),0 10px 0 rgba(0,0,0,.3);"></div>' +
      '<div class="abs" style="left:86px;top:80px;width:188px;height:140px;border-radius:30px;background:linear-gradient(90deg,#5a6698,#8a96c8 45%,#48527e);box-shadow:inset 0 10px 0 rgba(255,255,255,.2);"></div>' +
      '<div class="abs" style="left:50px;top:44px;width:260px;height:56px;border-radius:50%;background:linear-gradient(180deg,#a8b4e0,#5a6698);box-shadow:inset 0 10px 0 rgba(255,255,255,.3),0 8px 0 rgba(0,0,0,.25);"></div>' +
    '</div>' +
    '<div class="abs fbeam" style="left:930px;top:-80px;width:220px;height:760px;background:linear-gradient(180deg,rgba(140,240,255,0),rgba(140,240,255,.34) 40%,rgba(140,240,255,.2));transform:rotate(-12deg);"></div>' +
    '<div class="abs fbeam2" style="left:1010px;top:-80px;width:260px;height:760px;background:linear-gradient(180deg,rgba(140,240,255,0),rgba(180,240,255,.26) 44%,rgba(140,240,255,.14));transform:rotate(14deg);"></div>' +
    '<div class="fCrystal" style="position:absolute;left:1000px;top:360px;width:74px;height:96px;">' + B.crystal('', 'transform:scale(1.5);') + '</div>' +
    '<div class="fDur" style="position:absolute;left:1020px;top:460px;width:0;height:0;">' + floatHtml + '</div>' +
    /* buggy terletak */
    '<div class="abs" style="left:100px;top:600px;width:560px;height:320px;transform:scale(0.72);">' +
      B.buggy('left:0;top:0;') +
    '</div>' +
    /* kanak-kanak & KIKO */
    '<div class="kSaraW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('sara', 'left:430px;top:630px;transform:scale(.9);') + '</div>' +
    '<div class="kAmirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('amir', 'left:660px;top:652px;transform:scale(.9);') + '</div>' +
    '<div class="kDanW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('danial', 'left:1320px;top:640px;transform:scale(.92);') + '</div>' +
    '<div class="kikoWrap" style="position:absolute;left:1220px;top:330px;width:156px;height:150px;transform:scale(0.85);">' + B.kiko('left:0;top:0;') + '</div>' +
    /* lapisan serangan (Shot C) */
    '<div class="atkW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;opacity:0;">' + atkHtml + '</div>' +
    '<div class="abs fdust" style="left:700px;top:930px;width:700px;height:80px;border-radius:50%;background:radial-gradient(ellipse,rgba(220,200,150,.7),rgba(220,200,150,0) 70%);opacity:0;"></div>' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(6,30,40,.22),rgba(0,0,0,0) 26%,rgba(0,0,0,0) 72%,rgba(10,20,10,.3));"></div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    tl.to(q('.cam'), { scale: 1.04, x: 0, y: 8, duration: 6.0, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.0, x: 0, y: 0, duration: 5.0, ease: 'sine.inOut' }, T + 6.0);

    /* kristal berputar & berdenyut */
    tl.to(q('.fCrystal'), { rotation: 20, duration: 6, ease: 'sine.inOut' }, T);
    tl.to(q('.fCrystal'), { rotation: -18, duration: 6, ease: 'sine.inOut' }, T + 6);
    tl.to(q('.fCrystal'), { rotation: 0, y: -30, duration: 5, ease: 'sine.inOut' }, T + 12);
    tl.fromTo(q('.fCrystal'), { scale: 0.95 }, { scale: 1.08, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 24 }, T);
    tl.to(q('.fbeam'), { opacity: 0.65, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 36 }, T);
    tl.to(q('.fbeam2'), { opacity: 0.55, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 29, immediateRender: false }, T);

    /* durian terapung */
    for (var i = 0; i < floatD.length; i++) {
      var fd = '.fd' + i;
      tl.to(q(fd), { y: -26 - (i % 3) * 12, duration: 1.1 + (i % 4) * 0.25, ease: 'sine.inOut', yoyo: true, repeat: 36, immediateRender: false }, T + i * 0.13);
      tl.to(q(fd), { rotation: 14 - (i % 5) * 8, duration: 1.4 + (i % 3) * 0.3, ease: 'sine.inOut', yoyo: true, repeat: 30, immediateRender: false }, T + i * 0.1);
    }
    tl.to(q('.fDur'), { rotation: 6, duration: 8, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T);

    /* kanak-kanak tiba & kagum 270–276 */
    tl.fromTo(q('.kSaraW'), { x: -160 }, { x: 0, duration: 1.4, ease: 'power2.out' }, T + 0.2);
    tl.fromTo(q('.kAmirW'), { x: -220 }, { x: 0, duration: 1.4, ease: 'power2.out' }, T);
    tl.fromTo(q('.kDanW'), { x: 220 }, { x: 0, duration: 1.5, ease: 'power2.out' }, T + 0.25);
    tl.to(q('.kSaraW .k-leg, .kSaraW .k-arm, .kAmirW .k-leg, .kAmirW .k-arm, .kDanW .k-leg, .kDanW .k-arm'), { rotation: 0, duration: 0.3 }, T + 1.5);
    B.look(tl, q, '.kSaraW .sara', 6, -4, T + 1.4);
    B.look(tl, q, '.kAmirW .amir', 6, -4, T + 1.4);
    B.look(tl, q, '.kDanW .danial', -6, -4, T + 1.5);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 8, duration: 0.5 }, T + 1.6);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 8, duration: 0.5 }, T + 1.6);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -8, duration: 0.5 }, T + 1.7);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.55, scaleX: 0.85, duration: 0.25, ease: 'back.out(2)' }, T + 1.8);
    B.brows(tl, q, '.kSaraW .sara', true, T + 1.6, 10);
    B.brows(tl, q, '.kAmirW .amir', true, T + 1.6, 10);
    B.brows(tl, q, '.kDanW .danial', true, T + 1.7, 10);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: -110, duration: 0.4, ease: 'back.out(2)' }, T + 1.9);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -120, duration: 0.4, ease: 'back.out(2)' }, T + 2.0);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -60, duration: 0.4, ease: 'back.out(2)' }, T + 2.2);
    tl.to(q('.kDanW .danial .k-torso'), { y: -12, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 2.6);
    B.float(tl, q, '.kikoWrap', T + 1.2, -12, 0.9, 30);
    B.kikoMood(tl, q, 'scan', T + 1.2);
    tl.to(q('.kikoWrap'), { x: 120, duration: 1.6, ease: 'sine.inOut' }, T + 2.4);
    tl.to(q('.kikoWrap'), { x: 40, duration: 1.6, ease: 'sine.inOut' }, T + 4.2);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 4.4);

    /* k10a Danial 276.0–280.7 */
    var t10a = T + 6.0;
    tl.to(q('.kDanW .danial .k-head'), { rotation: -6, duration: 0.3, ease: 'back.out(2)' }, t10a - 0.15);
    B.look(tl, q, '.kDanW .danial', -5, -5, t10a - 0.15);
    B.say(tl, q, '.kDanW .danial .k-mouth', t10a, 4.5);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -136, duration: 0.35, ease: 'back.out(2)' }, t10a + 0.4);
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: -160, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 8 }, t10a + 1.1);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -150, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 8 }, t10a + 1.1);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: -5, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 10 }, t10a + 0.7);
    B.sad(tl, q, '.kDanW .danial', true, t10a + 1.2);
    /* durian menghampiri Danial 277.5 */
    tl.to(q('.fd3'), { x: -150, y: 200, scale: 1.3, duration: 1.6, ease: 'sine.inOut' }, t10a + 1.3);
    tl.to(q('.fd3'), { x: -60, y: 60, scale: 1.1, duration: 1.4, ease: 'sine.inOut' }, t10a + 2.9);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -14, y: 14, duration: 0.3, ease: 'back.out(2)' }, t10a + 2.0);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 4, duration: 0.4 }, t10a + 0.5);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 4, duration: 0.4 }, t10a + 0.5);
    B.blink(tl, q, '.kAmirW .amir', t10a + 2.4);

    /* k10b KIKO 281.4–285.2 */
    var t10b = T + 11.4;
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: 0, duration: 0.35 }, t10b - 0.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -4, y: 0, duration: 0.3 }, t10b - 0.3);
    B.sad(tl, q, '.kDanW .danial', false, t10b - 0.3);
    B.kikoMood(tl, q, 'alert', t10b - 0.2);
    tl.to(q('.kikoWrap'), { y: -56, x: 30, rotation: -8, duration: 0.4, ease: 'back.out(2)' }, t10b - 0.2);
    B.say(tl, q, '.kikoWrap .kiko .kk-mouth', t10b, 3.7);
    tl.to(q('.kikoWrap .kiko .kk-mouth'), { scaleY: 2.2, duration: 0.1 }, t10b);
    tl.to(q('.kikoWrap'), { x: 100, duration: 0.6, ease: 'sine.inOut' }, t10b + 0.6);
    tl.to(q('.kikoWrap'), { x: -20, duration: 0.7, ease: 'sine.inOut' }, t10b + 1.8);
    tl.to(q('.kikoWrap'), { x: 40, duration: 0.7, ease: 'sine.inOut' }, t10b + 3.0);
    tl.to(q('.kikoWrap .kiko .kk-mouth'), { scaleY: 1, duration: 0.2 }, t10b + 3.8);
    /* tiga arah: durian dari kiri, kanan, atas mula bergerak */
    tl.to(q('.fd0'), { x: 220, y: 80, rotation: -40, duration: 2.2, ease: 'sine.inOut' }, t10b + 0.6);
    tl.to(q('.fd4'), { x: -220, y: 70, rotation: 40, duration: 2.2, ease: 'sine.inOut' }, t10b + 0.8);
    tl.to(q('.fd1'), { x: 180, y: -80, rotation: 50, duration: 2.2, ease: 'sine.inOut' }, t10b + 1.0);
    tl.to(q('.fd5'), { x: -190, y: -60, rotation: -36, duration: 2.2, ease: 'sine.inOut' }, t10b + 1.1);
    tl.to(q('.fd2'), { x: 240, y: 40, rotation: 30, duration: 2.2, ease: 'sine.inOut' }, t10b + 1.2);
    tl.to(q('.fd6'), { x: -130, y: 90, rotation: -24, duration: 2.2, ease: 'sine.inOut' }, t10b + 1.1);
    tl.to(q('.fd7'), { x: 80, y: 120, rotation: 22, duration: 2.2, ease: 'sine.inOut' }, t10b + 1.2);
    B.look(tl, q, '.kAmirW .amir', 6, -5, t10b + 0.4);
    B.look(tl, q, '.kSaraW .sara', 5, -5, t10b + 0.4);
    B.look(tl, q, '.kDanW .danial', -5, -5, t10b + 0.4);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 4, duration: 0.4 }, t10b + 0.4);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 6, duration: 0.4 }, t10b + 0.4);
    tl.to(q('.kAmirW .amir .k-brow.l, .kAmirW .amir .k-brow.r'), { y: -4, duration: 0.25 }, t10b + 0.6);
    /* bunyi denyut amaran 284.6 */
    tl.to(q('.fbeam'), { opacity: 0.9, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t10b + 3.2);

    /* ===== Serangan durian: Shot C 285.2–300 ===== */
    var tc = T + 15.2;
    tl.to(q('.atkW'), { opacity: 1, duration: 0.2 }, tc);
    tl.to(q('.kDanW .danial .k-mouth, .kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.1 }, tc);
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.2, ease: 'back.out(2)' }, tc + 0.1);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: -140, duration: 0.3, ease: 'back.out(2)' }, tc + 0.2);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: -140, duration: 0.3, ease: 'back.out(2)' }, tc + 0.25);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -150, duration: 0.3, ease: 'back.out(2)' }, tc + 0.25);

    /* Amir lompat 285.5–286.5 */
    tl.to(q('.kAmirW'), { y: -150, duration: 0.42, ease: 'power2.out' }, T + 15.5);
    tl.to(q('.kAmirW'), { y: 0, duration: 0.42, ease: 'power2.in' }, T + 15.92);
    tl.to(q('.kAmirW'), { y: 22, scaleY: 0.94, duration: 0.12, ease: 'power2.out' }, T + 16.34);
    tl.to(q('.kAmirW'), { y: 0, scaleY: 1, duration: 0.25, ease: 'back.out(2)' }, T + 16.46);
    tl.to(q('.kAmirW .amir .k-leg.l'), { rotation: -36, duration: 0.35, ease: 'sine.inOut' }, T + 15.5);
    tl.to(q('.kAmirW .amir .k-leg.r'), { rotation: 28, duration: 0.35, ease: 'sine.inOut' }, T + 15.5);
    tl.to(q('.kAmirW .amir .k-leg.l, .kAmirW .amir .k-leg.r'), { rotation: 0, duration: 0.25 }, T + 16.36);
    /* k10c Amir 286.2 */
    var t10c = T + 16.2;
    B.say(tl, q, '.kAmirW .amir .k-mouth', t10c, 2.0);
    B.sad(tl, q, '.kAmirW .amir', true, T + 16.5);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 8, y: 12, duration: 0.3, ease: 'back.out(2)' }, T + 16.56);
    B.sad(tl, q, '.kSaraW .sara', true, T + 16.2);
    B.sad(tl, q, '.kDanW .danial', true, T + 16.2);
    tl.to(q('.kSaraW'), { scaleY: 0.9, y: 34, duration: 0.3, ease: 'power2.out' }, T + 16.1);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 10, y: 14, duration: 0.3 }, T + 16.1);
    tl.to(q('.kDanW'), { scaleY: 0.88, y: 40, duration: 0.3, ease: 'power2.out' }, T + 16.0);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -8, y: 16, duration: 0.3 }, T + 16.0);
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 18.6);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r, .kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r, .kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: 0, duration: 0.35 }, T + 18.4);

    /* durian menyerang 288–298 */
    for (var k = 0; k < attack.length; k++) {
      var A = attack[k];
      var t0a = T + 18.0 + k * 1.55;
      tl.fromTo(q('.a' + k), { left: A[0], top: A[1], rotation: 0, opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.15 }, t0a);
      tl.to(q('.a' + k), { left: A[3], top: A[4], rotation: 300, duration: 1.05, ease: 'power1.in' }, t0a + 0.1);
      tl.to(q('.a' + k), { top: A[5], duration: 0.45, ease: 'power2.in' }, t0a + 1.15);
      tl.to(q('.a' + k), { opacity: 0, duration: 0.25 }, t0a + 1.4);
    }
    /* elak: Amir tunduk 288.3, Sara ke kiri 290, Danial terjatuh duduk 291.5, Amir lompat 294, Sara & Amir tunduk 296.2 */
    tl.to(q('.kAmirW'), { y: 60, scaleY: 0.86, duration: 0.25, ease: 'power2.out' }, T + 18.3);
    tl.to(q('.kAmirW'), { y: 0, scaleY: 1, duration: 0.35, ease: 'back.out(2)' }, T + 18.95);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1.6, scaleX: 0.8, duration: 0.2, ease: 'back.out(2)' }, T + 18.3);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 19.3);
    tl.to(q('.kSaraW'), { x: -70, rotation: -8, duration: 0.3, ease: 'back.out(2)' }, T + 19.9);
    tl.to(q('.kSaraW'), { x: 0, rotation: 0, duration: 0.4, ease: 'sine.inOut' }, T + 20.5);
    tl.to(q('.kDanW'), { y: 110, rotation: 18, duration: 0.4, ease: 'power2.in' }, T + 21.4);
    tl.to(q('.kDanW'), { y: 100, rotation: 10, duration: 0.3, ease: 'back.out(2)' }, T + 21.8);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -150, duration: 0.25, ease: 'back.out(2)' }, T + 21.5);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -150, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 9 }, T + 22.6);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.2 }, T + 21.5);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 22.5);
    tl.to(q('.kAmirW'), { y: -110, duration: 0.36, ease: 'power2.out' }, T + 24.0);
    tl.to(q('.kAmirW'), { y: 0, duration: 0.36, ease: 'power2.in' }, T + 24.36);
    tl.to(q('.kSaraW'), { y: 50, scaleY: 0.88, duration: 0.25, ease: 'power2.out' }, T + 26.2);
    tl.to(q('.kSaraW'), { y: 0, scaleY: 1, duration: 0.35, ease: 'back.out(2)' }, T + 26.75);
    tl.to(q('.kAmirW'), { x: 120, y: 40, duration: 0.3, ease: 'power2.out' }, T + 26.3);
    tl.to(q('.kAmirW'), { x: 0, y: 0, duration: 0.4, ease: 'sine.inOut' }, T + 26.9);
    tl.to(q('.fdust'), { opacity: 1, scaleX: 1.3, duration: 0.35 }, T + 21.5);
    tl.to(q('.fdust'), { opacity: 0, duration: 0.6 }, T + 22.2);
    /* kamera gegar */
    tl.to(q('.cam'), { x: 10, duration: 0.07, yoyo: true, repeat: 7, ease: 'sine.inOut' }, T + 21.4);
    tl.to(q('.cam'), { x: 0, duration: 0.1 }, T + 22.0);
    /* durian bergema kembali tenang di penghujung 298–300 */
    tl.to(q('.fDur'), { rotation: 0, duration: 1.6, ease: 'sine.inOut' }, T + 27.6);
    tl.to(q('.fbeam'), { opacity: 0.5, duration: 1.6, ease: 'sine.inOut' }, T + 27.8);
    tl.to(q('.cam'), { scale: 1.06, duration: 2.2, ease: 'sine.in' }, T + 27.8);
    tl.to(q('.kikoWrap'), { y: -90, x: -60, duration: 1.5, ease: 'sine.inOut' }, T + 28.0);
    B.kikoMood(tl, q, 'happy', T + 28.2);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
