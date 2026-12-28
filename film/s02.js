/* Scene 02 — Dunia Gula-gula (20–40s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function lolli(left, top, size, c1, c2, stickH) {
    var s = '' +
      '<div class="abs" style="left:' + left + 'px;top:' + top + 'px;width:20px;height:' + stickH + 'px">' +
        '<div class="abs" style="left:4px;top:0;width:12px;height:' + stickH + 'px;border-radius:6px;background:linear-gradient(90deg,#fff8ea,#e8d3b0)"></div>' +
      '</div>' +
      '<div class="abs lolli" style="left:' + (left - size / 2 + 10) + 'px;top:' + (top - size) + 'px;width:' + size + 'px;height:' + size + 'px;border-radius:50%;' +
        'background:radial-gradient(circle at 50% 50%, #ffffff 0 11%, ' + c1 + ' 11% 24%, #ffffff 24% 35%, ' + c2 + ' 35% 48%, #ffffff 48% 58%, ' + c1 + ' 58% 72%, ' + c2 + ' 72% 100%);' +
        'box-shadow:inset -8px -10px 0 rgba(80,20,60,.14), 0 10px 0 rgba(80,20,60,.18)"></div>';
    return s;
  }

  function scoop(left, top, size, c1, c2, cherry) {
    return '<div class="abs" style="left:' + left + 'px;top:' + top + 'px;width:' + size + 'px;height:' + (size * 0.82) + 'px;border-radius:50% 50% 44% 44%;' +
      'background:radial-gradient(circle at 36% 28%, #ffffff 0%, ' + c1 + ' 40%, ' + c2 + ' 100%);' +
      'box-shadow:inset -14px -18px 0 rgba(80,20,80,.12), 0 16px 0 rgba(80,20,80,.12)">' +
      (cherry ? '<div class="abs" style="left:' + (size / 2 - 22) + 'px;top:-28px;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ff9a9a,#e2203a 65%,#9c0f24 100%);box-shadow:0 4px 0 rgba(80,10,20,.3)"></div>' +
      '<div class="abs" style="left:' + (size / 2 - 4) + 'px;top:-64px;width:8px;height:44px;border-radius:4px;background:#4caf50;transform:rotate(14deg)"></div>' : '') +
      '</div>';
  }

  function gumdrop(left, top, size, c1, c2) {
    return '<div class="abs" style="left:' + left + 'px;top:' + top + 'px;width:' + size + 'px;height:' + size + 'px;border-radius:50% 50% 42% 42%;' +
      'background:radial-gradient(circle at 34% 26%, #ffffff 0%, ' + c1 + ' 34%, ' + c2 + ' 100%);box-shadow:inset -6px -8px 0 rgba(60,20,60,.18), 0 8px 0 rgba(60,20,60,.16)"></div>';
  }

  var sprinkles = '';
  (function () {
    var cols = ['#fff3a0', '#7ce8ff', '#ffffff', '#b6ff8a', '#ffd0e8', '#ffb347'];
    var r = B.rng(202);
    for (var i = 0; i < 16; i++) {
      var a = (-150 + i * 20) * Math.PI / 180;
      var cx = 210 + Math.cos(a) * 158, cy = 210 + Math.sin(a) * 158;
      if (i > 2 && i < 7) { continue; }
      sprinkles += '<div class="abs" style="left:' + (cx - 14).toFixed(0) + 'px;top:' + (cy - 5).toFixed(0) + 'px;width:28px;height:10px;border-radius:5px;background:' +
        cols[i % cols.length] + ';transform:rotate(' + (r() * 180).toFixed(0) + 'deg)"></div>';
    }
  })();

  var donutHTML =
    '<div class="donut" style="position:absolute;left:1330px;top:400px;width:420px;height:560px;opacity:0">' +
      '<div class="d-leg l" style="position:absolute;left:112px;top:372px;width:58px;height:130px;border-radius:26px 26px 20px 20px;transform-origin:50% 6%;background:linear-gradient(180deg,#e0a560 0%,#c07c3a 70%,#9a5c22 100%);box-shadow:inset 6px 0 0 rgba(255,255,255,.22), inset -6px 0 0 rgba(80,40,10,.22)">' +
        '<div class="abs" style="left:-10px;bottom:-18px;width:86px;height:40px;border-radius:20px 30px 16px 16px;background:radial-gradient(circle at 36% 28%,#8a5a2c,#4f2e12 70%);box-shadow:0 6px 0 rgba(30,15,5,.28)"></div></div>' +
      '<div class="d-leg r" style="position:absolute;left:252px;top:372px;width:58px;height:130px;border-radius:26px 26px 20px 20px;transform-origin:50% 6%;background:linear-gradient(180deg,#e0a560 0%,#c07c3a 70%,#9a5c22 100%);box-shadow:inset 6px 0 0 rgba(255,255,255,.22), inset -6px 0 0 rgba(80,40,10,.22)">' +
        '<div class="abs" style="left:-10px;bottom:-18px;width:86px;height:40px;border-radius:20px 30px 16px 16px;background:radial-gradient(circle at 36% 28%,#8a5a2c,#4f2e12 70%);box-shadow:0 6px 0 rgba(30,15,5,.28)"></div></div>' +
      '<div class="d-arm l" style="position:absolute;left:-52px;top:190px;width:100px;height:40px;border-radius:20px;transform-origin:86% 50%;transform:rotate(24deg);background:linear-gradient(180deg,#f0b46a,#c9853f 70%,#a06226 100%);box-shadow:inset 4px 4px 0 rgba(255,255,255,.25), 0 6px 0 rgba(70,35,10,.2)"></div>' +
      '<div class="d-arm r" style="position:absolute;left:372px;top:190px;width:100px;height:40px;border-radius:20px;transform-origin:14% 50%;transform:rotate(-24deg);background:linear-gradient(180deg,#f0b46a,#c9853f 70%,#a06226 100%);box-shadow:inset 4px 4px 0 rgba(255,255,255,.25), 0 6px 0 rgba(70,35,10,.2)"></div>' +
      '<div class="d-ring" style="position:absolute;left:0;top:0;width:420px;height:420px;border-radius:50%;border:104px solid #d99a58;box-shadow:inset 0 0 0 10px #b97c3e, 0 16px 0 rgba(70,30,10,.22)"></div>' +
      '<div class="d-glaze" style="position:absolute;left:5px;top:3px;width:410px;height:410px;border-radius:50%;border:96px solid #ff8fb8;box-shadow:inset 0 0 0 8px #ffc4dd, inset 0 0 0 16px rgba(255,255,255,.18), 0 6px 0 rgba(150,40,90,.2)"></div>' +
      sprinkles +
      '<div class="d-eye l" style="position:absolute;left:86px;top:62px;width:66px;height:66px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#fff,#e9eefc 70%,#c9d2e6 100%);box-shadow:0 5px 0 rgba(80,30,20,.25)">' +
        '<div class="d-pupil" style="position:absolute;left:18px;top:16px;width:30px;height:34px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#4a3555,#1a1020 70%)"></div></div>' +
      '<div class="d-eye r" style="position:absolute;left:268px;top:62px;width:66px;height:66px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#fff,#e9eefc 70%,#c9d2e6 100%);box-shadow:0 5px 0 rgba(80,30,20,.25)">' +
        '<div class="d-pupil" style="position:absolute;left:18px;top:16px;width:30px;height:34px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#4a3555,#1a1020 70%)"></div></div>' +
      '<div class="d-brow l" style="position:absolute;left:84px;top:44px;width:64px;height:14px;border-radius:7px;background:#8a3c1a;transform:rotate(18deg)"></div>' +
      '<div class="d-brow r" style="position:absolute;left:272px;top:44px;width:64px;height:14px;border-radius:7px;background:#8a3c1a;transform:rotate(-18deg)"></div>' +
      '<div class="d-mouth" style="position:absolute;left:152px;top:332px;width:116px;height:54px;border-radius:14px 14px 44px 44px;background:#5e1420;overflow:hidden;box-shadow:inset 0 8px 0 #fff">' +
        '<div class="abs" style="left:22px;bottom:-4px;width:72px;height:30px;border-radius:50%;background:#ff6b7f"></div></div>' +
    '</div>';

  var html =
  '<div class="cam">' +
    /* langit gula-gula */
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#ff8fd0 0%,#ffb6e0 28%,#ffe6a8 62%,#ffe0f0 100%)"></div>' +
    '<div class="abs" style="left:1180px;top:60px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle at 42% 38%,#fffbe0 0%,#ffe98a 40%,#ffb347 78%,rgba(255,150,60,0) 100%)"></div>' +
    '<div class="abs" style="left:1090px;top:-30px;width:540px;height:540px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,250,200,.35) 0%,rgba(255,240,180,0) 68%)"></div>' +
    '<div class="cloud" style="left:120px;top:120px;width:320px;height:74px;background:linear-gradient(180deg,#ffffff 0%,#ffd9ec 100%)"></div>' +
    '<div class="cloud" style="left:720px;top:80px;width:240px;height:58px;background:linear-gradient(180deg,#ffffff 0%,#ffe3f1 100%)"></div>' +
    '<div class="cloud" style="left:1620px;top:170px;width:280px;height:66px;background:linear-gradient(180deg,#ffffff 0%,#ffe0f0 100%)"></div>' +

    /* ais krim gunung */
    '<div class="abs" style="left:-160px;top:430px;width:620px;height:520px;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 38% 26%,#ffffff 0%,#ffc2dc 34%,#ff7fb2 82%);box-shadow:inset -24px -30px 0 rgba(120,20,80,.12)"></div>' +
    scoop(260, 350, 260, '#b9f3d8', '#5fd6a6', true) +
    '<div class="abs" style="left:760px;top:470px;width:560px;height:460px;border-radius:50% 50% 44% 44%;background:radial-gradient(circle at 38% 26%,#ffffff 0%,#fff0b8 34%,#ffd061 84%);box-shadow:inset -24px -30px 0 rgba(140,90,10,.12)"></div>' +
    scoop(1020, 380, 240, '#ffd9a8', '#d99a58', true) +
    '<div class="abs" style="left:1480px;top:420px;width:620px;height:560px;border-radius:50% 50% 44% 44%;background:radial-gradient(circle at 38% 26%,#ffffff 0%,#d9c4ff 34%,#9a7bf0 84%);box-shadow:inset -24px -30px 0 rgba(50,20,110,.14)"></div>' +
    scoop(1640, 330, 250, '#e6ffd0', '#9be36f', true) +

    /* bukit aiskrim */
    '<div class="abs" style="left:-200px;top:770px;width:1500px;height:520px;border-radius:50%;background:linear-gradient(180deg,#fff7fb 0%,#ffd6ea 48%,#ff9ec8 100%)"></div>' +
    '<div class="abs" style="left:900px;top:790px;width:1300px;height:500px;border-radius:50%;background:linear-gradient(180deg,#fffdf0 0%,#ffe9a8 50%,#ffc66b 100%)"></div>' +

    /* sungai coklat */
    '<div class="abs" style="left:-100px;top:880px;width:2120px;height:220px;background:linear-gradient(180deg,#8a4a22 0%,#6a3416 55%,#4f240e 100%)"></div>' +
    '<div class="abs" style="left:-100px;top:890px;width:2120px;height:18px;border-radius:9px;background:linear-gradient(90deg,rgba(255,220,170,0),rgba(255,220,170,.5),rgba(255,220,170,0))"></div>' +
    '<div class="abs" style="left:420px;top:930px;width:320px;height:14px;border-radius:7px;background:rgba(255,220,170,.35)"></div>' +
    '<div class="abs" style="left:1280px;top:960px;width:260px;height:12px;border-radius:6px;background:rgba(255,220,170,.28)"></div>' +

    /* lolipop & gula-gula */
    lolli(100, 690, 190, '#ff5c8a', '#ff9fbc', 260) +
    lolli(560, 760, 150, '#58d6ff', '#a6f0ff', 220) +
    lolli(900, 700, 180, '#ffd23f', '#fff0a0', 300) +
    lolli(1540, 730, 170, '#9a6bff', '#d0b8ff', 270) +
    lolli(1850, 690, 200, '#5fe0a0', '#b8ffd8', 280) +
    gumdrop(360, 866, 110, '#ff7fb2', '#d93a74') +
    gumdrop(1280, 856, 96, '#7fe6ff', '#2a9fd6') +
    gumdrop(1730, 872, 120, '#c8a2ff', '#7a4de0') +
    gumdrop(60, 920, 130, '#ffe36b', '#e0a800') +

    /* rumah cupcake */
    '<div class="abs" style="left:1740px;top:470px;width:260px;height:400px">' +
      '<div class="abs" style="left:270px;top:120px;width:60px;height:220px;border-radius:30px;background:linear-gradient(180deg,#e0a560,#b97c3e);transform-origin:50% 100%;transform:rotate(-14deg)"></div>' +
      '<div class="abs" style="left:20px;top:170px;width:220px;height:240px;border-radius:26px 26px 40px 40px;background:linear-gradient(180deg,#ff9fc4 0%,#ff7fb0 40%,#e85e92 100%);box-shadow:inset 12px 0 0 rgba(255,255,255,.25), inset -12px 0 0 rgba(140,20,70,.25)"></div>' +
      '<div class="abs" style="left:0;top:60px;width:260px;height:150px;border-radius:130px 130px 40px 40px;background:radial-gradient(circle at 36% 28%,#ffffff 0%,#fff0b8 45%,#ffcf6b 100%);box-shadow:0 10px 0 rgba(140,70,10,.25)"></div>' +
      '<div class="abs" style="left:84px;top:0;width:92px;height:82px;border-radius:46px 46px 42px 42px;background:radial-gradient(circle at 36% 30%,#fff,#ffe0ee 60%,#ffb3d1 100%)"></div>' +
      '<div class="abs" style="left:112px;top:-32px;width:36px;height:36px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ff9a9a,#e2203a 70%)"></div>' +
      '<div class="abs" style="left:82px;top:260px;width:44px;height:80px;border-radius:22px 22px 8px 8px;background:#8a4a22"></div>' +
      '<div class="abs" style="left:146px;top:268px;width:30px;height:30px;border-radius:50%;background:#ffd23f;box-shadow:0 0 14px rgba(255,210,60,.8)"></div>' +
    '</div>' +

    /* marshmallow pendaratan */
    '<div class="marsh" style="position:absolute;left:430px;top:796px;width:520px;height:170px;border-radius:90px;background:radial-gradient(circle at 38% 24%,#ffffff 0%,#fff3fa 45%,#ffd6ea 100%);box-shadow:inset -18px -22px 0 rgba(200,110,160,.2), 0 18px 0 rgba(150,60,110,.22);transform-origin:50% 100%"></div>' +
    '<div class="marsh2" style="position:absolute;left:900px;top:842px;width:300px;height:130px;border-radius:70px;background:radial-gradient(circle at 38% 24%,#ffffff 0%,#fff7d6 50%,#ffe1a0 100%);box-shadow:inset -14px -18px 0 rgba(180,130,40,.18), 0 14px 0 rgba(120,80,20,.2);transform-origin:50% 100%"></div>' +

    /* donat hidup (muncul 16.6 s) */
    donutHTML +

    /* zarah udara */
    '<div class="abs candyf" style="left:300px;top:320px;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,#ff7fb2 60%,#d93a74)"></div>' +
    '<div class="abs candyf" style="left:780px;top:250px;width:38px;height:38px;border-radius:10px;transform:rotate(24deg);background:radial-gradient(circle at 34% 28%,#fff,#7fe6ff 60%,#2a9fd6)"></div>' +
    '<div class="abs candyf" style="left:1240px;top:330px;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,#ffe36b 60%,#e0a800)"></div>' +
    '<div class="abs candyf" style="left:1620px;top:260px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 34% 28%,#fff,#c8a2ff 60%,#7a4de0)"></div>' +
    B.sparkles(14, 100, 200, 1700, 600, 77, 22) +

    /* watak */
    '<div class="gsh pink" style="left:640px;top:884px;width:250px;height:46px"></div>' +
    B.bobo('left:614px;top:480px;') +
    '<div class="gsh pink" style="left:996px;top:806px;width:170px;height:34px;opacity:.6"></div>' +
    B.piko('left:1000px;top:576px;') +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;
    /* kamera lembut sepanjang babak */
    tl.fromTo(q('.cam'), { scale: 1.06, x: -30, y: 0 }, { scale: 1, x: 0, y: 0, duration: 4.5, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { x: -46, y: -22, scale: 1.04, duration: 13.5, ease: 'sine.inOut' }, T + 5.4);
    tl.to(q('.cam'), { x: -140, y: -30, scale: 0.96, duration: 2.2, ease: 'power2.inOut' }, T + 17.3);

    /* jatuh melalui portal & mendarat (3.2 s) */
    tl.set(q('.bobo'), { y: -860, rotation: -220, scale: 1.12 }, T + 0.55);
    tl.set(q('.piko'), { y: -780, x: 90, rotation: 150, scale: 1.2 }, T + 0.55);
    tl.to(q('.bobo'), { y: 0, rotation: 0, duration: 2.55, ease: 'power2.in' }, T + 0.65);
    tl.to(q('.piko'), { y: 0, x: 0, rotation: 0, duration: 2.35, ease: 'power2.in' }, T + 0.85);
    tl.to(q('.marsh'), { scaleY: 0.78, scaleX: 1.08, duration: 0.14, ease: 'power2.out' }, T + 3.2);
    tl.to(q('.marsh'), { scaleY: 1, scaleX: 1, duration: 0.85, ease: 'elastic.out(1,0.45)' }, T + 3.34);
    tl.to(q('.marsh2'), { scaleY: 0.84, duration: 0.12, ease: 'power2.out' }, T + 3.12);
    tl.to(q('.marsh2'), { scaleY: 1, duration: 0.7, ease: 'elastic.out(1,0.5)' }, T + 3.24);
    /* squash Bobo */
    tl.to(q('.bobo'), { scaleX: 1.42, scaleY: 0.72, duration: 0.12, ease: 'power2.out' }, T + 3.2);
    tl.to(q('.bobo'), { scaleX: 1.05, scaleY: 1.12, duration: 0.42, ease: 'elastic.out(1,0.45)' }, T + 3.32);
    tl.to(q('.bobo'), { scaleX: 1.12, scaleY: 1.12, duration: 0.3, ease: 'sine.out' }, T + 3.62);
    B.brows(tl, q, true, 18, T + 3.35);
    tl.to(q('.b-eye'), { scaleY: 0.14, duration: 0.08 }, T + 3.5);
    tl.to(q('.b-eye'), { scaleY: 1, duration: 0.12 }, T + 3.58);

    /* Piko bangkit & mengimbas */
    tl.to(q('.piko'), { y: -16, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 15, immediateRender: false }, T + 3.4);
    B.pikoMood(tl, q, 'wow', T + 3.5, 0.3);
    tl.to(q('.p-glow'), { scaleX: 1.14, opacity: 0.7, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 14, immediateRender: false }, T + 3.4);

    /* Bobo teruja */
    tl.to(q('.bobo'), { y: -70, duration: 0.36, ease: 'power2.out' }, T + 4.15);
    tl.to(q('.bobo'), { y: 0, duration: 0.32, ease: 'power2.in' }, T + 4.51);
    tl.to(q('.bobo'), { scaleX: 1.22, scaleY: 0.9, duration: 0.1 }, T + 4.83);
    tl.to(q('.bobo'), { scaleX: 1.12, scaleY: 1.12, duration: 0.3, ease: 'back.out(2)' }, T + 4.93);
    tl.to(q('.b-arm.r'), { rotation: -118, duration: 0.35, ease: 'back.out(2)' }, T + 4.2);
    tl.to(q('.b-arm.l'), { rotation: 100, duration: 0.35, ease: 'back.out(2)' }, T + 4.25);
    B.say(tl, q, 'bobo', T + 4.8, 4.44);
    B.look(tl, q, 'bobo', -5, -3, T + 5.0, 0.35);
    B.look(tl, q, 'bobo', 6, -2, T + 8.6, 0.4);
    tl.to(q('.bobo'), { rotation: 4, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 9.5);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 0.4, ease: 'back.out(2)' }, T + 10.4);
    tl.to(q('.b-arm.l'), { rotation: 10, duration: 0.4, ease: 'back.out(2)' }, T + 10.4);

    /* Piko beri amaran */
    B.look(tl, q, 'piko', -6, 0, T + 11.6, 0.3);
    B.pikoMood(tl, q, 'panic', T + 11.7, 0.3);
    tl.to(q('.piko'), { x: -50, duration: 1.2, ease: 'sine.inOut' }, T + 11.7);
    B.say(tl, q, 'piko', T + 12.0, 5.304);
    tl.to(q('.p-arm.l'), { rotation: -54, duration: 0.3, ease: 'back.out(2)' }, T + 12.2);
    tl.to(q('.p-arm.r'), { rotation: 54, duration: 0.3, ease: 'back.out(2)' }, T + 12.2);
    tl.to(q('.p-bulb'), { scale: 1.25, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 13 }, T + 12.0);
    B.look(tl, q, 'bobo', -6, -2, T + 12.3, 0.4);
    B.brows(tl, q, true, 8, T + 12.4);
    B.blink(tl, q, 'bobo', T + 14.6);

    /* gula-gula terapung */
    tl.to(q('.candyf'), { y: -26, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 0.3);
    tl.to(q('.spk'), { scale: 1.5, opacity: 0.35, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 11, immediateRender: false }, T + 0.8);

    /* 16.6 s: donat hidup muncul! */
    tl.set(q('.donut'), { opacity: 1, y: 260, x: 80, scale: 0.9 }, T + 16.5);
    tl.to(q('.donut'), { y: 0, x: 0, scale: 1, duration: 1.1, ease: 'back.out(1.6)' }, T + 16.55);
    tl.to(q('.donut'), { x: -24, duration: 0.26, ease: 'sine.inOut' }, T + 18.1);
    tl.to(q('.donut'), { x: -70, duration: 0.26, ease: 'sine.inOut' }, T + 18.36);
    tl.to(q('.donut'), { x: -116, duration: 0.26, ease: 'sine.inOut' }, T + 18.62);
    tl.to(q('.donut'), { x: -170, duration: 0.42, ease: 'power2.in' }, T + 18.88);
    /* langkah donat */
    tl.to(q('.d-leg.l'), { rotation: 24, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 17.9);
    tl.to(q('.d-leg.r'), { rotation: -24, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 18.02);
    tl.to(q('.d-arm.l'), { rotation: 44, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 18.0);
    tl.to(q('.d-arm.r'), { rotation: -44, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 18.0);
    tl.to(q('.d-pupil'), { x: -16, y: 10, duration: 0.4, ease: 'power2.out' }, T + 17.2);
    B.pikoMood(tl, q, 'panic', T + 17.9, 0.25);
    tl.to(q('.piko'), { x: -80, duration: 0.6, ease: 'power2.out' }, T + 18.1);
    B.brows(tl, q, true, 22, T + 18.0);
    B.look(tl, q, 'bobo', 9, -4, T + 18.0, 0.35);
    tl.to(q('.b-mouth'), { scaleY: 1, duration: 0.22, ease: 'back.out(2)' }, T + 18.2);
    tl.to(q('.b-arm.l'), { rotation: 110, duration: 0.3, ease: 'back.out(2)' }, T + 18.3);
    tl.to(q('.b-arm.r'), { rotation: -110, duration: 0.3, ease: 'back.out(2)' }, T + 18.3);
    tl.to(q('.bobo'), { x: -60, duration: 0.7, ease: 'power2.out' }, T + 18.7);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
