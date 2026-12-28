/* Babak 12 — Jambatan Goyang (05:30–06:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function atk(who, x) {
    return '<div class="w' + who + '" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid(who.toLowerCase(), 'left:' + x + 'px;top:416px;transform:scale(.92);') + '</div>';
  }

  var html =
  '<div class="cam">' +
    B.bridgeSet() +
    /* muka air bergerak */
    '<div class="abs wline" style="left:0;top:820px;width:1920px;height:8px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.5) 0 80px,rgba(255,255,255,0) 80px 170px);opacity:0.6;"></div>' +
    '<div class="abs magline" style="position:absolute;left:360px;top:506px;width:540px;height:12px;border-radius:6px;background:linear-gradient(90deg,rgba(120,235,255,0),#8ff3ff 30%,#ffffff 55%,#8ff3ff 80%,rgba(120,235,255,0));box-shadow:0 0 18px #6fe8ff;opacity:0;z-index:20;"></div>' +
    /* monyet di jambatan */
    '<div class="mkyW" style="position:absolute;left:520px;top:600px;width:118px;height:142px;transform:scale(0.95);">' + B.monkey('left:0;top:0;', 'holding') + '</div>' +
    /* kanak-kanak */
    atk('Amir', 330) +
    atk('Sara', 210) +
    atk('Dan', 450) +
    '<div class="kikoWrap" style="position:absolute;left:520px;top:250px;width:156px;height:150px;transform:scale(0.8);">' + B.kiko('left:0;top:0;') + '</div>' +
    /* bayang di bawah */
    '<div class="abs" style="left:200px;top:880px;width:400px;height:40px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,30,60,.32),rgba(0,30,60,0) 70%);"></div>' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(10,30,60,.14),rgba(0,0,0,0) 30%,rgba(0,0,0,0) 74%,rgba(0,20,40,.24));"></div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    /* goyangan jambatan */
    tl.to(q('.deck'), { rotation: 1.6, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 26, immediateRender: false }, T);
    tl.to(q('.cam'), { x: -10, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 26, immediateRender: false }, T);
    tl.to(q('.wline'), { x: -120, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: 11 }, T);

    /* kamera: lihat monyet melintas, kemudian sorot kanak-kanak, kemudian Amir jatuh, kemudian Danial */
    tl.fromTo(q('.cam'), { scale: 1.05, x: -60, y: 20 }, { scale: 1.0, x: 0, y: 0, duration: 3.0, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { x: 40, scale: 1.04, duration: 2.6, ease: 'sine.inOut' }, T + 9.6);
    tl.to(q('.cam'), { x: 30, scale: 1.06, duration: 2.4, ease: 'sine.inOut' }, T + 20.4);
    tl.to(q('.cam'), { x: -60, scale: 1.0, duration: 2.6, ease: 'sine.inOut' }, T + 25.4);

    /* monyet melintas 330–335.6 */
    tl.to(q('.mkyW'), { x: 260, duration: 0.7, ease: 'sine.inOut' }, T + 0.2);
    tl.to(q('.mkyW'), { y: -60, duration: 0.35, ease: 'power2.out' }, T + 0.2);
    tl.to(q('.mkyW'), { y: 0, duration: 0.35, ease: 'power2.in' }, T + 0.55);
    tl.to(q('.mkyW'), { x: 560, duration: 0.7, ease: 'sine.inOut' }, T + 1.0);
    tl.to(q('.mkyW'), { y: -70, duration: 0.35, ease: 'power2.out' }, T + 1.0);
    tl.to(q('.mkyW'), { y: 0, duration: 0.35, ease: 'power2.in' }, T + 1.35);
    tl.to(q('.mkyW'), { x: 860, duration: 0.7, ease: 'sine.inOut' }, T + 1.8);
    tl.to(q('.mkyW'), { y: -66, duration: 0.35, ease: 'power2.out' }, T + 1.8);
    tl.to(q('.mkyW'), { y: 0, duration: 0.35, ease: 'power2.in' }, T + 2.15);
    tl.to(q('.mkyW'), { x: 1080, duration: 0.75, ease: 'sine.inOut' }, T + 2.6);
    tl.to(q('.mkyW'), { y: -74, duration: 0.36, ease: 'power2.out' }, T + 2.6);
    tl.to(q('.mkyW'), { y: 0, duration: 0.36, ease: 'power2.in' }, T + 2.96);
    tl.to(q('.mkyW'), { rotation: -6, duration: 0.5, ease: 'sine.inOut' }, T + 3.4);
    /* monyet tiba di tebing kanan 335.4, menoleh ke belakang, mengejek */
    tl.to(q('.mkyW'), { x: 1130, rotation: 0, duration: 0.7, ease: 'sine.inOut' }, T + 4.9);
    tl.to(q('.mkyW .m-arm.r'), { rotation: -120, duration: 0.3, ease: 'back.out(2)' }, T + 5.6);
    tl.to(q('.mkyW .m-arm.r'), { rotation: -140, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 6.0);
    tl.to(q('.mkyW'), { y: -34, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 5.8);

    /* kanak-kanak menghampiri jambatan 333.2–336.4 */
    var ap = T + 3.2;
    tl.fromTo(q('.wSara'), { x: -80 }, { x: 130, duration: 2.4, ease: 'sine.out' }, ap + 0.4);
    tl.fromTo(q('.wAmir'), { x: -100 }, { x: 100, duration: 2.4, ease: 'sine.out' }, ap);
    tl.fromTo(q('.wDan'), { x: -140 }, { x: 40, duration: 2.5, ease: 'sine.out' }, ap + 0.5);
    B.walk(tl, q, '.wSara .sara', ap + 0.4, 2.1, 0.3);
    B.walk(tl, q, '.wAmir .amir', ap, 2.1, 0.3);
    B.walk(tl, q, '.wDan .danial', ap + 0.5, 2.2, 0.3);
    tl.to(q('.wSara .k-leg, .wSara .k-arm, .wAmir .k-leg, .wAmir .k-arm, .wDan .k-leg, .wDan .k-arm'), { rotation: 0, duration: 0.3 }, ap + 2.7);
    tl.to(q('.kikoWrap'), { x: 140, duration: 2.2, ease: 'sine.out' }, ap + 0.3);
    B.float(tl, q, '.kikoWrap', ap, -10, 0.8, 30);
    /* melihat monyet dengan kristal */
    B.look(tl, q, '.wSara .sara', 8, -1, T + 5.6);
    B.look(tl, q, '.wAmir .amir', 8, -1, T + 5.6);
    B.look(tl, q, '.wDan .danial', 8, -1, T + 5.6);
    tl.to(q('.wSara .sara .k-head, .wAmir .amir .k-head, .wDan .danial .k-head'), { rotation: 8, duration: 0.4 }, T + 5.6);
    tl.to(q('.wDan .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.8, duration: 0.22, ease: 'back.out(2)' }, T + 5.9);
    tl.to(q('.wDan .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 7.4);
    B.brows(tl, q, '.wDan .danial', true, T + 5.8, 11);
    B.kikoMood(tl, q, 'alert', T + 5.6);
    tl.to(q('.kikoWrap'), { y: -40, x: 140, duration: 0.4, ease: 'back.out(2)' }, T + 5.7);

    /* 336.5–340.4: mula melintas */
    var cr = T + 6.6;
    tl.to(q('.wDan .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.1 }, cr - 0.2);
    /* Sara paling berani, depan */
    tl.to(q('.wSara'), { x: 560, duration: 3.8, ease: 'sine.inOut' }, cr);
    tl.to(q('.wAmir'), { x: 500, duration: 3.8, ease: 'sine.inOut' }, cr + 0.3);
    tl.to(q('.wDan'), { x: 330, duration: 3.8, ease: 'sine.inOut' }, cr + 0.7);
    B.walk(tl, q, '.wSara .sara', cr, 3.6, 0.36);
    B.walk(tl, q, '.wAmir .amir', cr + 0.3, 3.4, 0.38);
    B.walk(tl, q, '.wDan .danial', cr + 0.7, 3.0, 0.32);
    tl.to(q('.wDan'), { y: -6, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 9 }, cr + 0.7);
    tl.to(q('.wDan .danial .k-arm.l, .wDan .danial .k-arm.r'), { rotation: -60, duration: 0.7, ease: 'sine.inOut' }, cr + 0.3);
    tl.to(q('.wAmir .amir .k-arm.l, .wAmir .amir .k-arm.r'), { rotation: -40, duration: 0.7, ease: 'sine.inOut' }, cr + 0.4);
    tl.to(q('.wSara .sara .k-arm.l, .wSara .sara .k-arm.r'), { rotation: -30, duration: 0.7, ease: 'sine.inOut' }, cr + 0.4);
    tl.to(q('.wSara .sara .k-shoe, .wAmir .amir .k-shoe, .wDan .danial .k-shoe'), { rotation: 0, duration: 0.3 }, cr + 3.9);
    tl.to(q('.kikoWrap'), { x: 600, duration: 3.6, ease: 'sine.inOut' }, cr + 0.5);
    /* Danial terpandang ke bawah 339.8 & tercegat */
    tl.to(q('.wDan'), { x: 280, duration: 1.4, ease: 'power2.out' }, T + 10.0);
    tl.to(q('.wDan'), { rotation: -3, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 10.4);
    B.look(tl, q, '.wDan .danial', 0, 6, T + 10.2, 0.3);
    tl.to(q('.wDan .danial .k-head'), { rotation: 10, y: 8, duration: 0.3 }, T + 10.3);

    /* 340.5–342.4: Amir tergelincir */
    var sl = T + 10.5;
    B.look(tl, q, '.wAmir .amir', 2, 6, sl, 0.25);
    tl.to(q('.wAmir'), { x: 470, duration: 0.25, ease: 'sine.out' }, sl);
    tl.to(q('.wAmir .amir .k-torso'), { rotation: 26, duration: 0.3, ease: 'power2.out' }, sl + 0.1);
    tl.to(q('.wAmir .amir .k-head'), { rotation: -18, y: -8, duration: 0.3, ease: 'power2.out' }, sl + 0.1);
    tl.to(q('.wAmir .amir .k-mouth'), { scaleY: 1.8, scaleX: 0.8, duration: 0.2, ease: 'back.out(2)' }, sl + 0.15);
    B.brows(tl, q, '.wAmir .amir', true, sl + 0.1, 12);
    tl.to(q('.wAmir .amir .k-arm.l, .wAmir .amir .k-arm.r'), { rotation: -150, duration: 0.3, ease: 'back.out(2)' }, sl + 0.15);
    tl.to(q('.wAmir .amir .k-leg.l'), { rotation: -30, duration: 0.3, ease: 'sine.inOut' }, sl + 0.3);
    tl.to(q('.wAmir .amir .k-leg.r'), { rotation: 40, duration: 0.3, ease: 'sine.inOut' }, sl + 0.3);
    /* tergantung di tepi papan */
    tl.to(q('.wAmir'), { y: 110, rotation: 14, duration: 0.45, ease: 'power2.in' }, sl + 0.45);
    tl.to(q('.wAmir .amir .k-leg.l, .wAmir .amir .k-leg.r'), { rotation: 0, duration: 0.2 }, sl + 0.6);
    tl.to(q('.wAmir'), { rotation: 18, y: 120, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 7 }, sl + 0.92);
    tl.to(q('.wAmir .amir .k-arm.r'), { rotation: -170, duration: 0.3 }, sl + 0.6);
    /* papan retak & bergegar */
    tl.to(q('.deck'), { rotation: -2.2, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 9 }, sl + 0.45);
    tl.to(q('.wSara .sara .k-head'), { rotation: -8, duration: 0.3, ease: 'back.out(2)' }, sl + 0.6);
    B.look(tl, q, '.wSara .sara', -2, 6, sl + 0.6, 0.25);
    tl.to(q('.wSara'), { x: 480, duration: 0.5, ease: 'back.out(2)' }, sl + 0.7);
    tl.to(q('.wSara .sara .k-torso'), { rotation: -14, duration: 0.3, ease: 'sine.inOut' }, sl + 0.8);

    /* k12a Sara 342.4–345.2 */
    var t12a = T + 12.4;
    B.say(tl, q, '.wSara .sara .k-mouth', t12a, 2.7);
    tl.to(q('.wSara .sara .k-arm.l'), { rotation: -102, duration: 0.35, ease: 'back.out(2)' }, t12a - 0.1);
    tl.to(q('.wSara .sara .k-arm.l'), { rotation: -86, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t12a + 0.6);
    tl.to(q('.wSara .sara .k-torso'), { rotation: 16, duration: 0.45, ease: 'sine.inOut' }, t12a + 0.5);
    tl.to(q('.wSara .sara .k-arm.l'), { rotation: -130, duration: 0.35, ease: 'back.out(2)' }, t12a + 1.2);
    /* tarikan magnetik: garis cahaya dari tangan Sara ke tangan Amir */
    tl.fromTo(q('.magline'), { opacity: 0, scaleX: 0.1 }, { opacity: 1, scaleX: 1, duration: 0.3, ease: 'power2.out' }, t12a + 1.3);
    tl.to(q('.magline'), { opacity: 0.5, duration: 0.16, yoyo: true, repeat: 5, ease: 'none' }, t12a + 1.7);
    tl.to(q('.magline'), { opacity: 0, duration: 0.35 }, t12a + 2.6);
    tl.to(q('.wAmir'), { rotation: 0, y: 0, x: 460, duration: 0.7, ease: 'power2.out' }, t12a + 1.5);
    tl.to(q('.wAmir .amir .k-torso'), { rotation: 0, duration: 0.4 }, t12a + 1.9);
    tl.to(q('.wAmir .amir .k-head'), { rotation: 0, y: 0, duration: 0.4 }, t12a + 1.9);
    tl.to(q('.wAmir .amir .k-arm.l, .wAmir .amir .k-arm.r'), { rotation: 0, duration: 0.4 }, t12a + 2.0);
    tl.to(q('.wAmir .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, t12a + 2.0);
    tl.to(q('.wAmir'), { y: 20, duration: 0.16, ease: 'power2.out' }, t12a + 2.2);
    tl.to(q('.wAmir'), { y: 0, duration: 0.3, ease: 'back.out(2)' }, t12a + 2.36);
    tl.to(q('.wSara .sara .k-torso'), { rotation: 0, duration: 0.5, ease: 'sine.inOut' }, t12a + 2.1);
    tl.to(q('.wSara .sara .k-arm.l'), { rotation: 0, duration: 0.4 }, t12a + 2.4);
    tl.to(q('.wSara'), { x: 500, duration: 0.4 }, t12a + 2.2);

    /* k12b Amir 346.4–349.0 */
    var t12b = T + 16.4;
    tl.to(q('.wAmir .amir .k-head'), { rotation: 8, duration: 0.3, ease: 'back.out(2)' }, t12b - 0.15);
    B.look(tl, q, '.wAmir .amir', -6, 1, t12b - 0.15, 0.25);
    B.say(tl, q, '.wAmir .amir .k-mouth', t12b, 2.5);
    tl.to(q('.wAmir .amir .k-arm.r'), { rotation: -70, duration: 0.35, ease: 'back.out(2)' }, t12b + 0.3);
    tl.to(q('.wAmir .amir .k-arm.r'), { rotation: -112, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t12b + 0.9);
    tl.to(q('.wAmir .amir .k-arm.r'), { rotation: 0, duration: 0.35 }, t12b + 2.5);
    tl.to(q('.wSara .sara .k-head'), { rotation: 6, duration: 0.35 }, t12b - 0.1);
    B.look(tl, q, '.wSara .sara', 6, 0, t12b - 0.1, 0.25);
    tl.to(q('.wSara .sara .k-eye'), { scaleY: 0.35, duration: 0.14 }, t12b + 1.6);
    tl.to(q('.wSara .sara .k-eye'), { scaleY: 1, duration: 0.2 }, t12b + 1.8);
    B.brows(tl, q, '.wAmir .amir', false, t12b + 0.2);
    tl.to(q('.wAmir .amir .k-mouth'), { scaleY: 1.6, scaleX: 0.85, duration: 0.2, ease: 'back.out(2)' }, t12b + 2.7);
    tl.to(q('.wAmir .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, t12b + 3.2);

    /* perhatian beralih kepada Danial 350.0 */
    tl.to(q('.wAmir .amir .k-head'), { rotation: -8, duration: 0.4 }, T + 20.0);
    tl.to(q('.wSara .sara .k-head'), { rotation: -8, duration: 0.4 }, T + 20.0);
    B.look(tl, q, '.wAmir .amir', -8, 2, T + 20.0, 0.3);
    B.look(tl, q, '.wSara .sara', -8, 2, T + 20.0, 0.3);
    tl.to(q('.wAmir'), { x: 460, duration: 0.5, ease: 'sine.inOut' }, T + 21.8);
    tl.to(q('.wSara'), { x: 520, duration: 0.6, ease: 'sine.inOut' }, T + 22.2);
    tl.to(q('.kikoWrap'), { x: 340, duration: 0.8, ease: 'sine.inOut' }, T + 20.8);

    /* k12c Danial 350.8–355.97 */
    var t12c = T + 20.8;
    B.look(tl, q, '.wDan .danial', 0, 4, t12c - 0.2, 0.3);
    B.say(tl, q, '.wDan .danial .k-mouth', t12c, 5.0);
    tl.to(q('.wDan .danial .k-arm.l, .wDan .danial .k-arm.r'), { rotation: -120, duration: 0.35, ease: 'back.out(2)' }, t12c + 0.2);
    tl.to(q('.wDan .danial .k-arm.l'), { rotation: -140, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 9 }, t12c + 0.9);
    tl.to(q('.wDan .danial .k-arm.r'), { rotation: -100, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 9 }, t12c + 0.9);
    B.sad(tl, q, '.wDan .danial', true, t12c + 0.4);
    tl.to(q('.wDan .danial .k-head'), { rotation: 5, y: 4, duration: 0.35, ease: 'sine.inOut' }, t12c + 0.3);
    tl.to(q('.wDan'), { y: 26, scaleY: 0.93, duration: 0.4, ease: 'sine.inOut' }, t12c + 0.6);
    tl.to(q('.wDan .danial .k-leg.l, .wDan .danial .k-leg.r'), { rotation: 8, duration: 0.5, ease: 'sine.inOut' }, t12c + 1.0);
    B.look(tl, q, '.wAmir .amir', 2, 2, t12c + 1.2, 0.3);
    B.look(tl, q, '.wSara .sara', 2, 2, t12c + 1.2, 0.3);
    tl.to(q('.wSara .sara .k-head'), { rotation: 6, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t12c + 1.6);
    tl.to(q('.wAmir .amir .k-head'), { rotation: 6, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t12c + 1.8);
    tl.to(q('.kikoWrap'), { x: 320, y: -16, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t12c + 1.4);

    /* 356.0–360: semua sampai di tebing kanan, Danial cium tanah */
    var fin = T + 26.0;
    tl.to(q('.wDan .danial .k-arm.l, .wDan .danial .k-arm.r'), { rotation: 0, duration: 0.4 }, fin - 0.2);
    B.sad(tl, q, '.wDan .danial', false, fin - 0.1);
    tl.to(q('.wSara'), { x: 1080, duration: 2.3, ease: 'sine.inOut' }, fin);
    tl.to(q('.wAmir'), { x: 980, duration: 2.3, ease: 'sine.inOut' }, fin + 0.1);
    tl.to(q('.wDan'), { x: 760, y: 0, duration: 2.5, ease: 'sine.inOut' }, fin + 0.2);
    B.walk(tl, q, '.wSara .sara', fin, 2.0, 0.34);
    B.walk(tl, q, '.wAmir .amir', fin + 0.1, 2.0, 0.34);
    B.walk(tl, q, '.wDan .danial', fin + 0.2, 2.1, 0.34);
    tl.to(q('.wSara .k-leg, .wSara .k-arm, .wAmir .k-leg, .wAmir .k-arm, .wDan .k-leg, .wDan .k-arm'), { rotation: 0, duration: 0.3 }, fin + 2.45);
    tl.to(q('.wDan .danial .k-head'), { rotation: 0, y: 0, duration: 0.3 }, fin + 2.3);
    tl.to(q('.kikoWrap'), { x: 820, duration: 2.3, ease: 'sine.inOut' }, fin + 0.2);
    tl.to(q('.mkyW'), { x: 1200, duration: 0.8, ease: 'sine.inOut' }, fin + 0.2);
    tl.to(q('.mkyW .m-arm.r'), { rotation: -20, duration: 0.4 }, fin + 0.6);
    /* Danial cium tanah 358.8 */
    tl.to(q('.wDan .danial .k-torso'), { rotation: 30, y: 50, duration: 0.45, ease: 'power2.inOut' }, fin + 2.7);
    tl.to(q('.wDan .danial .k-head'), { rotation: 18, duration: 0.4, ease: 'sine.inOut' }, fin + 2.8);
    tl.to(q('.wDan .danial .k-arm.l, .wDan .danial .k-arm.r'), { rotation: -70, duration: 0.4, ease: 'back.out(2)' }, fin + 2.8);
    tl.to(q('.wDan .danial .k-torso'), { rotation: 24, y: 58, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, fin + 3.15);
    tl.to(q('.wAmir .amir .k-head'), { rotation: -8, duration: 0.35 }, fin + 2.9);
    tl.to(q('.wSara .sara .k-head'), { rotation: -8, duration: 0.35 }, fin + 2.9);
    B.look(tl, q, '.wAmir .amir', -8, 4, fin + 2.9, 0.3);
    B.look(tl, q, '.wSara .sara', -8, 4, fin + 2.9, 0.3);
    tl.to(q('.wSara .sara .k-mouth'), { scaleY: 1.5, scaleX: 0.9, duration: 0.2 }, fin + 3.0);
    tl.to(q('.wAmir .amir .k-mouth'), { scaleY: 1.5, scaleX: 0.9, duration: 0.2 }, fin + 3.0);
    tl.to(q('.wSara .sara .k-mouth, .wAmir .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, fin + 3.6);


  }

  window.__scenes.push({ html: html, anim: anim });
})();
