/* Scene 01 — Pintu Misteri (0–20s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  var html =
  '<div class="cam">' +
    /* bilik */
    '<div class="abs room-wall" style="left:0;top:0;width:1920px;height:800px"></div>' +
    '<div class="abs wall-trim"></div>' +
    '<div class="abs wall-base"></div>' +
    '<div class="abs" style="left:0;top:930px;width:1920px;height:5px;background:rgba(60,30,10,.18)"></div>' +
    '<div class="abs" style="left:0;top:1010px;width:1920px;height:5px;background:rgba(60,30,10,.18)"></div>' +
    '<div class="abs" style="left:380px;top:838px;width:4px;height:60px;background:rgba(60,30,10,.15)"></div>' +
    '<div class="abs" style="left:1320px;top:870px;width:4px;height:70px;background:rgba(60,30,10,.15)"></div>' +

    /* tingkap */
    '<div class="window" style="left:170px;top:150px;width:520px;height:410px">' +
      '<div class="wsun"></div>' +
      '<div class="wcloud" style="left:70px;top:120px;width:150px"></div>' +
      '<div class="wcloud" style="left:300px;top:230px;width:120px"></div>' +
      '<div class="abs" style="left:0;top:300px;width:520px;height:140px;background:linear-gradient(180deg,#9fe28c 0%,#5fbe72 100%)"></div>' +
      '<div class="cross-v"></div><div class="cross-h"></div>' +
    '</div>' +
    '<div class="curtain-rod" style="left:96px;top:112px;width:680px"></div>' +
    '<div class="curtain" style="left:116px;top:126px;width:78px;height:470px"></div>' +
    '<div class="curtain" style="left:672px;top:126px;width:78px;height:470px"></div>' +
    '<div class="frame-pic" style="left:836px;top:206px;width:150px;height:190px;background:linear-gradient(180deg,#bfe7ff,#e8f7ff)"></div>' +
    '<div class="frame-pic" style="left:1018px;top:236px;width:120px;height:150px;background:linear-gradient(180deg,#ffe8b0,#ffd27a)"></div>' +
    '<div class="abs" style="left:880px;top:250px;width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ffd75a,#f08a17)"></div>' +
    '<div class="abs" style="left:1052px;top:276px;width:52px;height:52px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff,#ffb3c7)"></div>' +

    /* pokok & lampu */
    '<div class="plant" style="left:1380px;top:748px;width:110px;height:190px">' +
      '<div class="leaf" style="left:24px;top:6px;width:56px;height:92px;transform:rotate(-24deg)"></div>' +
      '<div class="leaf" style="left:52px;top:0;width:54px;height:96px;transform:rotate(12deg)"></div>' +
      '<div class="leaf" style="left:4px;top:44px;width:50px;height:82px;transform:rotate(-58deg)"></div>' +
      '<div class="pot"></div>' +
    '</div>' +
    '<div class="lamp-floor" style="left:1700px;top:520px;width:150px;height:420px">' +
      '<div class="glow"></div><div class="shade"></div><div class="pole"></div>' +
      '<div class="abs" style="left:19px;top:314px;width:112px;height:22px;border-radius:50%;background:linear-gradient(180deg,#8f95a8,#3d4254)"></div>' +
    '</div>' +

    /* meja + sarapan */
    '<div class="table" style="left:560px;top:668px;width:640px;height:200px">' +
      '<div class="leg" style="left:64px"></div><div class="leg" style="left:554px"></div>' +
      '<div class="top"></div>' +
      '<div class="plate" style="left:96px;top:-34px;width:150px;height:46px"></div>' +
      '<div class="pancake" style="left:122px;top:-56px;width:98px;height:46px"></div>' +
      '<div class="pancake" style="left:128px;top:-68px;width:86px;height:42px"></div>' +
      '<div class="butter" style="left:162px;top:-80px;width:26px;height:18px"></div>' +
      '<div class="syrup" style="left:140px;top:-72px;width:62px;height:26px"></div>' +
      '<div class="cup" style="left:440px;top:-58px;width:52px;height:58px"></div>' +
      '<div class="steam" style="left:452px;top:-98px"></div>' +
      '<div class="steam" style="left:474px;top:-90px"></div>' +
      '<div class="plate" style="left:290px;top:-24px;width:110px;height:34px;transform:scaleY(.7)"></div>' +
      '<div class="pancake" style="left:318px;top:-44px;width:54px;height:32px"></div>' +
    '</div>' +

    /* sofa kecil latar kiri */
    '<div class="sofa" style="left:20px;top:620px;width:420px;height:260px;transform:scale(.95)">' +
      '<div class="back" style="left:10px;top:10px;width:400px;height:150px"></div>' +
      '<div class="arm" style="left:0;top:96px;width:70px;height:120px"></div>' +
      '<div class="arm" style="left:350px;top:96px;width:70px;height:120px"></div>' +
      '<div class="seat" style="left:60px;top:124px;width:300px;height:104px"></div>' +
    '</div>' +

    /* pintu misteri */
    '<div class="door" style="position:absolute;left:1460px;top:240px;width:260px;height:520px;opacity:0">' +
      '<div class="door-glow" style="position:absolute;left:-160px;top:-140px;width:580px;height:780px;border-radius:50%;background:radial-gradient(ellipse at center, rgba(160,235,255,.85) 0%, rgba(150,120,255,.42) 40%, rgba(120,90,255,0) 72%)"></div>' +
      '<div class="door-rays" style="position:absolute;left:-120px;top:-100px;width:500px;height:720px;opacity:0">' +
        '<div class="abs" style="left:230px;top:40px;width:40px;height:640px;border-radius:20px;background:linear-gradient(180deg,rgba(180,240,255,.75),rgba(180,240,255,0));transform:rotate(0deg)"></div>' +
        '<div class="abs" style="left:230px;top:40px;width:34px;height:640px;border-radius:20px;background:linear-gradient(180deg,rgba(255,230,140,.7),rgba(255,230,140,0));transform:rotate(-28deg)"></div>' +
        '<div class="abs" style="left:230px;top:40px;width:34px;height:640px;border-radius:20px;background:linear-gradient(180deg,rgba(255,160,230,.7),rgba(255,160,230,0));transform:rotate(28deg)"></div>' +
      '</div>' +
      '<div class="door-frame" style="position:absolute;left:0;top:0;width:260px;height:515px;border-radius:130px 130px 14px 14px;background:linear-gradient(180deg,#63a9ff 0%,#8a6bff 55%,#462bc4 100%);box-shadow:0 0 0 12px #fff3c9, 0 0 0 22px #c08b58, 0 18px 0 rgba(60,30,10,.3)"></div>' +
      '<div class="door-inside" style="position:absolute;left:22px;top:24px;width:216px;height:486px;border-radius:108px 108px 6px 6px;overflow:hidden;background:radial-gradient(circle at 50% 42%, #ffffff 0%, #b8f4ff 22%, #7fb6ff 46%, #6a4fe6 74%, #2a1a7a 100%)">' +
        '<div class="door-swirl" style="position:absolute;left:-66px;top:76px;width:348px;height:348px;border-radius:50%;border:16px solid rgba(255,255,255,.35)"></div>' +
        '<div class="door-swirl2" style="position:absolute;left:-30px;top:112px;width:276px;height:276px;border-radius:50%;border:12px solid rgba(255,225,130,.55)"></div>' +
        '<div class="door-panel" style="position:absolute;left:0;top:0;width:216px;height:486px;border-radius:108px 108px 6px 6px;background:linear-gradient(180deg,#9166f8 0%,#5d40d8 48%,#2c1e8a 100%);box-shadow:inset 10px 10px 0 rgba(255,255,255,.22), inset -10px 0 0 rgba(20,10,70,.3)">' +
          '<div class="door-knob" style="position:absolute;left:176px;top:250px;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7c0,#ffc63a 60%,#c47a00 100%);box-shadow:0 4px 0 rgba(40,20,0,.3)"></div>' +
        '</div>' +
        '<div class="scanline" style="position:absolute;left:10px;top:40px;width:196px;height:6px;border-radius:3px;background:#a6f7ff;box-shadow:0 0 14px #5fe6ff;opacity:0"></div>' +
      '</div>' +
    '</div>' +
    '<div class="door-burst" style="position:absolute;left:1310px;top:250px;width:560px;height:560px;border-radius:50%;background:radial-gradient(circle, #ffffff 0%, #bdf4ff 30%, rgba(140,180,255,.6) 55%, rgba(120,100,255,0) 72%);opacity:0"></div>' +
    '<div class="scan-beam" style="position:absolute;left:1290px;top:596px;width:230px;height:48px;transform-origin:0 50%;transform:rotate(-16deg);background:linear-gradient(90deg, rgba(130,240,255,.75), rgba(130,240,255,0));opacity:0"></div>' +

    /* watak */
    '<div class="gsh" style="left:262px;top:858px;width:300px;height:54px"></div>' +
    B.bobo('left:250px;top:482px;transform:scale(1.36);') +
    '<div class="toast" style="position:absolute;left:486px;top:588px;width:58px;height:44px;border-radius:12px;background:linear-gradient(180deg,#ffe6a8 0%,#e9b25e 70%,#c98a3c 100%);box-shadow:inset 0 4px 0 rgba(255,255,255,.4), 0 5px 0 rgba(90,50,10,.25);transform:rotate(-18deg);z-index:3">' +
      '<div class="abs" style="left:10px;top:14px;width:38px;height:14px;border-radius:6px;background:rgba(255,255,255,.35)"></div>' +
    '</div>' +
    '<div class="gsh" style="left:1180px;top:736px;width:190px;height:38px;opacity:.65"></div>' +
    B.piko('left:1180px;top:520px;transform:scale(1.2);') +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;
    /* kamera: dari luar tingkap → ruang tamu → fokus pintu */
    tl.fromTo(q('.cam'), { scale: 2.15, x: 30, y: -200 }, { scale: 1, x: 0, y: 0, duration: 3.6, ease: 'power2.inOut' }, T + 0.0);
    tl.to(q('.cam'), { scale: 1.07, x: -70, y: 14, duration: 5.0, ease: 'sine.inOut' }, T + 5.4);
    tl.to(q('.cam'), { scale: 1.12, x: -100, y: 22, duration: 9.0, ease: 'sine.inOut' }, T + 10.4);

    /* Piko terapung */
    tl.to(q('.piko'), { y: -16, duration: 1.15, ease: 'sine.inOut', yoyo: true, repeat: 15, immediateRender: false }, T);
    tl.to(q('.p-glow'), { scaleX: 1.12, opacity: 0.7, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 14, immediateRender: false }, T);

    /* Bobo sarapan */
    tl.to(q('.toast'), { y: -46, x: -14, duration: 0.5, ease: 'power2.out' }, T + 1.6);
    tl.to(q('.b-mouth'), { scaleY: 1, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 2.15);
    tl.to(q('.toast'), { y: 8, x: 0, duration: 0.5, ease: 'power2.inOut' }, T + 2.8);

    /* 4.0 s: pintu misteri muncul */
    tl.fromTo(q('.door'), { opacity: 0, scale: 0.55 }, { opacity: 1, scale: 1, duration: 0.75, ease: 'back.out(1.8)' }, T + 4.0);
    tl.to('#flash', { opacity: 0.6, duration: 0.12, ease: 'power1.in' }, T + 3.98);
    tl.to('#flash', { opacity: 0, duration: 0.5, ease: 'power1.out' }, T + 4.12);
    tl.to(q('.door-glow'), { scale: 1.12, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 9 }, T + 4.6);
    tl.to(q('.door-swirl'), { rotation: 360, duration: 14, ease: 'none' }, T + 4.2);
    tl.to(q('.door-swirl2'), { rotation: -360, duration: 11, ease: 'none' }, T + 4.2);

    /* Piko menghampiri & mengimbas */
    tl.to(q('.piko'), { x: 148, duration: 1.3, ease: 'sine.inOut' }, T + 4.4);
    tl.to(q('.scan-beam'), { opacity: 0.9, duration: 0.3 }, T + 5.6);
    tl.fromTo(q('.scanline'), { top: 40, opacity: 0 }, { top: 436, opacity: 1, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 6.0);
    B.pikoMood(tl, q, 'wow', T + 4.9, 0.35);

    /* Bobo terkejut */
    B.look(tl, q, 'bobo', 8, -5, T + 4.5, 0.4);
    B.brows(tl, q, true, 16, T + 4.6);
    tl.to(q('.toast'), { y: 96, x: 150, rotation: 24, duration: 0.5, ease: 'power2.in' }, T + 4.7);
    B.say(tl, q, 'bobo', T + 5.2, 4.44);
    B.look(tl, q, 'bobo', 9, -6, T + 9.9, 0.5);
    B.blink(tl, q, 'bobo', T + 10.4);

    /* Piko menjawab */
    B.pikoMood(tl, q, 'normal', T + 11.3, 0.3);
    B.say(tl, q, 'piko', T + 12.0, 4.44);
    B.look(tl, q, 'bobo', -3, -1, T + 12.2, 0.4);
    B.look(tl, q, 'piko', 4, 0, T + 12.0, 0.3);
    B.blink(tl, q, 'piko', T + 17.0);

    /* 16.6 s: pintu terbuka, tarikan cahaya */
    B.brows(tl, q, false, 0, T + 16.4);
    tl.to(q('.scan-beam'), { opacity: 0, duration: 0.4 }, T + 16.4);
    tl.to(q('.scanline'), { opacity: 0, duration: 0.3 }, T + 16.4);
    tl.to(q('.door-panel'), { scaleX: 0.06, opacity: 0, duration: 0.9, ease: 'power2.inOut' }, T + 17.0);
    tl.to(q('.door-rays'), { opacity: 1, scale: 1.15, duration: 1.2, ease: 'power2.out' }, T + 17.2);
    tl.to(q('.door-glow'), { scale: 1.35, duration: 2.0, ease: 'power2.in' }, T + 17.4);
    tl.to(q('.door'), { rotation: 1.4, duration: 0.09, ease: 'sine.inOut', yoyo: true, repeat: 13 }, T + 17.2);
    /* angin tarik watak */
    tl.to(q('.bobo'), { x: 150, rotation: -9, duration: 1.5, ease: 'power2.in' }, T + 17.6);
    tl.to(q('.piko'), { x: 270, duration: 1.4, ease: 'power2.in' }, T + 17.6);
    B.pikoMood(tl, q, 'panic', T + 17.4, 0.3);
    B.brows(tl, q, true, 22, T + 17.5);
    tl.to(q('.b-mouth'), { scaleY: 1, duration: 0.2, ease: 'back.out(2)' }, T + 17.6);
    tl.to(q('.door-burst'), { opacity: 1, scale: 9, duration: 1.1, ease: 'power2.in' }, T + 18.7);
    tl.to(q('.door-rays'), { scale: 2.2, opacity: 0.9, duration: 0.9, ease: 'power2.in' }, T + 18.7);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
