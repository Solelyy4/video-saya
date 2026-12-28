/* Scene 03 — Donat Hidup (40–60s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function lolli(left, top, size, c1, c2, stickH) {
    return '<div class="abs" style="left:' + left + 'px;top:' + top + 'px;width:20px;height:' + stickH + 'px">' +
        '<div class="abs" style="left:5px;top:0;width:10px;height:' + stickH + 'px;border-radius:5px;background:linear-gradient(90deg,#fff8ea,#e2cba6)"></div></div>' +
      '<div class="abs" style="left:' + (left - size / 2 + 10) + 'px;top:' + (top - size) + 'px;width:' + size + 'px;height:' + size + 'px;border-radius:50%;' +
        'background:radial-gradient(circle at 50% 50%, #ffffff 0 11%, ' + c1 + ' 11% 24%, #ffffff 24% 35%, ' + c2 + ' 35% 48%, #ffffff 48% 58%, ' + c1 + ' 58% 72%, ' + c2 + ' 72% 100%);' +
        'box-shadow:inset -8px -10px 0 rgba(80,20,60,.14), 0 10px 0 rgba(80,20,60,.18)"></div>';
  }

  function gum(left, top, size, c1, c2) {
    return '<div class="abs" style="left:' + left + 'px;top:' + top + 'px;width:' + size + 'px;height:' + size + 'px;border-radius:50% 50% 42% 42%;' +
      'background:radial-gradient(circle at 34% 26%, #ffffff 0%, ' + c1 + ' 34%, ' + c2 + ' 100%);box-shadow:inset -6px -8px 0 rgba(60,20,60,.18), 0 8px 0 rgba(60,20,60,.16)"></div>';
  }

  var far = '<div class="abs" style="left:0;top:0;width:2320px;height:1080px">';
  (function () {
    var hills = [
      [0, 250, 620, '#ffb0d8', '#ff7fb8'], [520, 170, 700, '#ffe08a', '#ffbf55'],
      [1160, 260, 680, '#c9b6ff', '#9a7bf0'], [1740, 200, 660, '#9fe8ff', '#62c4f2']
    ];
    for (var i = 0; i < hills.length; i++) {
      var h = hills[i];
      far += '<div class="abs" style="left:' + h[0] + 'px;top:480px;width:' + h[2] + 'px;height:' + h[1] + 'px;border-radius:50% 50% 0 0;' +
        'background:radial-gradient(circle at 40% 20%, ' + h[3] + ' 0%, ' + h[4] + ' 78%)"></div>';
      far += '<div class="abs" style="left:' + (h[0] + h[2] * 0.28) + 'px;top:' + (480 - h[1] * 0.14) + 'px;width:120px;height:90px;border-radius:50% 50% 44% 44%;' +
        'background:radial-gradient(circle at 34% 26%,#fff 0%,#ffd6ea 55%,#ff9ec8 100%)"></div>';
    }
  })();
  far += '</div>';

  var mid = '<div class="abs" style="left:0;top:0;width:2500px;height:1080px">' +
    '<div class="abs" style="left:-100px;top:600px;width:1150px;height:420px;border-radius:50% 50% 0 0;background:linear-gradient(180deg,#ffd7ea 0%,#ff9fc6 70%,#f074a8 100%)"></div>' +
    '<div class="abs" style="left:820px;top:570px;width:1250px;height:460px;border-radius:50% 50% 0 0;background:linear-gradient(180deg,#fff0b8 0%,#ffd066 70%,#f0a93a 100%)"></div>' +
    '<div class="abs" style="left:1780px;top:610px;width:900px;height:420px;border-radius:50% 50% 0 0;background:linear-gradient(180deg,#d9ccff 0%,#a98bf0 70%,#7a58d8 100%)"></div>' +
    lolli(170, 700, 200, '#ff5c8a', '#ff9fbc', 280) +
    lolli(640, 730, 160, '#58d6ff', '#a6f0ff', 250) +
    lolli(1120, 700, 210, '#ffd23f', '#fff0a0', 320) +
    lolli(1620, 720, 170, '#9a6bff', '#d0b8ff', 270) +
    lolli(2120, 690, 200, '#5fe0a0', '#b8ffd8', 300) +
    gum(430, 840, 120, '#ff7fb2', '#d93a74') + gum(930, 860, 100, '#7fe6ff', '#2a9fd6') +
    gum(1380, 850, 110, '#c8a2ff', '#7a4de0') + gum(1920, 840, 130, '#ffe36b', '#e0a800') +
    '</div>';

  var road = '<div class="abs" style="left:0;top:742px;width:3400px;height:360px">' +
    '<div class="abs" style="left:0;top:22px;width:3400px;height:300px;background:linear-gradient(180deg,#8a4c24 0%,#6c3516 42%,#4a220c 100%)"></div>' +
    '<div class="abs" style="left:0;top:6px;width:3400px;height:44px;border-radius:22px;background:linear-gradient(180deg,#c07a3c 0%,#96552a 100%)"></div>' +
    '<div class="abs" style="left:0;top:20px;width:3400px;height:10px;background:linear-gradient(90deg,rgba(255,225,170,0),rgba(255,225,170,.65) 30%,rgba(255,225,170,.65) 70%,rgba(255,225,170,0))"></div>';
  (function () {
    for (var i = 0; i < 15; i++) {
      var x = 60 + i * 230;
      road += '<div class="abs" style="left:' + x + 'px;top:160px;width:120px;height:24px;border-radius:12px;background:linear-gradient(180deg,#ffe6b0 0%,#f0b060 100%);box-shadow:inset 0 5px 0 rgba(255,255,255,.5), 0 8px 0 rgba(30,10,0,.28)"></div>';
      road += '<div class="abs" style="left:' + (x + 300) + 'px;top:236px;width:78px;height:16px;border-radius:8px;background:rgba(255,220,170,.35)"></div>';
      if (i % 2 === 0) {
        road += '<div class="abs" style="left:' + (x + 150) + 'px;top:262px;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#fff 0 16%,#ff7fb2 16% 34%,#fff 34% 46%,#7fe6ff 46% 64%,#fff 64% 76%,#ffd23f 76% 100%);box-shadow:0 6px 0 rgba(20,8,0,.3)"></div>';
      }
    }
  })();
  road += '</div>';

  var near = '<div class="abs" style="left:0;top:0;width:2700px;height:1080px">' +
    '<div class="abs" style="left:260px;top:96px;width:260px;height:56px;border-radius:28px;background:radial-gradient(circle at 38% 30%,#ffffff 0%,#ffe1f0 70%,#ffc0dd 100%);box-shadow:0 10px 0 rgba(160,50,110,.15)"></div>' +
    '<div class="abs" style="left:1120px;top:70px;width:320px;height:66px;border-radius:33px;background:radial-gradient(circle at 38% 30%,#ffffff 0%,#fff3c8 70%,#ffe09a 100%);box-shadow:0 10px 0 rgba(160,100,20,.15)"></div>' +
    '<div class="abs" style="left:2000px;top:110px;width:280px;height:60px;border-radius:30px;background:radial-gradient(circle at 38% 30%,#ffffff 0%,#e6dcff 70%,#cbb8ff 100%);box-shadow:0 10px 0 rgba(90,50,160,.15)"></div>' +
    '<div class="abs" style="left:520px;top:560px;width:200px;height:34px;border-radius:17px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.7))"></div>' +
    '<div class="abs" style="left:1340px;top:620px;width:260px;height:30px;border-radius:15px;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.6))"></div>' +
    '</div>';

  /* donat gergasi */
  var s = '', r = B.rng(303);
  var sprCols = ['#fff3a0', '#7ce8ff', '#ffffff', '#b6ff8a', '#ffd0e8', '#ffb347'];
  for (var i = 0; i < 16; i++) {
    var a = (-150 + i * 20) * Math.PI / 180;
    if (i > 2 && i < 7) { continue; }
    var cx = 190 + Math.cos(a) * 142, cy = 190 + Math.sin(a) * 142;
    s += '<div class="abs" style="left:' + (cx - 13).toFixed(0) + 'px;top:' + (cy - 5).toFixed(0) + 'px;width:26px;height:9px;border-radius:5px;background:' +
      sprCols[i % sprCols.length] + ';transform:rotate(' + (r() * 180).toFixed(0) + 'deg)"></div>';
  }
  var donut =
    '<div class="dwrap" style="position:absolute;left:150px;top:408px;width:420px;height:560px;transform-origin:50% 90%">' +
      '<div class="donut" style="position:absolute;left:0;top:0;width:380px;height:500px;transform-origin:50% 90%">' +
        '<div class="d-leg l" style="position:absolute;left:102px;top:330px;width:52px;height:118px;border-radius:24px 24px 18px 18px;transform-origin:50% 6%;background:linear-gradient(180deg,#e0a560 0%,#c07c3a 70%,#9a5c22 100%);box-shadow:inset 6px 0 0 rgba(255,255,255,.22),inset -6px 0 0 rgba(80,40,10,.22)">' +
          '<div class="abs" style="left:-9px;bottom:-16px;width:78px;height:36px;border-radius:18px 28px 14px 14px;background:radial-gradient(circle at 36% 28%,#8a5a2c,#4f2e12 70%);box-shadow:0 6px 0 rgba(30,15,5,.28)"></div></div>' +
        '<div class="d-leg r" style="position:absolute;left:228px;top:330px;width:52px;height:118px;border-radius:24px 24px 18px 18px;transform-origin:50% 6%;background:linear-gradient(180deg,#e0a560 0%,#c07c3a 70%,#9a5c22 100%);box-shadow:inset 6px 0 0 rgba(255,255,255,.22),inset -6px 0 0 rgba(80,40,10,.22)">' +
          '<div class="abs" style="left:-9px;bottom:-16px;width:78px;height:36px;border-radius:18px 28px 14px 14px;background:radial-gradient(circle at 36% 28%,#8a5a2c,#4f2e12 70%);box-shadow:0 6px 0 rgba(30,15,5,.28)"></div></div>' +
        '<div class="d-arm l" style="position:absolute;left:-46px;top:172px;width:90px;height:36px;border-radius:18px;transform-origin:86% 50%;transform:rotate(24deg);background:linear-gradient(180deg,#f0b46a,#c9853f 70%,#a06226 100%);box-shadow:inset 4px 4px 0 rgba(255,255,255,.25),0 6px 0 rgba(70,35,10,.2)"></div>' +
        '<div class="d-arm r" style="position:absolute;left:336px;top:172px;width:90px;height:36px;border-radius:18px;transform-origin:14% 50%;transform:rotate(-24deg);background:linear-gradient(180deg,#f0b46a,#c9853f 70%,#a06226 100%);box-shadow:inset 4px 4px 0 rgba(255,255,255,.25),0 6px 0 rgba(70,35,10,.2)"></div>' +
        '<div class="abs" style="left:0;top:0;width:380px;height:380px;border-radius:50%;border:94px solid #d99a58;box-shadow:inset 0 0 0 10px #b97c3e,0 16px 0 rgba(70,30,10,.22)"></div>' +
        '<div class="abs" style="left:5px;top:3px;width:370px;height:370px;border-radius:50%;border:86px solid #ff8fb8;box-shadow:inset 0 0 0 8px #ffc4dd,inset 0 0 0 16px rgba(255,255,255,.18),0 6px 0 rgba(150,40,90,.2)"></div>' +
        '<div class="abs" style="left:5px;top:3px;width:370px;height:370px">' + s + '</div>' +
        '<div class="d-eye l" style="position:absolute;left:78px;top:56px;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#fff,#e9eefc 70%,#c9d2e6 100%);box-shadow:0 5px 0 rgba(80,30,20,.25)">' +
          '<div class="d-pupil" style="position:absolute;left:16px;top:14px;width:28px;height:32px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#4a3555,#1a1020 70%)"></div></div>' +
        '<div class="d-eye r" style="position:absolute;left:242px;top:56px;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#fff,#e9eefc 70%,#c9d2e6 100%);box-shadow:0 5px 0 rgba(80,30,20,.25)">' +
          '<div class="d-pupil" style="position:absolute;left:16px;top:14px;width:28px;height:32px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#4a3555,#1a1020 70%)"></div></div>' +
        '<div class="d-brow l" style="position:absolute;left:76px;top:38px;width:60px;height:14px;border-radius:7px;background:#8a3c1a;transform:rotate(20deg)"></div>' +
        '<div class="d-brow r" style="position:absolute;left:246px;top:38px;width:60px;height:14px;border-radius:7px;background:#8a3c1a;transform:rotate(-20deg)"></div>' +
        '<div class="d-mouth" style="position:absolute;left:138px;top:300px;width:104px;height:50px;border-radius:14px 14px 42px 42px;background:#5e1420;overflow:hidden;box-shadow:inset 0 8px 0 #fff">' +
          '<div class="abs" style="left:20px;bottom:-4px;width:64px;height:28px;border-radius:50%;background:#ff6b7f"></div></div>' +
      '</div>' +
    '</div>';

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#ff9ad2 0%,#ffc2e2 26%,#ffe9b0 62%,#ffd9a0 100%)"></div>' +
    '<div class="abs" style="left:1330px;top:40px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,250,205,.85) 0%,rgba(255,240,170,.35) 45%,rgba(255,240,170,0) 70%)"></div>' +
    '<div class="abs" style="left:1420px;top:120px;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle at 40% 36%,#fffbe0 0%,#ffe98a 42%,#ffb347 80%,#ff9a3c 100%);box-shadow:0 0 70px rgba(255,220,120,.55)"></div>' +
    '<div class="far" style="position:absolute;left:0;top:0;width:2320px;height:1080px">' + far + '</div>' +
    '<div class="mid" style="position:absolute;left:0;top:0;width:2500px;height:1080px">' + mid + '</div>' +
    '<div class="near" style="position:absolute;left:0;top:0;width:2700px;height:1080px">' + near + '</div>' +
    '<div class="roadlayer" style="position:absolute;left:0;top:0;width:3400px;height:1080px">' + road + '</div>' +
    '<div class="abs" style="left:0;top:1000px;width:1920px;height:120px;background:linear-gradient(180deg,rgba(40,16,4,0),rgba(40,16,4,.35))"></div>' +
    donut +
    '<div class="gsh" style="left:140px;top:860px;width:420px;height:60px;opacity:.7"></div>' +
    '<div class="rig rb" style="position:absolute;left:820px;top:500px;width:320px;height:420px">' +
      '<div class="gsh" style="left:30px;top:350px;width:240px;height:46px"></div>' +
      '<div class="board" style="left:44px;top:322px;width:214px;height:28px">' +
        '<div class="abs" style="left:36px;top:6px;width:18px;height:14px;border-radius:50%;background:#5a3215"></div>' +
        '<div class="abs" style="left:120px;top:4px;width:16px;height:13px;border-radius:50%;background:#5a3215"></div>' +
        '<div class="abs" style="left:164px;top:7px;width:14px;height:12px;border-radius:50%;background:#5a3215"></div>' +
      '</div>' +
      '<div class="wheel" style="left:74px;top:342px;width:34px;height:34px"></div>' +
      '<div class="wheel" style="left:192px;top:342px;width:34px;height:34px"></div>' +
      '<div class="flame" style="position:absolute;left:20px;top:352px;width:70px;height:16px;border-radius:8px;background:linear-gradient(90deg,rgba(255,240,170,0),rgba(255,240,170,.9))"></div>' +
      B.bobo('left:52px;top:0;transform:scale(1.08)') +
    '</div>' +
    '<div class="rig rp" style="position:absolute;left:1220px;top:452px;width:260px;height:320px">' +
      '<div class="gsh" style="left:26px;top:232px;width:180px;height:34px;opacity:.55"></div>' +
      '<div class="board" style="left:28px;top:200px;width:180px;height:24px;transform:rotate(-4deg)">' +
        '<div class="abs" style="left:32px;top:5px;width:16px;height:12px;border-radius:50%;background:#5a3215"></div>' +
        '<div class="abs" style="left:110px;top:4px;width:14px;height:11px;border-radius:50%;background:#5a3215"></div>' +
      '</div>' +
      '<div class="wheel" style="left:52px;top:218px;width:30px;height:30px"></div>' +
      '<div class="wheel" style="left:154px;top:218px;width:30px;height:30px"></div>' +
      '<div class="flame" style="position:absolute;left:8px;top:224px;width:64px;height:14px;border-radius:7px;background:linear-gradient(90deg,rgba(160,240,255,0),rgba(160,240,255,.95))"></div>' +
      B.piko('left:44px;top:0;transform:scale(1.1)') +
    '</div>' +
    '<div class="abs sp1 speed" style="left:1500px;top:640px;width:240px"></div>' +
    '<div class="abs sp2 speed" style="left:1620px;top:720px;width:180px"></div>' +
    '<div class="abs sp3 speed" style="left:1380px;top:560px;width:150px"></div>' +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;
    /* kamera: pengejaran dinamik */
    tl.fromTo(q('.cam'), { scale: 1.08, x: -20, y: 10 }, { scale: 1.0, x: 0, y: 0, duration: 3.2, ease: 'power2.out' }, T);
    tl.to(q('.cam'), { scale: 1.05, x: -34, y: -10, duration: 16.4, ease: 'sine.inOut' }, T + 3.3);

    /* lapisan bergerak (linear, lancar) */
    tl.fromTo(q('.far'), { x: 0 }, { x: -260, duration: 20, ease: 'none' }, T);
    tl.fromTo(q('.near'), { x: 0 }, { x: -520, duration: 20, ease: 'none' }, T);
    tl.fromTo(q('.mid'), { x: 0 }, { x: -1150, duration: 20, ease: 'none' }, T);
    tl.fromTo(q('.roadlayer'), { x: 0 }, { x: -1600, duration: 20, ease: 'none' }, T);

    /* penunggang masuk dari kiri */
    tl.fromTo(q('.rb'), { x: -560 }, { x: 0, duration: 3.0, ease: 'power3.out' }, T + 0.1);
    tl.fromTo(q('.rp'), { x: -700 }, { x: 0, duration: 3.3, ease: 'power3.out' }, T + 0.35);

    /* papan melantun & watak bergoyang */
    tl.to(q('.board'), { rotation: 3.2, y: -6, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 43, immediateRender: false }, T + 1.2);
    tl.to(q('.rb .bobo'), { y: -16, rotation: 2.2, duration: 0.36, ease: 'sine.inOut', yoyo: true, repeat: 49, immediateRender: false }, T + 1.0);
    tl.to(q('.rp'), { y: -18, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 33, immediateRender: false }, T + 1.2);
    tl.to(q('.rp .piko'), { rotation: 4, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 25, immediateRender: false }, T + 1.2);
    tl.to(q('.p-glow'), { scaleX: 1.15, opacity: 0.65, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 55, immediateRender: false }, T + 1.2);

    /* garis kelajuan */
    tl.fromTo(q('.speed'), { x: 0, opacity: 0 }, { x: -1900, opacity: 0.9, duration: 0.9, ease: 'none', repeat: 19, repeatDelay: 0.1 }, T + 0.4);

    /* donat mengejar */
    tl.fromTo(q('.dwrap'), { x: -900 }, { x: 0, duration: 3.4, ease: 'power3.out' }, T + 0.2);
    tl.to(q('.dwrap'), { y: -30, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 47, immediateRender: false }, T + 3.4);
    tl.to(q('.d-leg.l'), { rotation: 26, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 65, immediateRender: false }, T + 1.0);
    tl.to(q('.d-leg.r'), { rotation: -26, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 65, immediateRender: false }, T + 1.13);
    tl.to(q('.d-arm.l'), { rotation: 42, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 49, immediateRender: false }, T + 1.0);
    tl.to(q('.d-arm.r'), { rotation: -42, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 49, immediateRender: false }, T + 1.0);
    tl.to(q('.d-pupil'), { x: 9, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 31, immediateRender: false }, T + 3.0);
    tl.to(q('.donut'), { rotation: -3, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 37, immediateRender: false }, T + 2.0);

    /* dialog 1 (Bobo) 4.6 s */
    B.brows(tl, q, true, 16, T + 4.3);
    B.look(tl, q, 'bobo', -8, 1, T + 4.4, 0.35);
    B.say(tl, q, 'bobo', T + 4.6, 3.95);
    tl.to(q('.b-arm.l'), { rotation: 52, duration: 0.3, ease: 'back.out(2)' }, T + 4.5);
    tl.to(q('.b-arm.r'), { rotation: -124, duration: 0.32, ease: 'back.out(2)' }, T + 4.55);
    tl.to(q('.b-arm.r'), { rotation: -62, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 5.4);
    B.look(tl, q, 'bobo', 8, -3, T + 7.4, 0.4);
    B.blink(tl, q, 'bobo', T + 8.9);

    /* Piko panik & menjawab 13.2 s */
    B.pikoMood(tl, q, 'panic', T + 12.9, 0.3);
    tl.to(q('.rp'), { x: 26, duration: 0.4, ease: 'back.out(2)' }, T + 12.9);
    tl.to(q('.p-arm.l'), { rotation: -74, duration: 0.28, ease: 'back.out(2)' }, T + 13.0);
    tl.to(q('.p-arm.r'), { rotation: 74, duration: 0.28, ease: 'back.out(2)' }, T + 13.0);
    tl.to(q('.p-bulb'), { scale: 1.3, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 17 }, T + 13.0);
    B.say(tl, q, 'piko', T + 13.2, 3.17);
    B.look(tl, q, 'bobo', 8, 0, T + 13.4, 0.4);
    tl.to(q('.b-arm.l'), { rotation: 10, duration: 0.35, ease: 'power2.out' }, T + 14.2);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 0.35, ease: 'power2.out' }, T + 14.2);
    tl.to(q('.b-mouth'), { scaleY: 1, duration: 0.2, ease: 'back.out(2)' }, T + 16.3);
    tl.to(q('.b-mouth'), { scaleY: 0.35, duration: 0.2, ease: 'power2.out' }, T + 17.1);

    /* donat menerkam (lunge) */
    tl.to(q('.dwrap'), { x: 90, duration: 0.45, ease: 'power2.inOut' }, T + 16.8);
    tl.to(q('.dwrap'), { x: 20, duration: 0.5, ease: 'power2.inOut' }, T + 17.4);

    /* lompatan ke portal pada 19.0 s */
    tl.to(q('.rb'), { x: 90, y: -150, rotation: 8, duration: 0.5, ease: 'power2.out' }, T + 18.9);
    tl.to(q('.rp'), { x: 120, y: -130, rotation: -6, duration: 0.5, ease: 'power2.out' }, T + 19.0);
    tl.to(q('.dwrap'), { x: 40, scaleY: 1.08, duration: 0.35, ease: 'power2.out' }, T + 19.1);
    B.pikoMood(tl, q, 'wow', T + 19.0, 0.2);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
