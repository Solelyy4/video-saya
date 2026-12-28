/* Scene 12 — Empat Zon Pelik (220–240s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* ---------- ZON 1: padang gurun gula ---------- */
  var cactus = function (left, top, s) {
    return '<div style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + Math.round(70 * s) + 'px;height:' + Math.round(210 * s) + 'px">' +
      '<div style="position:absolute;left:' + Math.round(22 * s) + 'px;top:0;width:' + Math.round(28 * s) + 'px;height:' + Math.round(200 * s) + 'px;border-radius:' + Math.round(14 * s) + 'px;background:linear-gradient(90deg,#3fae6a 0%,#7ee07a 45%,#2a8a52 100%);box-shadow:inset 4px 0 0 rgba(255,255,255,.25),inset -5px 0 0 rgba(10,60,30,.25)"></div>' +
      '<div style="position:absolute;left:0;top:' + Math.round(70 * s) + 'px;width:' + Math.round(26 * s) + 'px;height:' + Math.round(70 * s) + 'px;border-radius:' + Math.round(13 * s) + 'px;background:linear-gradient(90deg,#3fae6a,#6fd67a 50%,#2a8a52);transform:rotate(-14deg)"></div>' +
      '<div style="position:absolute;left:' + Math.round(46 * s) + 'px;top:' + Math.round(46 * s) + 'px;width:' + Math.round(26 * s) + 'px;height:' + Math.round(86 * s) + 'px;border-radius:' + Math.round(13 * s) + 'px;background:linear-gradient(90deg,#3fae6a,#7ee07a 45%,#2a8a52);transform:rotate(16deg)"></div>' +
      '<div style="position:absolute;left:' + Math.round(22 * s) + 'px;top:-8px;width:' + Math.round(28 * s) + 'px;height:' + Math.round(22 * s) + 'px;border-radius:50%;background:#ff7fb0;box-shadow:0 0 12px rgba(255,120,180,.6)"></div>' +
    '</div>';
  };
  var z1 =
    '<div class="zone z1" style="position:absolute;left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#ffcf7a 0%,#ffb65a 34%,#ff9a6a 66%,#f07a5a 100%)">' +
      '<div style="position:absolute;left:1280px;top:20px;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,250,200,.85) 0%,rgba(255,230,140,.35) 44%,rgba(255,220,130,0) 70%)"></div>' +
      '<div class="sunb" style="position:absolute;left:1400px;top:110px;width:320px;height:320px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fffbe0 0%,#ffe98a 42%,#ffb347 80%,#ff9a3c 100%);box-shadow:0 0 70px rgba(255,220,120,.6)"></div>' +
      '<div style="position:absolute;left:0;top:560px;width:1920px;height:400px;border-radius:50% 50% 0 0;background:linear-gradient(180deg,#ffcf8a 0%,#f0a04a 52%,#d87a3a 100%)"></div>' +
      '<div style="position:absolute;left:60px;top:600px;width:0;height:0;border-left:190px solid transparent;border-right:190px solid transparent;border-bottom:280px solid #e8a84e"></div>' +
      '<div style="position:absolute;left:250px;top:600px;width:0;height:0;border-left:190px solid transparent;border-top:0;border-right:0;border-bottom:280px solid #b8783a;border-left-color:transparent;opacity:.55"></div>' +
      '<div style="position:absolute;left:1010px;top:560px;width:0;height:0;border-left:150px solid transparent;border-right:150px solid transparent;border-bottom:220px solid #f0b45a"></div>' +
      cactus(1330, 560, 1.1) + cactus(1740, 620, 0.8) +
      '<div style="position:absolute;left:0;top:812px;width:1920px;height:290px;border-radius:50% 50% 0 0;background:radial-gradient(ellipse at 50% 6%,#ffe0a0 0%,#f0b45a 32%,#d8843a 68%,#b8642a 100%)"></div>' +
      '<div style="position:absolute;left:200px;top:880px;width:420px;height:28px;border-radius:14px;background:radial-gradient(ellipse at center,rgba(255,240,190,.65),rgba(255,240,190,0) 72%)"></div>' +
      '<div style="position:absolute;left:1180px;top:920px;width:520px;height:30px;border-radius:15px;background:radial-gradient(ellipse at center,rgba(255,240,190,.55),rgba(255,240,190,0) 72%)"></div>' +
      B.sparkles(16, 120, 620, 1700, 300, 1201, 16) +
      /* awan kecil */
      '<div class="zc" style="position:absolute;left:180px;top:160px;width:260px;height:58px;border-radius:30px;background:rgba(255,250,235,.75);box-shadow:60px -22px 0 14px rgba(255,250,235,.75),140px 4px 0 -4px rgba(255,250,235,.75)"></div>' +
      '<div class="zc" style="position:absolute;left:920px;top:120px;width:200px;height:46px;border-radius:24px;background:rgba(255,250,235,.65);box-shadow:50px -16px 0 10px rgba(255,250,235,.65)"></div>' +
    '</div>';

  /* ---------- ZON 2: gunung salji ---------- */
  var snow = '', rs = B.rng(1222);
  for (var i = 0; i < 34; i++) {
    var ss = 6 + Math.floor(rs() * 12);
    snow += '<div class="snow" style="position:absolute;left:' + Math.floor(rs() * 1900) + 'px;top:' + (-40 - Math.floor(rs() * 500)) + 'px;width:' + ss + 'px;height:' + ss + 'px;border-radius:50%;background:rgba(255,255,255,.92);box-shadow:0 0 8px rgba(255,255,255,.85)"></div>';
  }
  var pine = function (left, top, s) {
    return '<div style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + Math.round(120 * s) + 'px;height:' + Math.round(230 * s) + 'px">' +
      '<div style="position:absolute;left:' + Math.round(48 * s) + 'px;bottom:0;width:' + Math.round(24 * s) + 'px;height:' + Math.round(60 * s) + 'px;border-radius:6px;background:linear-gradient(90deg,#7a4a26,#4a2a12)"></div>' +
      '<div style="position:absolute;left:0;top:' + Math.round(30 * s) + 'px;width:0;height:0;border-left:' + Math.round(60 * s) + 'px solid transparent;border-right:' + Math.round(60 * s) + 'px solid transparent;border-bottom:' + Math.round(120 * s) + 'px solid #2f8a6a"></div>' +
      '<div style="position:absolute;left:' + Math.round(14 * s) + 'px;top:' + Math.round(84 * s) + 'px;width:0;height:0;border-left:' + Math.round(46 * s) + 'px solid transparent;border-right:' + Math.round(46 * s) + 'px solid transparent;border-bottom:' + Math.round(96 * s) + 'px solid #256f5a"></div>' +
      '<div style="position:absolute;left:' + Math.round(26 * s) + 'px;top:' + Math.round(120 * s) + 'px;width:' + Math.round(68 * s) + 'px;height:' + Math.round(48 * s) + 'px;border-radius:50% 50% 30% 30%;background:rgba(255,255,255,.92)"></div>' +
      '<div style="position:absolute;left:' + Math.round(34 * s) + 'px;top:' + Math.round(44 * s) + 'px;width:' + Math.round(52 * s) + 'px;height:' + Math.round(40 * s) + 'px;border-radius:50%;background:rgba(255,255,255,.92)"></div>' +
    '</div>';
  };
  var z2 =
    '<div class="zone z2" style="position:absolute;left:0;top:0;width:1920px;height:1080px;opacity:0;background:linear-gradient(180deg,#9bd4ff 0%,#c8ecff 38%,#e8f7ff 72%,#ffffff 100%)">' +
      '<div style="position:absolute;left:1460px;top:70px;width:360px;height:360px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.9) 0%,rgba(255,250,220,.5) 40%,rgba(255,250,220,0) 70%)"></div>' +
      '<div style="position:absolute;left:1550px;top:140px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 40% 36%,#ffffff 0%,#fff6d0 50%,#ffe9a0 100%);box-shadow:0 0 50px rgba(255,245,200,.7)"></div>' +
      /* gunung */
      '<div style="position:absolute;left:0;top:270px;width:820px;height:600px;background:linear-gradient(180deg,#eaf6ff 0%,#cfe6f8 22%,#9fc4e6 55%,#7aa6d6 100%);clip-path:polygon(48% 0,100% 100%,0 100%)"></div>' +
      '<div style="position:absolute;left:380px;top:620px;width:0;height:0;border-left:170px solid transparent;border-right:170px solid transparent;border-bottom:210px solid #8fb4dc;opacity:.5"></div>' +
      '<div style="position:absolute;left:690px;top:170px;width:860px;height:690px;background:linear-gradient(180deg,#ffffff 0%,#e6f4ff 20%,#b4d4f0 52%,#7fa8d8 100%);clip-path:polygon(50% 0,100% 100%,0 100%)"></div>' +
      '<div style="position:absolute;left:690px;top:170px;width:860px;height:260px;background:linear-gradient(180deg,#ffffff 0%,rgba(255,255,255,.85) 60%,rgba(255,255,255,0) 100%);clip-path:polygon(50% 0,74% 46%,62% 40%,54% 56%,42% 40%,30% 48%)"></div>' +
      '<div style="position:absolute;left:1320px;top:320px;width:600px;height:560px;background:linear-gradient(180deg,#eaf6ff 0%,#c6e0f6 24%,#93b8e0 58%,#6f9ace 100%);clip-path:polygon(42% 0,100% 100%,0 100%)"></div>' +
      /* pokok */
      pine(70, 610, 1.15) + pine(250, 690, 0.85) + pine(1640, 640, 1.05) +
      /* tanah salji */
      '<div style="position:absolute;left:0;top:812px;width:1920px;height:290px;border-radius:50% 50% 0 0;background:radial-gradient(ellipse at 50% 4%,#ffffff 0%,#e8f6ff 34%,#c2e2f8 68%,#9cc8ec 100%)"></div>' +
      '<div style="position:absolute;left:240px;top:880px;width:440px;height:30px;border-radius:15px;background:radial-gradient(ellipse at center,rgba(160,210,250,.55),rgba(160,210,250,0) 72%)"></div>' +
      '<div style="position:absolute;left:1120px;top:920px;width:520px;height:30px;border-radius:15px;background:radial-gradient(ellipse at center,rgba(160,210,250,.5),rgba(160,210,250,0) 72%)"></div>' +
      snow +
    '</div>';

  /* ---------- ZON 3: bandar neon ---------- */
  function tower(left, w, top, c1, c2, win) {
    return '<div style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;height:' + (1080 - top) + 'px;border-radius:14px 14px 0 0;' +
      'background:linear-gradient(180deg,' + c1 + ' 0%,' + c2 + ' 100%);box-shadow:inset 0 8px 0 rgba(255,255,255,.12),inset 0 0 0 3px rgba(130,170,255,.15)">' +
      '<div style="position:absolute;left:14px;right:14px;top:26px;bottom:30px;background:repeating-linear-gradient(180deg,' + win + ' 0 14px,rgba(0,0,0,0) 14px 36px),repeating-linear-gradient(90deg,rgba(8,8,36,.85) 0 8px,rgba(0,0,0,0) 8px 30px)"></div>' +
    '</div>';
  }
  var stars3 = B.stars(54, 1920, 520, 1233, 4);
  var neon3 = function (left, top, w, h, c) {
    return '<div style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;height:' + h + 'px;border-radius:' + Math.round(h / 2) + 'px;background:' + c + ';box-shadow:0 0 22px ' + c + ',inset 0 0 0 4px rgba(255,255,255,.35)"></div>';
  };
  var z3 =
    '<div class="zone z3" style="position:absolute;left:0;top:0;width:1920px;height:1080px;opacity:0;background:linear-gradient(180deg,#0c0a30 0%,#21135e 36%,#4a1a84 64%,#8a2a94 88%,#c03a8e 100%)">' +
      stars3 +
      '<div style="position:absolute;left:1360px;top:40px;width:440px;height:440px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,180,230,.45) 0%,rgba(200,120,255,.16) 46%,rgba(160,90,255,0) 72%)"></div>' +
      '<div style="position:absolute;left:1460px;top:100px;width:230px;height:230px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff6e0 0%,#ffd0c0 40%,#ff9ac8 78%,#d86ab0 100%);box-shadow:0 0 60px rgba(255,160,220,.5)"></div>' +
      tower(10, 200, 420, '#232a66', '#141a48', 'rgba(127,230,255,.85)') +
      tower(220, 170, 500, '#2a2270', '#181448', 'rgba(255,159,216,.85)') +
      tower(400, 240, 330, '#1f2c72', '#121a4e', 'rgba(255,226,122,.85)') +
      tower(660, 190, 460, '#30247a', '#1a1650', 'rgba(127,230,255,.85)') +
      tower(870, 230, 290, '#1c2a6c', '#101646', 'rgba(255,226,122,.85)') +
      tower(1120, 210, 430, '#2b2278', '#18144e', 'rgba(255,159,216,.85)') +
      tower(1350, 240, 360, '#1d2c74', '#121a52', 'rgba(127,230,255,.85)') +
      tower(1610, 300, 470, '#2a2270', '#161246', 'rgba(255,226,122,.85)') +
      '<div class="neonp" style="position:absolute;left:440px;top:360px;width:160px;height:32px;border-radius:16px;background:#ff5fa8;box-shadow:0 0 24px #ff5fa8,inset 0 0 0 4px rgba(255,255,255,.35)"></div>' +
      '<div class="neonp" style="position:absolute;left:480px;top:404px;width:90px;height:24px;border-radius:12px;background:#5fe6ff;box-shadow:0 0 22px #5fe6ff"></div>' +
      '<div class="neonp" style="position:absolute;left:900px;top:330px;width:170px;height:34px;border-radius:17px;background:#ffd45a;box-shadow:0 0 24px #ffd45a,inset 0 0 0 4px rgba(255,255,255,.35)"></div>' +
      '<div class="neonp" style="position:absolute;left:1390px;top:410px;width:150px;height:30px;border-radius:15px;background:#7dffc0;box-shadow:0 0 24px #7dffc0"></div>' +
      '<div style="position:absolute;left:1160px;top:150px;width:130px;height:130px;border-radius:50%;border:10px solid #ffe27a;box-shadow:0 0 30px rgba(255,220,120,.75)"></div>' +
      /* jalan neon */
      '<div style="position:absolute;left:0;top:806px;width:1920px;height:280px;background:linear-gradient(180deg,#2a2866 0%,#1a1a48 38%,#0e0f2e 100%)"></div>' +
      '<div style="position:absolute;left:0;top:798px;width:1920px;height:18px;background:linear-gradient(180deg,#8fe6ff 0%,#ff7fd0 100%);box-shadow:0 0 26px rgba(140,220,255,.6)"></div>' +
      '<div style="position:absolute;left:0;top:930px;width:1920px;height:6px;border-radius:3px;background:rgba(255,120,220,.55);box-shadow:0 0 18px rgba(255,120,220,.6)"></div>' +
      '<div style="position:absolute;left:0;top:1010px;width:1920px;height:6px;border-radius:3px;background:rgba(120,220,255,.45);box-shadow:0 0 18px rgba(120,220,255,.5)"></div>' +
      '<div style="position:absolute;left:200px;top:990px;width:560px;height:16px;border-radius:8px;background:rgba(160,200,255,.22)"></div>' +
      '<div style="position:absolute;left:1180px;top:890px;width:500px;height:16px;border-radius:8px;background:rgba(160,200,255,.2)"></div>' +
      B.sparkles(14, 100, 220, 1700, 480, 1234, 18) +
    '</div>';

  /* ---------- ZON 4: taman terapung ---------- */
  function floatIsl(left, top, w, c1, c2) {
    return '<div class="fisl" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;height:' + Math.round(w * 0.92) + 'px">' +
      '<div style="position:absolute;left:' + Math.round(w * 0.14) + 'px;top:' + Math.round(w * 0.3) + 'px;width:' + Math.round(w * 0.72) + 'px;height:' + Math.round(w * 0.66) + 'px;border-radius:12% 12% 50% 50% / 10% 10% 92% 92%;background:linear-gradient(180deg,' + c1 + ' 0%,' + c2 + ' 65%,#3a2258 100%);box-shadow:inset -10px -12px 0 rgba(20,8,50,.25)"></div>' +
      '<div style="position:absolute;left:0;top:' + Math.round(w * 0.1) + 'px;width:' + w + 'px;height:' + Math.round(w * 0.42) + 'px;border-radius:50%;background:radial-gradient(circle at 36% 24%,#eaffd0 0%,#8fe08f 36%,#3fae6a 100%);box-shadow:inset -8px -8px 0 rgba(10,70,50,.2),0 6px 0 rgba(20,10,60,.2)"></div>' +
      '<div style="position:absolute;left:' + Math.round(w * 0.22) + 'px;top:' + Math.round(w * 0.04) + 'px;width:16px;height:' + Math.round(w * 0.2) + 'px;border-radius:8px;background:linear-gradient(90deg,#4fc47a,#2a8a5a)"></div>' +
      '<div style="position:absolute;left:' + Math.round(w * 0.14) + 'px;top:' + Math.round(-w * 0.08) + 'px;width:' + Math.round(w * 0.34) + 'px;height:' + Math.round(w * 0.3) + 'px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#fff6d0 0%,#ffb0d8 45%,#ff6aa8 100%);box-shadow:0 0 20px rgba(255,140,190,.5)"></div>' +
      '<div style="position:absolute;left:' + Math.round(w * 0.5) + 'px;top:' + Math.round(w * 0.3) + 'px;width:' + Math.round(w * 0.1) + 'px;height:' + Math.round(w * 0.5) + 'px;border-radius:8px;background:linear-gradient(180deg,rgba(160,230,255,.85),rgba(120,200,255,0))"></div>' +
    '</div>';
  }
  function flower(left, top, scale, c1, c2) {
    return '<div style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + Math.round(140 * scale) + 'px;height:' + Math.round(240 * scale) + 'px">' +
      '<div style="position:absolute;left:' + Math.round(64 * scale) + 'px;top:' + Math.round(70 * scale) + 'px;width:' + Math.round(12 * scale) + 'px;height:' + Math.round(170 * scale) + 'px;border-radius:6px;background:linear-gradient(90deg,#3fa66a,#7fe08a)"></div>' +
      '<div style="position:absolute;left:' + Math.round(6 * scale) + 'px;top:' + Math.round(40 * scale) + 'px;width:' + Math.round(54 * scale) + 'px;height:' + Math.round(36 * scale) + 'px;border-radius:0 100% 0 100%;background:#6fdc8a;transform:rotate(-20deg)"></div>' +
      '<div style="position:absolute;left:' + Math.round(80 * scale) + 'px;top:' + Math.round(110 * scale) + 'px;width:' + Math.round(54 * scale) + 'px;height:' + Math.round(36 * scale) + 'px;border-radius:100% 0 100% 0;background:#5fd07a;transform:rotate(18deg)"></div>' +
      '<div style="position:absolute;left:' + Math.round(10 * scale) + 'px;top:0;width:' + Math.round(120 * scale) + 'px;height:' + Math.round(120 * scale) + 'px">' +
        '<div style="position:absolute;left:' + Math.round(34 * scale) + 'px;top:0;width:' + Math.round(52 * scale) + 'px;height:' + Math.round(52 * scale) + 'px;border-radius:50%;background:' + c1 + '"></div>' +
        '<div style="position:absolute;left:0;top:' + Math.round(34 * scale) + 'px;width:' + Math.round(52 * scale) + 'px;height:' + Math.round(52 * scale) + 'px;border-radius:50%;background:' + c2 + '"></div>' +
        '<div style="position:absolute;left:' + Math.round(68 * scale) + 'px;top:' + Math.round(34 * scale) + 'px;width:' + Math.round(52 * scale) + 'px;height:' + Math.round(52 * scale) + 'px;border-radius:50%;background:' + c2 + '"></div>' +
        '<div style="position:absolute;left:' + Math.round(34 * scale) + 'px;top:' + Math.round(68 * scale) + 'px;width:' + Math.round(52 * scale) + 'px;height:' + Math.round(52 * scale) + 'px;border-radius:50%;background:' + c1 + '"></div>' +
        '<div style="position:absolute;left:' + Math.round(40 * scale) + 'px;top:' + Math.round(40 * scale) + 'px;width:' + Math.round(40 * scale) + 'px;height:' + Math.round(40 * scale) + 'px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#fffbe0,#ffd45a 60%,#f09a1e 100%);box-shadow:0 0 16px rgba(255,220,120,.6)"></div>' +
      '</div>' +
    '</div>';
  }
  var petals = '', rp = B.rng(1244), pcols = ['#ffb0d8', '#ffe27a', '#b6a0ff', '#8ff0d0', '#ffffff'];
  for (var j = 0; j < 18; j++) {
    petals += '<div class="petal" style="position:absolute;left:' + Math.floor(rp() * 1860) + 'px;top:' + Math.floor(120 + rp() * 560) + 'px;width:' + (12 + Math.floor(rp() * 12)) + 'px;height:' + (8 + Math.floor(rp() * 8)) + 'px;border-radius:50% 0 50% 0;background:' + pcols[j % 5] + ';opacity:' + (0.6 + rp() * 0.35).toFixed(2) + '"></div>';
  }
  var z4 =
    '<div class="zone z4" style="position:absolute;left:0;top:0;width:1920px;height:1080px;opacity:0;background:linear-gradient(180deg,#a8dcff 0%,#cfe8ff 34%,#ffe0f0 66%,#fff3d0 100%)">' +
      '<div style="position:absolute;left:1280px;top:20px;width:540px;height:540px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,250,220,.85) 0%,rgba(255,230,170,.35) 44%,rgba(255,220,150,0) 70%)"></div>' +
      '<div style="position:absolute;left:1400px;top:100px;width:270px;height:270px;border-radius:50%;background:radial-gradient(circle at 40% 34%,#fffbe0 0%,#ffe98a 46%,#ffb347 86%)"></div>' +
      '<div class="cloud" style="left:60px;top:120px;width:330px;height:70px;background:linear-gradient(180deg,#ffffff,rgba(255,240,250,.85))"></div>' +
      '<div class="cloud" style="left:860px;top:70px;width:280px;height:60px;background:linear-gradient(180deg,#ffffff,rgba(255,240,250,.85))"></div>' +
      floatIsl(90, 480, 330, '#b48af0', '#6a3ac8') +
      floatIsl(1500, 330, 280, '#8fb8f0', '#4a62c0') +
      floatIsl(760, 150, 190, '#c9a0ff', '#7a4ae0') +
      floatIsl(1240, 560, 160, '#ffb0d8', '#d05a9a') +
      flower(360, 470, 1.0, '#ff8fc0', '#ffd0e6') +
      flower(1620, 330, 0.85, '#b6a0ff', '#e6dcff') +
      /* rumput bawah */
      '<div style="position:absolute;left:0;top:812px;width:1920px;height:290px;border-radius:50% 50% 0 0;background:radial-gradient(ellipse at 50% 4%,#e2ffcc 0%,#9fe8a0 32%,#5fc47a 68%,#2f9a6a 100%)"></div>' +
      '<div style="position:absolute;left:240px;top:884px;width:420px;height:28px;border-radius:14px;background:radial-gradient(ellipse at center,rgba(20,90,60,.35),rgba(20,90,60,0) 72%)"></div>' +
      '<div style="position:absolute;left:1120px;top:924px;width:500px;height:30px;border-radius:15px;background:radial-gradient(ellipse at center,rgba(20,90,60,.3),rgba(20,90,60,0) 72%)"></div>' +
      petals +
      B.sparkles(18, 100, 200, 1720, 560, 1245, 18) +
    '</div>';

  var bobo =
    '<div class="bwrap" style="position:absolute;left:640px;top:500px;width:220px;height:300px;transform:scale(1.15);transform-origin:50% 100%;z-index:6">' +
      B.bobo('left:0;top:0;transform:none') +
      '<div class="scarf" style="position:absolute;left:44px;top:130px;width:132px;height:30px;border-radius:15px;background:#ff5a8a;box-shadow:inset 0 6px 0 rgba(255,255,255,.35),0 6px 0 rgba(80,20,50,.25);transform:rotate(-3deg);z-index:5"></div>' +
    '</div>';

  var html =
  '<div class="cam">' +
    z1 + z2 + z3 + z4 +
    '<div class="sweep" style="position:absolute;left:-720px;top:-260px;width:560px;height:1600px;transform:rotate(22deg);opacity:0;z-index:7;background:linear-gradient(90deg,rgba(255,255,255,0),rgba(255,255,255,.85) 45%,rgba(255,245,190,.92) 55%,rgba(255,255,255,0));box-shadow:0 0 60px rgba(255,255,255,.6)"></div>' +
    '<div class="gsh" style="left:604px;top:838px;width:300px;height:46px;opacity:.45;z-index:8"></div>' +
    bobo +
    '<div class="gsh" style="left:1000px;top:768px;width:180px;height:34px;opacity:.35;z-index:8"></div>' +
    B.piko('left:1010px;top:540px;transform:scale(1.12);z-index:10') +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;

    /* kamera: lembut, tidak berhenti */
    tl.fromTo(q('.cam'), { scale: 1.08, x: 20, y: 6 }, { scale: 1.0, x: 0, y: 0, duration: 4.6, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.04, x: -22, y: -4, duration: 7.8, ease: 'sine.inOut' }, T + 4.6);
    tl.to(q('.cam'), { scale: 1.0, x: 0, y: 0, duration: 7.6, ease: 'sine.inOut' }, T + 12.4);

    /* ---- peralihan zon ---- */
    tl.to(q('.z1'), { opacity: 0, y: -70, scale: 1.09, duration: 1.05, ease: 'power2.in' }, T + 4.15);
    tl.fromTo(q('.z2'), { opacity: 0, y: 70, scale: 1.09 }, { opacity: 1, y: 0, scale: 1.03, duration: 1.5, ease: 'power2.out', immediateRender: false }, T + 4.45);
    tl.to(q('.z2'), { opacity: 0, y: -70, scale: 1.09, duration: 1.0, ease: 'power2.in' }, T + 9.15);
    tl.fromTo(q('.z3'), { opacity: 0, y: 70, scale: 1.09 }, { opacity: 1, y: 0, scale: 1.03, duration: 1.4, ease: 'power2.out', immediateRender: false }, T + 9.45);
    tl.to(q('.z3'), { opacity: 0, y: -70, scale: 1.09, duration: 1.0, ease: 'power2.in' }, T + 13.65);
    tl.fromTo(q('.z4'), { opacity: 0, y: 70, scale: 1.09 }, { opacity: 1, y: 0, scale: 1.03, duration: 1.4, ease: 'power2.out', immediateRender: false }, T + 13.95);

    var sw = [4.25, 9.25, 13.75];
    for (var s = 0; s < sw.length; s++) {
      tl.fromTo(q('.sweep'), { x: 0, opacity: 0 }, { x: 3100, opacity: 0.9, duration: 1.15, ease: 'power2.inOut', immediateRender: false }, T + sw[s]);
      tl.to(q('.sweep'), { opacity: 0, duration: 0.3, ease: 'power1.out' }, T + sw[s] + 1.15);
    }

    /* warna selendang Bobo bertukar setiap zon */
    tl.to(q('.scarf'), { backgroundColor: '#3a8ad8', duration: 0.6, ease: 'power1.inOut' }, T + 4.7);
    tl.to(q('.scarf'), { backgroundColor: '#ffb02e', duration: 0.6, ease: 'power1.inOut' }, T + 9.7);
    tl.to(q('.scarf'), { backgroundColor: '#5fe0a0', duration: 0.6, ease: 'power1.inOut' }, T + 14.2);

    /* elemen zon bergerak */
    tl.to(q('.sunb'), { scale: 1.07, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 0.3);
    tl.to(q('.zc'), { x: 130, duration: 9.0, ease: 'sine.inOut' }, T + 0.2);
    tl.to(q('.snow'), { y: 900, x: 60, duration: 6.5, ease: 'none', repeat: 2, stagger: { each: 0.14, from: 'random' } }, T + 3.6);
    tl.to(q('.neonp'), { opacity: 0.65, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 21, stagger: 0.2, immediateRender: false }, T + 9.5);
    tl.to(q('.fisl'), { y: -16, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: 6, stagger: 0.35, immediateRender: false }, T + 14.0);
    tl.to(q('.petal'), { y: -70, x: 50, rotation: 140, duration: 5.2, ease: 'sine.inOut', yoyo: true, repeat: 2, stagger: { each: 0.22, from: 'random' }, immediateRender: false }, T + 14.0);

    /* ---- watak ---- */
    /* ketibaan: terkejut melihat zon berganti */
    tl.fromTo(q('.bwrap'), { y: -70, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power3.out' }, T + 0.5);
    tl.fromTo(q('.piko'), { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }, T + 0.7);

    /* Bobo melompat kecil setiap kali zon bertukar */
    tl.to(q('.bwrap'), { y: -46, duration: 0.4, ease: 'power2.out' }, T + 4.5);
    tl.to(q('.bwrap'), { y: 0, duration: 0.45, ease: 'bounce.out' }, T + 4.9);
    tl.to(q('.bwrap'), { y: -40, duration: 0.4, ease: 'power2.out' }, T + 9.45);
    tl.to(q('.bwrap'), { y: 0, duration: 0.45, ease: 'bounce.out' }, T + 9.85);
    tl.to(q('.bwrap'), { y: -44, duration: 0.4, ease: 'power2.out' }, T + 13.95);
    tl.to(q('.bwrap'), { y: 0, duration: 0.45, ease: 'bounce.out' }, T + 14.35);
    tl.to(q('.bwrap'), { rotation: 0, duration: 0.01 }, T);
    tl.to(q('.bwrap'), { rotation: -4, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 4.5);
    tl.to(q('.bwrap'), { rotation: 4, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 9.45);
    tl.to(q('.bwrap'), { rotation: -4, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 13.95);

    /* dialog 1: Bobo (5.0 s) */
    B.brows(tl, q, true, 14, T + 4.7);
    B.look(tl, q, 'bobo', -8, -2, T + 4.6, 0.4);
    B.look(tl, q, 'bobo', 8, -3, T + 6.6, 0.5);
    B.look(tl, q, 'bobo', -6, 0, T + 8.8, 0.45);
    B.say(tl, q, 'bobo', T + 5.0, 4.91);
    tl.to(q('.b-arm.l'), { rotation: 84, duration: 0.4, ease: 'back.out(2)' }, T + 4.9);
    tl.to(q('.b-arm.r'), { rotation: -84, duration: 0.4, ease: 'back.out(2)' }, T + 4.9);
    tl.to(q('.b-arm.l'), { rotation: 48, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 5.5);
    tl.to(q('.b-arm.r'), { rotation: -48, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 5.5);
    tl.to(q('.b-arm.l'), { rotation: 10, duration: 0.45, ease: 'power2.out' }, T + 10.3);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 0.45, ease: 'power2.out' }, T + 10.3);
    B.blink(tl, q, 'bobo', T + 11.6);

    /* Piko memerhati & mengimbas */
    B.pikoMood(tl, q, 'wow', T + 3.6, 0.35);
    B.pikoMood(tl, q, 'panic', T + 9.3, 0.3);
    tl.to(q('.piko'), { y: -20, duration: 0.95, ease: 'sine.inOut', yoyo: true, repeat: 16, immediateRender: false }, T + 2.0);
    tl.to(q('.p-glow'), { scaleX: 1.14, opacity: 0.68, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 29, immediateRender: false }, T + 1.8);
    tl.to(q('.p-arm.l'), { rotation: -58, duration: 0.35, ease: 'back.out(2)' }, T + 4.6);
    tl.to(q('.p-arm.r'), { rotation: 58, duration: 0.35, ease: 'back.out(2)' }, T + 4.6);
    tl.to(q('.p-arm.l'), { rotation: -20, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 9 }, T + 5.2);
    tl.to(q('.p-arm.r'), { rotation: 20, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 9 }, T + 5.2);

    /* dialog 2: Piko (13.0 s) — "masalah teknikal" */
    B.look(tl, q, 'piko', -7, -2, T + 12.4, 0.35);
    B.pikoMood(tl, q, 'panic', T + 12.6, 0.3);
    B.say(tl, q, 'piko', T + 13.0, 4.37);
    tl.to(q('.p-arm.l'), { rotation: -72, duration: 0.3, ease: 'back.out(2)' }, T + 12.8);
    tl.to(q('.p-arm.r'), { rotation: 72, duration: 0.3, ease: 'back.out(2)' }, T + 12.8);
    tl.to(q('.p-arm.l'), { rotation: -44, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 13.4);
    tl.to(q('.p-arm.r'), { rotation: 44, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 13.4);
    tl.to(q('.p-bulb'), { scale: 1.28, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 17, immediateRender: false }, T + 12.8);
    B.look(tl, q, 'bobo', -7, 2, T + 13.4, 0.4);
    B.brows(tl, q, true, 6, T + 13.6);
    /* Piko "glitch" kecil */
    tl.to(q('.piko'), { rotation: 4, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 9 }, T + 14.4);
    B.look(tl, q, 'piko', 7, 0, T + 17.9, 0.4);
    B.pikoMood(tl, q, 'normal', T + 17.8, 0.4);
    B.blink(tl, q, 'bobo', T + 18.4);

    /* persediaan akhir */
    tl.to(q('.bwrap'), { rotation: 3, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 18.4);
    tl.to(q('.piko'), { y: -30, x: 20, duration: 0.6, ease: 'sine.inOut' }, T + 19.1);
    tl.to(q('.bwrap'), { y: -24, duration: 0.5, ease: 'sine.inOut' }, T + 19.2);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
