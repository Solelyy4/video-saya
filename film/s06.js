/* Scene 06 — Perlumbaan Angkasa (100–120s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function planet(left, top, s, c1, c2, c3, ring) {
    return '<div class="abs pl" style="left:' + left + 'px;top:' + top + 'px;width:' + s + 'px;height:' + s + 'px">' +
      (ring ? '<div class="abs" style="left:' + (-s * 0.28) + 'px;top:' + (s * 0.3) + 'px;width:' + (s * 1.56) + 'px;height:' + (s * 0.3) + 'px;border-radius:50%;border:' + Math.round(s * 0.07) + 'px solid ' + ring + ';transform:rotate(-16deg)"></div>' : '') +
      '<div class="abs" style="left:0;top:0;width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:radial-gradient(circle at 34% 28%,' + c1 + ' 0%,' + c2 + ' 42%,' + c3 + ' 100%);' +
        'box-shadow:inset -' + Math.round(s * 0.12) + 'px -' + Math.round(s * 0.14) + 'px 0 rgba(0,0,30,.25), 0 0 ' + Math.round(s * 0.3) + 'px ' + c2 + '"></div>' +
      '<div class="abs" style="left:' + Math.round(s * 0.06) + 'px;top:' + Math.round(s * 0.46) + 'px;width:' + Math.round(s * 0.88) + 'px;height:' + Math.round(s * 0.11) + 'px;border-radius:50%;background:rgba(255,255,255,.18)"></div>' +
      '<div class="abs" style="left:' + Math.round(s * 0.1) + 'px;top:' + Math.round(s * 0.66) + 'px;width:' + Math.round(s * 0.8) + 'px;height:' + Math.round(s * 0.08) + 'px;border-radius:50%;background:rgba(0,0,40,.18)"></div>' +
    '</div>';
  }

  var rocks = '', r = B.rng(606);
  for (var i = 0; i < 9; i++) {
    var sz = 34 + Math.floor(r() * 62);
    var top = 60 + Math.floor(r() * 760);
    var br = ['38% 62% 55% 45% / 48% 42% 58% 52%', '46% 54% 62% 38% / 52% 58% 42% 48%', '58% 42% 40% 60% / 44% 56% 44% 56%'][i % 3];
    rocks += '<div class="rock" style="position:absolute;left:' + (200 + Math.floor(r() * 1900)) + 'px;top:' + top + 'px;width:' + sz + 'px;height:' + Math.round(sz * 0.82) + 'px;border-radius:' + br + ';' +
      'background:radial-gradient(circle at 34% 28%,#c9b8d8 0%,#8a7a9e 46%,#4a3e62 100%);box-shadow:inset -6px -6px 0 rgba(20,10,40,.3)">' +
      '<div class="abs" style="left:' + Math.round(sz * 0.24) + 'px;top:' + Math.round(sz * 0.28) + 'px;width:' + Math.round(sz * 0.24) + 'px;height:' + Math.round(sz * 0.22) + 'px;border-radius:50%;background:rgba(40,25,70,.35)"></div></div>';
  }

  var streaks = '', rc = ['#7fe6ff', '#ff9fd8', '#ffe27a', '#b6a0ff', '#ffffff'];
  var rs = B.rng(607);
  for (var j = 0; j < 16; j++) {
    var sy = 40 + Math.floor(rs() * 1000), sw = 90 + Math.floor(rs() * 190);
    streaks += '<div class="streak" style="position:absolute;left:' + (600 + Math.floor(rs() * 1500)) + 'px;top:' + sy + 'px;width:' + sw + 'px;height:' + (4 + Math.floor(rs() * 5)) + 'px;border-radius:6px;' +
      'background:linear-gradient(90deg,rgba(255,255,255,0),' + rc[j % rc.length] + ')"></div>';
  }

  /* kapal angkasa */
  var ship =
    '<div class="ship" style="position:absolute;left:560px;top:470px;width:660px;height:400px">' +
      '<div class="abs sflame" style="left:-40px;top:214px;width:250px;height:88px;border-radius:50%;background:radial-gradient(ellipse at 70% 50%,#ffffff 0%,#9ff3ff 22%,#4fb6ff 48%,rgba(90,120,255,.5) 72%,rgba(90,120,255,0) 100%);transform-origin:100% 50%"></div>' +
      '<div class="abs" style="left:50px;top:120px;width:140px;height:80px;border-radius:30px 10px 10px 30px;background:linear-gradient(180deg,#ff8fa8 0%,#e23a5a 60%,#9a1a3a 100%);transform:rotate(-18deg);box-shadow:inset 0 8px 0 rgba(255,255,255,.3)"></div>' +
      '<div class="abs" style="left:50px;top:250px;width:140px;height:80px;border-radius:10px 30px 30px 10px;background:linear-gradient(180deg,#ff8fa8 0%,#e23a5a 60%,#9a1a3a 100%);transform:rotate(18deg);box-shadow:inset 0 -8px 0 rgba(90,10,30,.3)"></div>' +
      '<div class="abs" style="left:96px;top:140px;width:390px;height:190px;border-radius:140px 140px 50px 60px;background:linear-gradient(180deg,#2a3a88 0%,#141c54 60%,#0a1036 100%);box-shadow:inset 0 12px 0 rgba(140,180,255,.25)"></div>' +
      B.bobo('left:150px;top:96px;transform:scale(0.66)') +
      B.piko('left:356px;top:100px;transform:scale(0.64)') +
      '<div class="abs" style="left:70px;top:218px;width:450px;height:120px;border-radius:40px 90px 90px 40px / 46px 70px 70px 46px;' +
        'background:linear-gradient(180deg,#eef6ff 0%,#b8c9ea 30%,#6a82c4 68%,#3a4c92 100%);' +
        'box-shadow:inset 0 10px 0 rgba(255,255,255,.65),inset 0 -14px 0 rgba(20,30,90,.35),0 14px 0 rgba(4,8,40,.35)"></div>' +
      '<div class="abs" style="left:130px;top:262px;width:330px;height:26px;border-radius:13px;background:linear-gradient(90deg,#ff5a7a,#ffb347)"></div>' +
      '<div class="abs" style="left:480px;top:244px;width:56px;height:56px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#d6fbff 0%,#5fd6ff 50%,#1f6ad8 100%);box-shadow:0 0 26px rgba(110,220,255,.8)"></div>' +
      '<div class="abs" style="left:440px;top:272px;width:16px;height:14px;border-radius:50%;background:#fff6b0;box-shadow:0 0 14px #ffe27a"></div>' +
      '<div class="abs" style="left:150px;top:182px;width:16px;height:46px;border-radius:8px;background:#8fb2f0;transform:rotate(-8deg)"></div>' +
      '<div class="abs" style="left:372px;top:174px;width:16px;height:46px;border-radius:8px;background:#8fb2f0;transform:rotate(8deg)"></div>' +
    '</div>';

  /* kapal makhluk asing */
  var alienA =
    '<div class="al ra" style="position:absolute;left:1480px;top:200px;width:240px;height:170px;transform:scale(0.82)">' +
      '<div class="abs" style="left:8px;top:86px;width:224px;height:74px;border-radius:36% 36% 50% 50% / 40% 40% 70% 70%;background:linear-gradient(180deg,#ffd66a 0%,#ff8f3a 55%,#c85a1e 100%);box-shadow:inset 0 8px 0 rgba(255,255,255,.4)"></div>' +
      '<div class="abs" style="left:54px;top:40px;width:140px;height:88px;border-radius:70px 70px 20px 20px;background:linear-gradient(180deg,rgba(200,250,255,.75),rgba(110,200,240,.45));border:5px solid #ffe6a8"></div>' +
      '<div class="abs" style="left:92px;top:58px;width:64px;height:58px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#d6ffb0 0%,#6fdc6a 62%,#2f9a4a 100%)"></div>' +
      '<div class="abs" style="left:106px;top:72px;width:14px;height:16px;border-radius:50%;background:#16202a"></div>' +
      '<div class="abs" style="left:126px;top:72px;width:14px;height:16px;border-radius:50%;background:#16202a"></div>' +
      '<div class="abs" style="left:118px;top:38px;width:6px;height:28px;border-radius:3px;background:#4ac06a"></div>' +
      '<div class="abs" style="left:108px;top:28px;width:26px;height:16px;border-radius:50%;background:#ffe27a;box-shadow:0 0 12px #ffe27a"></div>' +
      '<div class="abs" style="left:46px;top:120px;width:24px;height:24px;border-radius:50%;background:#7fe6ff;box-shadow:0 0 14px #7fe6ff"></div>' +
      '<div class="abs" style="left:170px;top:120px;width:24px;height:24px;border-radius:50%;background:#ff9fd8;box-shadow:0 0 14px #ff9fd8"></div>' +
    '</div>' +
    '<div class="al rb2" style="position:absolute;left:1560px;top:600px;width:230px;height:190px;transform:scale(0.78)">' +
      '<div class="abs" style="left:90px;top:60px;width:50px;height:120px;border-radius:24px 24px 18px 18px;background:linear-gradient(180deg,#b89aff 0%,#7a4de0 60%,#4a2aa8 100%);transform:rotate(18deg)"></div>' +
      '<div class="abs" style="left:70px;top:100px;width:36px;height:50px;border-radius:18px 18px 8px 8px;background:radial-gradient(circle at 40% 30%,#b89aff,#6a3ad0)"></div>' +
      '<div class="abs" style="left:122px;top:100px;width:36px;height:50px;border-radius:18px 18px 8px 8px;background:radial-gradient(circle at 40% 30%,#b89aff,#6a3ad0)"></div>' +
      '<div class="abs" style="left:40px;top:24px;width:120px;height:118px;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 36% 28%,#f0e0ff 0%,#b48aff 36%,#6a3ad0 100%);box-shadow:inset -8px -10px 0 rgba(30,10,80,.25)"></div>' +
      '<div class="abs" style="left:76px;top:58px;width:48px;height:48px;border-radius:50%;background:#ffffff;box-shadow:inset 0 0 0 6px #ffe27a"></div>' +
      '<div class="abs" style="left:92px;top:72px;width:20px;height:22px;border-radius:50%;background:#1a1428"></div>' +
      '<div class="abs" style="left:28px;top:136px;width:30px;height:18px;border-radius:50%;background:#5fe6ff;box-shadow:0 0 16px #5fe6ff"></div>' +
    '</div>' +
    '<div class="al rc2" style="position:absolute;left:170px;top:250px;width:240px;height:170px;transform:scale(0.7)">' +
      '<div class="abs" style="left:10px;top:60px;width:220px;height:96px;border-radius:60px 90px 60px 60px;background:linear-gradient(180deg,#ffe27a 0%,#ffb02e 55%,#d87a12 100%);box-shadow:inset 0 8px 0 rgba(255,255,255,.4)"></div>' +
      '<div class="abs" style="left:64px;top:14px;width:130px;height:86px;border-radius:65px 65px 24px 24px;background:linear-gradient(180deg,rgba(220,250,255,.8),rgba(120,210,250,.5));border:5px solid #ffe6a8"></div>' +
      '<div class="abs" style="left:102px;top:40px;width:58px;height:54px;border-radius:50% 50% 46% 46%;background:radial-gradient(circle at 36% 30%,#ffd0e8 0%,#ff7fb8 62%,#d03a86 100%)"></div>' +
      '<div class="abs" style="left:114px;top:56px;width:12px;height:14px;border-radius:50%;background:#2a1228"></div>' +
      '<div class="abs" style="left:134px;top:56px;width:12px;height:14px;border-radius:50%;background:#2a1228"></div>' +
      '<div class="abs" style="left:60px;top:126px;width:26px;height:26px;border-radius:50%;background:#7fe6ff;box-shadow:0 0 16px #7fe6ff"></div>' +
      '<div class="abs" style="left:168px;top:126px;width:26px;height:26px;border-radius:50%;background:#ff7fb8;box-shadow:0 0 16px #ff7fb8"></div>' +
    '</div>';

  var wormhole =
    '<div class="warp" style="position:absolute;left:1210px;top:250px;width:580px;height:580px;opacity:0">' +
      '<div class="abs" style="left:-100px;top:-100px;width:780px;height:780px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#ffffff 0%,#fff27a 8%,#ff9ad5 18%,#b07bff 30%,#4fd4ff 44%,#1e49b8 58%,rgba(14,20,80,0) 74%);box-shadow:0 0 90px rgba(140,180,255,.65)"></div>' +
      '<div class="abs wring" style="left:20px;top:20px;width:540px;height:540px;border-radius:50%;border:16px dashed rgba(255,255,255,.65)"></div>' +
      '<div class="abs wring2" style="left:110px;top:110px;width:360px;height:360px;border-radius:50%;border:12px solid rgba(255,240,160,.7)"></div>' +
      '<div class="abs" style="left:200px;top:200px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,#05061a 0%,#0a1040 70%,rgba(20,30,100,0) 100%)"></div>' +
    '</div>';

  var html =
  '<div class="cam">' +
    '<div class="shake" style="position:absolute;left:0;top:0;width:1920px;height:1080px">' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#060818 0%,#140f46 34%,#3a1068 66%,#6a1a7a 100%)"></div>' +
      '<div class="abs" style="left:-100px;top:400px;width:1200px;height:700px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(120,60,220,.42) 0%,rgba(120,60,220,0) 70%)"></div>' +
      '<div class="abs" style="left:900px;top:-160px;width:1100px;height:700px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(255,90,170,.28) 0%,rgba(255,90,170,0) 70%)"></div>' +
      B.stars(130, 1920, 1080, 605, 4.5) +
      '<div class="plwrap" style="position:absolute;left:0;top:0;width:1920px;height:1080px">' +
        planet(140, 90, 230, '#ffe9a8', '#ff9f5a', '#c84a8a', 'rgba(255,230,170,.65)') +
        planet(1250, 60, 300, '#d6f6ff', '#5fa8ff', '#2a3ab8', 'rgba(160,220,255,.6)') +
        planet(620, 40, 120, '#e6ffd0', '#6fe08a', '#1f8a6a', '') +
        planet(1700, 520, 150, '#ffe0f0', '#ff7fb8', '#8a2a8a', '') +
      '</div>' +
      rocks + streaks +
      wormhole +
      alienA +
      ship +
      '<div class="gsh" style="left:690px;top:800px;width:360px;height:52px;opacity:.45"></div>' +
      /* lampu kiraan detik */
      '<div class="cd" style="position:absolute;left:760px;top:54px;width:400px;height:120px;border-radius:60px;background:rgba(8,12,40,.72);box-shadow:inset 0 0 0 5px rgba(140,180,255,.35),0 10px 0 rgba(0,0,20,.35);opacity:0">' +
        '<div class="cl cl1" style="position:absolute;left:38px;top:26px;width:68px;height:68px;border-radius:50%;background:#5a1a2a;box-shadow:inset 0 6px 0 rgba(255,255,255,.15)"></div>' +
        '<div class="cl cl2" style="position:absolute;left:166px;top:26px;width:68px;height:68px;border-radius:50%;background:#5a1a2a;box-shadow:inset 0 6px 0 rgba(255,255,255,.15)"></div>' +
        '<div class="cl cl3" style="position:absolute;left:294px;top:26px;width:68px;height:68px;border-radius:50%;background:#5a1a2a;box-shadow:inset 0 6px 0 rgba(255,255,255,.15)"></div>' +
      '</div>' +
    '</div>' +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;

    /* kamera */
    tl.fromTo(q('.cam'), { scale: 1.14, x: -24, y: 10 }, { scale: 1.02, x: 0, y: 0, duration: 3.2, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 0.97, x: 0, y: 8, duration: 3.0, ease: 'power2.out' }, T + 3.2);
    tl.to(q('.cam'), { scale: 1.02, x: -18, y: -6, duration: 8.0, ease: 'sine.inOut' }, T + 6.2);
    tl.to(q('.cam'), { scale: 1.1, x: 26, y: 0, duration: 5.8, ease: 'sine.inOut' }, T + 14.2);

    /* gegaran halus selepas pelepasan */
    tl.to(q('.shake'), { x: 3, duration: 0.09, ease: 'sine.inOut', yoyo: true, repeat: 183, immediateRender: false }, T + 3.2);
    tl.to(q('.shake'), { y: 2.4, duration: 0.13, ease: 'sine.inOut', yoyo: true, repeat: 125, immediateRender: false }, T + 3.3);

    /* bintang berkelip */
    tl.to(q('.star-dot'), { opacity: 0.4, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 16, immediateRender: false }, T + 0.2);

    /* planet & batu asteroid meluncur ke belakang */
    tl.to(q('.pl'), { x: -420, duration: 20, ease: 'none' }, T);
    tl.to(q('.pl'), { rotation: 6, duration: 20, ease: 'none' }, T);
    tl.to(q('.rock'), { x: -2700, rotation: 320, duration: 5.6, ease: 'none', repeat: 2 }, T + 0.2);
    /* garis kelajuan hanya semasa perlumbaan */
    tl.fromTo(q('.streak'), { x: 0, opacity: 0 }, { x: -2600, opacity: 1, duration: 0.85, ease: 'none', repeat: 16, stagger: 0.05 }, T + 3.2);

    /* lampu kiraan detik */
    tl.to(q('.cd'), { opacity: 1, duration: 0.4, ease: 'power2.out' }, T + 1.0);
    tl.to(q('.cl1'), { background: '#ff3a4a', boxShadow: '0 0 30px #ff3a4a, inset 0 6px 0 rgba(255,255,255,.4)', duration: 0.25 }, T + 1.6);
    tl.to(q('.cl2'), { background: '#ffb02e', boxShadow: '0 0 30px #ffb02e, inset 0 6px 0 rgba(255,255,255,.4)', duration: 0.25 }, T + 2.2);
    tl.to(q('.cl3'), { background: '#3aff7a', boxShadow: '0 0 34px #3aff7a, inset 0 6px 0 rgba(255,255,255,.4)', duration: 0.25 }, T + 2.8);
    tl.to(q('.cd'), { opacity: 0, scale: 0.8, duration: 0.5, ease: 'power2.in' }, T + 3.6);

    /* kapal: enjin menyala & memecut */
    tl.to(q('.sflame'), { scaleX: 0.75, scaleY: 0.8, duration: 0.5, ease: 'sine.inOut' }, T + 0.2);
    tl.to(q('.sflame'), { scaleX: 1.7, scaleY: 1.25, duration: 0.3, ease: 'back.out(2)' }, T + 3.2);
    tl.to(q('.sflame'), { opacity: 0.78, scaleY: 0.92, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 65, immediateRender: false }, T + 3.6);
    tl.to(q('.ship'), { y: -14, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 41, immediateRender: false }, T + 3.2);
    tl.to(q('.ship'), { rotation: -1.6, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 39, immediateRender: false }, T + 3.2);
    tl.to(q('.ship'), { x: 90, duration: 0.9, ease: 'power2.out' }, T + 3.2);
    tl.to(q('.ship'), { x: 40, duration: 8.0, ease: 'sine.inOut' }, T + 4.1);
    tl.to(q('.ship'), { x: 150, rotation: -4, duration: 2.6, ease: 'power2.in' }, T + 17.0);

    /* kapal alien memotong */
    tl.to(q('.ra'), { x: -50, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 3.2);
    tl.to(q('.ra'), { y: -34, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 16, immediateRender: false }, T + 3.2);
    tl.to(q('.rb2'), { x: -70, duration: 3.0, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 3.4);
    tl.to(q('.rb2'), { y: 28, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 15, immediateRender: false }, T + 3.4);
    tl.to(q('.rc2'), { x: 60, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 3.6);
    tl.to(q('.rc2'), { y: -30, duration: 0.75, ease: 'sine.inOut', yoyo: true, repeat: 18, immediateRender: false }, T + 3.6);

    /* Piko panik & bertanya (5.2 s) */
    B.pikoMood(tl, q, 'panic', T + 4.7, 0.3);
    tl.to(q('.ship .piko'), { rotation: -10, duration: 0.35, ease: 'back.out(2)' }, T + 4.8);
    B.look(tl, q, 'piko', -7, 0, T + 4.9, 0.3);
    B.say(tl, q, 'piko', T + 5.2, 4.45);
    tl.to(q('.ship .p-arm.l'), { rotation: -70, duration: 0.28, ease: 'back.out(2)' }, T + 5.2);
    tl.to(q('.ship .p-arm.r'), { rotation: 70, duration: 0.28, ease: 'back.out(2)' }, T + 5.2);
    tl.to(q('.ship .p-bulb'), { scale: 1.3, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 19 }, T + 5.2);
    B.look(tl, q, 'bobo', 7, -2, T + 5.0, 0.35);
    B.brows(tl, q, true, 10, T + 5.1);
    tl.to(q('.ship .bobo'), { y: -10, rotation: 3, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 5.4);
    B.blink(tl, q, 'bobo', T + 10.4);

    /* Bobo yakin (12.8 s) */
    B.pikoMood(tl, q, 'normal', T + 11.9, 0.35);
    tl.to(q('.ship .piko'), { rotation: 0, duration: 0.4, ease: 'power2.out' }, T + 12.0);
    tl.to(q('.ship .p-arm.l'), { rotation: 0, duration: 0.4, ease: 'power2.out' }, T + 12.0);
    tl.to(q('.ship .p-arm.r'), { rotation: 0, duration: 0.4, ease: 'power2.out' }, T + 12.0);
    B.look(tl, q, 'bobo', -6, -1, T + 12.2, 0.35);
    tl.to(q('.ship .b-arm.r'), { rotation: -128, duration: 0.4, ease: 'back.out(2)' }, T + 12.2);
    tl.to(q('.ship .b-arm.r'), { rotation: -104, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 12.9);
    tl.to(q('.ship .bobo'), { rotation: -3, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 12.4);
    B.say(tl, q, 'bobo', T + 12.8, 5.15);
    B.look(tl, q, 'piko', -6, 0, T + 13.0, 0.3);
    B.pikoMood(tl, q, 'wow', T + 16.6, 0.3);
    tl.to(q('.ship .b-arm.r'), { rotation: -10, duration: 0.5, ease: 'power2.out' }, T + 18.1);

    /* lubang cacing di hadapan (16.4 s) */
    tl.fromTo(q('.warp'), { opacity: 0, scale: 0.3 }, { opacity: 1, scale: 0.8, duration: 1.2, ease: 'back.out(1.6)' }, T + 16.6);
    tl.to(q('.warp'), { scale: 2.4, x: -420, duration: 2.4, ease: 'power2.in' }, T + 17.6);
    tl.to(q('.wring'), { rotation: 360, duration: 2.4, ease: 'none' }, T + 17.6);
    tl.to(q('.wring2'), { rotation: -360, duration: 2.4, ease: 'none' }, T + 17.6);
    B.pikoMood(tl, q, 'wow', T + 18.2, 0.25);
    tl.to(q('.ship .b-arm.l'), { rotation: 96, duration: 0.4, ease: 'back.out(2)' }, T + 18.4);
    tl.to(q('.ship .b-arm.r'), { rotation: -96, duration: 0.4, ease: 'back.out(2)' }, T + 18.4);
    tl.to(q('.sflame'), { scaleX: 2.1, scaleY: 1.3, duration: 0.5, ease: 'power2.in' }, T + 19.0);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
