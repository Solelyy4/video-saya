/* Scene 13 — Portal Tidak Stabil (260–280s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* serpihan langit dengan objek dari dunia terdahulu */
  function shard(left, top, w, inner) {
    return '<div class="shard" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;height:' + Math.round(w * 0.9) + 'px">' +
      '<div style="position:absolute;left:' + Math.round(w * 0.12) + 'px;top:' + Math.round(w * 0.28) + 'px;width:' + Math.round(w * 0.76) + 'px;height:' + Math.round(w * 0.62) + 'px;border-radius:12% 12% 52% 52% / 10% 10% 94% 94%;' +
        'background:linear-gradient(180deg,#8a7ab8 0%,#5a4a8a 52%,#2e2258 100%);box-shadow:inset -10px -12px 0 rgba(10,5,40,.3),0 10px 0 rgba(6,4,24,.25)"></div>' +
      '<div style="position:absolute;left:0;top:' + Math.round(w * 0.08) + 'px;width:' + w + 'px;height:' + Math.round(w * 0.42) + 'px;border-radius:50%;' +
        'background:radial-gradient(circle at 36% 26%,#eaffd0 0%,#7fd88f 38%,#2f9a6a 100%);box-shadow:inset -8px -8px 0 rgba(10,50,40,.25)"></div>' +
      inner +
    '</div>';
  }

  /* objek kecil */
  var miniDonut =
    '<div style="position:absolute;left:' + -6 + 'px;top:-56px;width:96px;height:96px;border-radius:50%;border:26px solid #ff8fb8;box-shadow:inset 0 0 0 6px #ffc4dd,0 8px 0 rgba(60,10,40,.3),0 0 18px rgba(255,150,210,.4)">' +
      '<div style="position:absolute;left:-14px;top:-12px;width:14px;height:5px;border-radius:3px;background:#fff3a0;transform:rotate(30deg)"></div>' +
      '<div style="position:absolute;left:30px;top:-10px;width:14px;height:5px;border-radius:3px;background:#7ce8ff;transform:rotate(-20deg)"></div>' +
      '<div style="position:absolute;left:74px;top:16px;width:14px;height:5px;border-radius:3px;background:#b6ff8a;transform:rotate(70deg)"></div>' +
    '</div>';
  var miniShroom =
    '<div style="position:absolute;left:52px;top:-42px;width:12px;height:60px;border-radius:6px;background:linear-gradient(90deg,#fff3ff,#c8a8e8)"></div>' +
    '<div style="position:absolute;left:10px;top:-84px;width:104px;height:64px;border-radius:50% 50% 30% 30% / 76% 76% 24% 24%;background:radial-gradient(circle at 36% 22%,#fff 0%,#ffb0e8 26%,#b03ad0 80%);box-shadow:0 0 26px rgba(255,130,230,.75),inset 10px 10px 0 rgba(255,255,255,.3)">' +
      '<div style="position:absolute;left:22px;top:14px;width:16px;height:14px;border-radius:50%;background:rgba(255,255,255,.8)"></div>' +
      '<div style="position:absolute;left:56px;top:26px;width:14px;height:12px;border-radius:50%;background:rgba(255,255,255,.8)"></div>' +
      '<div style="position:absolute;left:40px;top:6px;width:10px;height:9px;border-radius:50%;background:rgba(255,255,255,.85)"></div>' +
    '</div>';
  var miniGear =
    '<div style="position:absolute;left:34px;top:-34px;width:80px;height:80px;border-radius:50%;background:radial-gradient(circle at 36% 28%,#ffe0a0 0%,#d99a4a 55%,#8a5a1e 100%);box-shadow:inset 0 0 0 8px rgba(255,235,170,.4),0 8px 0 rgba(30,10,0,.3)">' +
      '<div style="position:absolute;left:24px;top:24px;width:32px;height:32px;border-radius:50%;background:radial-gradient(circle,#3a1e08 0%,#6a3a10 100%)"></div>' +
      '<div style="position:absolute;left:-6px;top:30px;width:24px;height:20px;border-radius:5px;background:#ffd27a"></div>' +
      '<div style="position:absolute;left:62px;top:30px;width:24px;height:20px;border-radius:5px;background:#ffd27a"></div>' +
      '<div style="position:absolute;left:30px;top:-6px;width:20px;height:24px;border-radius:5px;background:#ffd27a"></div>' +
      '<div style="position:absolute;left:30px;top:62px;width:20px;height:24px;border-radius:5px;background:#ffd27a"></div>' +
    '</div>';
  var miniFish =
    '<div style="position:absolute;left:22px;top:-86px;width:130px;height:76px">' +
      '<div style="position:absolute;left:0;top:22px;width:40px;height:40px;border-radius:4px 40px 4px 40px;transform:rotate(45deg);background:linear-gradient(135deg,#8ff0d8,#1e9a9a)"></div>' +
      '<div style="position:absolute;left:24px;top:12px;width:96px;height:54px;border-radius:54% 60% 56% 50%;background:radial-gradient(circle at 36% 28%,#fff 0%,#8ff0d8 34%,#1e9a9a 100%);box-shadow:inset -8px -8px 0 rgba(0,30,60,.15)"></div>' +
      '<div style="position:absolute;left:56px;top:-6px;width:42px;height:28px;border-radius:70% 70% 10% 10%;background:#5fe0c8"></div>' +
      '<div style="position:absolute;left:92px;top:26px;width:18px;height:18px;border-radius:50%;background:radial-gradient(circle at 40% 36%,#fff 0 26%,#16202e 30% 100%)"></div>' +
    '</div>';
  var miniLolli =
    '<div style="position:absolute;left:44px;top:-20px;width:12px;height:90px;border-radius:6px;background:linear-gradient(90deg,#fff8ea,#e2cba6)"></div>' +
    '<div style="position:absolute;left:8px;top:-98px;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#fff 0 11%,#ff5c8a 11% 24%,#fff 24% 35%,#ff9fbc 35% 48%,#fff 48% 58%,#ff5c8a 58% 72%,#ff9fbc 72% 100%);box-shadow:inset -6px -8px 0 rgba(80,20,60,.15),0 0 16px rgba(255,120,160,.4)"></div>';

  /* portal */
  function ring(r, b, c, dashed) {
    var s = r * 2;
    return '<div class="' + (r > 200 ? 'pspin1' : r > 140 ? 'pspin2' : 'pspin3') + '" style="position:absolute;left:' + (260 - r) + 'px;top:' + (260 - r) + 'px;width:' + s + 'px;height:' + s + 'px;border-radius:50%;border:' + b + 'px ' + (dashed ? 'dashed' : 'solid') + ' ' + c + ';box-shadow:0 0 26px ' + c + ',inset 0 0 22px ' + c + '"></div>';
  }
  var portal =
    '<div class="portal" style="position:absolute;left:1020px;top:210px;width:520px;height:520px;transform-origin:50% 50%;z-index:4">' +
      '<div class="pglow" style="position:absolute;left:-170px;top:-170px;width:860px;height:860px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.92) 0%,rgba(255,242,122,.72) 14%,rgba(255,154,213,.55) 28%,rgba(176,123,255,.42) 44%,rgba(79,212,255,.28) 60%,rgba(30,73,184,0) 76%)"></div>' +
      '<div class="pring" style="position:absolute;left:0;top:0;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#ffffff 0%,#fff27a 8%,#ff9ad5 18%,#b07bff 31%,#4fd4ff 46%,#1e49b8 62%,#0a123f 80%,#050818 94%);box-shadow:0 0 80px rgba(150,190,255,.75),inset 0 16px 0 rgba(255,255,255,.25)"></div>' +
      ring(236, 16, 'rgba(255,255,255,.72)', true) +
      ring(180, 12, 'rgba(255,240,160,.75)', false) +
      ring(118, 10, 'rgba(140,240,255,.8)', true) +
      '<div class="pcore" style="position:absolute;left:150px;top:150px;width:220px;height:220px;border-radius:50%;background:conic-gradient(#0a0f3a 0deg,#3a1a8a 80deg,#b04ad8 160deg,#ff7fc0 220deg,#5fd6ff 290deg,#0a0f3a 360deg);box-shadow:inset 0 0 40px rgba(0,0,0,.7),0 0 24px rgba(140,180,255,.6)">' +
        '<div style="position:absolute;left:52px;top:52px;width:116px;height:116px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#05061a 0%,#0a1040 60%,rgba(20,30,100,.2) 100%);box-shadow:0 0 20px rgba(120,160,255,.5)"></div>' +
      '</div>' +
    '</div>';

  /* objek ditarik ke portal */
  var deb = '';
  var debDefs = [
    [200, 260, '#ff9fc8', '#d03a9a', 'star', 1.4, 5.6],
    [1580, 160, '#ffe27a', '#e08a1e', 'candy', 2.6, 5.2],
    [720, 120, '#8ff0ff', '#2a8ad8', 'cube', 4.0, 5.0],
    [1600, 780, '#c9a0ff', '#6a3ad0', 'star', 5.6, 5.4],
    [120, 720, '#8ff0d0', '#1a9a90', 'candy', 7.4, 5.0],
    [880, 900, '#ffb0e8', '#b03ad0', 'star', 9.6, 4.6],
    [1460, 60, '#ffe9a0', '#c08a2a', 'cube', 11.6, 4.4],
    [300, 40, '#b6ff8a', '#2f9a4a', 'candy', 13.2, 4.0]
  ];
  for (var d = 0; d < debDefs.length; d++) {
    var dd = debDefs[d];
    var inner;
    if (dd[4] === 'star') {
      inner = '<div style="position:absolute;left:0;top:0;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff 0%,' + dd[2] + ' 45%,' + dd[3] + ' 100%);box-shadow:0 0 18px ' + dd[2] + '"></div>' +
        '<div style="position:absolute;left:16px;top:16px;width:22px;height:22px;border-radius:50%;background:rgba(255,255,255,.6)"></div>';
    } else if (dd[4] === 'candy') {
      inner = '<div style="position:absolute;left:0;top:0;width:66px;height:42px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff 0%,' + dd[2] + ' 40%,' + dd[3] + ' 100%);box-shadow:0 0 16px ' + dd[2] + '"></div>' +
        '<div style="position:absolute;left:-20px;top:8px;width:26px;height:26px;border-radius:6px 50% 6px 50%;background:' + dd[3] + ';transform:rotate(45deg)"></div>' +
        '<div style="position:absolute;left:60px;top:8px;width:26px;height:26px;border-radius:50% 6px 50% 6px;background:' + dd[3] + ';transform:rotate(45deg)"></div>';
    } else {
      inner = '<div style="position:absolute;left:0;top:0;width:52px;height:52px;border-radius:14px;background:radial-gradient(circle at 36% 30%,#fff 0%,' + dd[2] + ' 42%,' + dd[3] + ' 100%);box-shadow:inset 0 -8px 0 rgba(0,0,60,.2),0 0 18px ' + dd[2] + ';transform:rotate(18deg)"></div>';
    }
    var dx = 1280 - (dd[0] + 30), dy = 470 - (dd[1] + 30);
    deb += '<div class="deb d' + (d + 1) + '" data-dx="' + dx + '" data-dy="' + dy + '" style="position:absolute;left:' + dd[0] + 'px;top:' + dd[1] + 'px;width:60px;height:60px;opacity:0;z-index:3">' + inner + '</div>';
  }

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(circle at 68% 44%,#5a2a9a 0%,#2a1560 34%,#120a36 64%,#06061e 100%)"></div>' +
    '<div style="position:absolute;left:820px;top:40px;width:980px;height:900px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(200,120,255,.28) 0%,rgba(120,90,255,.12) 46%,rgba(80,60,200,0) 72%)"></div>' +
    '<div style="position:absolute;left:-140px;top:420px;width:900px;height:700px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(90,200,255,.18) 0%,rgba(90,160,255,0) 70%)"></div>' +
    B.stars(120, 1920, 1080, 1301, 4) +
    /* retakan langit (serpihan) */
    '<div class="crack" style="position:absolute;left:940px;top:0;width:8px;height:260px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(180,230,255,.8));transform:rotate(8deg);box-shadow:0 0 14px rgba(160,220,255,.8)"></div>' +
    '<div class="crack" style="position:absolute;left:300px;top:520px;width:6px;height:220px;background:linear-gradient(180deg,rgba(255,160,230,0),rgba(255,160,230,.7));transform:rotate(-24deg);box-shadow:0 0 14px rgba(255,160,230,.7)"></div>' +
    '<div class="crack" style="position:absolute;left:1620px;top:300px;width:6px;height:240px;background:linear-gradient(180deg,rgba(160,240,255,0),rgba(160,240,255,.75));transform:rotate(22deg);box-shadow:0 0 14px rgba(160,240,255,.7)"></div>' +
    /* serpihan dunia lama */
    shard(60, 150, 250, miniShroom) +
    shard(500, 60, 230, miniDonut) +
    shard(1430, 610, 260, miniGear) +
    shard(120, 640, 250, miniFish) +
    shard(1240, 40, 200, miniLolli) +
    deb +
    portal +
    /* platform terapung + watak */
    '<div class="foot" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:6">' +
      '<div class="plat" style="position:absolute;left:330px;top:748px;width:600px;height:290px">' +
        '<div style="position:absolute;left:60px;top:48px;width:480px;height:250px;border-radius:12% 12% 50% 50% / 8% 8% 94% 94%;background:linear-gradient(180deg,#8a7ab8 0%,#5a4a8a 48%,#2a1e55 100%);box-shadow:inset -16px -16px 0 rgba(8,4,34,.32),0 18px 0 rgba(4,2,18,.3)"></div>' +
        '<div style="position:absolute;left:0;top:0;width:600px;height:96px;border-radius:50%;background:radial-gradient(circle at 36% 24%,#eaffd0 0%,#8fe08f 34%,#3fae6a 78%,#2a7a5a 100%);box-shadow:inset -14px -14px 0 rgba(10,60,40,.24),0 10px 0 rgba(4,2,18,.35)"></div>' +
        '<div style="position:absolute;left:436px;top:22px;width:84px;height:40px;border-radius:50% 50% 40% 40%;background:radial-gradient(circle at 36% 30%,#fff 0%,#ffb0d8 45%,#e04a9a 100%);box-shadow:0 0 18px rgba(255,130,190,.5)"></div>' +
      '</div>' +
      '<div class="gsh" style="left:450px;top:790px;width:270px;height:42px;opacity:.4"></div>' +
      '<div class="bwrap" style="position:absolute;left:470px;top:454px;width:220px;height:300px;transform:scale(1.12);transform-origin:50% 100%">' +
        B.bobo('left:0;top:0;transform:none') +
        '<div class="lolli" style="position:absolute;left:12px;top:128px;width:70px;height:110px;transform-origin:50% 100%">' +
          '<div style="position:absolute;left:28px;top:62px;width:10px;height:66px;border-radius:5px;background:linear-gradient(90deg,#fff8ea,#e2cba6)"></div>' +
          '<div style="position:absolute;left:2px;top:8px;width:62px;height:62px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#fff 0 11%,#ff5c8a 11% 24%,#fff 24% 35%,#ff9fbc 35% 48%,#fff 48% 58%,#ff5c8a 58% 72%,#ff9fbc 72% 100%);box-shadow:inset -6px -8px 0 rgba(80,20,60,.15),0 0 14px rgba(255,120,160,.5)"></div>' +
        '</div>' +
      '</div>' +
      '<div class="gsh" style="left:700px;top:744px;width:180px;height:32px;opacity:.4"></div>' +
      B.piko('left:720px;top:500px;transform:scale(1.05)') +
    '</div>' +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;

    /* kamera: perlahan menghampiri portal */
    tl.fromTo(q('.cam'), { scale: 1.03, x: 26, y: 6 }, { scale: 1.0, x: 0, y: 0, duration: 5.0, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.05, x: -22, y: -6, duration: 8.0, ease: 'sine.inOut' }, T + 5.0);
    tl.to(q('.cam'), { scale: 1.1, x: -40, y: 4, duration: 6.6, ease: 'sine.inOut' }, T + 13.0);

    /* bintang & retakan */
    tl.to(q('.star-dot'), { opacity: 0.35, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 15, immediateRender: false }, T + 0.2);
    tl.to(q('.crack'), { opacity: 0.35, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 23, stagger: 0.2, immediateRender: false }, T + 0.3);

    /* portal berdenyut, berputar, mengecil */
    tl.fromTo(q('.portal'), { scale: 0.4, opacity: 0 }, { scale: 1.0, opacity: 1, duration: 1.6, ease: 'back.out(1.4)' }, T + 0.2);
    tl.to(q('.portal'), { scale: 0.64, duration: 9.0, ease: 'power1.inOut' }, T + 10.0);
    tl.to(q('.portal'), { scale: 0.05, duration: 0.55, ease: 'power2.in' }, T + 19.05);
    tl.to(q('.pring'), { scale: 1.045, duration: 0.55, ease: 'sine.inOut', yoyo: true, repeat: 31, immediateRender: false }, T + 0.6);
    tl.to(q('.pglow'), { opacity: 0.55, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 38, immediateRender: false }, T + 0.5);
    tl.to(q('.pspin1'), { rotation: 360, duration: 5.5, ease: 'none', repeat: 3 }, T);
    tl.to(q('.pspin2'), { rotation: -360, duration: 4.0, ease: 'none', repeat: 4 }, T);
    tl.to(q('.pspin3'), { rotation: 360, duration: 2.6, ease: 'none', repeat: 7 }, T);
    tl.to(q('.pcore'), { rotation: 360, duration: 7.0, ease: 'none', repeat: 2 }, T);

    /* serpihan terapung */
    var shards = q('.shard');
    tl.to(shards, { y: -22, rotation: 2.4, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: 5, stagger: 0.45, immediateRender: false }, T + 0.4);
    tl.to(shards, { x: -40, duration: 7.0, ease: 'sine.inOut', yoyo: true, repeat: 1, stagger: 0.5, immediateRender: false }, T + 0.4);

    /* objek ditarik ke dalam portal */
    for (var d = 0; d < debDefs.length; d++) {
      var dd = debDefs[d];
      var sel = '.d' + (d + 1);
      var dx = 1280 - (dd[0] + 30), dy = 470 - (dd[1] + 30);
      tl.fromTo(sel, { x: 0, y: 0, scale: 1, opacity: 0, rotation: 0 },
        { x: dx, y: dy, scale: 0.18, opacity: 0, rotation: 220, duration: dd[6], ease: 'power2.in' }, T + dd[5]);
      tl.to(sel, { opacity: 0.95, duration: 0.7, ease: 'power1.out' }, T + dd[5] + 0.1);
      tl.to(sel, { opacity: 0, duration: 0.9, ease: 'power1.in' }, T + dd[5] + dd[6] - 1.0);
    }

    /* platform & watak */
    tl.fromTo(q('.foot'), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power2.out' }, T + 0.4);
    tl.to(q('.foot'), { y: -12, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: 6, immediateRender: false }, T + 1.6);
    tl.to(q('.piko'), { y: -18, duration: 1.15, ease: 'sine.inOut', yoyo: true, repeat: 14, immediateRender: false }, T + 1.8);
    tl.to(q('.p-glow'), { scaleX: 1.14, opacity: 0.66, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 28, immediateRender: false }, T + 1.7);
    tl.to(q('.lolli'), { rotation: 6, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 1.8);
    tl.to(q('.bobo'), { y: -8, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 1.6);

    /* dialog 1: Piko panik (5.2 s) */
    B.pikoMood(tl, q, 'panic', T + 4.7, 0.3);
    B.look(tl, q, 'piko', 8, -2, T + 4.8, 0.35);
    B.say(tl, q, 'piko', T + 5.2, 4.71);
    tl.to(q('.p-arm.r'), { rotation: 74, duration: 0.35, ease: 'back.out(2)' }, T + 5.1);
    tl.to(q('.p-arm.l'), { rotation: -42, duration: 0.35, ease: 'back.out(2)' }, T + 5.1);
    tl.to(q('.p-arm.r'), { rotation: 48, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 5.8);
    tl.to(q('.p-arm.l'), { rotation: -18, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 5.8);
    tl.to(q('.p-bulb'), { scale: 1.3, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 21, immediateRender: false }, T + 4.9);
    B.look(tl, q, 'bobo', 8, -3, T + 5.0, 0.4);
    B.brows(tl, q, true, 16, T + 5.1);
    B.blink(tl, q, 'bobo', T + 10.6);

    /* dialog 2: Bobo dengan lolipop (12.8 s) */
    B.look(tl, q, 'bobo', 8, -3, T + 12.1, 0.4);
    tl.to(q('.lolli'), { y: -16, rotation: 14, duration: 0.45, ease: 'back.out(2)' }, T + 12.4);
    tl.to(q('.lolli'), { rotation: 4, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 13.0);
    B.say(tl, q, 'bobo', T + 12.8, 4.24);
    tl.to(q('.b-arm.l'), { rotation: 64, duration: 0.35, ease: 'back.out(2)' }, T + 12.6);
    tl.to(q('.b-arm.l'), { rotation: 44, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 13.3);
    tl.to(q('.b-arm.r'), { rotation: -62, duration: 0.35, ease: 'back.out(2)' }, T + 12.9);
    tl.to(q('.bwrap'), { rotation: 3, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 13.2);
    B.pikoMood(tl, q, 'wow', T + 15.0, 0.35);
    B.look(tl, q, 'piko', -7, 0, T + 14.6, 0.4);
    tl.to(q('.p-arm.r'), { rotation: 0, duration: 0.5, ease: 'power2.out' }, T + 16.0);
    tl.to(q('.p-arm.l'), { rotation: 0, duration: 0.5, ease: 'power2.out' }, T + 16.0);
    B.blink(tl, q, 'bobo', T + 17.2);
    B.brows(tl, q, true, 8, T + 17.4);

    /* 18.4 s: terjun ke dalam portal! */
    B.pikoMood(tl, q, 'wow', T + 18.0, 0.25);
    tl.to(q('.bwrap'), { x: 600, y: -150, rotation: 320, scale: 0.32, duration: 0.95, ease: 'power2.in' }, T + 18.4);
    tl.to(q('.piko'), { x: 480, y: -110, rotation: 220, scale: 0.3, duration: 0.95, ease: 'power2.in' }, T + 18.5);
    tl.to(q('.b-arm.l'), { rotation: 96, duration: 0.4, ease: 'back.out(2)' }, T + 18.4);
    tl.to(q('.b-arm.r'), { rotation: -96, duration: 0.4, ease: 'back.out(2)' }, T + 18.4);
    tl.to(q('.p-arm.l'), { rotation: -82, duration: 0.3, ease: 'back.out(2)' }, T + 18.45);
    tl.to(q('.p-arm.r'), { rotation: 82, duration: 0.3, ease: 'back.out(2)' }, T + 18.45);
    tl.to(q('.b-mouth'), { scaleY: 1, duration: 0.16, ease: 'back.out(2)' }, T + 18.4);
    tl.to('#flash', { opacity: 0.85, duration: 0.12, ease: 'power1.in' }, T + 19.4);
    tl.to('#flash', { opacity: 0, duration: 0.4, ease: 'power1.out' }, T + 19.54);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
