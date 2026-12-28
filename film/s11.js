/* Babak 11 — Monyet Pencuri (05:00–05:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  var banana = '<div class="abs banana bA" style="left:-40px;top:-10px;width:120px;height:74px;opacity:0;">' +
    '<div class="abs" style="left:0;top:14px;width:120px;height:50px;border-radius:60px 60px 20px 20px / 50px 50px 20px 20px;background:radial-gradient(ellipse at 36% 28%,#fff3a0 0%,#ffd94a 42%,#e0a41a 85%);box-shadow:inset 0 -10px 0 rgba(150,90,0,.28),0 4px 0 rgba(0,0,0,.2);"></div>' +
    '<div class="abs" style="left:8px;top:2px;width:22px;height:26px;border-radius:50%;background:#6f4a22;transform:rotate(-24deg);"></div>' +
    '<div class="abs" style="left:96px;top:36px;width:18px;height:18px;border-radius:50%;background:#5a3a18;"></div>' +
  '</div>';

  var html =
  '<div class="cam">' +
    B.orchardSet(
      '<div class="bush" style="left:1500px;top:800px;transform:scale(1.2);"></div>'
    ) +
    /* altar & kristal */
    '<div class="abs" style="left:860px;top:560px;width:360px;height:260px;">' +
      '<div class="abs" style="left:20px;top:200px;width:320px;height:56px;border-radius:50% 50% 18px 18px / 44% 44% 18px 18px;background:linear-gradient(180deg,#9aa2c0,#4a5480);box-shadow:inset 0 10px 0 rgba(255,255,255,.25),0 10px 0 rgba(0,0,0,.3);"></div>' +
      '<div class="abs" style="left:86px;top:80px;width:188px;height:140px;border-radius:30px;background:linear-gradient(90deg,#5a6698,#8a96c8 45%,#48527e);box-shadow:inset 0 10px 0 rgba(255,255,255,.2);"></div>' +
      '<div class="abs" style="left:50px;top:44px;width:260px;height:56px;border-radius:50%;background:linear-gradient(180deg,#a8b4e0,#5a6698);box-shadow:inset 0 10px 0 rgba(255,255,255,.3),0 8px 0 rgba(0,0,0,.25);"></div>' +
    '</div>' +
    '<div class="abs" style="left:900px;top:740px;width:420px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(70,200,255,.34),rgba(70,200,255,0) 70%);"></div>' +
    '<div class="abs beamA" style="left:950px;top:-60px;width:200px;height:700px;background:linear-gradient(180deg,rgba(140,240,255,0),rgba(140,240,255,.3) 45%,rgba(140,240,255,.12));transform:rotate(-8deg);"></div>' +
    '<div class="crysW" style="position:absolute;left:1002px;top:350px;width:74px;height:96px;">' + B.crystal('', 'transform:scale(1.45);') + '</div>' +
    /* kanak-kanak */
    '<div class="kAmirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('amir', 'left:420px;top:640px;transform:scale(.92);') + '</div>' +
    '<div class="kSaraW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('sara', 'left:190px;top:624px;transform:scale(.92);') + '</div>' +
    '<div class="kDanW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('danial', 'left:1660px;top:634px;transform:scale(.94);') + '</div>' +
    '<div class="kikoWrap" style="position:absolute;left:600px;top:280px;width:156px;height:150px;transform:scale(0.85);">' + B.kiko('left:0;top:0;') + '</div>' +
    /* monyet */
    '<div class="mkyW" style="position:absolute;left:1560px;top:600px;width:118px;height:142px;transform:scale(1.05);">' + B.monkey('left:0;top:0;', 'holding') + '</div>' +
    /* kristal di tangan Danial (selepas tukar) */
    '<div class="crysHand" style="position:absolute;left:1740px;top:640px;width:74px;height:96px;opacity:0;">' + B.crystal('', 'transform:scale(0.9);') + '</div>' +
    /* tangan Danial angkat pisang */
    '<div class="banW" style="position:absolute;left:1660px;top:470px;width:0;height:0;">' + banana + '</div>' +
    '<div class="abs" style="left:1560px;top:860px;width:300px;height:40px;border-radius:50%;background:radial-gradient(ellipse,rgba(20,40,10,.3),rgba(20,40,10,0) 70%);"></div>' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(10,20,40,.18),rgba(0,0,0,0) 24%,rgba(0,0,0,0) 74%,rgba(10,20,10,.28));"></div>' +
  '</div>';

  function hop(tl, q, sel, t, dx, dy, dur) {
    tl.to(q(sel), { x: dx, duration: dur, ease: 'sine.inOut' }, t);
    tl.to(q(sel), { y: dy, duration: dur * 0.5, ease: 'power2.out' }, t);
    tl.to(q(sel), { y: 0, duration: dur * 0.5, ease: 'power2.in' }, t + dur * 0.5);
  }

  function anim(tl, q, t0, L) {
    var T = t0;

    /* kamera: dekat kristal, kemudian tarik ke kiri untuk Danial, akhir sekali ke kanan */
    tl.fromTo(q('.cam'), { scale: 1.05, x: -20, y: 6 }, { scale: 1.0, x: 0, y: 0, duration: 3.0, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { x: 90, scale: 1.03, duration: 2.0, ease: 'sine.inOut' }, T + 12.6);
    tl.to(q('.cam'), { x: 0, scale: 1.0, duration: 2.6, ease: 'sine.inOut' }, T + 18.2);
    tl.to(q('.cam'), { x: -40, scale: 1.02, duration: 2.0, ease: 'sine.inOut' }, T + 22.0);
    tl.to(q('.cam'), { x: 0, scale: 1.0, duration: 1.6, ease: 'sine.inOut' }, T + 26.0);

    /* kristal berdenyut */
    tl.to(q('.crysW'), { scale: 1.08, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T);
    tl.to(q('.beamA'), { opacity: 0.6, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T);

    /* kanak-kanak kagum 300–301 */
    B.look(tl, q, '.kAmirW .amir', 5, -5, T + 0.1);
    B.look(tl, q, '.kSaraW .sara', 6, -5, T + 0.1);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 8, duration: 0.4 }, T + 0.1);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 7, duration: 0.4 }, T + 0.1);
    B.float(tl, q, '.kikoWrap', T + 0.3, -10, 0.9, 32);
    B.kikoMood(tl, q, 'happy', T + 0.3);

    /* monyet mencuri 300.6–302.6 */
    tl.fromTo(q('.mkyW'), { x: 260, y: -60, autoAlpha: 0 }, { x: 0, y: 0, autoAlpha: 1, duration: 0.6, ease: 'sine.out' }, T + 0.6);
    hop(tl, q, '.mkyW', T + 1.2, -150, -120, 0.55);
    hop(tl, q, '.mkyW', T + 1.75, -240, -260, 0.6);
    hop(tl, q, '.mkyW', T + 2.35, -80, -40, 0.3);
    /* grab kristal 302.6 */
    tl.to(q('.crysW'), { autoAlpha: 0, scale: 0.7, duration: 0.15 }, T + 2.62);
    tl.to(q('.beamA'), { opacity: 0, duration: 0.3 }, T + 2.62);
    tl.to(q('.mkyW .m-arm.r'), { rotation: -110, duration: 0.25, ease: 'back.out(2)' }, T + 2.58);
    tl.to(q('.mkyW .m-arm.r'), { rotation: -24, duration: 0.3 }, T + 2.9);
    /* monyet mendarat di kanan 303.0 */
    tl.to(q('.mkyW'), { x: 380, duration: 0.55, ease: 'sine.inOut' }, T + 2.85);
    tl.to(q('.mkyW'), { y: -170, duration: 0.28, ease: 'power2.out' }, T + 2.85);
    tl.to(q('.mkyW'), { y: 0, duration: 0.27, ease: 'power2.in' }, T + 3.13);
    tl.to(q('.mkyW'), { rotation: 8, duration: 0.7, ease: 'sine.inOut' }, T + 3.5);
    tl.to(q('.mkyW'), { rotation: -6, duration: 0.6, ease: 'sine.inOut' }, T + 4.2);
    tl.to(q('.mkyW'), { rotation: 0, duration: 0.5, ease: 'sine.inOut' }, T + 4.8);
    /* kanak-kanak terkejut 302.7 */
    var sk = T + 2.7;
    tl.to(q('.kAmirW .amir .k-head, .kSaraW .sara .k-head'), { rotation: 12, duration: 0.25, ease: 'back.out(2)' }, sk);
    B.look(tl, q, '.kAmirW .amir', 8, -1, sk, 0.2);
    B.look(tl, q, '.kSaraW .sara', 8, -1, sk, 0.2);
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth'), { scaleY: 1.6, scaleX: 0.82, duration: 0.2, ease: 'back.out(2)' }, sk + 0.05);
    B.brows(tl, q, '.kAmirW .amir', true, sk, 12);
    B.brows(tl, q, '.kSaraW .sara', true, sk, 11);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: -70, duration: 0.3, ease: 'back.out(2)' }, sk + 0.1);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: 0, duration: 0.35 }, sk + 0.8);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: -60, duration: 0.3, ease: 'back.out(2)' }, sk + 0.15);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.35 }, sk + 0.85);
    B.kikoMood(tl, q, 'alert', sk);
    tl.to(q('.kikoWrap'), { y: -50, x: 220, duration: 0.45, ease: 'back.out(2)' }, sk);

    /* k11a Amir 303.6–306.65 */
    var t11a = T + 3.6;
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, t11a - 0.15);
    tl.to(q('.kAmirW'), { x: 120, duration: 0.4, ease: 'back.out(2)' }, t11a - 0.3);
    B.walk(tl, q, '.kAmirW .amir', t11a - 0.3, 0.4, 0.16);
    tl.to(q('.kAmirW .amir .k-leg.l, .kAmirW .amir .k-leg.r, .kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: 0, duration: 0.25 }, t11a + 0.12);
    B.look(tl, q, '.kAmirW .amir', 8, 0, t11a - 0.1, 0.2);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 4, duration: 0.3, ease: 'back.out(2)' }, t11a - 0.1);
    B.say(tl, q, '.kAmirW .amir .k-mouth', t11a, 2.9);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -112, duration: 0.35, ease: 'back.out(2)' }, t11a + 0.1);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -96, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t11a + 0.8);
    tl.to(q('.kAmirW .amir .k-brow.l'), { rotation: 14, duration: 0.25 }, t11a - 0.05);
    tl.to(q('.kAmirW .amir .k-brow.r'), { rotation: -14, duration: 0.25 }, t11a - 0.05);
    /* monyet mengejek */
    tl.to(q('.mkyW'), { x: 300, duration: 0.5, ease: 'sine.inOut' }, t11a + 0.2);
    tl.to(q('.mkyW'), { y: -40, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t11a + 0.8);
    tl.to(q('.mkyW .m-arm.l'), { rotation: -90, duration: 0.3, ease: 'back.out(2)' }, t11a + 0.6);
    tl.to(q('.mkyW .m-arm.l'), { rotation: -60, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 6 }, t11a + 1.1);
    B.look(tl, q, '.kSaraW .sara', 8, -1, t11a + 0.2);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 8, duration: 0.4 }, t11a + 0.3);

    /* k11b Sara 306.9–309.35 */
    var t11b = T + 6.9;
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: 0, duration: 0.3 }, t11b - 0.25);
    tl.to(q('.kAmirW .amir .k-brow.l, .kAmirW .amir .k-brow.r'), { rotation: 0, duration: 0.25 }, t11b - 0.2);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.15 }, t11b - 0.2);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: -6, duration: 0.3 }, t11b - 0.1);
    B.look(tl, q, '.kAmirW .amir', -6, 0, t11b - 0.1, 0.2);
    /* Sara melangkah depan, tapis Amir */
    tl.to(q('.kSaraW'), { x: 250, duration: 0.45, ease: 'power2.out' }, t11b - 0.35);
    tl.to(q('.kAmirW'), { x: 40, duration: 0.4, ease: 'power2.out' }, t11b - 0.1);
    B.walk(tl, q, '.kSaraW .sara', t11b - 0.35, 0.4, 0.15);
    tl.to(q('.kSaraW .sara .k-leg.l, .kSaraW .sara .k-leg.r, .kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.25 }, t11b + 0.08);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 4, duration: 0.3, ease: 'back.out(2)' }, t11b - 0.1);
    tl.to(q('.kSaraW .sara .k-arm.l'), { rotation: -88, duration: 0.35, ease: 'back.out(2)' }, t11b - 0.15);
    tl.to(q('.kSaraW .sara .k-arm.l'), { rotation: -104, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t11b + 0.7);
    B.say(tl, q, '.kSaraW .sara .k-mouth', t11b, 2.4);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -52, duration: 0.35, ease: 'back.out(2)' }, t11b + 0.2);
    B.brows(tl, q, '.kSaraW .sara', true, t11b - 0.1, 8);
    /* monyet berhenti mengejek & melihat pisang? belum */
    tl.to(q('.mkyW'), { rotation: 0, y: 0, duration: 0.3 }, t11b + 0.2);
    tl.to(q('.mkyW .m-arm.l'), { rotation: 0, duration: 0.3 }, t11b + 0.2);
    B.look(tl, q, '.mkyW', -4, 0, t11b + 0.3, 0.4);

    /* k11c Danial 309.6–312.1: muncul dengan pisang */
    var t11c = T + 9.6;
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.3 }, t11c - 0.2);
    tl.to(q('.kDanW'), { x: -260, duration: 0.5, ease: 'back.out(2)' }, t11c - 1.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -8, duration: 0.35, ease: 'back.out(2)' }, t11c - 0.9);
    B.look(tl, q, '.kDanW .danial', -5, -2, t11c - 0.9, 0.3);
    B.say(tl, q, '.kDanW .danial .k-mouth', t11c, 2.5);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -142, duration: 0.4, ease: 'back.out(2)' }, t11c - 0.6);
    tl.to(q('.banW'), { x: -230, y: 100, duration: 0.4, ease: 'back.out(2)' }, t11c - 0.6);
    tl.to(q('.banW .bA'), { opacity: 1, duration: 0.25 }, t11c - 0.55);
    tl.to(q('.banW'), { rotation: -8, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 4 }, t11c);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: -8, duration: 0.35 }, t11c - 0.5);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 8, duration: 0.35 }, t11c - 0.5);
    B.look(tl, q, '.kAmirW .amir', 8, -2, t11c - 0.5, 0.3);
    B.brows(tl, q, '.kAmirW .amir', true, t11c - 0.4, 9);
    /* monyet nampak pisang 310.6 */
    B.look(tl, q, '.mkyW', -6, -2, T + 10.5, 0.3);
    tl.to(q('.mkyW'), { x: 120, duration: 0.5, ease: 'sine.inOut' }, T + 10.6);
    tl.to(q('.mkyW .m-ear.l, .mkyW .m-ear.r'), { scale: 1.2, duration: 0.2, yoyo: true, repeat: 3 }, T + 10.8);
    tl.to(q('.mkyW'), { rotation: -10, y: -20, duration: 0.3, ease: 'back.out(2)' }, T + 11.2);

    /* 312.6–318.4: Danial menghulurkan pisang, monyet mendekat perlahan */
    var apr = T + 12.8;
    tl.to(q('.kDanW'), { x: -180, duration: 1.4, ease: 'sine.inOut' }, apr);
    tl.to(q('.mkyW'), { x: -260, duration: 1.3, ease: 'sine.inOut' }, apr + 0.4);
    hop(tl, q, '.mkyW', apr + 0.6, 0, -30, 0.6);
    tl.to(q('.mkyW'), { x: -420, duration: 1.2, ease: 'sine.inOut' }, apr + 1.8);
    tl.to(q('.mkyW'), { x: -520, duration: 1.0, ease: 'sine.inOut' }, apr + 3.2);
    hop(tl, q, '.mkyW', apr + 2.2, 0, -26, 0.5);
    /* monyet menyentuh hidung, mencium pisang 317.4 */
    tl.to(q('.mkyW .m-arm.l'), { rotation: -118, duration: 0.35, ease: 'back.out(2)' }, T + 17.0);
    tl.to(q('.mkyW .m-arm.l'), { rotation: -80, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 2 }, T + 17.5);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -128, duration: 0.5, ease: 'sine.inOut' }, T + 13.0);
    B.look(tl, q, '.kSaraW .sara', 8, -2, T + 13.2);
    B.look(tl, q, '.kAmirW .amir', 8, -2, T + 13.2);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 8, duration: 0.4 }, T + 13.2);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 8, duration: 0.4 }, T + 13.2);
    /* kamera dekat sedikit 316.5–319 */
    tl.to(q('.cam'), { scale: 1.1, x: -150, duration: 2.6, ease: 'sine.inOut' }, T + 16.4);
    tl.to(q('.cam'), { scale: 1.02, x: -40, duration: 2.6, ease: 'sine.inOut' }, T + 19.4);

    /* 318.9 pertukaran: monyet sambar pisang, lempar kristal 319.6–321.4 */
    var sw = T + 18.7;
    tl.to(q('.mkyW .m-arm.l'), { rotation: -150, duration: 0.3, ease: 'power2.out' }, sw);
    tl.to(q('.mkyW'), { x: -560, duration: 0.3, ease: 'sine.out' }, sw);
    tl.to(q('.banW'), { x: 20, y: 160, rotation: 20, duration: 0.3, ease: 'sine.inOut' }, sw + 0.05);
    tl.to(q('.banW .bA'), { opacity: 0, duration: 0.2 }, sw + 0.1);
    /* pisang melekat di tangan monyet */
    tl.to(q('.mkyW .m-arm.l'), { rotation: -50, duration: 0.35, ease: 'back.out(2)' }, sw + 0.3);
    tl.to(q('.mkyW'), { y: -36, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 3 }, sw + 0.3);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -60, duration: 0.35, ease: 'back.out(2)' }, sw + 0.2);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -4, duration: 0.3 }, sw + 0.2);
    /* kristal terbang dari monyet ke tangan Danial 319.5–320.8 */
    var thr = T + 19.5;
    tl.fromTo(q('.crysHand'), { opacity: 0, x: -620, y: -250, rotation: -360, scale: 0.8 }, { opacity: 1, duration: 0.1 }, thr);
    tl.to(q('.crysHand'), { x: 0, y: 0, rotation: 0, scale: 1, duration: 1.3, ease: 'power1.inOut' }, thr + 0.1);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -126, duration: 0.5, ease: 'sine.inOut' }, thr + 1.2);
    tl.to(q('.kDanW'), { y: 16, duration: 0.15, ease: 'power2.in' }, thr + 1.42);
    tl.to(q('.kDanW'), { y: 0, duration: 0.3, ease: 'back.out(2)' }, thr + 1.57);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.2, ease: 'back.out(2)' }, thr + 1.4);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, thr + 2.4);
    tl.to(q('.kDanW .danial .k-brow.l, .kDanW .danial .k-brow.r'), { y: -8, duration: 0.25 }, thr + 1.4);

    /* k11d Danial 322.4–325.75 */
    var t11d = T + 22.4;
    B.look(tl, q, '.kDanW .danial', 0, 2, t11d - 0.3, 0.3);
    B.say(tl, q, '.kDanW .danial .k-mouth', t11d, 3.3);
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: -118, duration: 0.35, ease: 'back.out(2)' }, t11d + 0.2);
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: -96, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t11d + 0.9);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 8, duration: 0.3, ease: 'sine.inOut' }, t11d + 0.1);
    tl.to(q('.kDanW .danial .k-torso'), { y: -10, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 6 }, t11d + 0.6);
    /* monyet makan pisang gembira */
    tl.to(q('.mkyW'), { rotation: 8, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 22.0);
    tl.to(q('.mkyW .m-arm.l'), { rotation: -140, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 22.2);
    B.look(tl, q, '.kSaraW .sara', 8, -2, t11d + 0.3);
    B.look(tl, q, '.kAmirW .amir', 8, -2, t11d + 0.3);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -110, duration: 0.35, ease: 'back.out(2)' }, t11d + 0.5);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 10, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t11d + 0.6);
    B.sad(tl, q, '.kDanW .danial', false, t11d + 0.2);
    /* 325.9 monyet melambai & melompat pergi ke kanan */
    var bye = T + 25.9;
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: 0, duration: 0.35 }, bye - 0.1);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: 0, duration: 0.35 }, bye - 0.1);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.35 }, bye - 0.1);
    tl.to(q('.mkyW'), { rotation: 0, duration: 0.25 }, bye);
    tl.to(q('.mkyW .m-arm.r'), { rotation: -130, duration: 0.3, ease: 'back.out(2)' }, bye);
    tl.to(q('.mkyW .m-arm.r'), { rotation: -150, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 5 }, bye + 0.4);
    tl.to(q('.mkyW'), { x: -380, duration: 0.6, ease: 'sine.inOut' }, bye + 0.3);
    tl.to(q('.mkyW'), { y: -130, duration: 0.3, ease: 'power2.out' }, bye + 0.3);
    tl.to(q('.mkyW'), { y: 0, duration: 0.3, ease: 'power2.in' }, bye + 0.6);
    tl.to(q('.mkyW'), { x: 60, duration: 0.8, ease: 'sine.inOut' }, bye + 1.1);
    tl.to(q('.mkyW'), { y: -110, duration: 0.35, ease: 'power2.out' }, bye + 1.1);
    tl.to(q('.mkyW'), { y: 0, duration: 0.35, ease: 'power2.in' }, bye + 1.45);
    tl.to(q('.mkyW'), { autoAlpha: 0, duration: 0.3 }, bye + 2.0);
    /* kanak-kanak melambai & bersorak 326.5–330 */
    tl.to(q('.kAmirW'), { x: 150, duration: 0.5, ease: 'sine.inOut' }, T + 26.6);
    tl.to(q('.kSaraW'), { x: 380, duration: 0.6, ease: 'sine.inOut' }, T + 26.9);
    tl.to(q('.kDanW'), { x: 20, duration: 0.5, ease: 'sine.inOut' }, T + 26.6);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -60, duration: 0.3, ease: 'back.out(2)' }, T + 27.2);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -140, duration: 0.35, ease: 'back.out(2)' }, T + 27.6);
    tl.to(q('.kDanW'), { y: -60, duration: 0.26, ease: 'power2.out' }, T + 27.8);
    tl.to(q('.kDanW'), { y: 0, duration: 0.3, ease: 'power2.in' }, T + 28.06);
    tl.to(q('.kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r'), { rotation: -140, duration: 0.35, ease: 'back.out(2)' }, T + 27.5);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: -140, duration: 0.35, ease: 'back.out(2)' }, T + 27.7);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 0, duration: 0.3 }, T + 27.4);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 0, duration: 0.3 }, T + 27.4);
    tl.to(q('.crysHand'), { y: -14, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 27.6);
    tl.to(q('.kikoWrap'), { x: 160, y: -30, duration: 0.8, ease: 'sine.inOut' }, T + 27.2);
    tl.to(q('.cam'), { scale: 1.04, duration: 2.2, ease: 'sine.inOut' }, T + 27.8);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
