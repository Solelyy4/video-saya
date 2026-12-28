/* Scene 10 — Dunia Dalam Jam (180–200s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function gearX(left, top, size, teeth, c1, c2, hole) {
    var out = '', tw = Math.round(size * 0.15), th = Math.round(size * 0.16);
    for (var i = 0; i < teeth; i++) {
      out += '<div style="left:' + Math.round(size / 2 - tw / 2) + 'px;top:' + (-Math.round(th * 0.35)) + 'px;width:' + tw + 'px;height:' + th + 'px;border-radius:' + Math.round(tw * 0.28) + 'px;' +
        'transform-origin:50% ' + Math.round(size / 2 + th * 0.35) + 'px;transform:rotate(' + (i * 360 / teeth).toFixed(2) + 'deg);' +
        'background:linear-gradient(180deg,' + c1 + ' 0%,' + c2 + ' 100%);box-shadow:inset 3px 3px 0 rgba(255,255,255,.28)"></div>';
    }
    out += '<div style="left:0;top:0;width:' + size + 'px;height:' + size + 'px;border-radius:50%;background:radial-gradient(circle at 36% 28%,' + c1 + ' 0%,' + c2 + ' 68%,rgba(40,18,4,.95) 100%);' +
      'box-shadow:inset 0 0 0 ' + Math.round(size * 0.07) + 'px rgba(255,235,170,.22),inset 0 12px 0 rgba(255,255,255,.2),inset -14px -16px 0 rgba(40,15,0,.25),0 12px 0 rgba(0,0,0,.3)"></div>' +
      '<div style="left:' + Math.round(size * 0.24) + 'px;top:' + Math.round(size * 0.24) + 'px;width:' + Math.round(size * 0.52) + 'px;height:' + Math.round(size * 0.52) + 'px;border-radius:50%;' +
        'background:radial-gradient(circle at 40% 34%,' + hole + ' 0%,rgba(26,12,4,.9) 72%);box-shadow:inset 0 0 0 5px rgba(255,230,160,.28)"></div>' +
      '<div style="left:' + Math.round(size * 0.455) + 'px;top:' + Math.round(size * 0.455) + 'px;width:' + Math.round(size * 0.09) + 'px;height:' + Math.round(size * 0.09) + 'px;border-radius:50%;background:' + c1 + ';box-shadow:0 0 10px rgba(255,230,160,.6)"></div>';
    return '<div class="gearwrap g' + left + '" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + size + 'px;height:' + size + 'px">' + out + '</div>';
  }

  /* tanda jam */
  var ticks = '';
  for (var i = 0; i < 12; i++) {
    var R = 492, L = 64;
    ticks += '<div style="position:absolute;left:-10px;top:' + (-(R + L)) + 'px;width:20px;height:' + L + 'px;border-radius:8px;background:linear-gradient(180deg,#5a3414,#2a1406);transform-origin:50% ' + (R + L) + 'px;transform:rotate(' + (i * 30) + 'deg)"></div>';
  }
  for (var j = 0; j < 60; j++) {
    if (j % 5 === 0) { continue; }
    var R2 = 512, L2 = 28;
    ticks += '<div style="position:absolute;left:-4px;top:' + (-(R2 + L2)) + 'px;width:8px;height:' + L2 + 'px;border-radius:4px;background:rgba(90,52,20,.6);transform-origin:50% ' + (R2 + L2) + 'px;transform:rotate(' + (j * 6) + 'deg)"></div>';
  }

  /* jalur pasir (corak berulang setiap 150px, 26 jalur sepanjang 3900px) */
  var sand = '', rs = B.rng(1010);
  for (var k = 0; k < 26; k++) {
    sand += '<div class="sandline" style="position:absolute;left:' + (k * 150) + 'px;top:' + (30 + Math.floor(rs() * 120)) + 'px;width:' + (120 + Math.floor(rs() * 150)) + 'px;height:' + (6 + Math.floor(rs() * 8)) + 'px;border-radius:8px;background:linear-gradient(90deg,rgba(255,250,210,0),rgba(255,250,210,.8),rgba(255,250,210,0))"></div>';
  }

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(circle at 50% 42%,#7a4a1a 0%,#3e220c 48%,#1c0e06 100%)"></div>' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 50% 46%,rgba(255,210,120,.35) 0%,rgba(255,190,90,.1) 45%,rgba(255,180,80,0) 70%)"></div>' +

    /* muka jam gergasi */
    '<div class="clockface" style="position:absolute;left:360px;top:-140px;width:1200px;height:1200px;border-radius:50%;' +
      'background:radial-gradient(circle at 50% 44%,#fff3d4 0%,#ffe2a8 38%,#f0c074 62%,#c08a3e 82%,#7a4a1c 100%);' +
      'box-shadow:inset 0 0 0 30px #b87a30,inset 0 0 0 44px #6a3e16,inset 0 0 0 54px #d9a04a,inset 0 24px 0 44px rgba(255,255,255,.25),0 0 90px rgba(255,200,110,.40),0 30px 0 rgba(0,0,0,.35)">' +
      '<div class="abs" style="left:50%;top:50%;width:0;height:0">' + ticks + '</div>' +
      '<div class="handwrap" style="position:absolute;left:50%;top:50%;width:0;height:0">' +
        '<div class="hhour" style="position:absolute;left:-13px;top:-290px;width:26px;height:310px;border-radius:14px 14px 10px 10px;transform-origin:50% 94%;transform:rotate(-52deg);background:linear-gradient(180deg,#2a1608 0%,#5a3616 60%,#8a5a26 100%);box-shadow:4px 4px 0 rgba(60,30,0,.25)">' +
          '<div style="position:absolute;left:-10px;top:-18px;width:46px;height:70px;border-radius:50% 50% 30% 30%;background:linear-gradient(180deg,#ffe27a,#c98a2a)"></div></div>' +
        '<div class="hmin" style="position:absolute;left:-10px;top:-410px;width:20px;height:430px;border-radius:12px 12px 10px 10px;transform-origin:50% 95.5%;transform:rotate(24deg);background:linear-gradient(180deg,#1a0e08 0%,#3e2612 60%,#6a4420 100%);box-shadow:4px 4px 0 rgba(60,30,0,.25)">' +
          '<div style="position:absolute;left:-9px;top:-16px;width:38px;height:64px;border-radius:50% 50% 30% 30%;background:linear-gradient(180deg,#ffd27a,#b8782a)"></div></div>' +
        '<div class="hsec" style="position:absolute;left:-5px;top:-470px;width:10px;height:492px;border-radius:6px;transform-origin:50% 95.5%;transform:rotate(160deg);background:linear-gradient(180deg,#e23a3a 0%,#a01818 100%);box-shadow:0 0 14px rgba(255,90,90,.6)"></div>' +
        '<div style="position:absolute;left:-34px;top:-34px;width:68px;height:68px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff3c0 0%,#ffc95a 45%,#a8681e 100%);box-shadow:0 0 22px rgba(255,220,130,.8),0 6px 0 rgba(60,30,0,.4)"></div>' +
      '</div>' +
      '<div class="abs" style="left:52%;top:76%;width:140px;height:190px;border-radius:70px 70px 10px 10px;background:linear-gradient(180deg,#7fe6ff 0%,#4a8af0 46%,#5a2ad0 100%);box-shadow:inset 0 0 0 10px #d9a04a,0 0 34px rgba(130,210,255,.7)">' +
        '<div style="position:absolute;left:24px;top:26px;width:92px;height:152px;border-radius:46px 46px 4px 4px;background:radial-gradient(circle at 50% 40%,#ffffff 0%,#a6f0ff 26%,#4f7fe6 58%,#2a1a8a 100%)"></div>' +
      '</div>' +
    '</div>' +

    /* gear mekanikal */
    gearX(10, 30, 390, 14, '#ffd27a', '#b8782a', '#3a1e08') +
    gearX(1520, 60, 430, 16, '#ffc98a', '#a86a2e', '#3a1e08') +
    gearX(90, 760, 280, 12, '#f0b46a', '#8a5a26', '#2a1406') +
    gearX(1590, 730, 320, 12, '#ffd9a0', '#b0783a', '#2a1406') +
    gearX(770, 20, 220, 10, '#ffe0a0', '#c08a3e', '#3a1e08') +
    gearX(1140, 880, 230, 10, '#f0b46a', '#96602a', '#2a1406') +

    /* pentas gear untuk watak */
    '<div class="abs" style="left:540px;top:772px;width:760px;height:74px;border-radius:37px;background:linear-gradient(180deg,#ffe2a0 0%,#d9a04a 40%,#96602a 80%,#5a3616 100%);box-shadow:inset 0 10px 0 rgba(255,255,255,.4),0 16px 0 rgba(10,4,0,.4)"></div>' +
    '<div class="abs" style="left:600px;top:786px;width:640px;height:24px;border-radius:12px;background:repeating-linear-gradient(90deg,rgba(90,50,15,.35) 0 26px,rgba(255,230,170,.25) 26px 52px)"></div>' +

    /* sungai pasir bercahaya */
    '<div class="abs" style="left:0;top:892px;width:1920px;height:200px;background:linear-gradient(180deg,#ffe6a0 0%,#f0b040 34%,#c0741e 70%,#7a4210 100%)"></div>' +
    '<div class="abs" style="left:0;top:880px;width:1920px;height:26px;border-radius:13px;background:linear-gradient(90deg,rgba(255,250,210,.2),rgba(255,250,210,.9) 30%,rgba(255,250,210,.5) 60%,rgba(255,250,210,.95) 85%,rgba(255,250,210,.2));box-shadow:0 0 30px rgba(255,230,150,.6)"></div>' +
    '<div class="abs sandwrap" style="left:0;top:900px;width:3900px;height:170px">' + sand + '</div>' +
    '<div class="sandfall" style="position:absolute;left:880px;top:730px;width:50px;height:200px;border-radius:25px;background:linear-gradient(180deg,rgba(255,230,150,0),rgba(255,230,150,.75) 40%,rgba(255,240,170,.9));box-shadow:0 0 26px rgba(255,220,130,.5)"></div>' +
    '<div class="sandfall" style="position:absolute;left:1010px;top:730px;width:34px;height:200px;border-radius:17px;background:linear-gradient(180deg,rgba(255,230,150,0),rgba(255,230,150,.6) 40%,rgba(255,240,170,.85));box-shadow:0 0 22px rgba(255,220,130,.45)"></div>' +

    /* pintu masa di tepi */
    '<div class="abs" style="left:40px;top:400px;width:170px;height:390px;border-radius:85px 85px 10px 10px;background:linear-gradient(180deg,#7fe6ff 0%,#4a8af0 45%,#5a2ad0 100%);box-shadow:inset 0 0 0 12px #c9964a,0 0 44px rgba(130,210,255,.75)">' +
      '<div style="position:absolute;left:28px;top:30px;width:114px;height:330px;border-radius:57px 57px 4px 4px;background:radial-gradient(circle at 50% 36%,#ffffff 0%,#a6f0ff 24%,#4f7fe6 58%,#2a1a8a 100%)"></div>' +
    '</div>' +
    '<div class="abs" style="left:1720px;top:430px;width:160px;height:370px;border-radius:80px 80px 10px 10px;background:linear-gradient(180deg,#ffe27a 0%,#f09a3a 48%,#c03a8a 100%);box-shadow:inset 0 0 0 12px #c9964a,0 0 44px rgba(255,200,130,.75)">' +
      '<div style="position:absolute;left:26px;top:28px;width:108px;height:312px;border-radius:54px 54px 4px 4px;background:radial-gradient(circle at 50% 36%,#ffffff 0%,#fff3a0 24%,#f08a3a 58%,#8a2a6a 100%)"></div>' +
    '</div>' +

    /* zarah habuk emas */
    B.sparkles(24, 120, 180, 1700, 680, 1009, 18) +

    /* watak */
    '<div class="gsh" style="left:600px;top:770px;width:260px;height:36px;opacity:.4"></div>' +
    B.bobo('left:620px;top:462px;transform:scale(1.1);z-index:10') +
    '<div class="pikowrap" style="position:absolute;left:1000px;top:548px;width:170px;height:198px;z-index:10;transform-origin:50% 50%">' +
      B.piko('left:0;top:0;transform:scale(1.06)') +
    '</div>' +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;

    /* kamera: perlahan dahulu, kemudian mengikut masa pantas */
    tl.fromTo(q('.cam'), { scale: 1.07, x: 18, y: 0 }, { scale: 1.0, x: 0, y: 0, duration: 9.0, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.05, x: -16, y: -6, duration: 6.6, ease: 'sine.inOut' }, T + 9.0);
    tl.to(q('.cam'), { scale: 1.0, x: 0, y: 0, duration: 4.4, ease: 'sine.inOut' }, T + 15.6);

    /* jarum & gear: perlahan → pantas → reda */
    tl.fromTo(q('.hhour'), { rotation: -52 }, { rotation: -20, duration: 9.0, ease: 'none' }, T);
    tl.to(q('.hhour'), { rotation: 540, duration: 6.6, ease: 'power1.in' }, T + 9.0);
    tl.to(q('.hhour'), { rotation: 560, duration: 4.4, ease: 'power2.out' }, T + 15.6);
    tl.fromTo(q('.hmin'), { rotation: 24 }, { rotation: 110, duration: 9.0, ease: 'none' }, T);
    tl.to(q('.hmin'), { rotation: 3700, duration: 6.6, ease: 'power1.in' }, T + 9.0);
    tl.to(q('.hmin'), { rotation: 3740, duration: 4.4, ease: 'power2.out' }, T + 15.6);
    tl.fromTo(q('.hsec'), { rotation: 160 }, { rotation: 420, duration: 9.0, ease: 'none' }, T);
    tl.to(q('.hsec'), { rotation: 7500, duration: 6.6, ease: 'power1.in' }, T + 9.0);
    tl.to(q('.hsec'), { rotation: 7540, duration: 4.4, ease: 'power2.out' }, T + 15.6);

    var gs = ['.g10', '.g1520', '.g90', '.g1590', '.g770', '.g1140'];
    var gdir = [1, -1, -1, 1, 1, -1], gslow = [22, -20, -18, 20, 18, -16], gfast = [900, -1100, -820, 980, 860, -760];
    for (var i = 0; i < gs.length; i++) {
      tl.fromTo(q(gs[i]), { rotation: 0 }, { rotation: gslow[i], duration: 9.0, ease: 'none' }, T);
      tl.to(q(gs[i]), { rotation: gslow[i] + gfast[i], duration: 6.6, ease: 'power1.in' }, T + 9.0);
      tl.to(q(gs[i]), { rotation: gslow[i] + gfast[i] + gdir[i] * 24, duration: 4.4, ease: 'power2.out' }, T + 15.6);
    }

    /* fasa perlahan: Bobo berjalan sangat perlahan */
    tl.to(q('.bobo'), { x: 84, duration: 8.6, ease: 'sine.inOut' }, T + 0.3);
    tl.to(q('.bobo'), { y: -9, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, T + 0.4);
    tl.to(q('.b-arm.l'), { rotation: 24, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: 2, immediateRender: false }, T + 0.5);
    tl.to(q('.b-arm.r'), { rotation: -24, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: 2, immediateRender: false }, T + 0.9);
    tl.to(q('.b-leg.l'), { rotation: 12, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 0.5);
    tl.to(q('.b-leg.r'), { rotation: -12, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 0.9);
    tl.to(q('.pikowrap'), { x: -60, duration: 8.6, ease: 'sine.inOut' }, T + 0.4);
    tl.to(q('.pikowrap .piko'), { y: -14, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.4);

    /* Piko perlahan-lahan mengangkat tangannya (slow-mo) */
    tl.to(q('.p-arm.l'), { rotation: -34, duration: 2.2, ease: 'sine.inOut' }, T + 2.0);
    tl.to(q('.p-arm.r'), { rotation: 34, duration: 2.2, ease: 'sine.inOut' }, T + 2.0);

    /* dialog Bobo (5.4 s) — mulut biasa, badan slow-mo */
    B.brows(tl, q, true, 18, T + 4.9);
    B.look(tl, q, 'bobo', 4, 3, T + 4.9, 0.6);
    B.say(tl, q, 'bobo', T + 5.4, 3.69);
    tl.to(q('.b-arm.l'), { rotation: 76, duration: 1.0, ease: 'sine.inOut' }, T + 5.2);
    tl.to(q('.b-arm.r'), { rotation: -76, duration: 1.0, ease: 'sine.inOut' }, T + 5.2);
    tl.to(q('.b-arm.l'), { rotation: 10, duration: 1.0, ease: 'sine.inOut' }, T + 6.6);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 1.0, ease: 'sine.inOut' }, T + 6.6);
    B.look(tl, q, 'piko', 4, 2, T + 6.0, 0.7);
    B.pikoMood(tl, q, 'wow', T + 6.4, 0.5);

    /* 9.0 s: masa memecut! */
    tl.to(q('.cam'), { rotation: 0.6, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 21 }, T + 9.1);
    tl.fromTo(q('.sandwrap'), { x: 0 }, { x: -150, duration: 9.0, ease: 'none' }, T);
    tl.fromTo(q('.sandwrap'), { x: 0 }, { x: -1500, duration: 2.5, ease: 'none', repeat: 2 }, T + 9.0);
    tl.fromTo(q('.sandwrap'), { x: 0 }, { x: -66, duration: 3.5, ease: 'none' }, T + 16.5);
    tl.to(q('.sandfall'), { scaleY: 1.25, opacity: 0.55, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 27, immediateRender: false }, T + 9.1);

    /* Bobo melompat-lompat laju */
    tl.to(q('.bobo'), { y: -30, duration: 0.15, ease: 'sine.out' }, T + 9.15);
    tl.to(q('.bobo'), { y: 0, duration: 0.15, ease: 'sine.in' }, T + 9.3);
    tl.to(q('.bobo'), { y: -24, duration: 0.15, ease: 'sine.inOut', yoyo: true, repeat: 40, immediateRender: false }, T + 9.45);
    tl.to(q('.bobo'), { rotation: 4, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 30, immediateRender: false }, T + 9.15);
    tl.to(q('.bobo'), { rotation: 0, duration: 0.25, ease: 'power2.out' }, T + 15.4);
    tl.to(q('.b-leg.l'), { rotation: 26, duration: 0.15, ease: 'sine.inOut', yoyo: true, repeat: 39, immediateRender: false }, T + 9.15);
    tl.to(q('.b-leg.r'), { rotation: -26, duration: 0.15, ease: 'sine.inOut', yoyo: true, repeat: 39, immediateRender: false }, T + 9.3);
    tl.to(q('.b-arm.l'), { rotation: 84, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 29, immediateRender: false }, T + 9.15);
    tl.to(q('.b-arm.r'), { rotation: -84, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 29, immediateRender: false }, T + 9.3);
    B.look(tl, q, 'bobo', 6, -2, T + 9.3, 0.2);
    B.brows(tl, q, true, 22, T + 9.5);
    tl.to(q('.b-mouth'), { scaleY: 1, duration: 0.18, ease: 'back.out(2)' }, T + 9.8);
    tl.to(q('.b-mouth'), { scaleY: 0.35, duration: 0.25, ease: 'power2.out' }, T + 11.2);

    /* Piko berputar laju */
    tl.to(q('.pikowrap'), { x: 0, duration: 1.0, ease: 'power2.out' }, T + 9.1);
    B.pikoMood(tl, q, 'panic', T + 9.2, 0.3);
    tl.to(q('.p-arm.l'), { rotation: -64, duration: 0.5, ease: 'back.out(2)' }, T + 9.2);
    tl.to(q('.p-arm.r'), { rotation: 64, duration: 0.5, ease: 'back.out(2)' }, T + 9.2);
    tl.to(q('.p-bulb'), { scale: 1.3, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 39, immediateRender: false }, T + 9.2);
    tl.fromTo(q('.pikowrap'), { rotation: 0 }, { rotation: 660, duration: 4.2, ease: 'none' }, T + 10.0);
    tl.to(q('.pikowrap'), { rotation: 720, duration: 1.0, ease: 'power2.out' }, T + 14.2);

    /* 12.6 s: Piko bersuara ketika masa masih pantas */
    B.pikoMood(tl, q, 'normal', T + 12.4, 0.3);
    B.say(tl, q, 'piko', T + 12.6, 4.5);
    B.look(tl, q, 'bobo', 5, 0, T + 12.4, 0.25);

    /* 15.8 s: masa reda */
    tl.to(q('.p-arm.l'), { rotation: 0, duration: 0.6, ease: 'power2.out' }, T + 15.8);
    tl.to(q('.p-arm.r'), { rotation: 0, duration: 0.6, ease: 'power2.out' }, T + 15.8);
    tl.to(q('.b-leg.l'), { rotation: 0, duration: 0.4, ease: 'power2.out' }, T + 15.8);
    tl.to(q('.b-leg.r'), { rotation: 0, duration: 0.4, ease: 'power2.out' }, T + 15.8);
    tl.to(q('.b-arm.l'), { rotation: 10, duration: 0.5, ease: 'power2.out' }, T + 16.2);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 0.5, ease: 'power2.out' }, T + 16.2);
    tl.to(q('.bobo'), { x: -6, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 16.6);
    B.brows(tl, q, false, 0, T + 16.6);
    B.pikoMood(tl, q, 'happy', T + 16.9, 0.4);
    B.look(tl, q, 'piko', -5, 0, T + 16.9, 0.35);
    B.look(tl, q, 'bobo', 5, -2, T + 17.2, 0.4);
    B.blink(tl, q, 'bobo', T + 18.2);
    tl.to(q('.pikowrap .piko'), { y: -12, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, T + 16.8);

    /* kilau */
    tl.to(q('.spk'), { scale: 1.5, opacity: 0.3, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 11, stagger: 0.04, immediateRender: false }, T + 0.4);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
