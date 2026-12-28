/* Babak 18 — Misi Terakhir (08:30–09:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* mesin dengan lapisan soket sian */
  var machineHtml = B.machine('left:40px;top:40px;transform:scale(0.9);').replace(
    '<div class="m-socket"><div class="m-socket-glow"></div></div>',
    '<div class="m-socket"><div class="m-socket-glow"></div></div>' +
    '<div class="m-socket-cyan socketCyan" style="position:absolute;left:62px;top:168px;width:96px;height:96px;border-radius:50%;background:radial-gradient(circle,rgba(180,250,255,.95) 0%,#35d6ff 45%,rgba(53,214,255,0) 74%);box-shadow:0 0 30px rgba(90,225,255,.85);opacity:0;"></div>'
  );

  var conf = '';
  var cfc = ['#ffcf4a', '#ff7fd9', '#7dffd8', '#8fd0ff', '#ffb06a', '#b8a8ff'];
  var cfp = [[430, 610], [520, 560], [610, 590], [700, 560], [800, 600], [900, 570]];
  for (var c = 0; c < cfp.length; c++) {
    conf += '<div class="abs cf cf' + c + '" style="left:' + cfp[c][0] + 'px;top:' + cfp[c][1] + 'px;width:16px;height:22px;border-radius:4px;background:' + cfc[c] + ';opacity:0;z-index:22;"></div>';
  }

  var html =
  '<div class="cam">' +
    '<div class="camL" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' +
      '<div class="wL" style="position:absolute;left:0;top:0;width:1920px;height:1080px;transform-origin:50% 50%;">' +
        B.labSet() +
        '<div class="abs calmCyan" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 50% 52%,rgba(110,235,255,.2),rgba(110,235,255,0) 70%);opacity:0;z-index:3;"></div>' +
        /* mesin tenaga */
        '<div class="machW" style="position:absolute;left:900px;top:170px;width:520px;height:660px;z-index:6;">' + machineHtml + '</div>' +
        '<div class="abs" style="left:940px;top:860px;width:520px;height:70px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.45),rgba(0,0,0,0) 70%);"></div>' +
        /* percikan & kilat mesin */
        '<div class="abs spark cyan mSp0" style="left:1090px;top:480px;width:26px;height:26px;opacity:0;z-index:12;"></div>' +
        '<div class="abs spark cyan mSp1" style="left:1320px;top:440px;width:22px;height:22px;opacity:0;z-index:12;"></div>' +
        '<div class="abs spark mSp2" style="left:1180px;top:380px;width:24px;height:24px;opacity:0;z-index:12;"></div>' +
        '<div class="abs spark cyan mSp3" style="left:1040px;top:300px;width:20px;height:20px;opacity:0;z-index:12;"></div>' +
        '<div class="abs mBolt mBolt0" style="left:1000px;top:380px;width:330px;height:12px;border-radius:6px;background:linear-gradient(90deg,rgba(140,240,255,0),#ffffff,#8ff3ff,rgba(140,240,255,0));box-shadow:0 0 22px rgba(120,235,255,.9);transform:rotate(-24deg);opacity:0;z-index:12;"></div>' +
        '<div class="abs mBolt mBolt1" style="left:1150px;top:430px;width:300px;height:10px;border-radius:5px;background:linear-gradient(90deg,rgba(255,180,120,0),#ffffff,#ffcf8a,rgba(255,180,120,0));box-shadow:0 0 20px rgba(255,180,100,.9);transform:rotate(18deg);opacity:0;z-index:12;"></div>' +
        /* konsol tuil */
        '<div class="levW" style="position:absolute;left:790px;top:620px;width:150px;height:330px;z-index:9;">' +
          '<div class="abs" style="left:0;top:150px;width:150px;height:180px;border-radius:16px 16px 12px 12px;background:linear-gradient(180deg,#5a70a4,#26365e);box-shadow:inset 0 8px 0 rgba(255,255,255,.2),inset -12px 0 0 rgba(0,0,0,.24),0 10px 0 rgba(0,0,0,.3);"></div>' +
          '<div class="abs" style="left:26px;top:182px;width:98px;height:42px;border-radius:8px;background:linear-gradient(180deg,#0c1a3a,#07102a);box-shadow:inset 0 0 0 3px #3a4e8e;"></div>' +
          '<div class="abs" style="left:34px;top:192px;width:82px;height:22px;border-radius:4px;background:linear-gradient(180deg,#ffcf4a,#ff9a2a);display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:800;color:#3a2408;letter-spacing:1px;">KIRI</div>' +
          '<div class="abs levLamp" style="left:55px;top:246px;width:40px;height:40px;border-radius:50%;background:radial-gradient(circle at 40% 34%,#fffbe0,#ffe27a 55%,#ffb03a 100%);box-shadow:0 0 22px rgba(255,220,120,.6);"></div>' +
          '<div class="abs" style="left:52px;top:100px;width:46px;height:66px;border-radius:23px;background:#0a1230;box-shadow:inset 0 0 0 4px #4a5c8c;"></div>' +
          '<div class="abs levArm" style="left:66px;top:20px;width:18px;height:150px;transform-origin:50% 100%;transform:rotate(24deg);">' +
            '<div class="abs" style="left:0;top:0;width:18px;height:140px;border-radius:9px;background:linear-gradient(90deg,#e8eef8,#7f8fb0);box-shadow:0 0 0 2px rgba(0,0,0,.2);"></div>' +
            '<div class="abs levKnob" style="left:-21px;top:-44px;width:60px;height:60px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#ffb0a0 0%,#ff4a3a 46%,#b01c1c 100%);box-shadow:inset -8px -10px 0 rgba(80,0,0,.35),0 0 22px rgba(255,80,60,.6);"></div>' +
          '</div>' +
        '</div>' +
        '<div class="abs levGlow" style="left:880px;top:905px;width:340px;height:16px;border-radius:8px;background:linear-gradient(90deg,rgba(120,240,255,0),#8ff3ff 45%,#ffffff 60%,rgba(120,240,255,0));box-shadow:0 0 18px rgba(120,240,255,.8);opacity:0;z-index:8;"></div>' +
        /* Tok Rahim */
        '<div class="kRahimW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:8;">' + B.kid('rahim', 'left:40px;top:520px;transform:scale(1.0);') + '</div>' +
        /* kanak-kanak */
        '<div class="kSaraW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:9;">' + B.kid('sara', 'left:260px;top:632px;transform:scale(.88);') + '</div>' +
        '<div class="kDanW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:10;">' + B.kid('danial', 'left:500px;top:640px;transform:scale(.9);') + '</div>' +
        '<div class="kAmirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:10;">' + B.kid('amir', 'left:630px;top:644px;transform:scale(.9);') + '</div>' +
        /* kristal di tangan Amir */
        '<div class="abs cryA" style="left:860px;top:560px;width:74px;height:96px;transform:scale(0.62);z-index:13;">' + B.crystal('', '') + '</div>' +
        /* confetti */
        '<div class="confW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:22;">' + conf + '</div>' +
        /* lampu amaran */
        '<div class="abs alarmRed" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 50% 50%,rgba(255,40,40,0) 40%,rgba(255,40,40,.46) 100%);opacity:0;z-index:25;"></div>' +
      '</div>' +
    '</div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    tl.set(q('.socketCyan'), { opacity: 0 }, T);
    tl.set(q('.levGlow'), { opacity: 0 }, T);
    tl.set(q('.alarmRed'), { opacity: 0 }, T);
    tl.set(q('.calmCyan'), { opacity: 0 }, T);
    tl.set(q('.mBolt'), { opacity: 0 }, T);
    tl.set(q('.mSp0, .mSp1, .mSp2, .mSp3'), { opacity: 0 }, T);
    tl.set(q('.cf'), { opacity: 0 }, T);
    tl.set(q('.levArm'), { rotation: 24 }, T);

    /* ===== kamera ===== */
    tl.fromTo(q('.wL'), { scale: 1.05, x: 10, y: 0 }, { scale: 1.03, x: 0, y: 0, duration: 5.6, ease: 'sine.inOut' }, T);
    tl.to(q('.wL'), { scale: 1.16, x: -230, y: 10, duration: 0.7, ease: 'sine.inOut' }, T + 5.5);
    tl.to(q('.wL'), { scale: 1.12, x: 260, y: 10, duration: 1.1, ease: 'sine.inOut' }, T + 6.4);
    tl.to(q('.wL'), { scale: 1.19, x: 310, y: 20, duration: 1.6, ease: 'sine.inOut' }, T + 10.0);
    tl.to(q('.wL'), { scale: 1.16, x: 250, y: 10, duration: 2.0, ease: 'sine.inOut' }, T + 13.4);
    tl.to(q('.wL'), { scale: 1.12, x: -70, y: 0, duration: 1.9, ease: 'sine.inOut' }, T + 15.4);
    tl.to(q('.wL'), { scale: 1.06, x: -20, y: 0, duration: 2.2, ease: 'sine.inOut' }, T + 17.6);
    tl.to(q('.wL'), { scale: 1.02, x: 0, y: 0, duration: 3.0, ease: 'sine.inOut' }, T + 20.2);

    /* ===== 510–515.4: mesin tidak stabil ===== */
    tl.to(q('.machW'), { x: 5, duration: 0.06, yoyo: true, repeat: 17, ease: 'sine.inOut' }, T + 0.3);
    tl.to(q('.m-needle'), { rotation: -38, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 39 }, T + 0.2);
    tl.to(q('.m-ring.r1'), { rotation: 1080, duration: 17.0, ease: 'none' }, T);
    tl.to(q('.m-ring.r2'), { rotation: -900, duration: 17.0, ease: 'none' }, T);
    tl.to(q('.m-beam'), { opacity: 0.55, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 0.2);
    tl.to(q('.m-socket-glow'), { opacity: 0.45, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 0.2);
    tl.to(q('.machW'), { y: -6, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 88, immediateRender: false }, T + 0.2);

    /* 510.4 electric */
    tl.to(q('.mBolt0'), { opacity: 1, duration: 0.06 }, T + 0.4);
    tl.to(q('.mBolt0'), { opacity: 0, duration: 0.16 }, T + 0.5);
    tl.to(q('.mSp0, .mSp1, .mSp2, .mSp3'), { opacity: 1, scale: 1.4, duration: 0.12, ease: 'sine.out' }, T + 0.42);
    tl.to(q('.mSp0, .mSp1, .mSp2, .mSp3'), { opacity: 0, scale: 0.4, duration: 0.35, ease: 'sine.in' }, T + 0.58);
    tl.to(q('.camL'), { x: 8, duration: 0.06, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T + 0.4);
    tl.to(q('.camL'), { x: 0, duration: 0.08 }, T + 0.78);
    /* 511.0 riser: getaran meningkat */
    tl.to(q('.lab-screen'), { opacity: 0.4, duration: 0.1, ease: 'none', yoyo: true, repeat: 3 }, T + 1.2);
    /* 512.0 alarm */
    tl.to(q('.alarmRed'), { opacity: 0.9, duration: 0.2, ease: 'sine.out' }, T + 2.0);
    tl.to(q('.alarmRed'), { opacity: 0.3, duration: 0.45, ease: 'sine.inOut' }, T + 2.2);
    tl.to(q('.m-warn'), { scale: 1.4, duration: 0.16, ease: 'sine.out', yoyo: true, repeat: 5 }, T + 2.0);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -104, duration: 0.35, ease: 'back.out(2)' }, T + 1.9);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -82, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 2.4);
    /* 513.0 zap */
    tl.to(q('.mBolt1'), { opacity: 1, duration: 0.06 }, T + 3.0);
    tl.to(q('.mBolt1'), { opacity: 0, duration: 0.15 }, T + 3.1);
    tl.to(q('.mBolt0'), { opacity: 1, duration: 0.05 }, T + 3.12);
    tl.to(q('.mBolt0'), { opacity: 0, duration: 0.14 }, T + 3.22);
    tl.to(q('.alarmRed'), { opacity: 0.95, duration: 0.12 }, T + 3.0);
    tl.to(q('.alarmRed'), { opacity: 0.4, duration: 0.35 }, T + 3.15);
    tl.to(q('.camL'), { x: -9, duration: 0.055, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T + 3.0);
    tl.to(q('.camL'), { x: 0, duration: 0.08 }, T + 3.36);
    tl.to(q('.kSaraW .sara .k-head, .kAmirW .amir .k-head, .kDanW .danial .k-head'), { rotation: -7, duration: 0.2, ease: 'back.out(2)' }, T + 3.0);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.55, scaleX: 0.86, duration: 0.18, ease: 'back.out(2)' }, T + 3.02);
    B.brows(tl, q, '.kSaraW .sara', true, T + 3.0, 10);
    B.brows(tl, q, '.kAmirW .amir', true, T + 3.0, 10);
    B.brows(tl, q, '.kDanW .danial', true, T + 3.0, 10);
    /* 514.0 beep */
    tl.to(q('.m-socket-glow'), { opacity: 1, duration: 0.12, ease: 'sine.out', yoyo: true, repeat: 3 }, T + 4.0);
    tl.to(q('.camL'), { x: 5, duration: 0.06, yoyo: true, repeat: 5 }, T + 4.0);
    tl.to(q('.camL'), { x: 0, duration: 0.08 }, T + 4.38);
    /* Amir mengangkat kristal tinggi 514.4 */
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -128, duration: 0.4, ease: 'back.out(2)' }, T + 4.2);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 4, duration: 0.35 }, T + 4.3);
    tl.to(q('.cryA'), { y: -22, duration: 0.3, ease: 'sine.out' }, T + 4.3);
    tl.to(q('.cryA'), { y: 0, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 16, immediateRender: false }, T + 4.6);

    /* 515.4 clink: kristal masuk ke soket */
    tl.to(q('.cryA'), { x: 340, y: 34, scale: 0.5, duration: 0.45, ease: 'power2.in' }, T + 4.95);
    tl.to(q('.cryA'), { autoAlpha: 0, duration: 0.08 }, T + 5.4);
    tl.to(q('.socketCyan'), { opacity: 1, duration: 0.2, ease: 'sine.out' }, T + 5.4);
    tl.to(q('.m-socket-glow'), { opacity: 0, duration: 0.3 }, T + 5.42);
    tl.to(q('.m-beam'), { opacity: 0.85, duration: 0.3 }, T + 5.45);
    tl.to(q('.mBolt0, .mBolt1'), { opacity: 0.9, duration: 0.06 }, T + 5.4);
    tl.to(q('.mBolt0, .mBolt1'), { opacity: 0, duration: 0.2 }, T + 5.5);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: 0, duration: 0.4, ease: 'sine.out' }, T + 5.9);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 0, duration: 0.35 }, T + 5.9);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 5.7);
    B.brows(tl, q, '.kSaraW .sara', false, T + 5.7, 10);
    B.brows(tl, q, '.kAmirW .amir', false, T + 5.7, 10);
    B.brows(tl, q, '.kDanW .danial', false, T + 5.7, 10);
    B.look(tl, q, '.kSaraW .sara', 7, -3, T + 6.2, 0.3);
    B.look(tl, q, '.kAmirW .amir', 7, -3, T + 6.2, 0.3);
    B.look(tl, q, '.kDanW .danial', 7, -3, T + 6.2, 0.3);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 5, duration: 0.35 }, T + 6.2);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 5, duration: 0.35 }, T + 6.2);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 6.2);

    /* 516.2 tick, 517.2 electric */
    tl.to(q('.socketCyan'), { scale: 1.16, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 6.4);
    tl.to(q('.mBolt1'), { opacity: 0.8, duration: 0.06 }, T + 7.2);
    tl.to(q('.mBolt1'), { opacity: 0, duration: 0.16 }, T + 7.3);

    /* k18a Sara 516.4–519.82 */
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 8, duration: 0.3, ease: 'back.out(2)' }, T + 6.2);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -104, duration: 0.35, ease: 'back.out(2)' }, T + 6.25);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -86, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 6.8);
    tl.to(q('.kSaraW .sara .k-torso'), { rotation: 4, duration: 0.4 }, T + 6.3);
    B.say(tl, q, '.kSaraW .sara .k-mouth', T + 6.4, 3.45);
    /* 518.2 step: Danial melangkah ke konsol */
    tl.to(q('.kDanW'), { x: 60, duration: 0.42, ease: 'power2.out' }, T + 8.1);
    B.walk(tl, q, '.kDanW .danial', T + 8.1, 0.45, 0.22);
    tl.to(q('.kDanW .danial .k-leg, .kDanW .danial .k-arm'), { rotation: 0, duration: 0.2 }, T + 8.55);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -6, duration: 0.3 }, T + 8.2);
    /* 519.2 alarm: Danial panik toleh kiri kanan */
    tl.to(q('.alarmRed'), { opacity: 0.8, duration: 0.16 }, T + 9.2);
    tl.to(q('.alarmRed'), { opacity: 0.35, duration: 0.4 }, T + 9.36);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 8, duration: 0.22, ease: 'sine.inOut' }, T + 9.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -8, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 9.55);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -110, duration: 0.3, ease: 'back.out(2)' }, T + 9.3);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1.6, scaleX: 0.85, duration: 0.2, ease: 'back.out(2)' }, T + 9.3);
    B.look(tl, q, '.kDanW .danial', 0, 0, T + 9.3, 0.2);
    tl.to(q('.kSaraW .sara .k-torso'), { rotation: 0, duration: 0.35 }, T + 9.9);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.35 }, T + 10.0);

    /* k18b Danial 520.6–523.35 */
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.15 }, T + 10.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 0, duration: 0.25 }, T + 10.3);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: 0, duration: 0.25 }, T + 10.3);
    B.say(tl, q, '.kDanW .danial .k-mouth', T + 10.6, 2.8);
    /* 520.2 pop: tepuk dada "kiri aku?" */
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: -54, duration: 0.3, ease: 'back.out(2)' }, T + 10.35);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: 3, duration: 0.3 }, T + 10.35);
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: -76, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 10.85);
    /* kemudian tunjuk Sara "kiri kau?" */
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: 62, duration: 0.32, ease: 'back.out(2)' }, T + 11.55);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: 40, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 12.0);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -7, duration: 0.3 }, T + 11.55);
    B.brows(tl, q, '.kDanW .danial', true, T + 10.5, 11);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: -2, duration: 0.3 }, T + 11.6);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: -5, duration: 0.3 }, T + 11.7);
    B.sad(tl, q, '.kSaraW .sara', true, T + 11.8);

    /* 522.2 tick / 523.2 beep: Sara memberi arahan tegas */
    tl.to(q('.alarmRed'), { opacity: 0.7, duration: 0.14 }, T + 12.2);
    tl.to(q('.alarmRed'), { opacity: 0.35, duration: 0.35 }, T + 12.34);

    /* k18c Sara 523.6–525.22 */
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 6, duration: 0.28, ease: 'back.out(2)' }, T + 13.3);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -118, duration: 0.3, ease: 'back.out(2)' }, T + 13.35);
    tl.to(q('.kSaraW .sara .k-arm.l'), { rotation: 88, duration: 0.3, ease: 'back.out(2)' }, T + 13.35);
    tl.to(q('.kSaraW .sara .k-torso'), { rotation: 6, duration: 0.3 }, T + 13.35);
    B.sad(tl, q, '.kSaraW .sara', false, T + 13.25);
    B.say(tl, q, '.kSaraW .sara .k-mouth', T + 13.6, 1.65);
    tl.to(q('.kSaraW .sara .k-torso'), { rotation: 10, duration: 0.12, ease: 'power2.out' }, T + 14.0);
    tl.to(q('.kSaraW .sara .k-torso'), { rotation: 6, duration: 0.2 }, T + 14.14);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 6, duration: 0.25 }, T + 14.1);
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: 0, duration: 0.3 }, T + 14.4);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: 0, duration: 0.3 }, T + 14.2);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: 0, duration: 0.3 }, T + 14.4);
    tl.to(q('.kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, T + 15.1);

    /* 524.6 clink: Danial menarik tuil */
    tl.to(q('.kDanW'), { x: 82, duration: 0.3, ease: 'power2.out' }, T + 14.15);
    B.walk(tl, q, '.kDanW .danial', T + 14.15, 0.32, 0.16);
    tl.to(q('.kDanW .danial .k-leg, .kDanW .danial .k-arm'), { rotation: 0, duration: 0.15 }, T + 14.5);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -86, duration: 0.3, ease: 'back.out(2)' }, T + 14.3);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: 5, duration: 0.3 }, T + 14.35);
    tl.to(q('.levArm'), { rotation: -42, duration: 0.42, ease: 'back.out(1.6)' }, T + 14.55);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -72, duration: 0.4, ease: 'back.out(1.6)' }, T + 14.55);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: -6, duration: 0.4, ease: 'back.out(1.6)' }, T + 14.55);
    tl.to(q('.levLamp'), { backgroundColor: '#7dffd8', boxShadow: '0 0 26px rgba(125,255,216,.9)', duration: 0.3 }, T + 14.6);
    tl.to(q('.levLamp'), { scale: 1.25, duration: 0.18, ease: 'sine.out', yoyo: true, repeat: 3 }, T + 14.6);
    tl.to(q('.levGlow'), { opacity: 1, duration: 0.25 }, T + 14.6);
    tl.to(q('.levGlow'), { opacity: 0.45, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 14.9);
    tl.to(q('.alarmRed'), { opacity: 0.6, duration: 0.12 }, T + 14.6);
    tl.to(q('.alarmRed'), { opacity: 0.2, duration: 0.4 }, T + 14.72);

    /* 525.2 whoosh: tenaga mengalir ke mesin */
    tl.to(q('.mBolt0'), { opacity: 0.85, duration: 0.08 }, T + 15.2);
    tl.to(q('.mBolt0'), { opacity: 0, duration: 0.2 }, T + 15.3);
    tl.to(q('.socketCyan'), { scale: 1.3, duration: 0.25, ease: 'sine.out' }, T + 15.2);
    tl.to(q('.socketCyan'), { scale: 1.0, duration: 0.45, ease: 'sine.out' }, T + 15.45);

    /* k18d Amir 526.0–527.55 */
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 5, duration: 0.28, ease: 'back.out(2)' }, T + 15.85);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -112, duration: 0.32, ease: 'back.out(2)' }, T + 15.9);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -92, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 16.35);
    B.say(tl, q, '.kAmirW .amir .k-mouth', T + 16.0, 1.6);
    B.brows(tl, q, '.kAmirW .amir', true, T + 15.9, 10);

    /* 526.2 chime / 527.0 sparkle / 528.0 / 529.0: sistem stabil */
    tl.to(q('.m-needle'), { rotation: 16, duration: 1.4, ease: 'power2.out' }, T + 16.7);
    tl.to(q('.m-warn'), { opacity: 0.25, duration: 0.6 }, T + 16.8);
    tl.to(q('.alarmRed'), { opacity: 0, duration: 1.0, ease: 'sine.out' }, T + 16.8);
    tl.to(q('.m-ring.r1'), { rotation: 1320, duration: 13.0, ease: 'sine.inOut' }, T + 17.0);
    tl.to(q('.m-ring.r2'), { rotation: -1200, duration: 13.0, ease: 'sine.inOut' }, T + 17.0);
    tl.to(q('.lab-screen'), { opacity: 1, duration: 0.5 }, T + 18.2);
    tl.to(q('.calmCyan'), { opacity: 0.9, duration: 1.2, ease: 'sine.out' }, T + 17.0);
    tl.to(q('.calmCyan'), { opacity: 0.55, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 8, immediateRender: false }, T + 18.3);
    tl.to(q('.socketCyan'), { opacity: 0.75, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 17.2);
    tl.to(q('.m-beam'), { opacity: 1, duration: 0.8 }, T + 17.0);
    tl.to(q('.m-beam'), { opacity: 0.7, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 8, immediateRender: false }, T + 17.9);
    tl.to(q('.camL'), { x: 4, duration: 0.06, yoyo: true, repeat: 7, ease: 'sine.inOut' }, T + 17.0);
    tl.to(q('.camL'), { x: 0, duration: 0.1 }, T + 17.52);

    /* reaksi stabil 527–530 */
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 17.7);
    tl.to(q('.kAmirW .amir .k-mouth'), { scaleY: 1.4, scaleX: 0.95, duration: 0.22, ease: 'back.out(2)' }, T + 17.15);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 17.0);
    tl.to(q('.kSaraW .sara .k-torso'), { rotation: 0, duration: 0.4 }, T + 17.0);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 4, duration: 0.35 }, T + 17.2);
    B.brows(tl, q, '.kSaraW .sara', true, T + 17.1, 10);
    B.sad(tl, q, '.kSaraW .sara', false, T + 17.1);
    tl.to(q('.kSaraW .sara .k-mouth'), { scaleY: 1.5, scaleX: 0.9, duration: 0.22, ease: 'back.out(2)' }, T + 17.2);
    B.look(tl, q, '.kSaraW .sara', 7, -3, T + 17.1, 0.3);
    B.look(tl, q, '.kAmirW .amir', 7, -3, T + 17.1, 0.3);
    B.look(tl, q, '.kDanW .danial', 7, -3, T + 17.1, 0.3);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 17.4);
    tl.to(q('.kDanW .danial .k-torso'), { rotation: 0, duration: 0.4 }, T + 17.4);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 3, duration: 0.35 }, T + 17.5);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -70, duration: 0.45, ease: 'back.out(2)' }, T + 17.3);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: 0, duration: 0.45, ease: 'sine.out' }, T + 18.3);
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 5, duration: 0.4 }, T + 17.4);

    /* 530.2 holo: Tok Rahim mengusap misai, bangga */
    tl.to(q('.lab-holo'), { scale: 1.25, duration: 0.4, ease: 'back.out(2)' }, T + 20.2);
    tl.to(q('.lab-holo'), { rotation: 8, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 20.6);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -140, duration: 0.45, ease: 'back.out(2)' }, T + 20.2);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -124, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 20.65);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 22.4);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.3 }, T + 19.6);
    B.brows(tl, q, '.kSaraW .sara', false, T + 19.8, 10);
    B.brows(tl, q, '.kAmirW .amir', false, T + 19.8, 10);
    B.brows(tl, q, '.kDanW .danial', false, T + 19.8, 10);

    /* 532.0 sparkle: Sara & Amir tos tangan */
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 9, duration: 0.3 }, T + 21.0);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: -9, duration: 0.3 }, T + 21.0);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -118, duration: 0.35, ease: 'back.out(2)' }, T + 21.0);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: 118, duration: 0.35, ease: 'back.out(2)' }, T + 21.0);
    tl.to(q('.kAmirW'), { x: 24, duration: 0.3, ease: 'power2.out' }, T + 21.7);
    tl.to(q('.kSaraW'), { x: 10, duration: 0.3, ease: 'power2.out' }, T + 21.7);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: -96, duration: 0.14, ease: 'sine.out' }, T + 21.95);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: 96, duration: 0.14, ease: 'sine.out' }, T + 21.95);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth'), { scaleY: 1.45, scaleX: 0.95, duration: 0.2, ease: 'back.out(2)' }, T + 22.05);
    tl.to(q('.kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 23.0);
    tl.to(q('.kAmirW .amir .k-arm.l'), { rotation: 0, duration: 0.4 }, T + 23.0);
    tl.to(q('.kSaraW .sara .k-head, .kAmirW .amir .k-head'), { rotation: 0, duration: 0.35 }, T + 23.2);
    tl.to(q('.kDanW .danial'), { rotation: -4, duration: 0.4, ease: 'sine.inOut' }, T + 22.0);
    tl.to(q('.kDanW .danial'), { rotation: 0, duration: 0.4 }, T + 22.9);

    /* 534.0 chime: semua tenang, Rahim angguk */
    tl.to(q('.kRahimW .rahim .k-head'), { rotation: 0, duration: 0.4 }, T + 24.0);
    tl.to(q('.kRahimW .rahim .k-torso'), { y: -6, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 24.2);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.3 }, T + 24.0);

    /* 536.2 pop: sorakan! */
    tl.to(q('.kSaraW'), { y: -34, duration: 0.24, ease: 'power2.out' }, T + 26.15);
    tl.to(q('.kSaraW'), { y: 0, duration: 0.28, ease: 'power2.in' }, T + 26.39);
    tl.to(q('.kAmirW'), { y: -38, duration: 0.24, ease: 'power2.out' }, T + 26.2);
    tl.to(q('.kAmirW'), { y: 0, duration: 0.28, ease: 'power2.in' }, T + 26.44);
    tl.to(q('.kDanW'), { y: -30, duration: 0.24, ease: 'power2.out' }, T + 26.25);
    tl.to(q('.kDanW'), { y: 0, duration: 0.28, ease: 'power2.in' }, T + 26.49);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r, .kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r, .kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -138, duration: 0.3, ease: 'back.out(2)' }, T + 26.15);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.6, scaleX: 0.9, duration: 0.2, ease: 'back.out(2)' }, T + 26.2);
    for (var k = 0; k < 6; k++) {
      tl.set(q('.cf' + k), { autoAlpha: 1, x: 0, y: 0, rotation: 0 }, T + 26.2);
      tl.to(q('.cf' + k), { x: -60 + k * 26, y: -150 - (k % 3) * 36, rotation: 240 + k * 40, duration: 1.3, ease: 'power1.out' }, T + 26.2);
      tl.to(q('.cf' + k), { autoAlpha: 0, duration: 0.5 }, T + 27.1);
    }
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -112, duration: 0.35, ease: 'back.out(2)' }, T + 26.2);
    tl.to(q('.kRahimW .rahim .k-arm.r'), { rotation: -92, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 26.65);

    /* 538.2 boing: Danial melompat kegirangan, tuil bergegar */
    tl.to(q('.kDanW'), { y: -52, duration: 0.26, ease: 'power2.out' }, T + 28.15);
    tl.to(q('.kDanW'), { y: 0, duration: 0.28, ease: 'power2.in' }, T + 28.41);
    tl.to(q('.levArm'), { rotation: -30, duration: 0.22, ease: 'sine.out' }, T + 28.2);
    tl.to(q('.levArm'), { rotation: -42, duration: 0.3, ease: 'sine.inOut' }, T + 28.45);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r, .kAmirW .amir .k-arm.l, .kAmirW .amir .k-arm.r, .kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -116, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 28.7);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.2, scaleX: 1, duration: 0.4 }, T + 28.7);
    tl.to(q('.kRahimW .rahim .k-torso'), { y: -5, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 28.6);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
