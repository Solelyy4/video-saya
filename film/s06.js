/* Babak 06 — Lift Rahsia (02:30–03:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  /* garis dinding lombong untuk kesan turun */
  var lines = '';
  for (var i = 0; i < 16; i++) {
    lines += '<div class="abs" style="left:0;top:' + (i * 150) + 'px;width:1920px;height:10px;background:linear-gradient(180deg,rgba(120,140,180,.35),rgba(120,140,180,0));"></div>' +
      '<div class="abs" style="left:' + ((i % 2 === 0) ? 260 : 1660) + 'px;top:' + (i * 150 + 40) + 'px;width:70px;height:22px;border-radius:8px;background:linear-gradient(90deg,#35d6ff,rgba(53,214,255,.15));box-shadow:0 0 20px rgba(53,214,255,.6);"></div>';
  }

  var html =
  '<div class="cam">' +
    /* ---------- Shot A: Tok tarik tuil 150–152.4 ---------- */
    '<div class="shot sA">' +
      '<div class="world wA" style="left:0;top:0;width:1920px;height:1080px;">' +
        B.workshopSet() +
        B.kid('rahim', 'left:1500px;top:404px;transform:scale(1.05);') +
        '<div class="abs" style="left:1620px;top:820px;width:240px;height:36px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.35),rgba(0,0,0,0) 70%);"></div>' +
        '<div class="scanline" style="position:absolute;left:0;top:-20px;width:1920px;height:16px;background:linear-gradient(180deg,rgba(120,235,255,0),rgba(120,235,255,.85),rgba(120,235,255,0));box-shadow:0 0 30px rgba(120,235,255,.8);opacity:0;"></div>' +
      '</div>' +
    '</div>' +
    /* ---------- Shot B: lif turun 152.4–159.6 ---------- */
    '<div class="shot sB">' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#1c2238 0%,#12172c 55%,#080b18 100%);"></div>' +
      '<div class="abs" style="left:130px;top:0;width:140px;height:1080px;background:repeating-linear-gradient(180deg,rgba(120,150,200,.2) 0 14px,rgba(0,0,0,0) 14px 48px);"></div>' +
      '<div class="abs" style="left:1650px;top:0;width:140px;height:1080px;background:repeating-linear-gradient(180deg,rgba(120,150,200,.2) 0 14px,rgba(0,0,0,0) 14px 48px);"></div>' +
      '<div class="shaftW" style="position:absolute;left:0;top:0;width:1920px;height:2600px;">' + lines + '</div>' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:radial-gradient(ellipse at 50% 45%,rgba(60,120,200,.16) 0%,rgba(0,0,0,0) 60%);"></div>' +
      /* platform lif */
      '<div class="lift" style="position:absolute;left:330px;top:220px;width:1260px;height:700px;">' +
        '<div class="abs" style="left:40px;top:510px;width:1180px;height:64px;border-radius:22px;background:linear-gradient(180deg,#6a82b4,#2c3c6a);box-shadow:inset 0 10px 0 rgba(255,255,255,.22),0 16px 0 rgba(0,0,0,.35);"></div>' +
        '<div class="abs" style="left:56px;top:540px;width:1148px;height:18px;border-radius:9px;background:repeating-linear-gradient(90deg,#35d6ff 0 30px,rgba(0,0,0,0) 30px 52px);box-shadow:0 0 20px rgba(53,214,255,.7);"></div>' +
        '<div class="abs" style="left:60px;top:300px;width:18px;height:220px;border-radius:9px;background:linear-gradient(180deg,#9fb2d8,#4a5c8c);"></div>' +
        '<div class="abs" style="left:1182px;top:300px;width:18px;height:220px;border-radius:9px;background:linear-gradient(180deg,#9fb2d8,#4a5c8c);"></div>' +
        '<div class="abs" style="left:40px;top:310px;width:1180px;height:18px;border-radius:9px;background:linear-gradient(180deg,#c8d6f0,#6f84b4);box-shadow:0 6px 0 rgba(0,0,0,.25);"></div>' +
        '<div class="abs" style="left:40px;top:420px;width:1180px;height:12px;border-radius:6px;background:linear-gradient(180deg,#b0c0e0,#5f74a4);"></div>' +
        /* penumpang */
        '<div class="abs" style="left:70px;top:300px;width:230px;height:330px;">' + B.kid('rahim', 'left:0;top:0;transform:scale(0.68);transform-origin:50% 100%;') + '</div>' +
        '<div class="abs" style="left:330px;top:320px;width:230px;height:330px;">' + B.kid('sara', 'left:0;top:0;transform:scale(0.68);transform-origin:50% 100%;') + '</div>' +
        '<div class="abs" style="left:530px;top:320px;width:230px;height:330px;">' + B.kid('amir', 'left:0;top:0;transform:scale(0.68);transform-origin:50% 100%;') + '</div>' +
        '<div class="abs" style="left:730px;top:320px;width:230px;height:330px;">' + B.kid('danial', 'left:0;top:0;transform:scale(0.68);transform-origin:50% 100%;') + '</div>' +
        '<div class="abs" style="left:960px;top:180px;width:156px;height:150px;transform:scale(0.85);">' + B.kiko('left:0;top:0;') + '</div>' +
      '</div>' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:150px;background:linear-gradient(180deg,rgba(4,6,14,.9),rgba(4,6,14,0));"></div>' +
      '<div class="abs" style="left:0;top:930px;width:1920px;height:150px;background:linear-gradient(180deg,rgba(4,6,14,0),rgba(4,6,14,.9));"></div>' +
    '</div>' +
    /* ---------- Shot C: makmal rahsia 159.6–180 ---------- */
    '<div class="shot sC">' +
      B.labSet() +
      '<div class="abs" style="left:1040px;top:190px;width:600px;height:760px;">' + B.machine('left:40px;top:40px;transform:scale(0.96);') + '</div>' +
      '<div class="abs" style="left:1150px;top:880px;width:420px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.45),rgba(0,0,0,0) 70%);"></div>' +
      B.kid('rahim', 'left:80px;top:452px;transform:scale(1.02);') +
      B.kid('sara', 'left:360px;top:630px;transform:scale(.88);') +
      B.kid('amir', 'left:560px;top:646px;transform:scale(.88);') +
      B.kid('danial', 'left:760px;top:634px;transform:scale(.88);') +
      '<div class="kikoWrap" style="position:absolute;left:600px;top:250px;width:156px;height:150px;transform:scale(0.8);">' + B.kiko('left:0;top:0;') + '</div>' +
      '<div class="labDark" style="position:absolute;left:0;top:0;width:1920px;height:1080px;background:#04060c;opacity:0;"></div>' +
    '</div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;
    tl.set(q('.sB'), { autoAlpha: 0 }, T);
    tl.set(q('.sC'), { autoAlpha: 0 }, T);

    /* ===== Shot A ===== */
    tl.fromTo(q('.wA'), { x: -240, scale: 1.04 }, { x: -300, scale: 1.0, duration: 2.4, ease: 'sine.out' }, T);
    tl.to(q('.wA .rahim .k-arm.r'), { rotation: -108, duration: 0.3, ease: 'back.out(2)' }, T + 0.15);
    B.look(tl, q, '.wA .rahim', 5, -2, T + 0.1);
    tl.to(q('.wA .rahim .k-head'), { rotation: 8, duration: 0.3, ease: 'back.out(2)' }, T + 0.15);
    tl.to(q('.wA .rahim .k-leg.l, .wA .rahim .k-leg.r'), { rotation: -4, duration: 0.3 }, T + 0.15);
    /* tuil ditarik 150.75–151.15 */
    tl.to(q('.wA .wk-lever-arm'), { rotation: -38, duration: 0.4, ease: 'back.in(1.6)' }, T + 0.75);
    tl.to(q('.wA .wk-lever-knob'), { y: 44, x: -26, duration: 0.4, ease: 'back.in(1.6)' }, T + 0.75);
    tl.to(q('.wA .wk-lever-glow'), { opacity: 1, duration: 0.25 }, T + 0.8);
    tl.to(q('.wA .rahim .k-arm.r'), { rotation: -88, duration: 0.4, ease: 'back.in(1.6)' }, T + 0.75);
    tl.to(q('.wA .rahim .k-torso'), { rotation: 6, duration: 0.4, ease: 'back.in(1.6)' }, T + 0.75);
    tl.to(q('.wA .rahim .k-torso'), { rotation: 0, duration: 0.3, ease: 'sine.out' }, T + 1.2);
    tl.to(q('.wA .rahim .k-arm.r'), { rotation: 0, duration: 0.3, ease: 'sine.out' }, T + 1.2);
    tl.to(q('.wA .rahim .k-head'), { rotation: -6, duration: 0.3 }, T + 1.25);
    tl.fromTo(q('.scanline'), { top: -20, opacity: 0 }, { top: 1080, opacity: 1, duration: 0.8, ease: 'power1.in' }, T + 1.1);
    tl.to(q('.scanline'), { opacity: 0, duration: 0.15 }, T + 1.9);

    /* ===== Shot B: lif turun ===== */
    tl.to(q('.sA'), { autoAlpha: 0, duration: 0.3, ease: 'power1.in' }, T + 2.25);
    tl.set(q('.sB'), { autoAlpha: 1 }, T + 2.4);
    tl.fromTo(q('.sB'), { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1.0, duration: 0.45, ease: 'power2.out' }, T + 2.4);
    tl.fromTo(q('.shaftW'), { y: 500 }, { y: -1100, duration: 6.8, ease: 'sine.inOut' }, T + 2.5);
    tl.fromTo(q('.lift'), { y: 30 }, { y: -22, duration: 6.8, ease: 'sine.inOut' }, T + 2.5);
    tl.to(q('.lift'), { y: -6, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 22, immediateRender: false }, T + 2.6);
    tl.fromTo(q('.sB'), { y: 0 }, { y: -14, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 3.0);
    /* Tok pegang tali, kanak-kanak teruja */
    tl.to(q('.sB .rahim'), { rotation: 4, duration: 0.5, ease: 'sine.inOut' }, T + 3.0);
    tl.to(q('.sB .rahim'), { rotation: -3, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 4.0);
    tl.to(q('.sB .rahim .k-arm.l, .sB .rahim .k-arm.r'), { rotation: -128, duration: 0.5, ease: 'back.out(2)' }, T + 3.2);
    tl.to(q('.sB .sara .k-arm.l, .sB .sara .k-arm.r, .sB .amir .k-arm.l, .sB .amir .k-arm.r'), { rotation: -140, duration: 0.5, ease: 'back.out(2)' }, T + 3.4);
    tl.to(q('.sB .sara .k-arm.l, .sB .sara .k-arm.r, .sB .amir .k-arm.l, .sB .amir .k-arm.r'), { rotation: -118, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 4.2);
    tl.to(q('.sB .danial .k-arm.l, .sB .danial .k-arm.r'), { rotation: -150, duration: 0.5, ease: 'back.out(2)' }, T + 3.5);
    tl.to(q('.sB .danial .k-torso'), { y: -10, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 3.7);
    tl.to(q('.sB .kiko'), { rotation: 8, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 3.3);
    tl.to(q('.sB .sara .k-head'), { rotation: 10, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 4.0);
    tl.to(q('.sB .sara .k-head'), { rotation: 0, duration: 0.4 }, T + 7.4);

    /* ===== Shot C: makmal ===== */
    tl.to(q('.sB'), { autoAlpha: 0, duration: 0.35, ease: 'power1.in' }, T + 9.3);
    tl.set(q('.sC'), { autoAlpha: 1 }, T + 9.6);
    tl.set(q('.labDark'), { opacity: 1 }, T + 9.6);
    tl.to(q('.sC'), { scale: 1.36, x: -480, y: 110, duration: 0.01 }, T + 9.6);
    tl.to(q('.labDark'), { opacity: 0, duration: 1.0, ease: 'power2.out' }, T + 9.75);
    tl.to(q('.sC'), { scale: 1.0, x: 0, y: 0, duration: 2.6, ease: 'power2.inOut' }, T + 10.0);
    var lights = [10.2, 10.5, 10.8, 11.1, 11.4];
    for (var l = 0; l < lights.length; l++) {
      tl.fromTo(q('.sC .lab-dot'), { scale: 0.2, opacity: 0.1 }, { scale: 1, opacity: 0.8, duration: 0.3, stagger: 0.05, ease: 'sine.out' }, T + lights[l]);
    }
    tl.to(q('.sC .lab-holo'), { scale: 1.08, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 10 }, T + 10.2);
    tl.to(q('.sC .m-ring.r1'), { rotation: 180, duration: 10, ease: 'none' }, T + 10.0);
    tl.to(q('.sC .m-socket-glow'), { opacity: 0.35, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 15 }, T + 10.2);
    B.float(tl, q, '.sC .kikoWrap', T + 10.2, -12, 1.1, 15);
    B.kikoMood(tl, q, 'scan', T + 10.4);
    /* kanak-kanak kagum 160.6–163.6 */
    B.look(tl, q, '.sC .sara', 6, -5, T + 10.6);
    B.look(tl, q, '.sC .amir', 6, -5, T + 10.6);
    B.look(tl, q, '.sC .danial', 6, -5, T + 10.6);
    tl.to(q('.sC .sara .k-mouth, .sC .amir .k-mouth, .sC .danial .k-mouth'), { scaleY: 1.6, scaleX: 0.85, duration: 0.25, ease: 'back.out(2)' }, T + 10.7);
    B.brows(tl, q, '.sC .sara', true, T + 10.6, 10);
    B.brows(tl, q, '.sC .amir', true, T + 10.6, 10);
    B.brows(tl, q, '.sC .danial', true, T + 10.6, 10);
    tl.to(q('.sC .amir .k-head'), { rotation: 8, duration: 0.4 }, T + 10.8);
    tl.to(q('.sC .danial .k-head'), { rotation: 8, duration: 0.4 }, T + 10.8);
    tl.to(q('.sC .sara .k-head'), { rotation: 6, duration: 0.4 }, T + 10.8);
    tl.to(q('.sC .rahim .k-arm.l, .sC .rahim .k-arm.r'), { rotation: -30, duration: 0.5, ease: 'back.out(2)' }, T + 11.4);
    tl.to(q('.sC .rahim .k-head'), { rotation: 4, duration: 0.5 }, T + 11.4);
    B.look(tl, q, '.sC .rahim', 6, -3, T + 11.4);
    tl.to(q('.sC .sara .k-mouth, .sC .amir .k-mouth, .sC .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 12.6);

    /* k06a Danial 164.0–168.0 */
    var t6a = T + 14.0;
    tl.to(q('.sC .danial'), { x: 60, duration: 0.5, ease: 'back.out(2)' }, t6a - 0.35);
    tl.to(q('.sC .danial .k-arm.l, .sC .danial .k-arm.r'), { rotation: -150, duration: 0.35, ease: 'back.out(2)' }, t6a - 0.25);
    tl.to(q('.sC .danial .k-torso'), { y: -14, duration: 0.2, ease: 'power2.out' }, t6a - 0.2);
    tl.to(q('.sC .danial .k-torso'), { y: 0, duration: 0.3, ease: 'bounce.out' }, t6a);
    tl.to(q('.sC .danial .k-head'), { rotation: -8, duration: 0.3, ease: 'back.out(2)' }, t6a - 0.2);
    B.say(tl, q, '.sC .danial .k-mouth', t6a, 3.4);
    tl.to(q('.sC .danial .k-brow.l'), { rotation: 12, y: -4, duration: 0.25 }, t6a - 0.1);
    tl.to(q('.sC .danial .k-brow.r'), { rotation: -12, y: -4, duration: 0.25 }, t6a - 0.1);
    B.look(tl, q, '.sC .rahim', -6, -2, t6a - 0.2);
    tl.to(q('.sC .sara .k-head'), { rotation: -8, duration: 0.4 }, t6a + 0.1);
    B.look(tl, q, '.sC .sara', -5, -3, t6a + 0.1);
    tl.to(q('.sC .amir .k-head'), { rotation: -6, duration: 0.4 }, t6a + 0.2);
    B.look(tl, q, '.sC .amir', -5, -3, t6a + 0.2);
    tl.to(q('.sC .kikoWrap'), { y: -70, rotation: 10, duration: 0.4, ease: 'back.out(2)' }, t6a + 0.3);
    B.kikoMood(tl, q, 'alert', t6a + 0.4);

    /* k06b Rahim 168.4–173.6 */
    var t6b = T + 18.4;
    tl.to(q('.sC .danial .k-arm.l, .sC .danial .k-arm.r'), { rotation: 0, duration: 0.4 }, t6b - 0.3);
    tl.to(q('.sC .danial .k-brow.l, .sC .danial .k-brow.r'), { rotation: 0, y: 0, duration: 0.3 }, t6b - 0.2);
    tl.to(q('.sC .rahim .k-arm.l, .sC .rahim .k-arm.r'), { rotation: 0, duration: 0.35, ease: 'sine.out' }, t6b - 0.2);
    tl.to(q('.sC .rahim .k-head'), { rotation: 10, duration: 0.35, ease: 'back.out(2)' }, t6b - 0.1);
    B.look(tl, q, '.sC .rahim', 6, 3, t6b - 0.1);
    B.brows(tl, q, '.sC .rahim', false, t6b);
    B.say(tl, q, '.sC .rahim .k-mouth', t6b, 4.6);
    tl.to(q('.sC .rahim .k-arm.r'), { rotation: -62, duration: 0.4, ease: 'back.out(2)' }, t6b + 0.3);
    tl.to(q('.sC .rahim .k-arm.r'), { rotation: -48, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 4 }, t6b + 1.2);
    tl.to(q('.sC .rahim .k-torso'), { rotation: -4, duration: 0.5, ease: 'sine.inOut' }, t6b + 0.2);
    tl.to(q('.sC .sara .k-head'), { rotation: -8, duration: 0.4 }, t6b + 0.3);
    tl.to(q('.sC .danial .k-head'), { rotation: -8, duration: 0.4 }, t6b + 0.3);
    B.sad(tl, q, '.sC .danial', true, t6b + 1.2);
    tl.to(q('.sC .rahim .k-arm.r'), { rotation: 0, duration: 0.4 }, t6b + 4.6);

    /* k06c Sara 174.6–179.4 */
    var t6c = T + 24.6;
    tl.to(q('.sC .sara'), { x: 70, duration: 0.5, ease: 'back.out(2)' }, t6c - 0.4);
    tl.to(q('.sC .sara .k-head'), { rotation: 8, duration: 0.35, ease: 'back.out(2)' }, t6c - 0.2);
    B.look(tl, q, '.sC .sara', 6, -3, t6c - 0.2);
    B.brows(tl, q, '.sC .sara', true, t6c - 0.15, 9);
    tl.to(q('.sC .sara .k-arm.r'), { rotation: -118, duration: 0.4, ease: 'back.out(2)' }, t6c - 0.05);
    tl.to(q('.sC .sara .k-arm.r'), { rotation: -136, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t6c + 0.9);
    B.say(tl, q, '.sC .sara .k-mouth', t6c, 4.2);
    tl.to(q('.sC .sara .k-torso'), { y: -10, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t6c + 0.8);
    B.sad(tl, q, '.sC .danial', false, t6c + 0.4);
    tl.to(q('.sC .danial .k-head'), { rotation: 8, duration: 0.4 }, t6c + 0.4);
    tl.to(q('.sC .amir .k-head'), { rotation: 0, duration: 0.4 }, t6c + 0.2);
    B.look(tl, q, '.sC .amir', 6, -3, t6c + 0.2);
    tl.to(q('.sC .rahim .k-head'), { rotation: 4, duration: 0.4 }, t6c + 0.4);
    tl.to(q('.sC .sara .k-arm.r'), { rotation: 0, duration: 0.4 }, t6c + 4.0);
    /* kamera perlahan menghampiri mesin di penghujung */
    tl.to(q('.sC'), { scale: 1.06, y: 10, duration: 2.0, ease: 'sine.inOut' }, T + 27.6);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
