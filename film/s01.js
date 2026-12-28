/* Babak 01 — Pagi di Kampung (00:00–00:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function rider(cls, x, top, flip) {
    return '<div class="rider ' + cls + '" style="left:' + x + 'px;top:' + top + 'px;">' +
      B.bike('left:0;top:160px;') +
      B.kid(cls, 'left:38px;top:58px;transform:scale(.72);') +
    '</div>';
  }

  var treesB = '';
  var tx = [130, 470, 820, 1180, 1560, 1950, 2320, 2680];
  for (var i = 0; i < tx.length; i++) {
    treesB += B.tree(tx[i], 480 + (i % 3) * 40, 0.95 + (i % 2) * 0.18, i % 2 === 1);
  }
  var cocoB = B.coconut(330, 330, 0.85, false) + B.coconut(1400, 300, 0.9, true) + B.coconut(2100, 340, 0.8, false) + B.coconut(2600, 300, 0.9, true);
  var flowersB = '';
  var rB = B.rng(101);
  for (var f = 0; f < 14; f++) {
    var fx = 40 + f * 200 + Math.round(rB() * 60);
    flowersB += '<div class="abs" style="left:' + fx + 'px;top:' + (1000 + (f % 3) * 14) + 'px;width:10px;height:10px;border-radius:50%;background:' + ['#ff7fa8', '#ffe36a', '#ffffff', '#ff9a5a'][f % 4] + '"></div>';
  }

  var html =
  '<div class="cam">' +
    /* ---------- Shot A: establishing aerial kampung ---------- */
    '<div class="shot sA">' +
      '<div class="world wA" style="width:1920px;height:1080px;">' +
        B.kampungWide() +
        '<div class="abs birdy" style="left:420px;top:250px;width:44px;height:18px;"></div>' +
        '<div class="abs birdy" style="left:490px;top:214px;width:34px;height:14px;"></div>' +
        '<div class="abs birdy" style="left:1260px;top:300px;width:38px;height:16px;"></div>' +
        '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 78% 16%, rgba(255,230,150,.4) 0%, rgba(255,230,150,0) 55%);"></div>' +
        '<div class="abs" style="left:1180px;top:640px;width:520px;height:120px;border-radius:50%;background:radial-gradient(ellipse, rgba(255,255,255,.35), rgba(255,255,255,0) 70%);"></div>' +
      '</div>' +
    '</div>' +

    /* ---------- Shot B: berbasikal menuju warung ---------- */
    '<div class="shot sB">' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#5fb6f2 0%,#9ddaf9 36%,#dff2fb 58%,#ffe9c2 80%,#ffd89c 100%);"></div>' +
      '<div class="abs" style="left:1380px;top:90px;width:170px;height:170px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fffbe0,#ffe680 52%,#ffb23c 100%);box-shadow:0 0 0 36px rgba(255,228,140,.2),0 0 110px 56px rgba(255,214,110,.32);"></div>' +
      '<div class="cloud" style="left:140px;top:130px;width:300px;"></div>' +
      '<div class="cloud" style="left:780px;top:90px;width:220px;height:52px;"></div>' +
      '<div class="cloud" style="left:1080px;top:230px;width:250px;height:54px;"></div>' +
      '<div class="abs" style="left:-200px;top:430px;width:1500px;height:420px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#93d5ae 0%,#5fae8a 60%,#448e76 100%);"></div>' +
      '<div class="abs" style="left:700px;top:380px;width:1600px;height:480px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#7cc6a4 0%,#4f9e84 58%,#357a68 100%);"></div>' +
      '<div class="world wB" style="width:3000px;height:1080px;">' +
        '<div class="paddy" style="left:-100px;top:660px;width:3200px;height:220px;border-radius:0;"></div>' +
        cocoB +
        treesB +
        '<div class="abs" style="left:-100px;top:826px;width:3200px;height:150px;background:linear-gradient(180deg,#dcc298 0%,#c0a276 60%,#a08258 100%);box-shadow:inset 0 12px 0 rgba(255,250,235,.3);"></div>' +
        '<div class="abs" style="left:-100px;top:862px;width:3200px;height:12px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.6) 0 90px,rgba(255,255,255,0) 90px 180px);"></div>' +
        '<div class="abs" style="left:-100px;top:972px;width:3200px;height:140px;background:linear-gradient(180deg,#6fbb4a 0%,#3f8a30 100%);"></div>' +
        flowersB +
        rider('sara', 600, 596) + rider('amir', 940, 592) + rider('danial', 1280, 588) +
      '</div>' +
    '</div>' +

    /* ---------- Shot C: tiba di warung ---------- */
    '<div class="shot sC">' +
      B.sky('morning') +
      '<div class="abs" style="left:0;top:820px;width:1920px;height:260px;background:linear-gradient(180deg,#8fd05a 0%,#5aa83e 50%,#3f8a32 100%);box-shadow:inset 0 14px 0 rgba(255,255,240,.2);"></div>' +
      '<div class="abs" style="left:860px;top:900px;width:1120px;height:110px;border-radius:50%;background:linear-gradient(180deg,#dcc298,#b89868);"></div>' +
      B.tree(1650, 470, 1.15, false) + B.tree(1820, 560, 0.8, true) +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;">' +
        B.warungSet() +
        '<div class="abs" style="left:1470px;top:806px;width:420px;height:190px;border-radius:50%;background:radial-gradient(ellipse,rgba(40,60,20,.3),rgba(40,60,20,0) 70%);"></div>' +
      '</div>' +
      /* basikal letak di kiri */
      '<div class="parked" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' +
        B.bike('left:40px;top:700px;transform:scale(.9);') +
        B.bike('left:190px;top:716px;transform:scale(.86);') +
        B.bike('left:330px;top:704px;transform:scale(.92);') +
      '</div>' +
      /* meja makan */
      B.warungTable(1120, 800, 1, 'rice') +
      /* kanak-kanak berjalan ke meja */
      '<div class="walkers" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' +
        '<div class="wSara" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('sara', 'left:640px;top:608px;transform:scale(.82);') + '</div>' +
        '<div class="wAmir" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('amir', 'left:330px;top:608px;transform:scale(.82);') + '</div>' +
        '<div class="wDan" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('danial', 'left:440px;top:608px;transform:scale(.82);') + '</div>' +
      '</div>' +
      '<div class="abs" style="left:1250px;top:846px;width:120px;height:16px;border-radius:50%;background:radial-gradient(ellipse,rgba(255,255,255,.45),rgba(255,255,255,0) 70%);"></div>' +
    '</div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    /* ---- Shot A: 0–4.9 ---- */
    tl.set(q('.sB'), { autoAlpha: 0 }, T);
    tl.set(q('.sC'), { autoAlpha: 0 }, T);
    tl.fromTo(q('.sA .wA'), { scale: 1.14, x: 30, y: 26 }, { scale: 1.0, x: 0, y: 0, duration: 5.0, ease: 'power2.out' }, T);
    tl.to(q('.sA .sky .c1'), { x: 90, duration: 5, ease: 'none' }, T);
    tl.to(q('.sA .sky .c2'), { x: -70, duration: 5, ease: 'none' }, T);
    tl.to(q('.sA .sky .c3'), { x: 60, duration: 5, ease: 'none' }, T);
    tl.to(q('.sA .birdy'), { x: 240, y: -40, duration: 5, ease: 'power1.in' }, T);
    tl.to(q('.sA .cloud'), { x: 50, duration: 5, ease: 'none' }, T);
    tl.to(q('.sA'), { autoAlpha: 0, duration: 0.5, ease: 'power1.inOut' }, T + 4.5);

    /* ---- Shot B: 4.9–21.5 ---- */
    tl.set(q('.sB'), { autoAlpha: 1 }, T + 4.85);
    tl.fromTo(q('.sB'), { opacity: 0 }, { opacity: 1, duration: 0.5 }, T + 4.8);
    tl.fromTo(q('.sB .wB'), { x: 0 }, { x: -560, duration: 13.4, ease: 'none' }, T + 4.8);
    tl.to(q('.sB .wB'), { x: -900, duration: 3.2, ease: 'none' }, T + 18.2);
    tl.to(q('.sB .sara'), { x: 460, duration: 13.4, ease: 'none' }, T + 4.8);
    tl.to(q('.sB .amir'), { x: 460, duration: 13.4, ease: 'none' }, T + 4.8);
    tl.to(q('.sB .danial'), { x: 460, duration: 13.4, ease: 'none' }, T + 4.8);
    tl.to(q('.sB .sara'), { x: 600, duration: 3.2, ease: 'none' }, T + 18.2);
    tl.to(q('.sB .amir'), { x: 600, duration: 3.2, ease: 'none' }, T + 18.2);
    tl.to(q('.sB .danial'), { x: 600, duration: 3.2, ease: 'none' }, T + 18.2);
    /* roda berputar & badan melantun */
    tl.to(q('.sB .bk-wheel'), { rotation: 900, duration: 16.6, ease: 'none' }, T + 4.8);
    tl.to(q('.sB .rider'), { y: -7, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: 51, immediateRender: false }, T + 4.8);
    tl.to(q('.sB .rider .k-leg.l'), { rotation: 26, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 54, immediateRender: false }, T + 4.8);
    tl.to(q('.sB .rider .k-leg.r'), { rotation: -22, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 54, immediateRender: false }, T + 4.8);
    tl.fromTo(q('.sB'), { scale: 1.04 }, { scale: 1.0, duration: 16.6, ease: 'sine.out' }, T + 4.8);

    /* dialog */
    B.say(tl, q, '.sB .danial .k-mouth', T + 5.2, 4.5);
    B.brows(tl, q, '.sB .danial', true, T + 5.1);
    B.look(tl, q, '.sB .danial', -5, 1, T + 5.0);
    tl.to(q('.sB .danial .k-head'), { rotation: -8, duration: 0.4, ease: 'back.out(2)' }, T + 5.1);
    tl.to(q('.sB .danial .k-head'), { rotation: 0, duration: 0.5, ease: 'sine.inOut' }, T + 9.6);
    tl.to(q('.sB .danial .k-torso'), { rotation: -8, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 5.6);

    B.say(tl, q, '.sB .amir .k-mouth', T + 10.4, 3.75);
    B.look(tl, q, '.sB .amir', 5, -1, T + 10.2);
    tl.to(q('.sB .amir .k-head'), { rotation: 7, duration: 0.4, ease: 'back.out(2)' }, T + 10.2);
    tl.to(q('.sB .amir .k-head'), { rotation: 0, duration: 0.5, ease: 'sine.inOut' }, T + 14.0);
    B.look(tl, q, '.sB .amir', 0, 0, T + 14.0);

    B.say(tl, q, '.sB .danial .k-mouth', T + 14.4, 3.85);
    tl.to(q('.sB .danial .k-head'), { rotation: 6, duration: 0.35, ease: 'back.out(2)' }, T + 14.3);
    tl.to(q('.sB .danial .k-head'), { rotation: 0, duration: 0.45, ease: 'sine.inOut' }, T + 18.2);
    B.brows(tl, q, '.sB .danial', true, T + 14.3, 9);
    tl.to(q('.sB .danial .k-arm.r'), { rotation: -70, duration: 0.4, ease: 'back.out(2)' }, T + 15.4);
    tl.to(q('.sB .danial .k-arm.r'), { rotation: 0, duration: 0.4, ease: 'sine.inOut' }, T + 16.6);
    B.look(tl, q, '.sB .danial', -5, 0, T + 14.4);
    B.look(tl, q, '.sB .amir', 4, 0, T + 14.5);
    B.look(tl, q, '.sB .sara', 4, 0, T + 14.4);

    /* Sara ketawa 18.6–20.6 */
    tl.to(q('.sB .sara .k-head'), { rotation: -10, y: -6, duration: 0.3, ease: 'back.out(2)' }, T + 18.6);
    tl.to(q('.sB .sara .k-head'), { rotation: 8, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 18.95);
    tl.to(q('.sB .sara .k-head'), { rotation: 0, y: 0, duration: 0.3, ease: 'sine.inOut' }, T + 20.6);
    tl.to(q('.sB .sara .k-eye'), { scaleY: 0.35, duration: 0.12 }, T + 18.7);
    tl.to(q('.sB .sara .k-eye'), { scaleY: 1, duration: 0.2 }, T + 20.5);
    B.say(tl, q, '.sB .sara .k-mouth', T + 18.65, 1.75);
    tl.to(q('.sB .sara .k-torso'), { rotation: 5, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 18.7);
    tl.to(q('.sB .sara .k-torso'), { rotation: 0, duration: 0.25 }, T + 20.5);
    tl.to(q('.sB .amir .k-head'), { rotation: -5, duration: 0.3 }, T + 18.9);
    tl.to(q('.sB .amir .k-head'), { rotation: 0, duration: 0.4 }, T + 20.6);
    B.look(tl, q, '.sB .amir', -5, 0, T + 18.8);
    B.look(tl, q, '.sB .danial', -5, 0, T + 18.8);

    /* ---- Shot C: 21.5–30 ---- */
    tl.to(q('.sB'), { autoAlpha: 0, duration: 0.45, ease: 'power1.inOut' }, T + 21.2);
    tl.set(q('.sC'), { autoAlpha: 1 }, T + 21.55);
    tl.fromTo(q('.sC'), { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1.0, duration: 0.5, ease: 'power2.out' }, T + 21.5);
    tl.fromTo(q('.sC'), { y: 0 }, { y: -10, duration: 8.0, ease: 'sine.inOut' }, T + 21.6);
    tl.to(q('.sC .sky .c1'), { x: 60, duration: 8.4, ease: 'none' }, T + 21.6);
    tl.to(q('.sC .mkid, .sC .kiko'), { x: 0, duration: 0.1 }, T + 21.6);

    /* makcik melambai */
    tl.fromTo(q('.sC .makcik .k-arm.r'), { rotation: 0 }, { rotation: -128, duration: 0.4, ease: 'back.out(2)' }, T + 22.0);
    tl.to(q('.sC .makcik .k-arm.r'), { rotation: -148, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 22.5);
    tl.to(q('.sC .makcik .k-arm.r'), { rotation: 0, duration: 0.45, ease: 'sine.inOut' }, T + 26.2);

    /* kanak-kanak berjalan ke meja */
    var wS = T + 22.0, wD = 2.35;
    tl.set(q('.sC .wSara .kid'), { rotation: 0 }, wS);
    tl.to(q('.sC .wSara'), { x: 830, duration: wD, ease: 'sine.inOut' }, wS);
    tl.to(q('.sC .wAmir'), { x: 565, duration: wD, ease: 'sine.inOut' }, wS);
    tl.to(q('.sC .wDan'), { x: 570, duration: wD, ease: 'sine.inOut' }, wS);
    B.walk(tl, q, '.sC .wSara .sara', wS, wD, 0.28);
    B.walk(tl, q, '.sC .wAmir .amir', wS, wD, 0.28);
    B.walk(tl, q, '.sC .wDan .danial', wS + 0.12, wD - 0.12, 0.24);
    tl.to(q('.sC .wSara .kid'), { y: -10, duration: 0.2, ease: 'sine.out', yoyo: true, repeat: 11, immediateRender: false }, wS);
    tl.to(q('.sC .wAmir .kid'), { y: -10, duration: 0.2, ease: 'sine.out', yoyo: true, repeat: 11, immediateRender: false }, wS);
    tl.to(q('.sC .wDan .kid'), { y: -12, duration: 0.17, ease: 'sine.out', yoyo: true, repeat: 12, immediateRender: false }, wS + 0.12);
    /* duduk */
    var sit = wS + wD + 0.05;
    tl.to(q('.sC .wSara'), { x: 862, y: -34, duration: 0.3, ease: 'power2.out' }, sit);
    tl.to(q('.sC .wSara'), { x: 866, y: 44, duration: 0.32, ease: 'power2.in' }, sit + 0.3);
    tl.to(q('.sC .wAmir'), { x: 640, y: -34, duration: 0.3, ease: 'power2.out' }, sit + 0.08);
    tl.to(q('.sC .wAmir'), { x: 646, y: 44, duration: 0.32, ease: 'power2.in' }, sit + 0.38);
    tl.to(q('.sC .wDan'), { x: 710, y: -42, duration: 0.3, ease: 'power2.out' }, sit + 0.16);
    tl.to(q('.sC .wDan'), { x: 716, y: 44, duration: 0.32, ease: 'power2.in' }, sit + 0.46);
    tl.to(q('.sC .wSara .kid, .sC .wAmir .kid, .sC .wDan .kid'), { rotation: 0, duration: 0.2 }, sit);
    tl.to(q('.sC .wSara .k-leg, .sC .wAmir .k-leg, .sC .wDan .k-leg'), { rotation: 0, duration: 0.2 }, sit + 0.2);
    tl.to(q('.sC .wSara .k-arm, .sC .wAmir .k-arm, .sC .wDan .k-arm'), { rotation: 0, duration: 0.2 }, sit + 0.2);
    /* Danial gosok tangan, Amir lihat sekeliling */
    tl.to(q('.sC .wDan .danial .k-arm.l, .sC .wDan .danial .k-arm.r'), { rotation: -56, duration: 0.35, ease: 'back.out(2)' }, T + 26.2);
    tl.to(q('.sC .wDan .danial .k-arm.l'), { rotation: -70, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 26.6);
    tl.to(q('.sC .wDan .danial .k-arm.r'), { rotation: -42, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 26.6);
    tl.to(q('.sC .wDan .danial .k-head'), { rotation: 8, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T + 26.8);
    tl.to(q('.sC .wSara .sara .k-head'), { rotation: -8, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 27.0);
    B.look(tl, q, '.sC .wSara .sara', -5, 0, T + 27.2);
    B.look(tl, q, '.sC .wAmir .amir', 5, -2, T + 26.6);
    tl.to(q('.sC .wAmir .amir .k-head'), { rotation: 10, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 26.8);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
