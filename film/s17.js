/* Babak 17 — Perlumbaan Melawan Masa (08:00–08:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* ---------- buggy dengan tiga penumpang ---------- */
  function cabBuggy() {
    var cab =
      B.kid('danial', 'left:15px;top:-276px;transform:scale(.48);') +
      B.kid('sara', 'left:75px;top:-280px;transform:scale(.48);') +
      B.kid('amir', 'left:135px;top:-276px;transform:scale(.48);');
    return B.buggy('left:0;top:0;').replace('<div class="bg-wheel l">', cab + '<div class="bg-wheel l">');
  }

  /* ---------- tiang lampu ---------- */
  function pole(x, t) {
    return '<div class="abs" style="left:' + x + 'px;top:' + t + 'px;width:18px;height:440px;border-radius:8px;background:linear-gradient(90deg,#8a94a8,#4a5468);z-index:4;"></div>' +
      '<div class="abs" style="left:' + (x - 46) + 'px;top:' + (t + 8) + 'px;width:110px;height:14px;border-radius:7px;background:linear-gradient(180deg,#8a94a8,#4a5468);z-index:4;"></div>' +
      '<div class="abs lamp" style="left:' + (x - 84) + 'px;top:' + (t - 8) + 'px;width:38px;height:38px;border-radius:50%;background:radial-gradient(circle at 40% 34%,#fffbe0,#ffe27a 55%,#ffb03a 100%);box-shadow:0 0 26px 10px rgba(255,220,120,.55);z-index:5;"></div>' +
      '<div class="abs" style="left:' + (x - 86) + 'px;top:' + (t + 24) + 'px;width:42px;height:18px;border-radius:0 0 12px 12px;background:#4a5468;z-index:5;"></div>';
  }

  function strip(o) {
    var h = '';
    h += '<div class="abs" style="left:' + o + 'px;top:820px;width:1920px;height:280px;background:linear-gradient(180deg,#7dc65a 0%,#4a9638 60%,#357a2e 100%);"></div>';
    h += '<div class="abs" style="left:' + o + 'px;top:872px;width:1920px;height:140px;background:linear-gradient(180deg,#c8ae86 0%,#a5875c 100%);box-shadow:inset 0 12px 0 rgba(255,255,255,.16);"></div>';
    h += '<div class="abs" style="left:' + (o + 40) + 'px;top:938px;width:1840px;height:12px;border-radius:6px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.6) 0 90px,rgba(255,255,255,0) 90px 180px);"></div>';
    h += B.house(o + 40, 470, .72, 0) + B.house(o + 620, 500, .62, 1) + B.house(o + 1250, 450, .78, 2);
    h += B.tree(o + 380, 560, .85, false) + B.tree(o + 980, 540, .92, true) + B.tree(o + 1680, 560, .8, false);
    h += pole(o + 230, 420) + pole(o + 1140, 430) + pole(o + 1710, 420);
    return h;
  }

  var world =
    '<div class="raceWorld" style="position:absolute;left:0;top:0;width:3840px;height:1080px;z-index:3;">' +
      strip(0) + strip(1920) +
    '</div>';

  /* kilau elektrik */
  function sparks(cls, l, t) {
    return '<div class="abs spark cyan ' + cls + '0" style="left:' + l + 'px;top:' + t + 'px;width:26px;height:26px;opacity:0;z-index:14;"></div>' +
      '<div class="abs spark cyan ' + cls + '1" style="left:' + (l + 40) + 'px;top:' + (t - 26) + 'px;width:18px;height:18px;opacity:0;z-index:14;"></div>' +
      '<div class="abs spark ' + cls + '2" style="left:' + (l - 34) + 'px;top:' + (t + 24) + 'px;width:20px;height:20px;opacity:0;z-index:14;"></div>';
  }

  var streaks = '';
  var sst = [[430, 640, 240], [380, 720, 320], [460, 800, 280], [400, 880, 220], [860, 670, 260], [300, 760, 300]];
  for (var i = 0; i < sst.length; i++) {
    streaks += '<div class="streak rsl rsl' + i + '" style="left:' + sst[i][0] + 'px;top:' + sst[i][1] + 'px;width:' + sst[i][2] + 'px;height:10px;z-index:9;"></div>';
  }

  /* ---------- Shot A: perlumbaan sisi ---------- */
  var rahimInner =
    '<div class="abs" style="left:0;top:0;width:100%;height:100%;background:radial-gradient(ellipse at 50% 30%,rgba(80,180,255,.32),rgba(8,24,60,0) 70%);"></div>' +
    '<div class="abs" style="left:150px;top:30px;width:200px;height:240px;border-radius:50%;background:radial-gradient(ellipse,rgba(120,235,255,.3),rgba(120,235,255,0) 68%);"></div>' +
    B.kid('rahim', 'left:146px;top:36px;transform:scale(.82);') +
    '<div class="abs hlabel" style="left:0;top:262px;width:100%;height:44px;font-size:30px;color:#9fe8ff;letter-spacing:3px;text-shadow:0 2px 0 rgba(0,0,0,.4);">TOK RAHIM • SALURAN 7</div>' +
    '<div class="abs holoScan" style="left:0;top:0;width:100%;height:12px;background:linear-gradient(180deg,rgba(140,240,255,0),rgba(140,240,255,.45),rgba(140,240,255,0));"></div>' +
    '<div class="abs" style="left:24px;top:20px;width:16px;height:16px;border-radius:50%;background:#ff5a5a;box-shadow:0 0 12px #ff5a5a;"></div>' +
    '<div class="abs" style="left:398px;top:20px;width:40px;height:16px;border-radius:4px;background:repeating-linear-gradient(90deg,#7dffd8 0 6px,rgba(0,0,0,0) 6px 10px);"></div>';

  var htmlA =
  '<div class="shot sA">' +
    '<div class="wA" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:50% 50%;">' +
      B.sky('day') +
      world +
      '<div class="abs rDust" style="left:420px;top:880px;width:190px;height:80px;border-radius:50%;background:radial-gradient(ellipse,rgba(220,210,190,.7),rgba(220,210,190,0) 70%);opacity:0;z-index:8;"></div>' +
      '<div class="buggyA" style="position:absolute;left:560px;top:610px;width:560px;height:320px;transform-origin:50% 100%;z-index:10;">' + cabBuggy() + '</div>' +
      streaks +
      '<div class="abs boost" style="left:430px;top:760px;width:180px;height:64px;border-radius:50%;background:radial-gradient(ellipse at 80% 50%,rgba(255,240,160,.95),rgba(255,140,60,.7) 45%,rgba(255,140,60,0) 75%);opacity:0;z-index:9;"></div>' +
      sparks('spA', 1120, 430) + sparks('spB', 250, 470) + sparks('spC', 1620, 390) +
      '<div class="abs zapS" style="left:820px;top:380px;width:560px;height:12px;border-radius:6px;background:linear-gradient(90deg,rgba(140,240,255,0),#ffffff,#8ff3ff,rgba(140,240,255,0));box-shadow:0 0 22px rgba(120,235,255,.9);transform:rotate(-8deg);opacity:0;z-index:13;"></div>' +
      '<div class="abs rFlick" style="left:0;top:0;width:1920px;height:1080px;background:#8fdcff;opacity:0;z-index:15;mix-blend-mode:normal;"></div>' +
      /* HUD */
      '<div class="abs rHud" style="left:40px;top:32px;width:466px;height:74px;border-radius:16px;background:linear-gradient(180deg,rgba(30,10,14,.85),rgba(14,6,10,.9));box-shadow:0 0 0 3px rgba(255,90,80,.75),0 0 22px rgba(255,70,60,.4);z-index:18;">' +
        '<div class="abs hudDot" style="left:22px;top:28px;width:20px;height:20px;border-radius:50%;background:#ff4a3a;box-shadow:0 0 12px #ff4a3a;"></div>' +
        '<div class="abs hlabel" style="left:56px;top:14px;width:394px;height:46px;justify-content:flex-start;font-size:28px;color:#ffd06a;letter-spacing:1px;text-shadow:0 2px 0 rgba(0,0,0,.4);">SISTEM TENAGA • KRITIKAL</div>' +
      '</div>' +
      /* panggilan holo Tok Rahim */
      B.holoPanel('rahimHolo', 'left:1230px;top:52px;width:470px;height:316px;transform-origin:50% 50%;z-index:19;', rahimInner) +
    '</div>' +
  '</div>';

  /* ---------- Shot B: tiba di pekarangan bengkel ---------- */
  var shed =
    '<div class="shedW" style="position:absolute;left:1340px;top:340px;width:600px;height:640px;z-index:4;">' +
      '<div class="abs" style="left:20px;top:200px;width:560px;height:400px;border-radius:8px;background:linear-gradient(180deg,#f0d9b4,#d2b48a);box-shadow:inset -14px -14px 0 rgba(80,50,20,.16);"></div>' +
      '<div class="abs" style="left:0;top:96px;width:600px;height:150px;border-radius:30px 30px 10px 10px;background:repeating-linear-gradient(90deg,#b0472e 0 34px,#983a24 34px 40px);box-shadow:inset 0 12px 0 rgba(255,255,255,.16),0 12px 0 rgba(0,0,0,.22);"></div>' +
      '<div class="abs" style="left:250px;top:248px;width:180px;height:352px;border-radius:8px;background:linear-gradient(180deg,#7a5836,#5a3e24);box-shadow:inset 0 0 0 8px #8f6a42,inset 0 30px 0 rgba(0,0,0,.12);"></div>' +
      '<div class="abs" style="left:286px;top:420px;width:16px;height:46px;border-radius:8px;background:#ffcf4a;box-shadow:0 0 0 4px #8a6a3a;"></div>' +
      '<div class="abs doorGlow" style="left:238px;top:238px;width:204px;height:364px;border-radius:12px;background:radial-gradient(ellipse at 50% 60%,rgba(140,240,255,.85),rgba(140,240,255,0) 72%);opacity:0;"></div>' +
      '<div class="abs" style="left:60px;top:270px;width:140px;height:120px;border-radius:10px;background:linear-gradient(180deg,#bfe7ff,#e8f7ff);box-shadow:inset 0 0 0 10px #8a6a42;"></div>' +
      '<div class="abs" style="left:66px;top:276px;width:128px;height:108px;background:linear-gradient(180deg,rgba(140,220,255,.5),rgba(140,220,255,0));"></div>' +
      '<div class="abs" style="left:126px;top:270px;width:8px;height:120px;background:#8a6a42;"></div>' +
      '<div class="abs" style="left:60px;top:326px;width:140px;height:8px;background:#8a6a42;"></div>' +
      '<div class="abs sSign" style="left:110px;top:14px;width:380px;height:66px;border-radius:12px;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,#3a4f8a,#1e2c56);box-shadow:0 0 0 4px #6f84b4,0 8px 0 rgba(0,0,0,.25);font-size:29px;font-weight:800;letter-spacing:2px;color:#ffe9a8;text-shadow:0 3px 0 rgba(0,0,0,.4);white-space:nowrap;">BENGKEL TOK RAHIM</div>' +
      '<div class="abs sLamp" style="left:280px;top:220px;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 40% 34%,#fffbe0,#ffe27a 55%,#ffb03a 100%);box-shadow:0 0 26px 10px rgba(255,220,120,.55);"></div>' +
    '</div>';

  var htmlB =
  '<div class="shot sB">' +
    '<div class="wB" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:50% 50%;">' +
      B.sky('morning') +
      '<div class="abs" style="left:0;top:800px;width:1920px;height:280px;background:linear-gradient(180deg,#8fd05a 0%,#5aa83e 50%,#3f8a32 100%);box-shadow:inset 0 14px 0 rgba(255,255,240,.2);"></div>' +
      B.house(40, 400, .76, 0) + B.house(360, 448, .6, 2) + B.tree(250, 470, .9, false) + B.tree(1090, 500, .78, true) +
      '<div class="abs" style="left:0;top:884px;width:1920px;height:140px;background:linear-gradient(180deg,#c8ae86 0%,#a5875c 100%);box-shadow:inset 0 12px 0 rgba(255,255,255,.16);"></div>' +
      '<div class="abs" style="left:20px;top:948px;width:1880px;height:12px;border-radius:6px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.55) 0 90px,rgba(255,255,255,0) 90px 180px);"></div>' +
      shed +
      /* tiang lampu jalan */
      '<div class="abs" style="left:1040px;top:330px;width:18px;height:560px;border-radius:8px;background:linear-gradient(90deg,#8a94a8,#4a5468);z-index:5;"></div>' +
      '<div class="abs" style="left:960px;top:336px;width:130px;height:14px;border-radius:7px;background:linear-gradient(180deg,#8a94a8,#4a5468);z-index:5;"></div>' +
      '<div class="abs sLamp2" style="left:922px;top:340px;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 40% 34%,#fffbe0,#ffe27a 55%,#ffb03a 100%);box-shadow:0 0 26px 10px rgba(255,220,120,.55);z-index:6;"></div>' +
      /* kesan tayar */
      '<div class="abs skid skid0" style="left:820px;top:916px;width:330px;height:12px;border-radius:6px;background:#3a3026;opacity:0;z-index:7;"></div>' +
      '<div class="abs skid skid1" style="left:880px;top:936px;width:260px;height:10px;border-radius:5px;background:#3a3026;opacity:0;z-index:7;"></div>' +
      /* habuk & percikan */
      '<div class="abs skDust skD0" style="left:760px;top:880px;width:180px;height:80px;border-radius:50%;background:radial-gradient(ellipse,rgba(220,205,180,.75),rgba(220,205,180,0) 70%);opacity:0;z-index:9;"></div>' +
      '<div class="abs skDust skD1" style="left:900px;top:850px;width:150px;height:70px;border-radius:50%;background:radial-gradient(ellipse,rgba(220,205,180,.65),rgba(220,205,180,0) 70%);opacity:0;z-index:9;"></div>' +
      sparks('spB1', 1000, 470) +
      '<div class="abs zapS2" style="left:900px;top:400px;width:300px;height:10px;border-radius:5px;background:linear-gradient(90deg,rgba(140,240,255,0),#ffffff,#8ff3ff,rgba(140,240,255,0));box-shadow:0 0 18px rgba(120,235,255,.9);transform:rotate(6deg);opacity:0;z-index:14;"></div>' +
      /* buggy */
      '<div class="buggyB" style="position:absolute;left:560px;top:610px;width:560px;height:320px;transform-origin:50% 100%;z-index:11;">' + cabBuggy() + '</div>' +
      /* kanak-kanak melompat keluar */
      '<div class="jAmirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:14;">' + B.kid('amir', 'left:470px;top:644px;transform:scale(.92);') + '</div>' +
      '<div class="jSaraW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:14;">' + B.kid('sara', 'left:620px;top:650px;transform:scale(.92);') + '</div>' +
      '<div class="jDanW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:14;">' + B.kid('danial', 'left:770px;top:662px;transform:scale(.9);') + '</div>' +
      '<div class="abs rFlick2" style="left:0;top:0;width:1920px;height:1080px;background:#8fdcff;opacity:0;z-index:15;"></div>' +
    '</div>' +
  '</div>';

  var html = '<div class="cam">' + htmlA + htmlB + '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    tl.set(q('.sB'), { autoAlpha: 0 }, T);
    tl.set(q('.sA'), { autoAlpha: 1 }, T);

    /* ================= Shot A (480–495) ================= */
    tl.fromTo(q('.raceWorld'), { x: 0 }, { x: -1920, duration: 15.0, ease: 'none' }, T);
    tl.to(q('.sA .sky .c1'), { x: 60, duration: 15, ease: 'none' }, T);
    tl.to(q('.sA .sky .c2'), { x: -50, duration: 15, ease: 'none' }, T);

    /* buggy bergegar & roda berputar */
    tl.to(q('.buggyA'), { y: -7, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 46, immediateRender: false }, T);
    tl.to(q('.buggyA .bg-wheel'), { rotation: 3200, duration: 15.0, ease: 'none' }, T);
    for (var r = 0; r < sst.length; r++) {
      tl.fromTo(q('.sA .rsl' + r), { x: 120, opacity: 0.95 }, { x: -520, opacity: 0, duration: 0.55, ease: 'none', repeat: 21, immediateRender: false }, T + 0.2 + r * 0.09);
    }
    tl.fromTo(q('.rDust'), { x: 40, opacity: 0.85 }, { x: -330, opacity: 0, duration: 0.65, ease: 'sine.out', repeat: 20, immediateRender: false }, T + 0.3);
    tl.fromTo(q('.buggyA'), { x: 0 }, { x: 30, duration: 5.0, ease: 'sine.inOut' }, T);
    tl.to(q('.buggyA'), { x: 150, y: -6, duration: 2.6, ease: 'sine.inOut' }, T + 10.6);
    tl.to(q('.sA .wA'), { x: -16, duration: 2.6, ease: 'sine.inOut' }, T + 10.6);

    /* HUD berdenyut */
    tl.to(q('.hudDot'), { opacity: 0.25, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 31, immediateRender: false }, T + 0.2);
    tl.to(q('.rHud'), { x: 6, duration: 0.06, yoyo: true, repeat: 5 }, T + 5.2);

    /* lampu berkelip & kilat elektrik */
    var zt = [2.2, 4.2, 8.2, 9.2, 14.2];
    for (var z = 0; z < zt.length; z++) {
      var tz = T + zt[z];
      tl.to(q('.raceWorld .lamp'), { opacity: 0.2, duration: 0.08, ease: 'none' }, tz);
      tl.to(q('.raceWorld .lamp'), { opacity: 1, duration: 0.08, ease: 'none' }, tz + 0.14);
      tl.to(q('.raceWorld .lamp'), { opacity: 0.3, duration: 0.08, ease: 'none' }, tz + 0.3);
      tl.to(q('.raceWorld .lamp'), { opacity: 1, duration: 0.12, ease: 'none' }, tz + 0.46);
      tl.to(q('.zapS'), { opacity: 1, duration: 0.06, ease: 'none' }, tz);
      tl.to(q('.zapS'), { opacity: 0, duration: 0.16, ease: 'none' }, tz + 0.1);
      tl.to(q('.sA .spark'), { opacity: 1, scale: 1.4, duration: 0.12, ease: 'sine.out' }, tz);
      tl.to(q('.sA .spark'), { opacity: 0, scale: 0.4, duration: 0.3, ease: 'sine.in' }, tz + 0.16);
    }
    tl.to(q('.rFlick'), { opacity: 0.22, duration: 0.07, ease: 'none', yoyo: true, repeat: 1 }, T + 3.15);
    tl.to(q('.rFlick'), { opacity: 0.18, duration: 0.07, ease: 'none', yoyo: true, repeat: 1 }, T + 9.15);
    tl.to(q('.rFlick'), { opacity: 0.2, duration: 0.07, ease: 'none', yoyo: true, repeat: 1 }, T + 14.15);
    tl.to(q('.buggyA'), { rotation: 3, duration: 0.1, ease: 'sine.out' }, T + 2.2);
    tl.to(q('.buggyA'), { rotation: -1.4, duration: 0.25 }, T + 2.35);
    tl.to(q('.buggyA .sara'), { y: -16, duration: 0.16, ease: 'sine.out' }, T + 2.2);
    tl.to(q('.buggyA .sara'), { y: 0, duration: 0.2, ease: 'sine.in' }, T + 2.38);

    /* 485.2 tick: penumpang cemas */
    tl.to(q('.buggyA .amir .k-head'), { rotation: -6, duration: 0.3 }, T + 4.9);
    B.brows(tl, q, '.buggyA .amir', true, T + 4.9, 8);
    tl.to(q('.buggyA .amir .k-mouth'), { scaleY: 1.5, scaleX: 0.88, duration: 0.2, ease: 'back.out(2)' }, T + 5.05);
    /* 490.2 pop: Danial memegang topi/roller-coaster */
    tl.to(q('.buggyA .danial .k-arm.l, .buggyA .danial .k-arm.r'), { rotation: -138, duration: 0.3, ease: 'back.out(2)' }, T + 10.0);
    tl.to(q('.buggyA .danial .k-mouth'), { scaleY: 1.6, scaleX: 0.86, duration: 0.2, ease: 'back.out(2)' }, T + 10.15);
    tl.to(q('.buggyA .k-arm'), { rotation: -138, duration: 0.25, ease: 'back.out(2)' }, T + 10.1);

    /* panggilan holo Tok Rahim 486.2–491 */
    tl.set(q('.rahimHolo'), { autoAlpha: 0, scale: 0.75 }, T);
    tl.set(q('.holoScan'), { y: 0, opacity: 0.7 }, T);
    tl.to(q('.rahimHolo'), { autoAlpha: 1, scale: 1, duration: 0.35, ease: 'back.out(2)' }, T + 6.1);
    tl.to(q('.rahimHolo'), { x: 5, duration: 0.05, yoyo: true, repeat: 9, ease: 'none' }, T + 6.5);
    tl.to(q('.rahimHolo'), { opacity: 0.72, duration: 0.08, yoyo: true, repeat: 13, ease: 'none' }, T + 6.55);
    tl.to(q('.holoScan'), { y: 300, duration: 1.5, ease: 'none', repeat: 2 }, T + 6.2);
    tl.to(q('.rahimHolo .rahim .k-arm.r'), { rotation: -112, duration: 0.35, ease: 'back.out(2)' }, T + 6.55);
    tl.to(q('.rahimHolo .rahim .k-arm.r'), { rotation: -86, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 7.3);
    B.say(tl, q, '.rahimHolo .rahim .k-mouth', T + 6.6, 3.85);
    tl.to(q('.rahimHolo .rahim .k-head'), { rotation: 4, duration: 0.35 }, T + 6.6);
    /* penumpang mendengar */
    tl.to(q('.buggyA .sara .k-head'), { rotation: 5, duration: 0.35 }, T + 6.6);
    B.brows(tl, q, '.buggyA .sara', true, T + 6.6, 8);
    tl.to(q('.rahimHolo'), { autoAlpha: 0, scale: 0.9, duration: 0.3, ease: 'power1.in' }, T + 10.55);

    /* k17b Sara 492.0–494.89 */
    tl.to(q('.buggyA .sara .k-head'), { rotation: -4, duration: 0.3, ease: 'back.out(2)' }, T + 11.8);
    B.say(tl, q, '.buggyA .sara .k-mouth', T + 12.0, 2.85);
    tl.to(q('.buggyA .sara .k-arm.r'), { rotation: -118, duration: 0.35, ease: 'back.out(2)' }, T + 12.05);
    tl.to(q('.buggyA .sara .k-arm.r'), { rotation: -98, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 12.5);
    tl.to(q('.buggyA .sara .k-mouth'), { scaleY: 1.3, scaleX: 1, duration: 0.3 }, T + 14.6);
    tl.to(q('.boost'), { opacity: 1, duration: 0.2 }, T + 12.1);
    tl.to(q('.boost'), { scaleX: 1.4, opacity: 0.65, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 12.3);
    tl.to(q('.sA .wA'), { scale: 1.03, x: -46, duration: 1.0, ease: 'sine.out' }, T + 12.1);

    /* peralihan ke Shot B */
    tl.to(q('.sA'), { autoAlpha: 0, duration: 0.35, ease: 'power1.in' }, T + 14.65);
    tl.set(q('.sB'), { autoAlpha: 1 }, T + 15.0);
    tl.fromTo(q('.sB'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, T + 15.0);

    /* ================= Shot B (495–510) ================= */
    tl.set(q('.sB .skid'), { opacity: 0 }, T);
    tl.set(q('.sB .skDust'), { opacity: 0 }, T);
    tl.set(q('.sB .spark'), { opacity: 0 }, T);
    tl.set(q('.zapS2'), { opacity: 0 }, T);
    tl.set(q('.doorGlow'), { opacity: 0 }, T);
    tl.set(q('.jAmirW'), { autoAlpha: 0, x: -70, y: 0 }, T);
    tl.set(q('.jSaraW'), { autoAlpha: 0, x: -60, y: 0 }, T);
    tl.set(q('.jDanW'), { autoAlpha: 0, x: -50, y: 0 }, T);

    tl.fromTo(q('.sB .wB'), { scale: 1.05, x: 26 }, { scale: 1.03, x: -50, duration: 8.4, ease: 'sine.inOut' }, T + 15.0);
    tl.to(q('.sB .wB'), { scale: 1.06, x: -150, duration: 5.6, ease: 'sine.inOut' }, T + 23.6);

    /* buggy masuk & memecut ke hadapan */
    tl.set(q('.buggyB'), { x: -1040 }, T + 15.0);
    tl.to(q('.buggyB'), { x: 0, duration: 7.3, ease: 'power2.out' }, T + 15.3);
    tl.to(q('.buggyB .bg-wheel'), { rotation: 1900, duration: 7.4, ease: 'power2.out' }, T + 15.3);
    tl.to(q('.buggyB'), { y: -8, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 20, immediateRender: false }, T + 15.3);
    tl.to(q('.buggyB'), { y: -64, duration: 0.4, ease: 'power2.out' }, T + 18.1);
    tl.to(q('.buggyB'), { y: 0, duration: 0.42, ease: 'power2.in' }, T + 18.5);
    tl.to(q('.buggyB'), { rotation: -3, duration: 0.18, ease: 'sine.out' }, T + 18.1);
    tl.to(q('.buggyB'), { rotation: 0, duration: 0.25, ease: 'sine.inOut' }, T + 18.4);
    tl.to(q('.buggyB'), { y: -6, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 18, immediateRender: false }, T + 19.0);

    /* k17c Danial 496.6–501.22 */
    tl.to(q('.buggyB .danial .k-arm.l, .buggyB .danial .k-arm.r'), { rotation: -140, duration: 0.35, ease: 'back.out(2)' }, T + 16.35);
    tl.to(q('.buggyB .danial .k-arm.l'), { rotation: -112, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 12 }, T + 16.85);
    tl.to(q('.buggyB .danial .k-arm.r'), { rotation: -158, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 12 }, T + 16.95);
    tl.to(q('.buggyB .danial .k-torso'), { y: -6, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 14 }, T + 16.6);
    B.say(tl, q, '.buggyB .danial .k-mouth', T + 16.6, 4.55);
    tl.to(q('.buggyB .danial .k-head'), { rotation: -6, duration: 0.35, ease: 'back.out(2)' }, T + 16.55);
    tl.to(q('.buggyB .sara .k-head'), { rotation: 5, duration: 0.35 }, T + 17.0);
    tl.to(q('.buggyB .amir .k-mouth'), { scaleY: 1.5, scaleX: 0.88, duration: 0.2, ease: 'back.out(2)' }, T + 18.2);
    tl.to(q('.buggyB .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 19.4);
    B.brows(tl, q, '.buggyB .sara', true, T + 16.8, 9);
    tl.to(q('.buggyB .danial .k-arm.l, .buggyB .danial .k-arm.r'), { rotation: 0, duration: 0.35 }, T + 21.6);
    tl.to(q('.buggyB .danial .k-torso'), { y: 0, duration: 0.25 }, T + 21.6);

    /* lampu jalan berkelip: 496.2, 500.2, 505.2 */
    var zt2 = [16.2, 20.2, 25.2];
    for (var z2 = 0; z2 < zt2.length; z2++) {
      var tb = T + zt2[z2];
      tl.to(q('.sLamp2, .sLamp, .sSign'), { opacity: 0.25, duration: 0.07, ease: 'none' }, tb);
      tl.to(q('.sLamp2, .sLamp, .sSign'), { opacity: 1, duration: 0.09, ease: 'none' }, tb + 0.13);
      tl.to(q('.sLamp2, .sLamp, .sSign'), { opacity: 0.35, duration: 0.07, ease: 'none' }, tb + 0.28);
      tl.to(q('.sLamp2, .sLamp, .sSign'), { opacity: 1, duration: 0.12, ease: 'none' }, tb + 0.43);
      tl.to(q('.zapS2'), { opacity: 1, duration: 0.06, ease: 'none' }, tb);
      tl.to(q('.zapS2'), { opacity: 0, duration: 0.16, ease: 'none' }, tb + 0.09);
      tl.to(q('.sB .spark'), { opacity: 1, scale: 1.4, duration: 0.12, ease: 'sine.out' }, tb);
      tl.to(q('.sB .spark'), { opacity: 0, scale: 0.4, duration: 0.3, ease: 'sine.in' }, tb + 0.16);
      tl.to(q('.rFlick2'), { opacity: 0.18, duration: 0.07, ease: 'none', yoyo: true, repeat: 1 }, tb + 0.02);
    }

    /* 502.2–503.6 buggy membrek & berhenti */
    tl.to(q('.buggyB'), { x: 60, duration: 0.9, ease: 'power2.out' }, T + 22.4);
    tl.to(q('.buggyB'), { rotation: 6, duration: 0.3, ease: 'power2.out' }, T + 22.5);
    tl.to(q('.buggyB'), { rotation: 2.5, duration: 0.3, ease: 'sine.inOut' }, T + 22.9);
    tl.to(q('.buggyB'), { rotation: 0, duration: 0.35, ease: 'sine.out' }, T + 23.4);
    tl.to(q('.skid'), { opacity: 0.75, duration: 0.2 }, T + 22.55);
    tl.to(q('.skD0'), { opacity: 1, duration: 0.15 }, T + 22.5);
    tl.to(q('.skD0'), { opacity: 0, scale: 1.7, duration: 0.9, ease: 'sine.out' }, T + 22.75);
    tl.to(q('.skD1'), { opacity: 1, duration: 0.15 }, T + 22.7);
    tl.to(q('.skD1'), { opacity: 0, scale: 1.6, duration: 0.9, ease: 'sine.out' }, T + 22.95);
    tl.to(q('.buggyB'), { y: -5, duration: 0.12, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 23.1);
    /* penumpang terhuyung */
    tl.to(q('.buggyB .k-torso'), { x: 10, duration: 0.2, ease: 'sine.out' }, T + 22.55);
    tl.to(q('.buggyB .k-torso'), { x: 0, duration: 0.3, ease: 'sine.inOut' }, T + 22.85);
    tl.to(q('.buggyB .k-mouth'), { scaleY: 1.5, scaleX: 0.88, duration: 0.18, ease: 'back.out(2)' }, T + 22.6);

    /* 503.7–504.6 kanak-kanak melompat keluar */
    tl.to(q('.buggyB .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 23.2);
    var jl = [
      ['.jSaraW', '.jSaraW .sara', 23.75, 0.42],
      ['.jAmirW', '.jAmirW .amir', 23.9, 0.42],
      ['.jDanW', '.jDanW .danial', 24.05, 0.42]
    ];
    for (var j = 0; j < jl.length; j++) {
      var jt = T + jl[j][2];
      tl.set(jl[j][0], { autoAlpha: 1 }, jt);
      tl.to(jl[j][0], { x: 70, duration: 0.5, ease: 'sine.out' }, jt);
      tl.to(jl[j][0], { y: -140, duration: 0.2, ease: 'power2.out' }, jt);
      tl.to(jl[j][0], { y: 0, duration: 0.24, ease: 'power2.in' }, jt + 0.2);
      tl.to(jl[j][1] + ' .k-arm.l, ' + jl[j][1] + ' .k-arm.r', { rotation: -128, duration: 0.2, ease: 'back.out(2)' }, jt);
      tl.to(jl[j][1] + ' .k-arm.l, ' + jl[j][1] + ' .k-arm.r', { rotation: 0, duration: 0.25 }, jt + 0.42);
      tl.to(jl[j][1] + ' .k-torso', { y: 10, duration: 0.1, ease: 'power2.out' }, jt + 0.44);
      tl.to(jl[j][1] + ' .k-torso', { y: 0, duration: 0.16, ease: 'sine.out' }, jt + 0.54);
    }
    tl.to(q('.buggyB .kid'), { autoAlpha: 0, duration: 0.15 }, T + 24.0);
    tl.to(q('.jSaraW .sara .k-mouth, .jAmirW .amir .k-mouth, .jDanW .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.9, duration: 0.2, ease: 'back.out(2)' }, T + 24.5);
    tl.to(q('.jSaraW .sara .k-mouth, .jAmirW .amir .k-mouth, .jDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 25.3);

    /* 505.3 menoleh ke arah bengkel */
    B.look(tl, q, '.jSaraW .sara', 7, -2, T + 25.3, 0.3);
    B.look(tl, q, '.jAmirW .amir', 7, -2, T + 25.3, 0.3);
    B.look(tl, q, '.jDanW .danial', 7, -2, T + 25.3, 0.3);
    tl.to(q('.jSaraW .sara .k-head, .jAmirW .amir .k-head, .jDanW .danial .k-head'), { rotation: 6, duration: 0.35 }, T + 25.3);
    B.brows(tl, q, '.jSaraW .sara', true, T + 25.3, 9);
    B.brows(tl, q, '.jAmirW .amir', true, T + 25.3, 9);
    B.brows(tl, q, '.jDanW .danial', true, T + 25.3, 9);

    /* 505.7–507.2 berlari ke arah bengkel */
    var r2 = T + 25.7;
    tl.to(q('.jSaraW'), { x: 310, duration: 1.7, ease: 'power1.in' }, r2);
    tl.to(q('.jAmirW'), { x: 300, duration: 1.7, ease: 'power1.in' }, r2 + 0.05);
    tl.to(q('.jDanW'), { x: 290, duration: 1.7, ease: 'power1.in' }, r2 + 0.1);
    B.walk(tl, q, '.jSaraW .sara', r2, 1.6, 0.2);
    B.walk(tl, q, '.jAmirW .amir', r2 + 0.05, 1.6, 0.2);
    B.walk(tl, q, '.jDanW .danial', r2 + 0.1, 1.5, 0.2);
    tl.to(q('.jSaraW .sara .k-leg, .jSaraW .sara .k-arm, .jAmirW .amir .k-leg, .jAmirW .amir .k-arm, .jDanW .danial .k-leg, .jDanW .danial .k-arm'), { rotation: 0, duration: 0.2 }, T + 27.3);

    /* 507.4–509.0 lompatan besar ke depan bengkel */
    var lp = T + 27.35;
    tl.to(q('.jSaraW'), { x: 720, duration: 1.6, ease: 'sine.out' }, lp);
    tl.to(q('.jAmirW'), { x: 715, duration: 1.6, ease: 'sine.out' }, lp + 0.04);
    tl.to(q('.jDanW'), { x: 710, duration: 1.6, ease: 'sine.out' }, lp + 0.08);
    tl.to(q('.jSaraW'), { y: -150, duration: 0.72, ease: 'power2.out' }, lp);
    tl.to(q('.jSaraW'), { y: 0, duration: 0.86, ease: 'power2.in' }, lp + 0.74);
    tl.to(q('.jAmirW'), { y: -140, duration: 0.72, ease: 'power2.out' }, lp + 0.05);
    tl.to(q('.jAmirW'), { y: 0, duration: 0.84, ease: 'power2.in' }, lp + 0.79);
    tl.to(q('.jDanW'), { y: -130, duration: 0.72, ease: 'power2.out' }, lp + 0.1);
    tl.to(q('.jDanW'), { y: 0, duration: 0.82, ease: 'power2.in' }, lp + 0.84);
    tl.to(q('.jSaraW .sara .k-arm.l, .jSaraW .sara .k-arm.r, .jAmirW .amir .k-arm.l, .jAmirW .amir .k-arm.r, .jDanW .danial .k-arm.l, .jDanW .danial .k-arm.r'), { rotation: -142, duration: 0.3, ease: 'back.out(2)' }, lp + 0.1);
    tl.to(q('.jSaraW .sara .k-torso, .jAmirW .amir .k-torso, .jDanW .danial .k-torso'), { y: 9, duration: 0.1, ease: 'power2.out' }, lp + 1.62);
    tl.to(q('.jSaraW .sara .k-torso, .jAmirW .amir .k-torso, .jDanW .danial .k-torso'), { y: 0, duration: 0.16, ease: 'sine.out' }, lp + 1.72);
    tl.to(q('.jSaraW .sara .k-arm.l, .jSaraW .sara .k-arm.r, .jAmirW .amir .k-arm.l, .jAmirW .amir .k-arm.r, .jDanW .danial .k-arm.l, .jDanW .danial .k-arm.r'), { rotation: 0, duration: 0.3 }, lp + 1.65);

    /* 509.3–510 meluru masuk ke bengkel */
    tl.to(q('.doorGlow'), { opacity: 0.9, duration: 0.35 }, T + 29.35);
    tl.to(q('.jSaraW'), { x: 860, duration: 0.55, ease: 'power2.in' }, T + 29.4);
    tl.to(q('.jAmirW'), { x: 855, duration: 0.55, ease: 'power2.in' }, T + 29.42);
    tl.to(q('.jDanW'), { x: 860, duration: 0.55, ease: 'power2.in' }, T + 29.44);
    tl.to(q('.jSaraW, .jAmirW, .jDanW'), { autoAlpha: 0, duration: 0.25 }, T + 29.6);
    tl.to(q('.sSign'), { scale: 1.06, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 29.1);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
