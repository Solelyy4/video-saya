/* Scene 11 — Bandar Bawah Laut (200–220s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* kubah bandar */
  var city = '';
  (function () {
    var r = B.rng(1112), cols = ['#7fe6ff', '#ffb0e8', '#ffe27a', '#b6a0ff'], xs = [50, 140, 230, 330, 420, 520, 620];
    for (var i = 0; i < xs.length; i++) {
      var w = 62 + Math.floor(r() * 34), h = 150 + Math.floor(r() * 190);
      city += '<div style="position:absolute;left:' + xs[i] + 'px;bottom:0;width:' + w + 'px;height:' + h + 'px;border-radius:14px 14px 0 0;' +
        'background:linear-gradient(180deg,#5a8ae0 0%,#2a4a9a 55%,#152a6a 100%);box-shadow:inset 0 6px 0 rgba(200,230,255,.35),inset -8px 0 0 rgba(5,15,60,.35)">';
      for (var j = 0; j < 4; j++) {
        for (var k = 0; k < 2; k++) {
          var lit = r() > 0.3;
          city += '<div style="position:absolute;left:' + (10 + k * (w - 34) / 2 + 4) + 'px;top:' + (20 + j * 34) + 'px;width:18px;height:18px;border-radius:4px;' +
            'background:' + (lit ? cols[Math.floor(r() * 4)] : 'rgba(10,20,60,.7)') + ';box-shadow:' + (lit ? '0 0 10px rgba(140,220,255,.5)' : 'none') + '"></div>';
        }
      }
      city += '</div>';
    }
  })();

  /* tumbuhan laut */
  function weed(left, top, h, c1, c2, rot) {
    return '<div class="weed" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:36px;height:' + h + 'px;transform-origin:50% 100%;transform:rotate(' + rot + 'deg)">' +
      '<div style="position:absolute;left:10px;top:0;width:16px;height:' + h + 'px;border-radius:10px;background:linear-gradient(180deg,' + c1 + ' 0%,' + c2 + ' 100%);box-shadow:inset 4px 0 0 rgba(255,255,255,.18)"></div>' +
      '<div style="position:absolute;left:16px;top:' + Math.round(h * 0.25) + 'px;width:30px;height:22px;border-radius:0 100% 0 100%;background:' + c1 + ';transform:rotate(-18deg)"></div>' +
      '<div style="position:absolute;left:-12px;top:' + Math.round(h * 0.5) + 'px;width:30px;height:22px;border-radius:100% 0 100% 0;background:' + c2 + ';transform:rotate(14deg)"></div>' +
    '</div>';
  }

  /* bas penyu */
  var passengers = '';
  (function () {
    var cols = ['#ffb0e8', '#ffe27a', '#8ff0d0', '#c9a0ff'];
    for (var i = 0; i < 4; i++) {
      passengers += '<div style="position:absolute;left:' + (66 + i * 64) + 'px;top:52px;width:48px;height:48px;border-radius:50%;background:rgba(190,240,255,.55);box-shadow:inset 0 0 0 5px rgba(255,255,255,.45),0 0 12px rgba(160,230,255,.4)">' +
        '<div style="position:absolute;left:11px;top:13px;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ffffff 0%,' + cols[i] + ' 45%,#7a4ad0 100%)">' +
          '<div style="position:absolute;left:6px;top:8px;width:6px;height:7px;border-radius:50%;background:#1a1430"></div>' +
          '<div style="position:absolute;left:15px;top:8px;width:6px;height:7px;border-radius:50%;background:#1a1430"></div>' +
        '</div></div>';
    }
  })();
  var turtle =
    '<div class="turtle" style="position:absolute;left:1700px;top:150px;width:420px;height:250px">' +
      '<div style="position:absolute;left:20px;top:118px;width:90px;height:44px;border-radius:40% 40% 60% 60%;background:linear-gradient(180deg,#9fe8b0 0%,#4cb878 100%);transform:rotate(18deg);box-shadow:inset 0 5px 0 rgba(255,255,255,.35)"></div>' +
      '<div style="position:absolute;left:20px;top:10px;width:90px;height:44px;border-radius:60% 60% 40% 40%;background:linear-gradient(180deg,#9fe8b0 0%,#4cb878 100%);transform:rotate(-18deg);box-shadow:inset 0 5px 0 rgba(255,255,255,.35)"></div>' +
      '<div style="position:absolute;left:300px;top:132px;width:78px;height:40px;border-radius:40% 60% 40% 60%;background:linear-gradient(180deg,#9fe8b0 0%,#4cb878 100%);transform:rotate(-14deg)"></div>' +
      '<div style="position:absolute;left:326px;top:36px;width:84px;height:76px;border-radius:50% 54% 50% 46%;background:radial-gradient(circle at 38% 30%,#d6ffd8 0%,#8fe6a0 40%,#3fa86a 100%);box-shadow:inset -8px -8px 0 rgba(10,70,40,.25)">' +
        '<div style="position:absolute;left:42px;top:22px;width:20px;height:22px;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 4px #1f6a44"><div style="position:absolute;left:6px;top:6px;width:8px;height:9px;border-radius:50%;background:#12241a"></div></div>' +
        '<div style="position:absolute;left:50px;top:48px;width:22px;height:10px;border-radius:6px;background:#1f6a44"></div>' +
      '</div>' +
      '<div style="position:absolute;left:40px;top:34px;width:280px;height:150px;border-radius:50% 50% 46% 46% / 56% 56% 44% 44%;background:radial-gradient(circle at 36% 24%,#c8f7a0 0%,#5fc47a 34%,#2f8a5a 72%,#175a44 100%);box-shadow:inset 0 10px 0 rgba(255,255,255,.28),inset -14px -14px 0 rgba(6,50,35,.3),0 12px 0 rgba(6,40,60,.3)"></div>' +
      '<div style="position:absolute;left:56px;top:46px;width:246px;height:126px;border-radius:50%;border:10px solid rgba(255,255,255,.28)"></div>' +
      passengers +
      '<div style="position:absolute;left:52px;top:140px;width:96px;height:40px;border-radius:14px;background:linear-gradient(180deg,#ffe27a 0%,#ffb02e 100%);box-shadow:0 6px 0 rgba(60,30,0,.3);transform:rotate(-8deg)">' +
        '<div style="position:absolute;left:14px;top:8px;width:68px;height:10px;border-radius:5px;background:rgba(80,40,0,.55)"></div>' +
        '<div style="position:absolute;left:20px;top:22px;width:56px;height:10px;border-radius:5px;background:rgba(80,40,0,.45)"></div>' +
      '</div>' +
    '</div>';

  /* sotong chef */
  var tents = '';
  (function () {
    var xs = [52, 80, 108, 138, 168, 198, 228, 258], rots = [-34, -24, -14, -5, 5, 14, 24, 34];
    for (var i = 0; i < 8; i++) {
      tents += '<div class="tent" style="left:' + xs[i] + 'px;transform:rotate(' + rots[i] + 'deg)"></div>';
    }
  })();
  var octo =
    '<div class="octo" style="left:560px;top:360px;transform:scale(1.1)">' +
      tents +
      '<div class="octo-body"></div>' +
      '<div class="octo-hat">' +
        '<div class="oh-puff a"></div><div class="oh-puff b"></div><div class="oh-puff c"></div>' +
        '<div class="oh-base"></div>' +
      '</div>' +
      '<div class="octo-eye l"><div class="octo-pupil"></div></div>' +
      '<div class="octo-eye r"><div class="octo-pupil"></div></div>' +
      '<div class="octo-cheek l"></div><div class="octo-cheek r"></div>' +
      '<div class="octo-mouth"></div>' +
      /* senduk kayu */
      '<div class="ladle" style="position:absolute;left:322px;top:236px;width:18px;height:150px;border-radius:9px;transform-origin:50% 0;transform:rotate(34deg)">' +
        '<div style="position:absolute;left:4px;top:0;width:10px;height:124px;border-radius:5px;background:linear-gradient(90deg,#e0b078,#a06a34)"></div>' +
        '<div style="position:absolute;left:-8px;top:112px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#f0c088,#96602a 75%);box-shadow:inset 0 -5px 0 rgba(60,30,0,.3)"></div>' +
      '</div>' +
    '</div>';

  /* periuk mi */
  var noodles = '';
  (function () {
    var r = B.rng(1113);
    for (var i = 0; i < 7; i++) {
      var x = 34 + i * 26, y = 54 + Math.floor(r() * 18);
      noodles += '<div class="noodle" style="position:absolute;left:' + x + 'px;top:' + y + 'px;width:64px;height:10px;border-radius:5px;' +
        'background:linear-gradient(90deg,rgba(255,240,170,0),#fff0a8 30%,#ffd45a 70%,rgba(255,220,120,0));transform:rotate(' + (-14 + i * 5) + 'deg)"></div>';
    }
  })();
  var pot =
    '<div class="pot" style="position:absolute;left:770px;top:716px;width:260px;height:176px">' +
      /* stim */
      '<div class="psteam" style="position:absolute;left:56px;top:-130px;width:26px;height:150px;border-radius:14px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.75))"></div>' +
      '<div class="psteam" style="position:absolute;left:116px;top:-170px;width:32px;height:180px;border-radius:16px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.65))"></div>' +
      '<div class="psteam" style="position:absolute;left:178px;top:-140px;width:24px;height:150px;border-radius:12px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.7))"></div>' +
      /* pemegang */
      '<div style="position:absolute;left:-20px;top:44px;width:40px;height:28px;border-radius:12px;background:linear-gradient(180deg,#5a6a86,#2a3450);box-shadow:inset 0 4px 0 rgba(255,255,255,.2)"></div>' +
      '<div style="position:absolute;left:236px;top:44px;width:40px;height:28px;border-radius:12px;background:linear-gradient(180deg,#5a6a86,#2a3450);box-shadow:inset 0 4px 0 rgba(255,255,255,.2)"></div>' +
      /* badan periuk */
      '<div style="position:absolute;left:0;top:24px;width:260px;height:140px;border-radius:26px 26px 70px 70px;background:radial-gradient(circle at 34% 24%,#ffb0a0 0%,#e05a4a 32%,#a82a26 70%,#5a1418 100%);box-shadow:inset 0 10px 0 rgba(255,255,255,.25),inset -14px -10px 0 rgba(40,5,10,.35),0 12px 0 rgba(0,20,40,.35)"></div>' +
      /* rim & kuah */
      '<div style="position:absolute;left:-12px;top:8px;width:284px;height:44px;border-radius:50%;background:linear-gradient(180deg,#ffe27a 0%,#d9a03a 60%,#8a5a1a 100%);box-shadow:0 6px 0 rgba(40,10,0,.3)"></div>' +
      '<div style="position:absolute;left:4px;top:16px;width:252px;height:30px;border-radius:50%;background:radial-gradient(ellipse at 40% 36%,#ffe9a8 0%,#f0b040 46%,#c86a1e 100%)"></div>' +
      noodles +
      '<div style="position:absolute;left:70px;top:12px;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff,#ffd0a0 60%,#d88a40 100%)"></div>' +
      '<div style="position:absolute;left:160px;top:16px;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#b6ff9a,#3fa85a 70%)"></div>' +
    '</div>';

  /* ikan bertopi */
  function hatFish(left, top, sc, c1, c2, hat) {
    return '<div class="fish" style="left:' + left + 'px;top:' + top + 'px;width:170px;height:96px;transform:scale(' + sc + ')">' +
      '<div class="ft" style="background:linear-gradient(135deg,' + c1 + ' 0%,' + c2 + ' 100%)"></div>' +
      '<div class="fb" style="background:radial-gradient(circle at 36% 28%,#ffffff 0%,' + c1 + ' 32%,' + c2 + ' 100%)"></div>' +
      '<div class="fw" style="background:linear-gradient(180deg,' + c1 + ' 0%,' + c2 + ' 100%)"></div>' +
      '<div class="fs"></div><div class="fe"></div>' +
      hat +
    '</div>';
  }
  var topHat =
    '<div class="fhat" style="position:absolute;left:74px;top:-38px;width:62px;height:46px">' +
      '<div style="position:absolute;left:0;top:28px;width:62px;height:14px;border-radius:50%;background:#1a1a2a;box-shadow:0 4px 0 rgba(0,0,0,.25)"></div>' +
      '<div style="position:absolute;left:12px;top:0;width:38px;height:40px;border-radius:8px 8px 4px 4px;background:linear-gradient(180deg,#3a3a52,#101018 70%)"></div>' +
      '<div style="position:absolute;left:12px;top:26px;width:38px;height:9px;background:#f03a4a"></div>' +
    '</div>';
  var bowHat =
    '<div class="fhat" style="position:absolute;left:70px;top:-22px;width:70px;height:30px">' +
      '<div style="position:absolute;left:0;top:14px;width:70px;height:12px;border-radius:50%;background:#ffe27a;box-shadow:0 4px 0 rgba(0,0,0,.2)"></div>' +
      '<div style="position:absolute;left:14px;top:0;width:42px;height:24px;border-radius:50% 50% 20% 20%;background:linear-gradient(180deg,#fff3c0,#ffb02e)"></div>' +
      '<div style="position:absolute;left:28px;top:6px;width:14px;height:12px;border-radius:50%;background:#ff5a8a"></div>' +
    '</div>';

  var bubbles = B.bubbles(26, 70, 360, 1780, 600, 1111, 12, 36);

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#041e40 0%,#0a3f6e 28%,#0e6184 56%,#0b4a72 80%,#062c4e 100%)"></div>' +
    /* sinar cahaya bawah air */
    '<div style="position:absolute;left:180px;top:-160px;width:190px;height:1150px;transform-origin:50% 0;transform:rotate(14deg);background:linear-gradient(180deg,rgba(160,240,255,.26),rgba(160,240,255,0));border-radius:90px"></div>' +
    '<div style="position:absolute;left:640px;top:-160px;width:150px;height:1150px;transform-origin:50% 0;transform:rotate(6deg);background:linear-gradient(180deg,rgba(190,250,255,.22),rgba(190,250,255,0));border-radius:90px"></div>' +
    '<div style="position:absolute;left:1180px;top:-160px;width:170px;height:1150px;transform-origin:50% 0;transform:rotate(-6deg);background:linear-gradient(180deg,rgba(160,230,255,.22),rgba(160,230,255,0));border-radius:90px"></div>' +
    '<div style="position:absolute;left:1550px;top:-160px;width:190px;height:1150px;transform-origin:50% 0;transform:rotate(-14deg);background:linear-gradient(180deg,rgba(180,240,255,.20),rgba(180,240,255,0));border-radius:90px"></div>' +
    bubbles +

    /* kubah bandar bawah laut */
    '<div class="dome" style="position:absolute;left:510px;top:200px;width:900px;height:640px">' +
      '<div style="position:absolute;left:-30px;top:-30px;width:960px;height:700px;border-radius:50%;background:radial-gradient(ellipse at 50% 60%,rgba(140,220,255,.30) 0%,rgba(120,200,255,.10) 55%,rgba(120,200,255,0) 72%)"></div>' +
      '<div style="position:absolute;left:0;top:70px;width:900px;height:570px;border-radius:450px 450px 20px 20px;overflow:hidden;' +
        'background:linear-gradient(180deg,rgba(180,240,255,.30) 0%,rgba(110,200,240,.22) 40%,rgba(40,110,180,.30) 100%);' +
        'box-shadow:inset 0 0 0 10px rgba(200,246,255,.55),inset 30px 30px 0 rgba(255,255,255,.14),0 0 50px rgba(120,220,255,.5)">' +
        '<div style="position:absolute;left:0;bottom:0;width:100%;height:70px;background:linear-gradient(180deg,#1f5a8a,#0e3258)"></div>' +
        '<div style="position:absolute;left:60px;bottom:56px;width:780px;height:470px">' + city + '</div>' +
        '<div style="position:absolute;left:90px;top:80px;width:120px;height:280px;border-radius:80px;background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0));transform:rotate(24deg)"></div>' +
      '</div>' +
      '<div style="position:absolute;left:-14px;top:626px;width:928px;height:26px;border-radius:13px;background:linear-gradient(180deg,#8fe0ff 0%,#3a8ac0 100%);box-shadow:0 8px 0 rgba(4,20,50,.35),0 0 30px rgba(120,220,255,.5)"></div>' +
    '</div>' +

    /* bas penyu */
    turtle +

    /* dasar laut */
    '<div style="position:absolute;left:-80px;top:836px;width:2080px;height:320px;border-radius:50% 50% 0 0;background:radial-gradient(ellipse at 50% 8%,#f0d090 0%,#d0a260 22%,#7a6a4a 50%,#1e3a4e 100%)"></div>' +
    '<div style="position:absolute;left:60px;top:850px;width:420px;height:34px;border-radius:17px;background:radial-gradient(ellipse at center,rgba(160,240,255,.4),rgba(160,240,255,0) 72%)"></div>' +
    '<div style="position:absolute;left:1120px;top:862px;width:520px;height:38px;border-radius:19px;background:radial-gradient(ellipse at center,rgba(255,200,240,.35),rgba(255,200,240,0) 72%)"></div>' +

    /* batu & tumbuhan */
    '<div style="position:absolute;left:20px;top:780px;width:190px;height:130px;border-radius:46% 54% 20% 20% / 64% 58% 20% 20%;background:radial-gradient(circle at 36% 26%,#6a9ab0 0%,#2a5a7a 55%,#12304a 100%);box-shadow:inset -10px -10px 0 rgba(4,20,40,.3)"></div>' +
    '<div style="position:absolute;left:1700px;top:760px;width:230px;height:150px;border-radius:54% 46% 20% 20% / 60% 62% 20% 20%;background:radial-gradient(circle at 36% 26%,#6a9ab0 0%,#2a5a7a 55%,#12304a 100%);box-shadow:inset -10px -10px 0 rgba(4,20,40,.3)"></div>' +
    weed(170, 700, 170, '#4fe0a8', '#1f8a6a', -6) +
    weed(230, 730, 130, '#7ff0c8', '#2aa08a', 8) +
    weed(1680, 690, 180, '#ff9fd8', '#b83a9a', 6) +
    weed(1760, 730, 130, '#ffc0e8', '#d05ab0', -8) +
    /* karang */
    '<div style="position:absolute;left:90px;top:818px;width:120px;height:80px">' +
      '<div style="position:absolute;left:10px;top:22px;width:34px;height:60px;border-radius:18px 18px 8px 8px;background:linear-gradient(180deg,#ff9fb0,#d04a6a);box-shadow:inset 4px 4px 0 rgba(255,255,255,.3)"></div>' +
      '<div style="position:absolute;left:44px;top:0;width:36px;height:82px;border-radius:18px 18px 8px 8px;background:linear-gradient(180deg,#ffb9c8,#e05a7a);box-shadow:inset 4px 4px 0 rgba(255,255,255,.3)"></div>' +
      '<div style="position:absolute;left:80px;top:24px;width:32px;height:58px;border-radius:16px 16px 8px 8px;background:linear-gradient(180deg,#ff9fb0,#d04a6a);box-shadow:inset 4px 4px 0 rgba(255,255,255,.3)"></div>' +
    '</div>' +
    '<div style="position:absolute;left:1540px;top:820px;width:110px;height:70px">' +
      '<div style="position:absolute;left:6px;top:20px;width:30px;height:52px;border-radius:16px 16px 8px 8px;background:linear-gradient(180deg,#ffe27a,#e0a02a)"></div>' +
      '<div style="position:absolute;left:40px;top:0;width:32px;height:72px;border-radius:16px 16px 8px 8px;background:linear-gradient(180deg,#fff0a8,#f0b03a)"></div>' +
      '<div style="position:absolute;left:76px;top:22px;width:28px;height:50px;border-radius:14px 14px 8px 8px;background:linear-gradient(180deg,#ffe27a,#e0a02a)"></div>' +
    '</div>' +

    /* ikan bertopi */
    hatFish(1470, 560, 0.95, '#ff9fc8', '#d03a9a', topHat) +
    hatFish(1740, 330, 0.66, '#8ff0ff', '#2a8ad8', bowHat) +
    hatFish(120, 380, 0.7, '#ffe27a', '#e08a1e', topHat) +

    /* sotong & periuk */
    octo + pot +

    /* zarah */
    B.sparkles(22, 120, 180, 1700, 680, 1114, 18) +

    /* watak */
    '<div class="gsh" style="left:212px;top:866px;width:300px;height:48px;opacity:.55"></div>' +
    B.bobo('left:220px;top:560px;transform:scale(1.12);z-index:10') +
    '<div class="gsh" style="left:1100px;top:790px;width:170px;height:30px;opacity:.35"></div>' +
    B.piko('left:1110px;top:540px;transform:scale(1.1);z-index:10') +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;

    /* kamera: apungan lembut bawah air */
    tl.fromTo(q('.cam'), { scale: 1.08, x: -22, y: 10 }, { scale: 1.0, x: 0, y: 0, duration: 4.4, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.05, x: 26, y: -8, duration: 8.6, ease: 'sine.inOut' }, T + 4.4);
    tl.to(q('.cam'), { scale: 1.0, x: 0, y: 0, duration: 7.0, ease: 'sine.inOut' }, T + 13.0);

    /* gelembung naik */
    tl.to(q('.bub'), { y: -1100, duration: 24, ease: 'none', stagger: { each: 0.95, from: 'random' } }, T);
    tl.to(q('.spk'), { scale: 1.5, opacity: 0.35, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 11, stagger: 0.06, immediateRender: false }, T + 0.5);

    /* bas penyu berenang perlahan */
    tl.fromTo(q('.turtle'), { x: 60 }, { x: -2200, duration: 20, ease: 'none' }, T);
    tl.to(q('.turtle'), { y: -22, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, T + 0.2);
    tl.to(q('.turtle'), { rotation: -3, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.2);

    /* sotong: tangan bergoyang & mengacau */
    tl.to(q('.tent'), { rotation: '+=9', duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 23, stagger: 0.09, immediateRender: false }, T + 0.4);
    tl.to(q('.ladle'), { rotation: 24, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 19, immediateRender: false }, T + 0.6);
    tl.to(q('.psteam'), { y: -26, opacity: 0.5, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 15, stagger: 0.25, immediateRender: false }, T + 0.5);
    tl.to(q('.noodle'), { x: 10, rotation: '+=8', duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 13, stagger: 0.12, immediateRender: false }, T + 0.8);
    tl.to(q('.octo'), { y: -10, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: 10, immediateRender: false }, T + 0.3);
    tl.to(q('.weed'), { rotation: '+=7', duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: 9, stagger: 0.3, immediateRender: false }, T + 0.2);

    /* ikan-ikan */
    tl.to(q('.fish'), { y: -34, duration: 1.9, ease: 'sine.inOut', yoyo: true, repeat: 8, stagger: 0.4, immediateRender: false }, T + 0.4);
    tl.to(q('.fish'), { x: -50, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: 4, stagger: 0.6, immediateRender: false }, T + 0.7);

    /* kelip mata sotong & pelanggan */
    tl.to(q('.octo-eye'), { scaleY: 0.12, duration: 0.1, ease: 'power2.in' }, T + 4.2);
    tl.to(q('.octo-eye'), { scaleY: 1, duration: 0.16, ease: 'power2.out' }, T + 4.32);
    tl.to(q('.octo-pupil'), { x: -7, duration: 0.5, ease: 'sine.inOut' }, T + 4.8);
    tl.to(q('.octo-pupil'), { x: 0, y: 3, duration: 0.6, ease: 'sine.inOut' }, T + 11.8);
    tl.to(q('.octo-pupil'), { x: 6, y: 0, duration: 0.5, ease: 'sine.inOut' }, T + 15.4);
    tl.to(q('.octo-eye'), { scaleY: 0.12, duration: 0.1, ease: 'power2.in' }, T + 15.2);
    tl.to(q('.octo-eye'), { scaleY: 1, duration: 0.16, ease: 'power2.out' }, T + 15.32);
    tl.to(q('.octo-mouth'), { scaleY: 1.3, scaleX: 1.1, duration: 0.5, ease: 'back.out(2)' }, T + 11.6);

    /* Bobo & Piko terapung */
    tl.fromTo(q('.bobo'), { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power2.out' }, T + 0.6);
    tl.fromTo(q('.piko'), { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: 'power2.out' }, T + 0.8);
    tl.to(q('.bobo'), { y: -9, duration: 1.5, ease: 'sine.inOut', yoyo: true, repeat: 10, immediateRender: false }, T + 1.8);
    tl.to(q('.piko'), { y: -18, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 12, immediateRender: false }, T + 2.15);
    tl.to(q('.p-glow'), { scaleX: 1.14, opacity: 0.68, duration: 0.65, ease: 'sine.inOut', yoyo: true, repeat: 26, immediateRender: false }, T + 1.9);

    /* dialog 1: Bobo (5.4 s) */
    B.pikoMood(tl, q, 'wow', T + 3.2, 0.35);
    B.brows(tl, q, true, 14, T + 4.9);
    B.look(tl, q, 'bobo', 8, 2, T + 5.0, 0.45);
    B.look(tl, q, 'bobo', 6, 3, T + 7.4, 0.4);
    B.say(tl, q, 'bobo', T + 5.4, 3.69);
    tl.to(q('.b-arm.r'), { rotation: -98, duration: 0.4, ease: 'back.out(2)' }, T + 5.3);
    tl.to(q('.b-arm.r'), { rotation: -58, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 6.0);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 0.45, ease: 'power2.out' }, T + 9.3);
    tl.to(q('.b-arm.l'), { rotation: 40, duration: 0.4, ease: 'back.out(2)' }, T + 5.5);
    tl.to(q('.b-arm.l'), { rotation: 10, duration: 0.45, ease: 'power2.out' }, T + 9.3);
    B.blink(tl, q, 'bobo', T + 10.6);

    /* dialog 2: Piko (12.6 s) */
    B.look(tl, q, 'piko', 7, 0, T + 12.0, 0.4);
    B.pikoMood(tl, q, 'happy', T + 12.3, 0.35);
    B.say(tl, q, 'piko', T + 12.6, 4.5);
    tl.to(q('.p-arm.l'), { rotation: -48, duration: 0.35, ease: 'back.out(2)' }, T + 12.5);
    tl.to(q('.p-arm.r'), { rotation: 48, duration: 0.35, ease: 'back.out(2)' }, T + 12.5);
    tl.to(q('.p-arm.l'), { rotation: -14, duration: 0.65, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 13.2);
    tl.to(q('.p-arm.r'), { rotation: 14, duration: 0.65, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 13.2);
    B.look(tl, q, 'bobo', 7, -1, T + 13.4, 0.45);
    B.brows(tl, q, true, 8, T + 13.6);
    B.look(tl, q, 'piko', 5, 2, T + 17.2, 0.4);
    B.pikoMood(tl, q, 'normal', T + 17.4, 0.4);
    B.blink(tl, q, 'bobo', T + 18.0);

    /* sotong melambai selamat tinggal */
    tl.to(q('.octo'), { x: -30, rotation: -4, duration: 1.4, ease: 'sine.inOut' }, T + 17.6);

    /* bersedia untuk lompatan portal */
    tl.to(q('.bobo'), { y: -34, x: 26, duration: 0.6, ease: 'sine.inOut' }, T + 19.0);
    tl.to(q('.piko'), { y: -46, x: 26, duration: 0.6, ease: 'sine.inOut' }, T + 19.05);
    B.pikoMood(tl, q, 'wow', T + 19.0, 0.25);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
