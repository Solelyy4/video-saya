/* Babak 09 — Misi Bermula (04:00–04:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function buggyRiders(extra) {
    return B.buggy('left:0;top:0;' + (extra || '')) +
      '<div class="abs bg-cover" style="left:30px;top:196px;width:500px;height:70px;border-radius:30px 60px 34px 34px;background:linear-gradient(180deg,#3f9fda,#1f6cae);box-shadow:inset 0 12px 0 rgba(255,255,255,.22);"></div>' +
      B.kid('amir', 'left:74px;top:44px;transform:scale(.54);') +
      B.kid('danial', 'left:244px;top:42px;transform:scale(.54);') +
      B.kid('sara', 'left:158px;top:46px;transform:scale(.54);');
  }

  function rider(cls, x, top) {
    return '<div class="rider ' + cls + '" style="left:' + x + 'px;top:' + top + 'px;">' +
      B.bike('left:0;top:160px;') + B.kid(cls, 'left:38px;top:58px;transform:scale(.72);') + '</div>';
  }

  /* dunia perjalanan Shot C */
  var wElems = '';
  var treeX = [260, 700, 1180, 1600, 2080, 2500, 2960, 3400];
  for (var t = 0; t < treeX.length; t++) {
    wElems += B.tree(treeX[t], 500 + (t % 3) * 26, 0.85 + (t % 2) * 0.15, t % 2 === 1);
  }
  wElems += B.coconut(420, 300, 0.85, false) + B.coconut(1420, 290, 0.9, true) + B.coconut(2260, 300, 0.86, false) + B.coconut(3160, 290, 0.9, true);
  wElems += B.house(900, 470, 0.62, 0) + B.house(1880, 480, 0.58, 1) + B.house(2800, 470, 0.6, 2);
  wElems += '<div class="abs" style="left:1520px;top:706px;width:460px;height:150px;border-radius:16px;background:linear-gradient(180deg,#5fb8e0 0%,#2f86c0 50%,#1c5f96 100%);box-shadow:inset 0 12px 0 rgba(255,255,255,.25);"></div>' +
    '<div class="abs" style="left:1500px;top:730px;width:500px;height:16px;border-radius:8px;background:repeating-linear-gradient(90deg,#c8a870 0 18px,rgba(0,0,0,0) 18px 30px);"></div>' +
    '<div class="abs" style="left:1500px;top:676px;width:500px;height:16px;border-radius:8px;background:repeating-linear-gradient(90deg,#c8a870 0 18px,rgba(0,0,0,0) 18px 30px);"></div>' +
    '<div class="abs" style="left:1508px;top:672px;width:12px;height:70px;background:#8a6a3a;"></div><div class="abs" style="left:1988px;top:672px;width:12px;height:70px;background:#8a6a3a;"></div>';
  var signX = 1240;
  wElems += '<div class="abs" style="position:absolute;left:' + signX + 'px;top:560px;width:330px;height:96px;">' +
    '<div class="abs" style="left:150px;top:80px;width:20px;height:120px;border-radius:8px;background:linear-gradient(90deg,#a87848,#6a4624);"></div>' +
    '<div class="abs hlabel" style="left:0;top:0;width:330px;height:88px;border-radius:14px;background:linear-gradient(180deg,#2f6f8f,#1f4a66);border:6px solid #f3d27a;font-size:30px;color:#ffe9a8;box-shadow:0 8px 0 rgba(20,10,0,.3);">DUSUN →</div></div>';

  var html =
  '<div class="cam">' +
    /* ---------- Shot A: KIKO mengesan 240–244.2 ---------- */
    '<div class="shot sA">' +
      B.labSet() +
      '<div class="abs" style="left:1050px;top:200px;width:560px;height:720px;">' + B.machine('left:30px;top:60px;transform:scale(0.9);') + '</div>' +
      B.kid('rahim', 'left:70px;top:456px;transform:scale(1.02);') +
      B.kid('sara', 'left:320px;top:640px;transform:scale(.9);') +
      B.kid('amir', 'left:1120px;top:650px;transform:scale(.92);') +
      B.kid('danial', 'left:1380px;top:634px;transform:scale(.92);') +
      '<div class="kikoWrap" style="position:absolute;left:760px;top:320px;width:156px;height:150px;transform:scale(0.95);">' + B.kiko('left:0;top:0;') + '</div>' +
      '<div class="abs pingW" style="left:780px;top:270px;width:240px;height:240px;border-radius:50%;border:6px solid rgba(255,207,74,.85);box-shadow:0 0 26px rgba(255,207,74,.6);opacity:0;"></div>' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,22,.4),rgba(4,8,22,0) 30%,rgba(4,8,22,0) 72%,rgba(4,8,22,.45));"></div>' +
    '</div>' +
    /* ---------- Shot B: naik buggy 244.2–247.2 ---------- */
    '<div class="shot sB">' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#3f97e8 0%,#86c9f8 44%,#d9f1ff 66%,#eaf7ff 100%);"></div>' +
      '<div class="abs" style="left:1400px;top:90px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fffbe0,#ffe680 52%,#ffb23c 100%);box-shadow:0 0 0 30px rgba(255,228,140,.2),0 0 90px 46px rgba(255,214,110,.3);"></div>' +
      '<div class="cloud" style="left:200px;top:120px;width:300px;"></div><div class="cloud" style="left:900px;top:80px;width:220px;height:50px;"></div>' +
      '<div class="abs" style="left:-160px;top:440px;width:1300px;height:380px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#93d5ae 0%,#5fae8a 60%,#448e76 100%);"></div>' +
      '<div class="abs" style="left:700px;top:400px;width:1400px;height:430px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#7cc6a4 0%,#4f9e84 58%,#357a68 100%);"></div>' +
      '<div class="paddy" style="left:-40px;top:690px;width:2000px;height:120px;border-radius:0;"></div>' +
      B.tree(120, 470, 1.0, false) + B.tree(1660, 430, 1.1, true) + B.tree(1480, 540, 0.8, false) +
      '<div class="abs" style="left:-40px;top:800px;width:2000px;height:150px;background:linear-gradient(180deg,#dcc298 0%,#c0a276 60%,#a08258 100%);box-shadow:inset 0 12px 0 rgba(255,250,235,.3);"></div>' +
      '<div class="abs" style="left:0;top:1000px;width:1920px;height:90px;background:linear-gradient(180deg,#6fbb4a 0%,#3f8a30 100%);"></div>' +
      '<div class="bugW" style="position:absolute;left:640px;top:596px;width:560px;height:320px;transform:scale(0.95);">' + buggyRiders() + '</div>' +
      '<div class="abs" style="left:560px;top:930px;width:640px;height:50px;border-radius:50%;background:radial-gradient(ellipse,rgba(20,30,10,.35),rgba(20,30,10,0) 70%);"></div>' +
      '<div class="kikoWrap" style="position:absolute;left:1260px;top:420px;width:156px;height:150px;transform:scale(0.8);">' + B.kiko('left:0;top:0;') + '</div>' +
      '<div class="abs puf p0" style="left:600px;top:880px;width:90px;height:60px;border-radius:50%;background:radial-gradient(circle,rgba(240,230,210,.85),rgba(240,230,210,0) 70%);opacity:0;"></div>' +
      '<div class="abs puf p1" style="left:540px;top:840px;width:70px;height:46px;border-radius:50%;background:radial-gradient(circle,rgba(240,230,210,.85),rgba(240,230,210,0) 70%);opacity:0;"></div>' +
      '<div class="abs puf p2" style="left:480px;top:890px;width:60px;height:40px;border-radius:50%;background:radial-gradient(circle,rgba(240,230,210,.8),rgba(240,230,210,0) 70%);opacity:0;"></div>' +
    '</div>' +
    /* ---------- Shot C: perjalanan 247.2–268.4 ---------- */
    '<div class="shot sC">' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#3f97e8 0%,#86c9f8 38%,#d9f1ff 56%,#f2fbff 68%,#ffe9c2 82%,#ffd89c 100%);"></div>' +
      '<div class="abs" style="left:1430px;top:90px;width:150px;height:150px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fffbe0,#ffe680 52%,#ffb23c 100%);box-shadow:0 0 0 30px rgba(255,228,140,.2),0 0 90px 46px rgba(255,214,110,.3);"></div>' +
      '<div class="cloud" style="left:220px;top:110px;width:300px;"></div><div class="cloud" style="left:860px;top:180px;width:220px;height:50px;"></div><div class="cloud" style="left:1280px;top:70px;width:250px;height:54px;"></div>' +
      '<div class="paddy" style="left:-100px;top:680px;width:2200px;height:140px;border-radius:0;"></div>' +
      '<div class="world wC" style="left:0;top:0;width:3900px;height:1080px;">' + wElems + '</div>' +
      '<div class="abs" style="left:0;top:806px;width:1920px;height:140px;background:linear-gradient(180deg,#dcc298 0%,#c0a276 60%,#a08258 100%);box-shadow:inset 0 12px 0 rgba(255,250,235,.3);"></div>' +
      '<div class="abs" style="left:0;top:842px;width:1920px;height:12px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.65) 0 90px,rgba(255,255,255,0) 90px 180px);"></div>' +
      '<div class="abs" style="left:0;top:960px;width:1920px;height:130px;background:linear-gradient(180deg,#6fbb4a 0%,#3f8a30 100%);"></div>' +
      /* Sara berbasikal di depan buggy */
      '<div class="rider saraBike" style="position:absolute;left:560px;top:592px;transform:scale(0.98);">' + B.bike('left:0;top:160px;') + '<div class="abs bkRider" style="left:58px;top:100px;">' + B.kid('sara', 'left:0;top:0;transform:scale(.72);') + '</div></div>' +
      '<div class="bugW" style="position:absolute;left:800px;top:584px;width:560px;height:320px;transform:scale(0.98);">' + buggyRiders() + '</div>' +
      '<div class="abs" style="left:700px;top:926px;width:700px;height:52px;border-radius:50%;background:radial-gradient(ellipse,rgba(20,30,10,.35),rgba(20,30,10,0) 70%);"></div>' +
      '<div class="kikoWrap" style="position:absolute;left:1080px;top:270px;width:156px;height:150px;transform:scale(0.8);">' + B.kiko('left:0;top:0;') + '</div>' +
      '<div class="abs trail t0" style="left:300px;top:780px;width:260px;height:16px;border-radius:8px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.6));opacity:0;"></div>' +
      '<div class="abs trail t1" style="left:340px;top:836px;width:200px;height:14px;border-radius:7px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.55));opacity:0;"></div>' +
      '<div class="abs trail t2" style="left:380px;top:890px;width:260px;height:16px;border-radius:8px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.5));opacity:0;"></div>' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(255,240,200,.12),rgba(0,20,60,0) 30%,rgba(0,20,60,0) 70%,rgba(0,20,60,.2));"></div>' +
    '</div>' +
    /* ---------- Shot D: tiba di dusun 268.4–270 ---------- */
    '<div class="shot sD">' +
      B.orchardSet() +
      '<div class="bugW" style="position:absolute;left:980px;top:630px;width:560px;height:320px;transform:scale(0.72);">' + buggyRiders() + '</div>' +
      '<div class="rider" style="position:absolute;left:760px;top:640px;transform:scale(0.84);">' + B.bike('left:0;top:160px;') + '<div class="abs" style="left:58px;top:100px;">' + B.kid('sara', 'left:0;top:0;transform:scale(.72);') + '</div></div>' +
      '<div class="abs" style="left:1080px;top:300px;width:58px;height:76px;transform:rotate(24deg);"><div class="abs" style="left:0;top:0;width:100%;height:100%;border-radius:24px 24px 26px 26px / 36px 36px 44px 44px;background:linear-gradient(150deg,#ffffff 0%,#b8f8ff 22%,#5fe8ff 52%,#2a9ae8 80%,#0f5ab0 100%);box-shadow:0 0 70px 30px rgba(110,235,255,.75);"></div></div>' +
      '<div class="abs" style="left:900px;top:120px;width:420px;height:620px;background:linear-gradient(180deg,rgba(140,240,255,.34),rgba(140,240,255,0));transform:rotate(28deg);"></div>' +
      '<div class="abs" style="left:1100px;top:780px;width:420px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,30,40,.35),rgba(0,30,40,0) 70%);"></div>' +
    '</div>' +
  '</div>';


  function anim(tl, q, t0, L) {
    var T = t0;
    tl.set(q('.sB'), { autoAlpha: 0 }, T);
    tl.set(q('.sC'), { autoAlpha: 0 }, T);
    tl.set(q('.sD'), { autoAlpha: 0 }, T);

    /* ===== Shot A: KIKO mengesan 240–244.2 ===== */
    tl.to(q('.sA .pingW'), { opacity: 1, scale: 1.8, duration: 0.9, ease: 'power1.out', repeat: 2 }, T + 0.3);
    tl.to(q('.sA .pingW'), { opacity: 0, duration: 0.1 }, T + 3.0);
    B.kikoMood(tl, q, 'alert', T + 0.3);
    tl.to(q('.sA .kikoWrap'), { y: -46, duration: 0.4, ease: 'back.out(2)' }, T + 0.3);
    B.float(tl, q, '.sA .kikoWrap', T + 0.8, -10, 0.5, 5);
    tl.to(q('.sA .kikoWrap'), { x: 40, rotation: 6, duration: 0.4, ease: 'sine.inOut' }, T + 1.1);
    tl.to(q('.sA .kikoWrap'), { x: -40, duration: 0.4, ease: 'sine.inOut' }, T + 1.6);
    tl.to(q('.sA .kikoWrap'), { x: 0, rotation: 0, duration: 0.4, ease: 'sine.inOut' }, T + 2.1);
    B.look(tl, q, '.sA .rahim', 5, -3, T + 0.5);
    tl.to(q('.sA .rahim .k-head'), { rotation: 8, duration: 0.4 }, T + 0.5);
    B.say(tl, q, '.sA .rahim .k-mouth', T + 0.7, 1.6);
    tl.to(q('.sA .rahim .k-arm.r'), { rotation: -100, duration: 0.35, ease: 'back.out(2)' }, T + 0.6);
    tl.to(q('.sA .rahim .k-arm.r'), { rotation: 0, duration: 0.35 }, T + 2.3);
    B.look(tl, q, '.sA .sara', 6, -3, T + 0.4);
    B.look(tl, q, '.sA .amir', -6, -2, T + 0.4);
    B.look(tl, q, '.sA .danial', -6, -2, T + 0.4);
    tl.to(q('.sA .sara .k-head'), { rotation: 7, duration: 0.4 }, T + 0.5);
    tl.to(q('.sA .amir .k-head'), { rotation: -7, duration: 0.4 }, T + 0.5);
    tl.to(q('.sA .danial .k-head'), { rotation: -7, duration: 0.4 }, T + 0.5);
    B.brows(tl, q, '.sA .sara', true, T + 0.5, 10);
    B.brows(tl, q, '.sA .amir', true, T + 0.5, 10);
    B.brows(tl, q, '.sA .danial', true, T + 0.6, 10);
    tl.to(q('.sA .amir, .sA .sara, .sA .danial'), { x: 18, duration: 0.14, yoyo: true, repeat: 9, ease: 'sine.inOut' }, T + 2.5);
    tl.to(q('.sA .kikoWrap'), { x: 130, y: -30, duration: 0.7, ease: 'power2.in' }, T + 3.2);
    tl.to(q('.sA .amir'), { x: 900, duration: 0.7, ease: 'power2.in' }, T + 3.3);
    tl.to(q('.sA .sara'), { x: 800, duration: 0.75, ease: 'power2.in' }, T + 3.25);
    tl.to(q('.sA .danial'), { x: 520, duration: 0.7, ease: 'power2.in' }, T + 3.4);
    B.walk(tl, q, '.sA .sara', T + 3.25, 0.6, 0.16);
    B.walk(tl, q, '.sA .amir', T + 3.3, 0.6, 0.16);

    /* ===== Shot B: naik buggy 244.2–247.2 ===== */
    tl.to(q('.sA'), { autoAlpha: 0, duration: 0.3, ease: 'power1.inOut' }, T + 3.95);
    tl.set(q('.sB'), { autoAlpha: 1 }, T + 4.2);
    tl.fromTo(q('.sB'), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1.0, duration: 0.45, ease: 'power2.out' }, T + 4.2);
    tl.fromTo(q('.sB .bugW'), { y: -40, scale: 0.9 }, { y: 0, scale: 0.95, duration: 0.45, ease: 'bounce.out' }, T + 4.3);
    tl.to(q('.sB .amir'), { rotation: -8, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 4.8);
    tl.to(q('.sB .danial'), { rotation: 8, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 4.9);
    tl.to(q('.sB .sara'), { rotation: -6, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 4.9);
    tl.to(q('.sB .kikoWrap'), { x: 60, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 4.4);
    tl.fromTo(q('.sB .bg-light'), { opacity: 0.3 }, { opacity: 1, duration: 0.15, yoyo: true, repeat: 11 }, T + 4.5);
    /* berlepas 246.0 */
    tl.to(q('.sB .bugW'), { x: 120, y: -14, duration: 0.35, ease: 'back.out(2)' }, T + 5.7);
    tl.to(q('.sB .bugW'), { x: 1500, duration: 1.05, ease: 'power2.in' }, T + 6.1);
    tl.to(q('.sB .bugW .bg-wheel'), { rotation: 900, duration: 1.4, ease: 'power1.in' }, T + 5.7);
    tl.to(q('.sB .kikoWrap'), { x: 1300, y: -40, duration: 1.1, ease: 'power2.in' }, T + 6.1);
    for (var p = 0; p < 3; p++) {
      tl.fromTo(q('.sB .p' + p), { opacity: 0.9, scale: 0.4, x: 0, y: 0 }, { opacity: 0, scale: 1.5, x: -240, y: -40, duration: 0.7, ease: 'power1.out' }, T + 5.9 + p * 0.14);
    }
    tl.to(q('.sB .cloud'), { x: 180, duration: 2.9, ease: 'none' }, T + 4.3);

    /* ===== Shot C: perjalanan 247.2–268.4 ===== */
    tl.to(q('.sB'), { autoAlpha: 0, duration: 0.3, ease: 'power1.inOut' }, T + 6.95);
    tl.set(q('.sC'), { autoAlpha: 1 }, T + 7.15);
    tl.fromTo(q('.sC'), { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1.0, duration: 0.45, ease: 'power2.out' }, T + 7.15);
    tl.fromTo(q('.sC .wC'), { x: 0 }, { x: -1980, duration: 21.2, ease: 'none' }, T + 7.2);
    tl.to(q('.sC .cloud'), { x: -140, duration: 21.2, ease: 'none' }, T + 7.2);
    /* buggy & basikal melantun, roda berputar */
    tl.to(q('.sC .bugW'), { y: -8, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 87, immediateRender: false }, T + 7.2);
    tl.to(q('.sC .saraBike'), { y: -7, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 95, immediateRender: false }, T + 7.2);
    tl.to(q('.sC .bugW .bg-wheel'), { rotation: 5200, duration: 21.2, ease: 'none' }, T + 7.2);
    tl.to(q('.sC .saraBike .bk-wheel'), { rotation: 5200, duration: 21.2, ease: 'none' }, T + 7.2);
    tl.to(q('.sC .saraBike .k-leg.l'), { rotation: 24, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 80, immediateRender: false }, T + 7.2);
    tl.to(q('.sC .saraBike .k-leg.r'), { rotation: -20, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 80, immediateRender: false }, T + 7.2);
    tl.to(q('.sC .trail'), { opacity: 0.9, duration: 0.25, yoyo: true, repeat: 41, ease: 'sine.inOut' }, T + 7.2);
    tl.fromTo(q('.sC .kikoWrap'), { y: -10 }, { y: 10, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 22 }, T + 7.2);
    B.kikoMood(tl, q, 'scan', T + 7.3);
    tl.to(q('.sC .kikoWrap'), { x: 70, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 13 }, T + 8.0);
    tl.to(q('.sC .bugW'), { rotation: -1.4, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 60 }, T + 7.4);
    tl.to(q('.sC .saraBike'), { rotation: 1.6, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: 12 }, T + 7.4);

    /* k09a Sara 250.0–252.9 */
    var t9a = T + 10.0;
    Dlg(tl, q, '.sC .saraBike .sara', t9a, 2.9, 2);
    tl.to(q('.sC .saraBike .sara .k-arm.r'), { rotation: -128, duration: 0.35, ease: 'back.out(2)' }, t9a + 0.1);
    tl.to(q('.sC .saraBike .sara .k-arm.r'), { rotation: -100, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 4 }, t9a + 0.8);
    B.look(tl, q, '.sC .saraBike .sara', 6, -2, t9a - 0.1);
    tl.to(q('.sC .saraBike .sara .k-head'), { rotation: 6, duration: 0.3 }, t9a - 0.1);
    tl.to(q('.sC .saraBike .sara .k-arm.r'), { rotation: 0, duration: 0.35 }, t9a + 2.9);
    tl.to(q('.sC .saraBike .sara .k-head'), { rotation: 0, duration: 0.3 }, t9a + 2.9);
    tl.to(q('.sC .kikoWrap'), { y: -34, rotation: 8, duration: 0.35, ease: 'back.out(2)' }, t9a + 0.4);

    /* k09b Amir 253.2–256.0 */
    var t9b = T + 13.2;
    B.look(tl, q, '.sC .amir', 6, -2, t9b - 0.15);
    tl.to(q('.sC .amir .k-head'), { rotation: 8, duration: 0.3, ease: 'back.out(2)' }, t9b - 0.15);
    B.say(tl, q, '.sC .amir .k-mouth', t9b, 2.6);
    tl.to(q('.sC .amir .k-arm.r'), { rotation: -118, duration: 0.35, ease: 'back.out(2)' }, t9b + 0.1);
    tl.to(q('.sC .amir .k-arm.r'), { rotation: -96, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t9b + 0.8);
    tl.to(q('.sC .amir .k-arm.r'), { rotation: 0, duration: 0.35 }, t9b + 2.6);
    tl.to(q('.sC .amir .k-head'), { rotation: 0, duration: 0.3 }, t9b + 2.7);
    B.brows(tl, q, '.sC .amir', true, t9b - 0.15, 10);
    tl.to(q('.sC .kikoWrap'), { y: -20, duration: 0.3, ease: 'sine.out' }, t9b + 0.2);
    tl.to(q('.sC .bugW'), { x: 40, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 24 }, t9b + 0.4);

    /* k09c Danial 256.6–260.0 */
    var t9c = T + 16.6;
    B.look(tl, q, '.sC .danial', -6, 2, t9c - 0.15);
    tl.to(q('.sC .danial .k-head'), { rotation: -8, duration: 0.3, ease: 'back.out(2)' }, t9c - 0.15);
    B.say(tl, q, '.sC .danial .k-mouth', t9c, 3.3);
    tl.to(q('.sC .danial .k-arm.r'), { rotation: -94, duration: 0.35, ease: 'back.out(2)' }, t9c + 0.3);
    tl.to(q('.sC .danial .k-arm.r'), { rotation: -76, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t9c + 1.0);
    B.sad(tl, q, '.sC .danial', true, t9c + 0.5);
    tl.to(q('.sC .danial .k-torso'), { rotation: -5, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 4 }, t9c + 0.4);
    /* air kelapa stall passing at 258–260: pasu kelapa di tepi jalan */
    tl.to(q('.sC .danial .k-arm.r'), { rotation: 0, duration: 0.35 }, t9c + 3.3);
    B.sad(tl, q, '.sC .danial', false, t9c + 3.5);
    tl.to(q('.sC .danial .k-head'), { rotation: 0, duration: 0.3 }, t9c + 3.6);
    tl.to(q('.sC .danial .k-torso'), { rotation: 0, duration: 0.3 }, t9c + 3.5);

    /* 259.2 penanda kelapa lalu; 261.2 duo */
    var t9d = T + 21.2;
    B.look(tl, q, '.sC .amir', 2, 1, t9d - 0.25);
    tl.to(q('.sC .amir .k-head'), { rotation: -5, duration: 0.3 }, t9d - 0.25);
    tl.to(q('.sC .danial .k-head'), { rotation: 5, duration: 0.3 }, t9d - 0.25);
    tl.to(q('.sC .amir .k-mouth, .sC .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.1 }, t9d - 0.05);
    /* kedua-dua buka mulut besar & geleng */
    Dlg(tl, q, '.sC .amir', t9d, 1.3, 1);
    B.say(tl, q, '.sC .danial', t9d, 1.3);
    tl.to(q('.sC .amir'), { x: 60, duration: 0.3, ease: 'back.out(2)' }, t9d + 0.3);
    tl.to(q('.sC .saraBike'), { x: 20, duration: 0.3, ease: 'sine.inOut' }, t9d + 0.3);
    tl.to(q('.sC .kikoWrap'), { y: -26, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 1 }, t9d + 0.3);
    /* selepas 263: Danial merajuk, S&A ketawa */
    tl.to(q('.sC .danial .k-head'), { rotation: 8, y: 6, duration: 0.4, ease: 'sine.inOut' }, T + 23.3);
    B.sad(tl, q, '.sC .danial', true, T + 23.4);
    tl.to(q('.sC .amir .k-head'), { rotation: 0, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 23.8);
    tl.to(q('.sC .saraBike'), { x: 0, duration: 0.4 }, T + 24.6);
    /* kamera sedikit condong bila hampir dusun */
    tl.to(q('.sC'), { scale: 1.04, duration: 3.5, ease: 'sine.in' }, T + 25.0);
    tl.to(q('.sC .wC'), { x: -2020, duration: 3.5, ease: 'power1.in' }, T + 25.0);
    tl.to(q('.sC .bugW'), { x: 0, duration: 0.3 }, T + 25.0);

    /* ===== Shot D: tiba di dusun 268.4–270 ===== */
    tl.to(q('.sC'), { autoAlpha: 0, duration: 0.35, ease: 'power1.inOut' }, T + 28.0);
    tl.set(q('.sD'), { autoAlpha: 1 }, T + 28.35);
    tl.fromTo(q('.sD'), { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1.0, duration: 0.5, ease: 'power2.out' }, T + 28.35);
    tl.fromTo(q('.sD .bugW'), { x: -180 }, { x: -40, duration: 1.1, ease: 'power2.out' }, T + 28.4);
    tl.to(q('.sD .bugW .bg-wheel'), { rotation: 360, duration: 1.1, ease: 'power2.out' }, T + 28.4);
    tl.to(q('.sD .rider'), { x: -100, duration: 1.1, ease: 'power2.out' }, T + 28.4);
    tl.to(q('.sD'), { scale: 1.04, duration: 1.6, ease: 'sine.in' }, T + 28.5);
  }

  function Dlg(tl, q, root, t, dur, n) {
    var sel = root + ' .k-mouth';
    B.say(tl, q, sel, t, dur);
    if (n >= 2) {
      tl.to(q(root + ' .k-torso'), { rotation: -5, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 4 }, t + 0.1);
    }
  }

  window.__scenes.push({ html: html, anim: anim });
})();
