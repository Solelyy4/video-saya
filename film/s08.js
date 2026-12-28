/* Babak 08 — Alat Tok Rahim (03:30–04:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function gadget(cls, left, color, icon, label) {
    return '<div class="gad ' + cls + '" style="position:absolute;left:' + left + 'px;top:470px;width:132px;height:190px;">' +
      '<div class="abs" style="left:6px;top:150px;width:120px;height:28px;border-radius:14px 14px 8px 8px;background:linear-gradient(180deg,#8fa6d0,#3c4f78);box-shadow:0 6px 0 rgba(0,0,0,.3);"></div>' +
      '<div class="abs gadIcon gI" style="left:10px;top:14px;width:112px;height:132px;border-radius:26px;background:radial-gradient(circle at 36% 28%,#ffffff 0%,' + color + ' 45%,rgba(20,40,90,.85) 100%);box-shadow:0 0 0 4px rgba(160,230,255,.35),0 0 30px ' + color + ',inset -10px -12px 0 rgba(0,30,80,.3);">' +
        '<div class="abs hlabel" style="left:0;top:40px;width:100%;height:50px;font-size:44px;color:#ffffff;text-shadow:0 3px 0 rgba(0,0,0,.35);">' + icon + '</div>' +
      '</div>' +
      '<div class="abs hlabel gadRing" style="left:-6px;top:6px;width:144px;height:144px;border-radius:30px;border:4px solid rgba(120,235,255,.9);box-shadow:0 0 22px rgba(90,225,255,.7);opacity:0;"></div>' +
      '<div class="abs gLabel hlabel" style="left:-44px;top:196px;width:220px;height:34px;border-radius:10px;font-size:17px;color:#9fe8ff;background:rgba(8,24,60,.85);border:2px solid rgba(90,220,255,.4);">' + label + '</div>' +
    '</div>';
  }

  function spoon(cls, left, top, rot) {
    return '<div class="spoon ' + cls + '" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:34px;height:78px;transform:rotate(' + rot + 'deg);">' +
      '<div class="abs" style="left:14px;top:0;width:6px;height:52px;border-radius:3px;background:linear-gradient(90deg,#f4f8ff,#9aa8bc);"></div>' +
      '<div class="abs" style="left:0;top:40px;width:34px;height:32px;border-radius:50%;background:radial-gradient(circle at 40% 32%,#ffffff,#cfd8e6 55%,#8a98ac 100%);box-shadow:0 2px 0 rgba(0,0,0,.22);"></div>' +
    '</div>';
  }

  var spk = '';
  var sp = [[-60, -40], [50, -70], [76, 10], [-30, 56], [-84, 16]];
  for (var i = 0; i < sp.length; i++) {
    spk += '<div class="spark gsp' + i + '" style="position:absolute;left:' + (860 + sp[i][0]) + 'px;top:' + (700 + sp[i][1]) + 'px;width:18px;height:18px;opacity:0;"></div>';
  }

  /* meja kecil dengan sudu untuk Shot C */
  var tableSpoons = spoon('sp0', 200, 742, -8) + spoon('sp1', 262, 734, 6) + spoon('sp2', 324, 746, -4) + spoon('sp3', 386, 738, 10);

  var html =
  '<div class="cam">' +
    /* ---------- Shot A: 5 alat dipamerkan 210–214 ---------- */
    '<div class="shot sA">' +
      B.labSet() +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,22,.5),rgba(4,8,22,.1) 40%,rgba(4,8,22,.55));"></div>' +
      '<div class="abs" style="left:560px;top:820px;width:800px;height:46px;border-radius:18px;background:linear-gradient(180deg,#6a82b4,#2c3c6a);box-shadow:inset 0 8px 0 rgba(255,255,255,.22),0 10px 0 rgba(0,0,0,.35);"></div>' +
      '<div class="abs" style="left:600px;top:856px;width:720px;height:16px;border-radius:8px;background:repeating-linear-gradient(90deg,#35d6ff 0 26px,rgba(0,0,0,0) 26px 46px);box-shadow:0 0 18px rgba(53,214,255,.7);"></div>' +
      gadget('g0', 600, '#5fe8ff', 'TG', 'SARUNG TANGAN') +
      gadget('g1', 740, '#ffcf4a', 'KP', 'KASUT PEJAS') +
      gadget('g2', 880, '#ff8fd8', 'GM', 'GOGAL MALAM') +
      gadget('g3', 1020, '#8dffc8', 'PD', 'PELEKAT DINDING') +
      gadget('g4', 1160, '#b0a0ff', 'KA', 'KOMPAS AJAIB') +
      B.kid('rahim', 'left:150px;top:440px;transform:scale(1.02);') +
      '<div class="abs" style="left:170px;top:800px;width:220px;height:32px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.35),rgba(0,0,0,0) 70%);"></div>' +
      B.kid('sara', 'left:1400px;top:630px;transform:scale(.9);') +
      B.kid('amir', 'left:1600px;top:630px;transform:scale(.9);') +
      '<div class="kikoWrap" style="position:absolute;left:1730px;top:250px;width:156px;height:150px;transform:scale(0.75);">' + B.kiko('left:0;top:0;') + '</div>' +
    '</div>' +
    /* ---------- Shot B: sarung tangan magnetik 214–219.6 ---------- */
    '<div class="shot sB">' +
      B.labSet() +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 45% 45%,rgba(30,110,170,.4) 0%,rgba(4,8,22,.7) 70%);"></div>' +
      '<div class="abs" style="left:210px;top:150px;width:720px;height:620px;border-radius:50%;background:radial-gradient(ellipse,rgba(90,225,255,.3) 0%,rgba(90,225,255,0) 66%);"></div>' +
      '<div class="gloveBox" style="position:absolute;left:320px;top:250px;width:500px;height:420px;">' +
        '<div class="abs gglove l" style="left:30px;top:30px;width:200px;height:300px;">' +
          '<div class="abs" style="left:30px;top:0;width:140px;height:190px;border-radius:70px 70px 40px 40px;background:radial-gradient(circle at 38% 28%,#f4fdff 0%,#8fe8ff 40%,#2f96d8 100%);box-shadow:inset -12px -14px 0 rgba(10,50,120,.3),0 0 34px rgba(90,225,255,.8);"></div>' +
          '<div class="abs" style="left:0;top:130px;width:56px;height:120px;border-radius:28px;background:linear-gradient(180deg,#8fe8ff,#2f96d8);transform:rotate(24deg);"></div>' +
          '<div class="abs" style="left:34px;top:150px;width:130px;height:120px;border-radius:30px 30px 54px 54px;background:radial-gradient(circle at 38% 28%,#d8f8ff 0%,#5fd0f8 45%,#1f78bc 100%);box-shadow:inset -10px -10px 0 rgba(10,50,120,.3),0 0 30px rgba(90,225,255,.8);"></div>' +
          '<div class="abs" style="left:50px;top:212px;width:100px;height:14px;border-radius:7px;background:#ffd86a;box-shadow:0 0 14px rgba(255,216,106,.8);"></div>' +
        '</div>' +
        '<div class="abs gglove r" style="left:270px;top:30px;width:200px;height:300px;">' +
          '<div class="abs" style="left:30px;top:0;width:140px;height:190px;border-radius:70px 70px 40px 40px;background:radial-gradient(circle at 38% 28%,#f4fdff 0%,#8fe8ff 40%,#2f96d8 100%);box-shadow:inset -12px -14px 0 rgba(10,50,120,.3),0 0 34px rgba(90,225,255,.8);"></div>' +
          '<div class="abs" style="left:144px;top:130px;width:56px;height:120px;border-radius:28px;background:linear-gradient(180deg,#8fe8ff,#2f96d8);transform:rotate(-24deg);"></div>' +
          '<div class="abs" style="left:36px;top:150px;width:130px;height:120px;border-radius:30px 30px 54px 54px;background:radial-gradient(circle at 38% 28%,#d8f8ff 0%,#5fd0f8 45%,#1f78bc 100%);box-shadow:inset -10px -10px 0 rgba(10,50,120,.3),0 0 30px rgba(90,225,255,.8);"></div>' +
          '<div class="abs" style="left:54px;top:212px;width:100px;height:14px;border-radius:7px;background:#ffd86a;box-shadow:0 0 14px rgba(255,216,106,.8);"></div>' +
        '</div>' +
        '<div class="abs hlabel" style="left:0;top:350px;width:500px;height:52px;border-radius:14px;font-size:28px;color:#9fe8ff;background:rgba(8,24,60,.85);border:3px solid rgba(90,220,255,.5);box-shadow:0 0 24px rgba(60,200,255,.4);">SARUNG TANGAN MAGNETIK</div>' +
      '</div>' +
      B.kid('rahim', 'left:960px;top:450px;transform:scale(1.0);') +
      B.kid('amir', 'left:1280px;top:630px;transform:scale(.9);') +
      B.kid('danial', 'left:1500px;top:640px;transform:scale(.9);') +
      '<div class="abs" style="left:980px;top:800px;width:220px;height:30px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.4),rgba(0,0,0,0) 70%);"></div>' +
    '</div>' +
    /* ---------- Shot C: kuasa magnetik 219.6–236.8 ---------- */
    '<div class="shot sC">' +
      B.labSet() +
      '<div class="abs" style="left:120px;top:760px;width:360px;height:40px;border-radius:16px;background:linear-gradient(180deg,#6a82b4,#2c3c6a);box-shadow:inset 0 8px 0 rgba(255,255,255,.22),0 10px 0 rgba(0,0,0,.35);"></div>' +
      '<div class="abs" style="left:160px;top:800px;width:280px;height:20px;border-radius:8px;background:linear-gradient(90deg,#8a5f36,#5f3f22);"></div>' +
      '<div class="abs" style="left:170px;top:820px;width:26px;height:120px;border-radius:8px;background:linear-gradient(90deg,#8a5f36,#5f3f22);"></div>' +
      '<div class="abs" style="left:400px;top:820px;width:26px;height:120px;border-radius:8px;background:linear-gradient(90deg,#8a5f36,#5f3f22);"></div>' +
      '<div class="spoons" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + tableSpoons + '</div>' +
      '<div class="amirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('amir', 'left:690px;top:568px;transform:scale(1.12);') + '</div>' +
      '<div class="abs gloveHalo" style="left:640px;top:600px;width:520px;height:380px;border-radius:50%;background:radial-gradient(ellipse,rgba(90,225,255,.34) 0%,rgba(90,225,255,0) 68%);opacity:0;"></div>' +
      B.kid('danial', 'left:1140px;top:636px;transform:scale(.94);') +
      B.kid('sara', 'left:1380px;top:640px;transform:scale(.94);') +
      B.kid('rahim', 'left:1600px;top:450px;transform:scale(1.0);') +
      '<div class="kikoWrap" style="position:absolute;left:1010px;top:320px;width:156px;height:150px;transform:scale(0.85);">' + B.kiko('left:0;top:0;') + '</div>' +
      '<div class="abs" style="left:1630px;top:808px;width:230px;height:32px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.35),rgba(0,0,0,0) 70%);"></div>' +
      spk +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,22,.35),rgba(4,8,22,0) 25%,rgba(4,8,22,0) 74%,rgba(4,8,22,.4));"></div>' +
    '</div>' +
    /* ---------- Shot D: bersiap 236.8–240 ---------- */
    '<div class="shot sD">' +
      B.labSet() +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 50% 50%,rgba(10,26,70,.35) 0%,rgba(4,8,22,.82) 78%);"></div>' +
      '<div class="abs" style="left:250px;top:120px;width:420px;height:780px;background:linear-gradient(180deg,rgba(120,235,255,.2),rgba(120,235,255,0));transform:rotate(10deg);"></div>' +
      '<div class="abs" style="left:1260px;top:120px;width:420px;height:780px;background:linear-gradient(180deg,rgba(255,207,74,.18),rgba(255,207,74,0));transform:rotate(-10deg);"></div>' +
      B.kid('rahim', 'left:820px;top:190px;transform:scale(1.05);') +
      B.kid('amir', 'left:480px;top:522px;transform:scale(1.02);') +
      B.kid('sara', 'left:1030px;top:560px;transform:scale(1.0);') +
      B.kid('danial', 'left:1320px;top:600px;transform:scale(.96);') +
      '<div class="kikoWrap" style="position:absolute;left:820px;top:640px;width:156px;height:150px;transform:scale(0.85);">' + B.kiko('left:0;top:0;') + '</div>' +
    '</div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;
    tl.set(q('.sB'), { autoAlpha: 0 }, T);
    tl.set(q('.sC'), { autoAlpha: 0 }, T);
    tl.set(q('.sD'), { autoAlpha: 0 }, T);

    /* ===== Shot A: 5 alat ===== */
    tl.fromTo(q('.sA'), { scale: 1.04, y: 0 }, { scale: 1.0, y: 0, duration: 4.0, ease: 'sine.out' }, T);
    var gts = [0.5, 1.1, 1.7, 2.3, 2.9];
    for (var g = 0; g < 5; g++) {
      var gd = q('.sA .g' + g);
      tl.set(gd, { autoAlpha: 0.15, y: 26, scale: 0.9 }, T);
      tl.to(gd, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: 'back.out(1.8)' }, T + gts[g]);
      tl.fromTo(gd + ' .gadRing', { opacity: 0.9, scale: 0.7 }, { opacity: 0, scale: 1.5, duration: 0.6, ease: 'power1.out' }, T + gts[g]);
      tl.to(gd + ' .gadIcon', { y: -10, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, T + gts[g] + 0.4);
    }
    B.look(tl, q, '.sA .rahim', 6, 0, T + 0.2);
    tl.to(q('.sA .rahim .k-head'), { rotation: 8, duration: 0.4 }, T + 0.2);
    tl.to(q('.sA .rahim .k-arm.l, .sA .rahim .k-arm.r'), { rotation: -72, duration: 0.45, ease: 'back.out(2)' }, T + 0.5);
    tl.to(q('.sA .rahim .k-arm.r'), { rotation: -92, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 1.2);
    B.say(tl, q, '.sA .rahim .k-mouth', T + 0.7, 3.0);
    B.look(tl, q, '.sA .sara', -6, 1, T + 0.6);
    B.look(tl, q, '.sA .amir', -6, 1, T + 0.6);
    tl.to(q('.sA .sara .k-head'), { rotation: -7, duration: 0.4 }, T + 0.6);
    tl.to(q('.sA .amir .k-head'), { rotation: -7, duration: 0.4 }, T + 0.6);
    tl.to(q('.sA .amir .k-head'), { rotation: 5, duration: 0.3, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T + 1.3);
    tl.to(q('.sA .sara .k-arm.r'), { rotation: -58, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T + 2.6);
    B.kikoMood(tl, q, 'happy', T + 2.4);

    /* ===== Shot B: sarung tangan 214–219.6 ===== */
    tl.to(q('.sA'), { autoAlpha: 0, duration: 0.35, ease: 'power1.inOut' }, T + 3.65);
    tl.set(q('.sB'), { autoAlpha: 1 }, T + 4.0);
    tl.fromTo(q('.sB'), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1.0, duration: 0.5, ease: 'power2.out' }, T + 4.0);
    tl.fromTo(q('.sB .gloveBox'), { x: -60, autoAlpha: 0, scale: 0.85 }, { x: 0, autoAlpha: 1, scale: 1, duration: 0.6, ease: 'back.out(1.6)' }, T + 4.2);
    tl.to(q('.sB .gglove.l'), { y: -14, rotation: -5, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 4.8);
    tl.to(q('.sB .gglove.r'), { y: 10, rotation: 6, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 4.8);
    tl.to(q('.sB .gloveBox'), { scale: 1.04, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 2, immediateRender: false }, T + 5.0);
    B.look(tl, q, '.sB .rahim', -6, 0, T + 4.4);
    B.say(tl, q, '.sB .rahim .k-mouth', T + 4.7, 3.2);
    tl.to(q('.sB .rahim .k-arm.r'), { rotation: -112, duration: 0.4, ease: 'back.out(2)' }, T + 4.7);
    tl.to(q('.sB .rahim .k-arm.r'), { rotation: -94, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 5.4);
    tl.to(q('.sB .amir .k-head'), { rotation: -7, duration: 0.35 }, T + 4.6);
    B.look(tl, q, '.sB .amir', -6, -1, T + 4.6);
    B.brows(tl, q, '.sB .amir', true, T + 4.6, 11);
    tl.to(q('.sB .amir .k-mouth'), { scaleY: 1.6, scaleX: 0.85, duration: 0.25, ease: 'back.out(2)' }, T + 4.8);
    tl.to(q('.sB .amir .k-arm.l, .sB .amir .k-arm.r'), { rotation: -120, duration: 0.35, ease: 'back.out(2)' }, T + 5.0);
    tl.to(q('.sB .danial .k-head'), { rotation: -6, duration: 0.35 }, T + 4.9);
    B.look(tl, q, '.sB .danial', -6, -1, T + 4.9);
    tl.to(q('.sB .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.25, ease: 'back.out(2)' }, T + 5.1);
    B.sad(tl, q, '.sB .danial', false, T + 5.0);
    tl.to(q('.sB .amir .k-mouth, .sB .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 8.6);

    /* ===== Shot C: Amir pakai sarung tangan 219.6–236.8 ===== */
    tl.to(q('.sB'), { autoAlpha: 0, duration: 0.35, ease: 'power1.inOut' }, T + 9.45);
    tl.set(q('.sC'), { autoAlpha: 1 }, T + 9.6);
    tl.fromTo(q('.sC'), { opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1.0, duration: 0.45, ease: 'power2.out' }, T + 9.6);
    tl.to(q('.sC .amirW .k-hand'), { boxShadow: '0 0 0 6px rgba(90,220,255,.35), 0 0 26px rgba(90,220,255,.9)', duration: 0.3 }, T + 9.7);
    tl.to(q('.gloveHalo'), { opacity: 0.9, duration: 0.6, ease: 'sine.inOut' }, T + 9.8);
    /* Amir angkat tangan 220.3 */
    tl.to(q('.sC .amirW .k-arm.l'), { rotation: -128, duration: 0.45, ease: 'back.out(2)' }, T + 10.3);
    tl.to(q('.sC .amirW .k-arm.r'), { rotation: -128, duration: 0.45, ease: 'back.out(2)' }, T + 10.35);
    B.look(tl, q, '.sC .amirW .amir', 0, -5, T + 10.2);
    tl.to(q('.sC .amirW .amir .k-head'), { rotation: 0, y: -4, duration: 0.4 }, T + 10.3);
    B.brows(tl, q, '.sC .amirW .amir', true, T + 10.3, 11);
    tl.to(q('.sC .amirW .amir .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.25, ease: 'back.out(2)' }, T + 10.9);
    /* sudu berterbangan 221.0–223.2 */
    var dx = [545, 532, 548, 528];
    var dy = [-40, -56, -44, -60];
    var rots = [420, -360, 300, -420];
    for (var s = 0; s < 4; s++) {
      var st = T + 11.0 + s * 0.42;
      tl.to(q('.sp' + s), { x: dx[s], y: dy[s], rotation: rots[s], duration: 0.95, ease: 'power2.inOut' }, st);
      tl.to(q('.sp' + s), { rotation: (s % 2 === 0 ? 12 : -14), duration: 0.14, ease: 'sine.inOut', yoyo: true, repeat: 3 }, st + 1.0);
    }
    tl.to(q('.gloveHalo'), { scale: 1.12, opacity: 1, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 11.0);
    tl.to(q('.sC .amirW .amir .k-torso'), { y: -8, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 11.2);
    /* k08a Amir 224.0–227.8 */
    var t8a = T + 14.0;
    tl.to(q('.sC .amirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, t8a - 0.1);
    B.say(tl, q, '.sC .amirW .amir .k-mouth', t8a, 3.7);
    tl.to(q('.sC .amirW .amir .k-head'), { rotation: 9, duration: 0.3, ease: 'back.out(2)' }, t8a - 0.15);
    B.look(tl, q, '.sC .amirW .amir', 5, 1, t8a - 0.15);
    tl.to(q('.sC .amirW .amir .k-arm.l'), { rotation: -150, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t8a + 0.6);
    tl.to(q('.sC .amirW .amir .k-arm.r'), { rotation: -108, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t8a + 0.6);
    B.look(tl, q, '.sC .danial', -6, -2, t8a + 0.2);
    B.look(tl, q, '.sC .sara', -5, -2, t8a + 0.2);
    tl.to(q('.sC .danial .k-head'), { rotation: -7, duration: 0.4 }, t8a + 0.2);
    tl.to(q('.sC .sara .k-head'), { rotation: -6, duration: 0.4 }, t8a + 0.2);
    tl.to(q('.sC .rahim .k-head'), { rotation: -6, duration: 0.4 }, t8a + 0.3);
    B.look(tl, q, '.sC .rahim', -5, 1, t8a + 0.3);
    tl.to(q('.sC .kikoWrap'), { y: -60, duration: 0.4, ease: 'back.out(2)' }, t8a + 0.4);
    B.kikoMood(tl, q, 'happy', t8a + 0.4);
    /* Danial teruja 228.2, k08b 229.0–232.6 */
    var t8b = T + 19.0;
    tl.to(q('.sC .danial'), { x: -60, duration: 0.45, ease: 'back.out(2)' }, T + 18.2);
    tl.to(q('.sC .danial .k-head'), { rotation: 8, duration: 0.35, ease: 'back.out(2)' }, t8b - 0.3);
    B.say(tl, q, '.sC .danial .k-mouth', t8b, 3.5);
    B.brows(tl, q, '.sC .danial', true, t8b - 0.2, 10);
    tl.to(q('.sC .danial .k-arm.l, .sC .danial .k-arm.r'), { rotation: -126, duration: 0.35, ease: 'back.out(2)' }, t8b + 0.2);
    tl.to(q('.sC .danial .k-arm.l'), { rotation: -142, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t8b + 1.0);
    tl.to(q('.sC .danial .k-arm.r'), { rotation: -110, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t8b + 1.0);
    tl.to(q('.sC .sara .k-head'), { rotation: -6, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t8b + 0.4);
    tl.to(q('.sC .sara .k-eye'), { scaleY: 0.4, duration: 0.15 }, t8b + 0.9);
    tl.to(q('.sC .sara .k-eye'), { scaleY: 1, duration: 0.2 }, t8b + 1.1);
    tl.to(q('.sC .rahim .k-head'), { rotation: 4, duration: 0.4 }, t8b + 0.5);
    B.say(tl, q, '.sC .rahim .k-mouth', t8b + 0.4, 2.4);
    /* litar pintas 232.7–234 */
    var tz = T + 22.7;
    tl.to(q('.sC .amirW .amir .k-mouth, .sC .danial .k-mouth, .sC .rahim .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.15 }, tz - 0.15);
    tl.to(q('.sC .amirW .amir'), { x: 8, duration: 0.06, yoyo: true, repeat: 12, ease: 'sine.inOut' }, tz);
    tl.to(q('.sC .amirW .amir .k-arm.l, .sC .amirW .amir .k-arm.r'), { rotation: -60, duration: 0.15, ease: 'power2.out' }, tz);
    tl.to(q('.gloveHalo'), { opacity: 0.2, duration: 0.2 }, tz + 0.1);
    for (var k = 0; k < sp.length; k++) {
      tl.fromTo(q('.gsp' + k), { opacity: 0, x: 0, y: 0, scale: 1 }, { opacity: 1, duration: 0.05 }, tz + k * 0.06);
      tl.to(q('.gsp' + k), { x: sp[k][0] * 1.9, y: sp[k][1] * 1.9, opacity: 0, scale: 0.3, duration: 0.5, ease: 'power2.out' }, tz + k * 0.06 + 0.05);
    }
    tl.to(q('.spoons .spoon'), { y: 280, rotation: 180, opacity: 0.9, duration: 0.7, ease: 'power2.in', stagger: 0.07 }, tz + 0.15);
    tl.to(q('.sC .danial'), { x: 0, duration: 0.4, ease: 'sine.inOut' }, tz + 0.4);
    tl.to(q('.sC .danial .k-arm.l, .sC .danial .k-arm.r'), { rotation: 0, duration: 0.4 }, tz + 0.3);
    B.brows(tl, q, '.sC .danial', false, tz + 0.6);
    tl.to(q('.sC .amirW .amir .k-head'), { rotation: 9, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 5 }, tz + 0.6);
    tl.to(q('.sC .amirW .amir .k-arm.l, .sC .amirW .amir .k-arm.r'), { rotation: 0, duration: 0.4 }, tz + 1.1);
    tl.to(q('.sC .danial .k-head'), { rotation: -6, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 4 }, tz + 1.0);
    B.kikoMood(tl, q, 'normal', tz + 0.4);

    /* ===== Shot D: bersiap 236.8–240 ===== */
    tl.to(q('.sC'), { autoAlpha: 0, duration: 0.3, ease: 'power1.inOut' }, T + 26.5);
    tl.set(q('.sD'), { autoAlpha: 1 }, T + 26.8);
    tl.fromTo(q('.sD'), { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1.0, duration: 0.7, ease: 'power2.out' }, T + 26.8);
    tl.to(q('.sD'), { scale: 1.05, duration: 2.4, ease: 'sine.in' }, T + 27.5);
    B.look(tl, q, '.sD .amir', 0, -2, T + 26.8);
    B.look(tl, q, '.sD .sara', 0, -2, T + 26.8);
    B.look(tl, q, '.sD .danial', 0, -2, T + 26.8);
    B.look(tl, q, '.sD .rahim', 0, 2, T + 26.8);
    B.brows(tl, q, '.sD .amir', true, T + 26.9, 10);
    B.brows(tl, q, '.sD .sara', true, T + 26.9, 9);
    tl.to(q('.sD .amir .k-arm.l, .sD .amir .k-arm.r'), { rotation: -60, duration: 0.4, ease: 'back.out(2)' }, T + 27.1);
    tl.to(q('.sD .amir .k-arm.l, .sD .amir .k-arm.r'), { rotation: -128, duration: 0.4, ease: 'back.out(2)' }, T + 27.9);
    tl.to(q('.sD .rahim .k-arm.l, .sD .rahim .k-arm.r'), { rotation: -42, duration: 0.5, ease: 'back.out(2)' }, T + 27.5);
    tl.to(q('.sD .kikoWrap'), { y: -24, rotation: -8, duration: 0.5, ease: 'back.out(2)' }, T + 27.6);
    B.kikoMood(tl, q, 'happy', T + 27.6);
    tl.fromTo(q('.sD .lab-dot'), { scale: 0.4 }, { scale: 1.4, duration: 0.4, stagger: 0.03, ease: 'sine.out' }, T + 27.2);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
