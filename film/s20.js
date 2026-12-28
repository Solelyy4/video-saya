/* Babak 20 — Roti Canai & Plot Twist (09:30–10:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* ---------- wap roti ---------- */
  var steam = '';
  var stx = [1186, 1206, 1226, 1244];
  for (var s = 0; s < stx.length; s++) {
    steam += '<div class="abs stW st' + s + '" style="left:' + stx[s] + 'px;top:790px;width:16px;height:48px;border-radius:9px;background:linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,.6));opacity:0;z-index:6;"></div>';
  }

  /* ---------- kilau meja ---------- */
  var tsp = '', tspP = [[1150, 620], [1250, 590], [1350, 640], [1440, 600], [1080, 650], [1300, 540]];
  for (var t = 0; t < tspP.length; t++) {
    tsp += '<div class="abs spark tSp' + t + '" style="left:' + tspP[t][0] + 'px;top:' + tspP[t][1] + 'px;width:24px;height:24px;opacity:0;z-index:11;"></div>';
  }

  /* ---------- panel amaran KIKO ---------- */
  var holoAlert =
    '<div class="abs holoAlert" style="left:748px;top:170px;width:520px;height:330px;border-radius:20px;background:linear-gradient(180deg,rgba(52,10,22,.94),rgba(20,6,20,.96));box-shadow:0 0 0 4px rgba(255,120,90,.9),0 0 36px rgba(255,90,70,.6),inset 0 0 0 2px rgba(255,255,255,.12);opacity:0;transform-origin:50% 100%;z-index:14;">' +
      '<div class="abs hlabel" style="left:0;top:12px;width:100%;height:44px;font-size:30px;color:#ffd06a;letter-spacing:4px;text-shadow:0 2px 0 rgba(0,0,0,.45);">! AMARAN !</div>' +
      '<div class="abs" style="left:26px;top:74px;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(40,90,120,.5) 0%,rgba(10,26,48,.85) 70%);box-shadow:inset 0 0 0 4px rgba(120,220,255,.55),0 0 20px rgba(90,200,255,.3);"></div>' +
      '<div class="abs" style="left:56px;top:104px;width:140px;height:140px;border-radius:50%;border:3px solid rgba(120,220,255,.3);"></div>' +
      '<div class="abs" style="left:90px;top:138px;width:72px;height:72px;border-radius:50%;border:3px solid rgba(120,220,255,.24);"></div>' +
      '<div class="abs radarSweep" style="left:123px;top:84px;width:6px;height:90px;border-radius:3px;background:linear-gradient(180deg,rgba(160,240,255,.95),rgba(160,240,255,0));transform-origin:50% 100%;opacity:.85;"></div>' +
      '<div class="abs" style="left:112px;top:158px;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#b8f8ff,#35a8e8 55%,#1a5aa8 100%);box-shadow:0 0 12px rgba(90,200,255,.8);"></div>' +
      '<div class="abs radarBlip" style="left:196px;top:104px;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle,#ffffff 0%,#ffb08a 42%,#ff4a3a 100%);box-shadow:0 0 16px rgba(255,90,70,.95);"></div>' +
      '<div class="abs hlabel" style="left:244px;top:76px;width:256px;height:34px;font-size:21px;color:#ff9a8a;letter-spacing:1px;justify-content:flex-start;text-shadow:0 2px 0 rgba(0,0,0,.4);">OBJEK TIDAK DIKENAL PASTI</div>' +
      '<div class="abs" style="left:244px;top:122px;width:240px;height:14px;border-radius:7px;background:linear-gradient(90deg,#ff4a3a 0%,#ffcf4a 60%,rgba(255,207,74,.16) 100%);box-shadow:0 0 12px rgba(255,100,70,.55);"></div>' +
      '<div class="abs" style="left:244px;top:152px;width:210px;height:12px;border-radius:6px;background:rgba(160,225,255,.6);"></div>' +
      '<div class="abs" style="left:244px;top:180px;width:170px;height:12px;border-radius:6px;background:rgba(160,225,255,.42);"></div>' +
      '<div class="abs hlabel" style="left:244px;top:222px;width:256px;height:40px;font-size:24px;color:#ffd06a;letter-spacing:2px;justify-content:flex-start;text-shadow:0 2px 0 rgba(0,0,0,.4);">JARAK: SEMAKIN DEKAT</div>' +
      '<div class="abs" style="left:30px;top:288px;width:460px;height:12px;border-radius:6px;background:rgba(255,255,255,.1);"></div>' +
      '<div class="abs scanBar" style="left:30px;top:288px;width:120px;height:12px;border-radius:6px;background:linear-gradient(90deg,#7dffd8,#35d6ff);box-shadow:0 0 12px rgba(90,220,255,.7);"></div>' +
      '<div class="abs holoScan" style="left:8px;top:0;width:100%;height:16px;border-radius:8px;background:linear-gradient(180deg,rgba(140,240,255,0),rgba(140,240,255,.5),rgba(140,240,255,0));opacity:0;"></div>' +
    '</div>';

  /* ---------- langit misteri (lapisan penuh) ---------- */
  var stars = '', rs = B.rng(2020);
  for (var st = 0; st < 34; st++) {
    var sx = Math.round(30 + rs() * 1860), sy = Math.round(20 + rs() * 520);
    var ss = 4 + Math.round(rs() * 6);
    stars += '<div class="abs uStar" style="left:' + sx + 'px;top:' + sy + 'px;width:' + ss + 'px;height:' + ss + 'px;border-radius:50%;background:#eaf6ff;box-shadow:0 0 8px rgba(180,230,255,.8);opacity:' + (0.45 + rs() * 0.5).toFixed(2) + ';"></div>';
  }
  var usp = '', uspP = [[1010, 250], [1070, 180], [1620, 180], [1700, 270], [1560, 620], [1040, 600]];
  for (var u = 0; u < uspP.length; u++) {
    usp += '<div class="abs uSp uSp' + u + '" style="left:' + uspP[u][0] + 'px;top:' + uspP[u][1] + 'px;width:28px;height:28px;border-radius:50%;background:radial-gradient(circle,#ffffff 0%,#b8f8ff 40%,rgba(120,220,255,0) 72%);opacity:0;"></div>';
  }
  var skyMystery =
    '<div class="abs skyMystery" style="left:0;top:0;width:1920px;height:1080px;overflow:hidden;opacity:0;z-index:50;">' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#070d2c 0%,#152258 30%,#2f469e 56%,#6a7ed6 76%,#ffb98a 100%);"></div>' +
      stars +
      '<div class="abs" style="left:-160px;top:690px;width:1000px;height:480px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#2a3a78 0%,#131c44 70%,#0b102c 100%);"></div>' +
      '<div class="abs" style="left:980px;top:730px;width:1120px;height:460px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#31408a 0%,#172152 70%,#0b102c 100%);"></div>' +
      '<div class="abs" style="left:0;top:900px;width:1920px;height:180px;background:linear-gradient(180deg,rgba(8,12,34,0) 0%,#080c22 60%,#05081a 100%);"></div>' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 50% 50%,rgba(0,0,0,0) 46%,rgba(2,4,18,.6) 100%);"></div>' +
      /* objek misteri */
      '<div class="abs unkW" style="left:1080px;top:150px;width:520px;height:520px;transform-origin:50% 50%;">' +
        '<div class="abs unkHalo" style="left:0;top:0;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(150,240,255,.5) 0%,rgba(120,150,255,.3) 34%,rgba(120,150,255,0) 68%);"></div>' +
        '<div class="abs unkRing r1" style="left:64px;top:128px;width:392px;height:150px;border-radius:50%;border:10px solid rgba(160,235,255,.72);box-shadow:0 0 28px rgba(120,220,255,.65);transform:rotate(-18deg);"></div>' +
        '<div class="abs unkRing r2" style="left:112px;top:196px;width:296px;height:92px;border-radius:50%;border:6px solid rgba(255,160,240,.55);transform:rotate(14deg);"></div>' +
        '<div class="abs unkBody" style="left:170px;top:170px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#52629a 0%,#1c2550 48%,#070b20 100%);box-shadow:inset -18px -18px 0 rgba(0,0,0,.42),0 0 0 6px rgba(140,235,255,.55),0 0 62px 20px rgba(110,200,255,.55);"></div>' +
        '<div class="abs unkEye" style="left:238px;top:222px;width:44px;height:44px;border-radius:50%;background:radial-gradient(circle,#ffffff 0%,#8ff3ff 46%,#2a9ae8 100%);box-shadow:0 0 28px #8ff3ff;"></div>' +
        '<div class="abs unkRingR" style="left:70px;top:70px;width:380px;height:380px;border-radius:50%;border:4px solid rgba(160,240,255,.8);opacity:0;"></div>' +
      '</div>' +
      usp +
    '</div>';

  var html =
  '<div class="cam">' +
    '<div class="wS" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:50% 50%;">' +
      /* burung di langit (belakang warung) */
      '<div class="abs birdy s20b1" style="left:0;top:116px;width:44px;height:18px;transform:scale(1.1);opacity:0;z-index:0;"></div>' +
      '<div class="abs birdy s20b2" style="left:0;top:150px;width:36px;height:15px;transform:scale(1.05);opacity:0;z-index:0;"></div>' +
      /* latar warung & meja */
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;">' +
        B.warungEnv() +
        B.warungTable(1120, 800, 1, 'roti') +
      '</div>' +
      /* kanak-kanak duduk di belakang meja */
      '<div class="kSara" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:2;">' + B.kid('sara', 'left:1502px;top:652px;transform:scale(.82);') + '</div>' +
      '<div class="kAmir" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:2;">' + B.kid('amir', 'left:895px;top:652px;transform:scale(.82);') + '</div>' +
      '<div class="kDan" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:2;">' + B.kid('danial', 'left:1010px;top:652px;transform:scale(.82);') + '</div>' +
      steam +
      tsp +
      /* KIKO & gelang isyarat */
      '<div class="abs kikoRing" style="left:1334px;top:302px;width:124px;height:124px;border-radius:50%;border:6px solid rgba(255,207,74,.8);box-shadow:0 0 24px rgba(255,190,70,.7);opacity:0;z-index:8;"></div>' +
      '<div class="kikoWrap" style="position:absolute;left:1330px;top:300px;width:156px;height:150px;transform:scale(.82);z-index:9;">' + B.kiko('left:0;top:0;') + '</div>' +
      /* panel amaran */
      holoAlert +
      /* cahaya amaran lembut */
      '<div class="abs s20Alarm" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 50% 50%,rgba(255,60,50,0) 46%,rgba(255,60,50,.36) 100%);opacity:0;z-index:13;"></div>' +
    '</div>' +
    skyMystery +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    /* ---------- keadaan awal ---------- */
    tl.set(q('.wS .plate'), { autoAlpha: 0 }, T);
    tl.set(q('.stW, .tSp, .uSp'), { autoAlpha: 0 }, T);
    tl.set(q('.holoAlert'), { autoAlpha: 0, scale: 0.4 }, T);
    tl.set(q('.holoScan'), { autoAlpha: 0 }, T);
    tl.set(q('.kikoRing'), { autoAlpha: 0, scale: 0.5 }, T);
    tl.set(q('.s20Alarm'), { autoAlpha: 0 }, T);
    tl.set(q('.skyMystery'), { autoAlpha: 0 }, T);
    tl.set(q('.s20b1, .s20b2'), { autoAlpha: 0 }, T);
    tl.set(q('.kSara'), { x: 0, y: 0 }, T);
    tl.set(q('.kAmir'), { x: 0, y: 0 }, T);
    tl.set(q('.kDan'), { x: 0, y: 0 }, T);
    tl.set(q('.kikoWrap'), { x: 0, y: 0, rotation: 0 }, T);

    /* ---------- kamera ---------- */
    tl.fromTo(q('.wS'), { scale: 1.06, x: 20, y: 6 }, { scale: 1.02, x: 0, y: 0, duration: 5.4, ease: 'sine.out' }, T);
    tl.to(q('.wS'), { scale: 1.1, x: 46, y: 14, duration: 6.2, ease: 'sine.inOut' }, T + 5.4);
    tl.to(q('.wS'), { scale: 1.14, x: 74, y: 22, duration: 6.2, ease: 'sine.inOut' }, T + 11.6);
    tl.to(q('.wS'), { scale: 1.1, x: 40, y: 10, duration: 5.6, ease: 'sine.inOut' }, T + 17.8);
    tl.to(q('.wS'), { scale: 1.2, x: 90, y: -34, duration: 6.0, ease: 'sine.inOut' }, T + 23.4);

    /* ---------- awan ---------- */
    tl.to(q('.wS .sky .c1'), { x: 70, duration: 30, ease: 'none' }, T);
    tl.to(q('.wS .sky .c2'), { x: -60, duration: 30, ease: 'none' }, T);
    tl.to(q('.wS .sky .c3'), { x: 50, duration: 30, ease: 'none' }, T);

    /* ============ 570–577: roti canai tiba & Danial makan ============ */
    /* 570.6 clink: pinggan pertama meluncur dari kaunter */
    tl.set(q('.wS .plate.p1'), { autoAlpha: 1, x: -820, y: -120, scale: 0.6 }, T + 0.25);
    tl.to(q('.wS .plate.p1'), { x: 0, y: 0, scale: 1, duration: 0.95, ease: 'power2.out' }, T + 0.3);
    tl.to(q('.wS .plate.p1'), { scale: 1.08, duration: 0.16, ease: 'sine.out' }, T + 1.18);
    tl.to(q('.wS .plate.p1'), { scale: 1, duration: 0.22, ease: 'sine.out' }, T + 1.34);
    /* 571.2 pop: Danial teruja */
    tl.to(q('.kDan .danial .k-head'), { rotation: 7, duration: 0.22, ease: 'back.out(2)' }, T + 1.2);
    tl.to(q('.kDan .danial .k-head'), { rotation: 0, duration: 0.28 }, T + 1.5);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.95, duration: 0.2, ease: 'back.out(2)' }, T + 1.2);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 1.65);
    B.look(tl, q, '.kDan .danial', 0, 4, T + 1.15, 0.3);
    tl.to(q('.kDan .danial .k-arm.r'), { rotation: -46, duration: 0.35, ease: 'back.out(2)' }, T + 1.1);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 5, duration: 0.3 }, T + 1.2);
    B.look(tl, q, '.kAmir .amir', 3, 2, T + 1.2, 0.3);
    B.look(tl, q, '.kSara .sara', -3, 2, T + 1.3, 0.3);
    tl.to(q('.kSara .sara .k-head'), { rotation: -4, duration: 0.3 }, T + 1.3);
    /* 572.2 sparkle: roti berkilau, wap naik */
    tl.to(q('.wS .plate.p1 .roti'), { scale: 1.12, duration: 0.18, ease: 'sine.out' }, T + 2.2);
    tl.to(q('.wS .plate.p1 .roti'), { scale: 1, duration: 0.24, ease: 'sine.out' }, T + 2.38);
    tl.to(q('.wS .plate.p1 .kuah'), { scale: 1.15, duration: 0.18, ease: 'sine.out', yoyo: true, repeat: 1 }, T + 2.24);
    for (var st = 0; st < stx.length; st++) {
      var ts = T + 2.2 + st * 0.2;
      tl.fromTo(q('.st' + st), { autoAlpha: 0, y: 10, scaleY: 0.6, x: 0 }, { autoAlpha: 0.85, y: -30, scaleY: 1.1, x: (st % 2 === 0 ? -10 : 12), duration: 0.8, ease: 'sine.out', immediateRender: false }, ts);
      tl.to(q('.st' + st), { autoAlpha: 0, y: -120, duration: 1.1, ease: 'sine.in' }, ts + 0.8);
      tl.fromTo(q('.st' + st), { autoAlpha: 0, y: 10, scaleY: 0.6, x: 0 }, { autoAlpha: 0.7, y: -30, scaleY: 1.1, x: (st % 2 === 0 ? 10 : -12), duration: 0.8, ease: 'sine.out', immediateRender: false }, ts + 2.4);
      tl.to(q('.st' + st), { autoAlpha: 0, y: -112, duration: 1.1, ease: 'sine.in' }, ts + 3.2);
    }
    /* 573.2 clink: pinggan kedua & ketiga tiba */
    tl.set(q('.wS .plate.p2'), { autoAlpha: 1, y: -46, x: 0, scale: 0.85 }, T + 3.1);
    tl.to(q('.wS .plate.p2'), { y: 0, scale: 1, duration: 0.34, ease: 'bounce.out' }, T + 3.15);
    tl.set(q('.wS .plate.p3'), { autoAlpha: 1, y: -46, x: 0, scale: 0.85 }, T + 3.24);
    tl.to(q('.wS .plate.p3'), { y: 0, scale: 1, duration: 0.34, ease: 'bounce.out' }, T + 3.29);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 0, duration: 0.3 }, T + 3.1);
    tl.to(q('.kSara .sara .k-head'), { rotation: 0, duration: 0.3 }, T + 3.1);
    /* 574.2 bird */
    tl.set(q('.s20b1'), { autoAlpha: 1, x: 0, y: 0 }, T + 3.95);
    tl.to(q('.s20b1'), { x: 2080, duration: 3.4, ease: 'none' }, T + 3.95);
    tl.to(q('.s20b1'), { y: -20, duration: 0.36, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 3.95);
    tl.set(q('.s20b1'), { autoAlpha: 0 }, T + 7.4);
    tl.set(q('.s20b2'), { autoAlpha: 1, x: 0, y: 0 }, T + 4.25);
    tl.to(q('.s20b2'), { x: 2100, duration: 3.5, ease: 'none' }, T + 4.25);
    tl.to(q('.s20b2'), { y: 16, duration: 0.34, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 4.25);
    tl.set(q('.s20b2'), { autoAlpha: 0 }, T + 7.8);

    /* --- Danial makan (573.3–576.2) --- */
    tl.to(q('.kDan .danial .k-arm.r'), { rotation: -70, duration: 0.32, ease: 'back.out(2)' }, T + 3.15);
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: -40, duration: 0.32, ease: 'back.out(2)' }, T + 3.2);
    tl.to(q('.kDan .danial .k-head'), { rotation: 7, duration: 0.3 }, T + 3.2);
    B.brows(tl, q, '.kDan .danial', true, T + 3.1, 9);
    /* suap pertama */
    tl.to(q('.wS .plate.p1 .roti'), { x: -112, y: -94, scale: 0.66, rotation: -8, duration: 0.5, ease: 'sine.inOut' }, T + 3.35);
    tl.to(q('.kDan .danial .k-head'), { rotation: 10, duration: 0.3 }, T + 3.7);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 1.6, scaleX: 1.05, duration: 0.16, ease: 'back.out(2)' }, T + 3.82);
    tl.to(q('.wS .plate.p1 .roti'), { scale: 0.34, duration: 0.14, ease: 'power2.in' }, T + 3.94);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 0.5, scaleX: 1.1, duration: 0.14, ease: 'power2.in' }, T + 4.06);
    tl.to(q('.wS .plate.p1 .roti'), { x: 0, y: 0, scale: 0.8, rotation: 0, duration: 0.5, ease: 'sine.inOut' }, T + 4.14);
    tl.to(q('.kDan .danial .k-head'), { rotation: 2, duration: 0.35 }, T + 4.3);
    B.say(tl, q, '.kDan .danial .k-mouth', T + 4.25, 1.0);
    /* suap kedua */
    tl.to(q('.wS .plate.p1 .roti'), { x: -112, y: -94, scale: 0.46, rotation: -8, duration: 0.46, ease: 'sine.inOut' }, T + 5.28);
    tl.to(q('.kDan .danial .k-head'), { rotation: 10, duration: 0.3 }, T + 5.55);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 1.55, scaleX: 1.05, duration: 0.15, ease: 'back.out(2)' }, T + 5.7);
    tl.to(q('.wS .plate.p1 .roti'), { scale: 0.2, duration: 0.12, ease: 'power2.in' }, T + 5.82);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 0.5, scaleX: 1.1, duration: 0.12 }, T + 5.94);
    tl.to(q('.wS .plate.p1 .roti'), { x: 0, y: 0, scale: 0.6, rotation: 0, duration: 0.42, ease: 'sine.inOut' }, T + 6.0);
    /* 576.2 pop: suap terakhir & tepuk perut */
    tl.to(q('.wS .plate.p1 .roti'), { scale: 0.7, duration: 0.14, ease: 'sine.out' }, T + 6.2);
    tl.to(q('.wS .plate.p1 .roti'), { scale: 0.6, duration: 0.2, ease: 'sine.out' }, T + 6.34);
    tl.to(q('.kDan .danial .k-head'), { rotation: -5, duration: 0.28, ease: 'back.out(2)' }, T + 6.2);
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: -76, duration: 0.24, ease: 'back.out(2)' }, T + 6.2);
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: -40, duration: 0.3, ease: 'sine.out' }, T + 6.5);
    tl.to(q('.kDan .danial .k-arm.r'), { rotation: -40, duration: 0.32, ease: 'sine.out' }, T + 6.4);
    tl.to(q('.kDan .danial .k-torso'), { rotation: -3, duration: 0.3 }, T + 6.25);
    tl.to(q('.kDan .danial .k-torso'), { rotation: 0, duration: 0.35 }, T + 6.6);
    B.say(tl, q, '.kDan .danial .k-mouth', T + 6.2, 1.15);
    tl.to(q('.kAmir .amir .k-head'), { rotation: -5, duration: 0.3 }, T + 6.3);
    B.look(tl, q, '.kAmir .amir', -4, 3, T + 6.3, 0.3);
    tl.to(q('.kSara .sara .k-head'), { rotation: 4, duration: 0.3 }, T + 6.4);
    B.look(tl, q, '.kSara .sara', -4, 3, T + 6.4, 0.3);

    /* ============ 577.2 beep: KIKO mengesan objek misteri ============ */
    B.kikoMood(tl, q, 'alert', T + 7.1);
    tl.to(q('.kikoWrap'), { y: -30, duration: 0.2, ease: 'power2.out' }, T + 7.15);
    tl.to(q('.kikoWrap'), { y: -8, duration: 0.32, ease: 'sine.out' }, T + 7.35);
    tl.to(q('.kikoWrap'), { x: 5, duration: 0.055, yoyo: true, repeat: 13, ease: 'sine.inOut' }, T + 7.2);
    tl.to(q('.kikoWrap'), { x: 0, duration: 0.08 }, T + 8.0);
    tl.set(q('.kikoRing'), { autoAlpha: 1, scale: 0.55 }, T + 7.2);
    tl.to(q('.kikoRing'), { scale: 2.2, autoAlpha: 0, duration: 0.6, ease: 'sine.out' }, T + 7.2);
    tl.set(q('.kikoRing'), { autoAlpha: 1, scale: 0.55 }, T + 7.86);
    tl.to(q('.kikoRing'), { scale: 2.1, autoAlpha: 0, duration: 0.55, ease: 'sine.out' }, T + 7.86);
    /* kanak-kanak tersentak */
    tl.to(q('.kDan .danial .k-head'), { rotation: 9, duration: 0.24, ease: 'back.out(2)' }, T + 7.25);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 1.2, scaleX: 1, duration: 0.2 }, T + 7.2);
    tl.to(q('.kDan .danial .k-arm.l, .kDan .danial .k-arm.r'), { rotation: 0, duration: 0.3 }, T + 7.3);
    tl.to(q('.kDan .danial .k-torso'), { rotation: 0, duration: 0.3 }, T + 7.3);
    B.look(tl, q, '.kDan .danial', 7, -4, T + 7.25, 0.28);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 8, duration: 0.24, ease: 'back.out(2)' }, T + 7.25);
    tl.to(q('.kAmir .amir .k-mouth'), { scaleY: 1.55, scaleX: 0.88, duration: 0.2, ease: 'back.out(2)' }, T + 7.25);
    B.look(tl, q, '.kAmir .amir', 7, -4, T + 7.25, 0.28);
    B.brows(tl, q, '.kAmir .amir', true, T + 7.2, 10);
    tl.to(q('.kSara .sara .k-head'), { rotation: -8, duration: 0.24, ease: 'back.out(2)' }, T + 7.25);
    tl.to(q('.kSara .sara .k-mouth'), { scaleY: 1.5, scaleX: 0.88, duration: 0.2, ease: 'back.out(2)' }, T + 7.25);
    B.look(tl, q, '.kSara .sara', -7, -4, T + 7.25, 0.28);
    B.brows(tl, q, '.kSara .sara', true, T + 7.2, 10);
    B.brows(tl, q, '.kDan .danial', true, T + 7.2, 10);
    /* k20a: KIKO bercakap 577.2–583.31 */
    B.say(tl, q, '.kikoWrap .kiko .kk-mouth', T + 7.2, 6.05);
    /* 578.2 alarm: KIKO bergegar, cahaya amaran */
    tl.to(q('.s20Alarm'), { autoAlpha: 0.85, duration: 0.16, ease: 'sine.out' }, T + 8.2);
    tl.to(q('.s20Alarm'), { autoAlpha: 0.25, duration: 0.42, ease: 'sine.inOut' }, T + 8.36);
    tl.to(q('.s20Alarm'), { autoAlpha: 0.75, duration: 0.18, ease: 'sine.out' }, T + 8.95);
    tl.to(q('.s20Alarm'), { autoAlpha: 0.2, duration: 0.45, ease: 'sine.inOut' }, T + 9.13);
    tl.to(q('.s20Alarm'), { autoAlpha: 0, duration: 0.6 }, T + 9.8);
    tl.to(q('.kikoWrap'), { rotation: 7, duration: 0.1, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T + 8.2);
    tl.to(q('.kikoWrap'), { rotation: 0, duration: 0.2 }, T + 8.8);
    tl.set(q('.kikoRing'), { autoAlpha: 1, scale: 0.5 }, T + 8.2);
    tl.to(q('.kikoRing'), { scale: 2.3, autoAlpha: 0, duration: 0.6, ease: 'sine.out' }, T + 8.2);
    /* 579.2 holo: panel amaran terbuka */
    tl.set(q('.holoAlert'), { autoAlpha: 1, scale: 0.4, y: 20 }, T + 9.15);
    tl.to(q('.holoAlert'), { scale: 1.05, y: 0, duration: 0.3, ease: 'back.out(2.2)' }, T + 9.15);
    tl.to(q('.holoAlert'), { scale: 1, duration: 0.2, ease: 'sine.out' }, T + 9.45);
    tl.to(q('.holoAlert'), { y: -5, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 13, immediateRender: false }, T + 9.7);
    tl.set(q('.radarSweep'), { rotation: 0 }, T + 9.15);
    tl.to(q('.radarSweep'), { rotation: 1440, duration: 10.0, ease: 'none' }, T + 9.15);
    /* radar blip menghampiri planet */
    tl.set(q('.radarBlip'), { x: 0, y: 0, scale: 1 }, T + 9.15);
    tl.to(q('.radarBlip'), { x: -46, y: 34, duration: 3.4, ease: 'sine.inOut' }, T + 9.6);
    tl.to(q('.radarBlip'), { x: -66, y: 52, scale: 1.3, duration: 2.0, ease: 'sine.inOut' }, T + 13.0);
    /* 580.2 scan: garis imbasan merentasi panel */
    tl.set(q('.holoScan'), { autoAlpha: 1, x: 0, y: 0 }, T + 10.2);
    for (var sc = 0; sc < 3; sc++) {
      var tsc = T + 10.2 + sc * 1.0;
      tl.set(q('.holoScan'), { y: 0 }, tsc);
      tl.to(q('.holoScan'), { y: 310, duration: 0.85, ease: 'none' }, tsc);
    }
    tl.set(q('.holoScan'), { autoAlpha: 0 }, T + 13.0);
    /* 582.2 beep: panel berdenyut */
    tl.to(q('.holoAlert'), { scale: 1.04, duration: 0.12, ease: 'sine.out' }, T + 12.2);
    tl.to(q('.holoAlert'), { scale: 1, duration: 0.22, ease: 'sine.out' }, T + 12.34);
    tl.to(q('.radarBlip'), { scale: 1.6, duration: 0.14, ease: 'sine.out' }, T + 12.2);
    tl.to(q('.radarBlip'), { scale: 1.25, duration: 0.24 }, T + 12.36);
    tl.to(q('.scanBar'), { width: 440, duration: 0.7, ease: 'power2.out' }, T + 12.2);
    tl.to(q('.s20Alarm'), { autoAlpha: 0.6, duration: 0.12 }, T + 12.2);
    tl.to(q('.s20Alarm'), { autoAlpha: 0, duration: 0.4 }, T + 12.34);
    /* mereka memandang panel dengan cemas */
    B.look(tl, q, '.kAmir .amir', -5, -5, T + 9.5, 0.35);
    B.look(tl, q, '.kDan .danial', -7, -5, T + 9.5, 0.35);
    B.look(tl, q, '.kSara .sara', -9, -5, T + 9.5, 0.35);
    tl.to(q('.kAmir .amir .k-head, .kDan .danial .k-head'), { rotation: -4, duration: 0.34 }, T + 9.5);
    tl.to(q('.kSara .sara .k-head'), { rotation: -4, duration: 0.34 }, T + 9.5);
    tl.to(q('.kAmir .amir .k-torso, .kSara .sara .k-torso'), { y: 4, duration: 0.34 }, T + 9.5);
    /* 581.6 Danial menarik pinggan roti ke arahnya */
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: -64, duration: 0.35, ease: 'back.out(2)' }, T + 11.5);
    tl.to(q('.wS .plate.p1'), { x: -36, y: 6, duration: 0.4, ease: 'power2.out' }, T + 11.55);
    tl.to(q('.wS .plate.p1 .roti'), { x: 4, y: 2, duration: 0.3, ease: 'sine.out' }, T + 11.55);
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: -44, duration: 0.3, ease: 'sine.out' }, T + 12.0);
    tl.to(q('.kSara .sara .k-head'), { rotation: 5, duration: 0.3 }, T + 11.9);
    B.look(tl, q, '.kSara .sara', -6, 0, T + 11.9, 0.3);

    /* ============ 584.0–585.84: k20b Amir "Misi baharu?" ============ */
    tl.to(q('.kikoWrap'), { rotation: 0, duration: 0.25 }, T + 13.7);
    tl.to(q('.kikoWrap'), { y: -6, duration: 0.3 }, T + 13.7);
    tl.to(q('.kAmir .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.15 }, T + 13.75);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 5, duration: 0.26, ease: 'back.out(2)' }, T + 13.8);
    tl.to(q('.kAmir .amir .k-torso'), { y: 0, duration: 0.28 }, T + 13.8);
    tl.to(q('.kAmir .amir .k-arm.r'), { rotation: -102, duration: 0.32, ease: 'back.out(2)' }, T + 13.85);
    B.brows(tl, q, '.kAmir .amir', true, T + 13.8, 11);
    tl.to(q('.kAmir .amir .k-mouth'), { scaleY: 1.1, scaleX: 1.05, duration: 0.2 }, T + 13.95);
    B.say(tl, q, '.kAmir .amir .k-mouth', T + 14.0, 1.75);
    /* 584.2 pop: Amir melonjak gembira */
    tl.to(q('.kAmir'), { y: -22, duration: 0.2, ease: 'power2.out' }, T + 14.18);
    tl.to(q('.kAmir'), { y: 0, duration: 0.28, ease: 'power2.in' }, T + 14.38);
    tl.to(q('.kAmir .amir .k-arm.r'), { rotation: -126, duration: 0.2, ease: 'back.out(2)' }, T + 14.2);
    tl.to(q('.kAmir .amir .k-arm.l'), { rotation: 40, duration: 0.24, ease: 'back.out(2)' }, T + 14.24);
    tl.to(q('.kAmir .amir .k-arm.r'), { rotation: -100, duration: 0.28, ease: 'sine.out' }, T + 15.0);
    tl.to(q('.kAmir .amir .k-arm.l'), { rotation: 0, duration: 0.28 }, T + 15.4);
    tl.to(q('.kAmir .amir .k-mouth'), { scaleY: 1.4, scaleX: 0.96, duration: 0.2, ease: 'back.out(2)' }, T + 14.95);
    tl.to(q('.kSara .sara .k-head'), { rotation: -6, duration: 0.3 }, T + 13.85);
    tl.to(q('.kDan .danial .k-head'), { rotation: -5, duration: 0.3 }, T + 13.9);
    B.look(tl, q, '.kSara .sara', -7, -1, T + 13.85, 0.3);
    B.look(tl, q, '.kDan .danial', -7, -1, T + 13.9, 0.3);
    tl.to(q('.kSara .sara .k-mouth'), { scaleY: 1.25, scaleX: 1.02, duration: 0.25 }, T + 14.2);
    B.sad(tl, q, '.kDan .danial', true, T + 14.1);
    tl.to(q('.kSara .sara .k-torso'), { y: 0, duration: 0.3 }, T + 13.9);
    tl.to(q('.kDan .danial .k-torso'), { y: 0, duration: 0.3 }, T + 13.95);
    tl.to(q('.kAmir .amir .k-arm.r'), { rotation: 0, duration: 0.35, ease: 'sine.out' }, T + 16.0);
    B.brows(tl, q, '.kAmir .amir', false, T + 16.0, 11);

    /* ============ 586.2–590.20: k20c Danial "Bagi aku habiskan roti canai dulu!" ============ */
    tl.to(q('.kAmir .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 15.9);
    tl.to(q('.kDan .danial .k-head'), { rotation: 6, duration: 0.26, ease: 'back.out(2)' }, T + 15.85);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.15 }, T + 15.85);
    B.sad(tl, q, '.kDan .danial', false, T + 16.05);
    B.brows(tl, q, '.kDan .danial', true, T + 16.0, 11);
    B.say(tl, q, '.kDan .danial .k-mouth', T + 16.2, 3.9);
    /* 586.2 pop: Danial merampas roti & mengangkatnya */
    tl.to(q('.kDan .danial .k-arm.r'), { rotation: -96, duration: 0.28, ease: 'back.out(2)' }, T + 15.95);
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: -18, duration: 0.3, ease: 'back.out(2)' }, T + 16.05);
    tl.to(q('.kDan .danial .k-torso'), { rotation: 3, duration: 0.3 }, T + 16.0);
    tl.to(q('.wS .plate.p1 .roti'), { x: -42, y: -56, scale: 1.08, rotation: -16, duration: 0.34, ease: 'back.out(2.2)' }, T + 16.15);
    tl.to(q('.kDan'), { y: -14, duration: 0.18, ease: 'power2.out' }, T + 16.18);
    tl.to(q('.kDan'), { y: 0, duration: 0.26, ease: 'power2.in' }, T + 16.36);
    /* 588.2 boing: roti melantun, Danial merayu */
    tl.to(q('.wS .plate.p1 .roti'), { y: -72, duration: 0.16, ease: 'sine.out', yoyo: true, repeat: 3 }, T + 18.2);
    tl.to(q('.wS .plate.p1 .roti'), { rotation: 4, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 18.2);
    tl.to(q('.kDan .danial .k-arm.r'), { rotation: -112, duration: 0.2, ease: 'sine.out', yoyo: true, repeat: 5 }, T + 18.2);
    tl.to(q('.kDan .danial .k-head'), { rotation: 8, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 18.3);
    tl.to(q('.kDan .danial .k-torso'), { rotation: -2, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 18.4);
    tl.to(q('.kAmir .amir .k-head'), { rotation: -6, duration: 0.3 }, T + 18.2);
    tl.to(q('.kSara .sara .k-head'), { rotation: 4, duration: 0.3 }, T + 18.25);
    tl.to(q('.kSara .sara .k-mouth'), { scaleY: 1.45, scaleX: 0.95, duration: 0.24, ease: 'back.out(2)' }, T + 18.3);
    B.look(tl, q, '.kAmir .amir', 0, 3, T + 18.2, 0.3);
    B.look(tl, q, '.kSara .sara', -2, 3, T + 18.25, 0.3);
    /* 590.1 Danial menyumbat roti ke mulut */
    tl.to(q('.wS .plate.p1 .roti'), { x: -122, y: -98, scale: 0.42, rotation: -30, duration: 0.3, ease: 'power2.in' }, T + 20.1);
    tl.set(q('.wS .plate.p1 .roti'), { autoAlpha: 0 }, T + 20.42);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 1.7, scaleX: 1.08, duration: 0.14, ease: 'back.out(2)' }, T + 20.32);
    tl.to(q('.kDan .danial .k-head'), { rotation: 4, duration: 0.24 }, T + 20.3);
    tl.to(q('.kDan .danial .k-torso'), { rotation: 0, duration: 0.25 }, T + 20.3);
    tl.to(q('.kDan .danial .k-arm.r'), { rotation: -40, duration: 0.3, ease: 'sine.out' }, T + 20.35);
    tl.to(q('.kDan .danial .k-arm.l'), { rotation: 0, duration: 0.3 }, T + 20.4);
    B.brows(tl, q, '.kDan .danial', false, T + 20.4, 11);

    /* ============ 590.4–594: semua ketawa ============ */
    /* Danial mengunyah sambil ketawa */
    B.say(tl, q, '.kDan .danial .k-mouth', T + 20.45, 1.6);
    tl.to(q('.kDan .danial .k-head'), { rotation: -8, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 20.55);
    tl.to(q('.kDan .danial .k-torso'), { rotation: 4, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 20.5);
    tl.to(q('.kDan'), { y: -6, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 20.5);
    tl.to(q('.kDan .danial .k-eye'), { scaleY: 0.35, duration: 0.12 }, T + 20.55);
    tl.to(q('.kDan .danial .k-eye'), { scaleY: 1, duration: 0.18 }, T + 22.8);
    tl.to(q('.kDan .danial .k-mouth'), { scaleY: 1.3, scaleX: 1.05, duration: 0.3 }, T + 22.9);
    /* Sara ketawa */
    B.say(tl, q, '.kSara .sara .k-mouth', T + 20.5, 2.2);
    tl.to(q('.kSara .sara .k-head'), { rotation: -8, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 20.55);
    tl.to(q('.kSara .sara .k-torso'), { rotation: 5, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 20.6);
    tl.to(q('.kSara .sara .k-eye'), { scaleY: 0.35, duration: 0.12 }, T + 20.55);
    tl.to(q('.kSara .sara .k-eye'), { scaleY: 1, duration: 0.18 }, T + 23.3);
    tl.to(q('.kSara .sara .k-arm.l'), { rotation: -66, duration: 0.3, ease: 'back.out(2)' }, T + 20.6);
    tl.to(q('.kSara .sara .k-arm.l'), { rotation: -50, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 21.1);
    tl.to(q('.kSara .sara .k-arm.l'), { rotation: 0, duration: 0.35 }, T + 23.8);
    tl.to(q('.kSara .sara .k-mouth'), { scaleY: 1.25, scaleX: 1.02, duration: 0.3 }, T + 23.2);
    tl.to(q('.kSara .sara .k-head'), { rotation: 0, duration: 0.3 }, T + 23.8);
    tl.to(q('.kSara .sara .k-torso'), { rotation: 0, duration: 0.3 }, T + 23.8);
    /* Amir ketawa */
    B.say(tl, q, '.kAmir .amir .k-mouth', T + 20.6, 2.2);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 8, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 20.65);
    tl.to(q('.kAmir .amir .k-torso'), { rotation: -4, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 20.65);
    tl.to(q('.kAmir .amir .k-eye'), { scaleY: 0.35, duration: 0.12 }, T + 20.65);
    tl.to(q('.kAmir .amir .k-eye'), { scaleY: 1, duration: 0.18 }, T + 23.35);
    tl.to(q('.kAmir .amir .k-arm.r'), { rotation: -58, duration: 0.3, ease: 'back.out(2)' }, T + 20.7);
    tl.to(q('.kAmir .amir .k-arm.r'), { rotation: -40, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 21.2);
    tl.to(q('.kAmir .amir .k-arm.r'), { rotation: 0, duration: 0.35 }, T + 23.9);
    tl.to(q('.kAmir .amir .k-mouth'), { scaleY: 1.25, scaleX: 1.02, duration: 0.3 }, T + 23.3);
    tl.to(q('.kAmir .amir .k-head'), { rotation: 0, duration: 0.3 }, T + 23.85);
    tl.to(q('.kAmir .amir .k-torso'), { rotation: 0, duration: 0.3 }, T + 23.85);
    /* Mak Cik Timah ketawa */
    tl.to(q('.wS .warung .makcik .k-head'), { rotation: -7, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 20.5);
    tl.to(q('.wS .warung .makcik .k-torso'), { rotation: 4, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 20.5);
    tl.to(q('.wS .warung .makcik .k-arm.l, .wS .warung .makcik .k-arm.r'), { rotation: -56, duration: 0.3, ease: 'back.out(2)' }, T + 20.6);
    B.say(tl, q, '.wS .warung .makcik .k-mouth', T + 20.65, 1.9);
    tl.to(q('.wS .warung .makcik .k-arm.l, .wS .warung .makcik .k-arm.r'), { rotation: 0, duration: 0.35 }, T + 23.0);
    tl.to(q('.wS .warung .makcik .k-head'), { rotation: 0, duration: 0.3 }, T + 23.4);
    tl.to(q('.wS .warung .makcik .k-torso'), { rotation: 0, duration: 0.3 }, T + 23.4);
    /* 590.4 chime: KIKO lembut */
    tl.to(q('.kikoWrap'), { y: -4, duration: 0.4, ease: 'sine.inOut' }, T + 20.5);
    tl.to(q('.kikoWrap'), { rotation: 5, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 20.8);
    /* 591.4 sparkle: kilau kecil di meja */
    for (var k = 0; k < tspP.length; k++) {
      var tk = T + 21.4 + k * 0.07;
      tl.set(q('.tSp' + k), { autoAlpha: 1, scale: 0.5, y: 0 }, tk);
      tl.to(q('.tSp' + k), { scale: 1.25, y: -30, duration: 0.36, ease: 'sine.out' }, tk);
      tl.to(q('.tSp' + k), { autoAlpha: 0, y: -76, duration: 0.8, ease: 'sine.in' }, tk + 0.36);
    }
    B.kikoMood(tl, q, 'happy', T + 21.35);
    /* panel amaran berundur 592.2 */
    tl.to(q('.holoAlert'), { autoAlpha: 0, scale: 0.7, y: 24, duration: 0.4, ease: 'power1.in' }, T + 22.2);

    /* ============ 593.4 whoosh – 597: objek misteri di langit ============ */
    tl.to(q('.kikoWrap'), { y: -54, duration: 1.0, ease: 'sine.inOut' }, T + 23.4);
    tl.to(q('.kikoWrap'), { rotation: 0, duration: 0.4 }, T + 23.4);
    /* semua mendongak ke langit */
    B.look(tl, q, '.kAmir .amir', 2, -7, T + 23.35, 0.4);
    B.look(tl, q, '.kDan .danial', 4, -7, T + 23.35, 0.4);
    B.look(tl, q, '.kSara .sara', -2, -7, T + 23.35, 0.4);
    tl.to(q('.kAmir .amir .k-head, .kDan .danial .k-head, .kSara .sara .k-head'), { rotation: -9, duration: 0.45, ease: 'sine.out' }, T + 23.4);
    tl.to(q('.kAmir .amir .k-mouth, .kDan .danial .k-mouth, .kSara .sara .k-mouth'), { scaleY: 1.5, scaleX: 0.9, duration: 0.3, ease: 'back.out(2)' }, T + 23.4);
    tl.to(q('.kAmir .amir .k-eyes, .kDan .danial .k-eyes, .kSara .sara .k-eyes'), { opacity: 1, duration: 0.1 }, T + 23.4);
    tl.to(q('.wS .warung .makcik .k-head'), { rotation: -10, duration: 0.4 }, T + 23.5);
    /* kamera menunduk ke langit */
    tl.to(q('.wS'), { y: 42, duration: 3.2, ease: 'sine.inOut' }, T + 23.6);
    tl.to(q('.wS'), { opacity: 0.25, duration: 1.8, ease: 'sine.inOut' }, T + 24.3);
    /* lapisan misteri masuk 594.2–596.2 */
    tl.set(q('.skyMystery'), { autoAlpha: 1, opacity: 0 }, T + 24.2);
    tl.to(q('.skyMystery'), { opacity: 1, duration: 2.0, ease: 'sine.inOut' }, T + 24.2);
    tl.set(q('.unkW'), { scale: 0.76, rotation: 0 }, T + 24.2);
    tl.to(q('.unkW'), { scale: 1.06, duration: 4.6, ease: 'sine.inOut' }, T + 24.2);
    tl.to(q('.unkHalo'), { scale: 1.16, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 24.5);
    tl.to(q('.unkRing.r1'), { rotation: 22, duration: 4.2, ease: 'sine.inOut', yoyo: true, repeat: 2, immediateRender: false }, T + 24.2);
    tl.to(q('.unkBody'), { scale: 1.08, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 24.6);
    tl.to(q('.unkEye'), { scale: 1.35, duration: 0.4, ease: 'sine.out' }, T + 25.2);
    tl.to(q('.unkEye'), { scale: 1.0, duration: 0.6, ease: 'sine.inOut' }, T + 25.6);
    /* 596.4 sparkle: kilau misteri */
    for (var u = 0; u < uspP.length; u++) {
      var tu = T + 26.4 + u * 0.06;
      tl.set(q('.uSp' + u), { autoAlpha: 1, scale: 0.5, y: 0 }, tu);
      tl.to(q('.uSp' + u), { scale: 1.35, y: -22, duration: 0.36, ease: 'sine.out' }, tu);
      tl.to(q('.uSp' + u), { autoAlpha: 0, y: -58, duration: 0.7, ease: 'sine.in' }, tu + 0.36);
    }
    /* 597.0 chime: gelombang denyut objek */
    tl.set(q('.unkRingR'), { autoAlpha: 1, scale: 0.45 }, T + 26.95);
    tl.to(q('.unkRingR'), { scale: 1.9, autoAlpha: 0, duration: 0.9, ease: 'sine.out' }, T + 26.95);
    tl.set(q('.unkRingR'), { autoAlpha: 1, scale: 0.45 }, T + 27.35);
    tl.to(q('.unkRingR'), { scale: 2.1, autoAlpha: 0, duration: 0.9, ease: 'sine.out' }, T + 27.35);
    /* bintang berkelip perlahan */
    tl.to(q('.uStar'), { opacity: 0.25, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 7, stagger: 0.05, immediateRender: false }, T + 24.4);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
