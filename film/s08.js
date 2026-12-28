/* Scene 08 — Hutan Cendawan Bercahaya (140–160s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function shroom(left, top, w, h, c1, c2, glow, seed) {
    var capH = Math.round(w * 0.56), stemW = Math.round(w * 0.3), stemH = h - Math.round(capH * 0.4);
    var r = B.rng(seed), spots = '';
    var defs = [[0.2, 0.3, 0.13], [0.52, 0.2, 0.16], [0.78, 0.42, 0.11], [0.4, 0.56, 0.1], [0.66, 0.66, 0.08]];
    for (var i = 0; i < defs.length; i++) {
      var d = defs[i], sz = Math.round(w * d[2]);
      spots += '<div style="position:absolute;left:' + Math.round(w * d[0]) + 'px;top:' + Math.round(capH * d[1]) + 'px;width:' + sz + 'px;height:' + Math.round(sz * 0.86) + 'px;border-radius:50%;' +
        'background:rgba(255,255,255,' + (0.45 + r() * 0.3).toFixed(2) + ');box-shadow:0 0 12px rgba(255,255,255,.7)"></div>';
    }
    return '<div class="shroomwrap" style="position:absolute;left:' + left + 'px;top:' + top + 'px;width:' + w + 'px;height:' + h + 'px;transform-origin:50% 100%">' +
      '<div style="position:absolute;left:' + Math.round(w * 0.05) + 'px;top:' + Math.round(capH * 0.3) + 'px;width:' + Math.round(w * 0.9) + 'px;height:' + Math.round(h * 0.8) + 'px;border-radius:50%;background:radial-gradient(ellipse at center,' + glow + ' 0%,rgba(0,0,0,0) 68%)"></div>' +
      '<div style="position:absolute;left:' + Math.round((w - stemW) / 2) + 'px;top:' + (h - stemH) + 'px;width:' + stemW + 'px;height:' + stemH + 'px;border-radius:44% 44% 18% 18% / 18% 18% 8% 8%;' +
        'background:linear-gradient(90deg,#fff3ff 0%,#dcc8f6 45%,#9a7ad8 100%);box-shadow:inset -8px 0 0 rgba(50,20,110,.25),0 10px 0 rgba(10,0,40,.25)"></div>' +
      '<div style="position:absolute;left:0;top:0;width:' + w + 'px;height:' + capH + 'px;border-radius:50% 50% 30% 30% / 76% 76% 24% 24%;' +
        'background:radial-gradient(circle at 36% 22%,#ffffff 0%,' + c1 + ' 24%,' + c2 + ' 78%,rgba(20,0,60,.92) 100%);' +
        'box-shadow:0 0 50px ' + glow + ',inset 0 -14px 0 rgba(20,0,60,.25),inset 10px 10px 0 rgba(255,255,255,.28)"></div>' +
      spots +
    '</div>';
  }

  function bfly(left, top, sc, cl) {
    return '<div class="bfly ' + cl + '" style="left:' + left + 'px;top:' + top + 'px;transform:scale(' + sc + ')">' +
      '<div class="bwl"></div><div class="bwr"></div><div class="bbody"></div></div>';
  }

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#07102e 0%,#10204e 26%,#241f64 52%,#3e2070 76%,#1a1240 100%)"></div>' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px">' + B.stars(90, 1920, 560, 801, 4) + '</div>' +
    /* sinar cahaya */
    '<div class="beam" style="position:absolute;left:520px;top:-140px;width:170px;height:1200px;transform-origin:50% 0;transform:rotate(16deg);background:linear-gradient(180deg,rgba(160,240,255,.32),rgba(160,240,255,0));border-radius:80px"></div>' +
    '<div class="beam" style="position:absolute;left:780px;top:-140px;width:120px;height:1200px;transform-origin:50% 0;transform:rotate(8deg);background:linear-gradient(180deg,rgba(255,220,150,.28),rgba(255,220,150,0));border-radius:80px"></div>' +
    '<div class="beam" style="position:absolute;left:1080px;top:-140px;width:150px;height:1200px;transform-origin:50% 0;transform:rotate(-6deg);background:linear-gradient(180deg,rgba(200,170,255,.28),rgba(200,170,255,0));border-radius:80px"></div>' +
    '<div class="beam" style="position:absolute;left:1340px;top:-140px;width:140px;height:1200px;transform-origin:50% 0;transform:rotate(-16deg);background:linear-gradient(180deg,rgba(255,170,230,.26),rgba(255,170,230,0));border-radius:80px"></div>' +

    /* cendawan latar jauh */
    shroom(460, 560, 200, 380, '#ffb0e8', '#b03ad0', 'rgba(255,130,230,.55)', 81) +
    shroom(1010, 540, 240, 400, '#ffe27a', '#e08a1a', 'rgba(255,210,100,.55)', 82) +
    shroom(1620, 600, 190, 360, '#8ff0d0', '#1a9a90', 'rgba(110,240,210,.55)', 83) +

    /* lantai hutan */
    '<div class="abs" style="left:-80px;top:880px;width:2080px;height:320px;border-radius:50% 50% 0 0;background:radial-gradient(ellipse at 50% 10%,#1f4a6a 0%,#122a4a 46%,#0a142e 100%)"></div>' +
    '<div class="abs" style="left:120px;top:912px;width:420px;height:26px;border-radius:13px;background:radial-gradient(ellipse at center,rgba(120,230,255,.45),rgba(120,230,255,0) 72%)"></div>' +
    '<div class="abs" style="left:760px;top:930px;width:520px;height:30px;border-radius:15px;background:radial-gradient(ellipse at center,rgba(255,170,240,.4),rgba(255,170,240,0) 72%)"></div>' +
    '<div class="abs" style="left:1380px;top:922px;width:440px;height:28px;border-radius:14px;background:radial-gradient(ellipse at center,rgba(190,150,255,.45),rgba(190,150,255,0) 72%)"></div>' +

    /* cendawan utama */
    shroom(70, 400, 420, 570, '#7ff0ff', '#2a8ae0', 'rgba(90,220,255,.62)', 84) +
    shroom(1400, 380, 450, 590, '#c9a0ff', '#5a2ad0', 'rgba(170,120,255,.62)', 85) +
    shroom(600, 760, 170, 220, '#ffe27a', '#d87a12', 'rgba(255,210,100,.6)', 86) +
    shroom(1220, 800, 160, 200, '#ffb0e8', '#c03ad0', 'rgba(255,130,230,.6)', 87) +
    shroom(330, 820, 150, 190, '#8ff0d0', '#1a9a90', 'rgba(110,240,210,.6)', 88) +
    shroom(1050, 690, 120, 160, '#b0d0ff', '#3a6ae0', 'rgba(120,170,255,.55)', 89) +

    /* kabus lembut */
    '<div class="fog" style="position:absolute;left:-200px;top:760px;width:1300px;height:260px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(150,200,255,.22) 0%,rgba(150,200,255,0) 70%)"></div>' +
    '<div class="fog" style="position:absolute;left:820px;top:720px;width:1400px;height:300px;border-radius:50%;background:radial-gradient(ellipse at center,rgba(220,170,255,.2) 0%,rgba(220,170,255,0) 70%)"></div>' +

    /* rama-rama bercahaya */
    bfly(360, 380, 1.0, 'y1') + bfly(760, 250, 0.8, 'y2') + bfly(1280, 300, 1.1, 'y3') +
    bfly(1650, 460, 0.85, 'y4') + bfly(1010, 200, 0.7, 'y5') +

    /* zarah cahaya */
    B.sparkles(28, 120, 260, 1700, 640, 808, 20) +

    /* watak */
    '<div class="gsh" style="left:846px;top:886px;width:260px;height:40px;opacity:.5"></div>' +
    B.bobo('left:860px;top:584px;transform:scale(1.1)') +
    '<div class="gsh" style="left:1110px;top:780px;width:180px;height:34px;opacity:.4"></div>' +
    B.piko('left:1126px;top:560px;transform:scale(1.06)') +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;
    /* kamera tenang: pan perlahan + tarik nafas */
    tl.fromTo(q('.cam'), { scale: 1.09, x: 34, y: 8 }, { scale: 1.0, x: 0, y: 0, duration: 4.2, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.06, x: -52, y: -8, duration: 9.0, ease: 'sine.inOut' }, T + 4.2);
    tl.to(q('.cam'), { scale: 1.0, x: 0, y: 0, duration: 6.8, ease: 'sine.inOut' }, T + 13.2);

    /* sinar & kabus bergerak perlahan */
    tl.to(q('.beam'), { opacity: 0.55, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: 4, stagger: 0.5, immediateRender: false }, T + 0.4);
    tl.fromTo(q('.fog'), { x: -110 }, { x: 130, duration: 20, ease: 'sine.inOut' }, T);

    /* cendawan berhayun lembut */
    tl.to(q('.shroomwrap'), { rotation: 1.4, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: 6, stagger: { each: 0.25, from: 'center' }, immediateRender: false }, T + 0.5);

    /* rama-rama beterbangan */
    var bs = ['.y1', '.y2', '.y3', '.y4', '.y5'];
    var bd = [[150, -44, 4.2], [-120, 36, 3.6], [160, 40, 4.6], [-130, -40, 3.9], [110, -30, 3.3]];
    for (var i = 0; i < bs.length; i++) {
      tl.to(q(bs[i]), { x: bd[i][0], duration: bd[i][2], ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 0.4 + i * 0.3);
      tl.to(q(bs[i]), { y: bd[i][1], duration: bd[i][2] * 0.62, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.2 + i * 0.25);
    }
    tl.to(q('.bwl'), { scaleX: 0.25, duration: 0.17, ease: 'sine.inOut', yoyo: true, repeat: 111, immediateRender: false }, T + 0.2);
    tl.to(q('.bwr'), { scaleX: 0.25, duration: 0.17, ease: 'sine.inOut', yoyo: true, repeat: 111, immediateRender: false }, T + 0.2);

    /* zarah berkelip */
    tl.to(q('.spk'), { scale: 1.5, opacity: 0.35, duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: 13, stagger: 0.08, immediateRender: false }, T + 0.6);

    /* Bobo & Piko */
    tl.fromTo(q('.bobo'), { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: 'power2.out' }, T + 0.8);
    tl.fromTo(q('.piko'), { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: 'power2.out' }, T + 1.0);
    tl.to(q('.bobo'), { y: -10, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: 10, immediateRender: false }, T + 2.0);
    tl.to(q('.piko'), { y: -18, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 13, immediateRender: false }, T + 2.2);
    tl.to(q('.p-glow'), { scaleX: 1.14, opacity: 0.65, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 23, immediateRender: false }, T + 2.0);
    tl.to(q('.piko'), { rotation: 3, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: 6, immediateRender: false }, T + 2.2);

    /* Bobo kagum (5.4 s) */
    B.pikoMood(tl, q, 'wow', T + 3.2, 0.35);
    B.brows(tl, q, true, 14, T + 4.4);
    B.look(tl, q, 'bobo', -8, -5, T + 4.6, 0.5);
    B.look(tl, q, 'bobo', 6, -6, T + 6.4, 0.6);
    B.look(tl, q, 'bobo', 9, -2, T + 8.2, 0.5);
    B.say(tl, q, 'bobo', T + 5.4, 4.26);
    tl.to(q('.b-arm.l'), { rotation: 50, duration: 0.5, ease: 'back.out(2)' }, T + 5.2);
    tl.to(q('.b-arm.r'), { rotation: -116, duration: 0.5, ease: 'back.out(2)' }, T + 5.3);
    tl.to(q('.b-arm.r'), { rotation: -74, duration: 0.7, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 6.2);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 0.6, ease: 'power2.out' }, T + 10.4);
    tl.to(q('.b-arm.l'), { rotation: 10, duration: 0.6, ease: 'power2.out' }, T + 10.4);
    tl.to(q('.bobo'), { rotation: 2.5, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, T + 9.8);
    B.blink(tl, q, 'bobo', T + 11.2);

    /* Piko lega (12.8 s) */
    B.look(tl, q, 'piko', -5, 0, T + 12.2, 0.4);
    B.pikoMood(tl, q, 'happy', T + 12.4, 0.35);
    B.say(tl, q, 'piko', T + 12.8, 4.84);
    tl.to(q('.p-arm.l'), { rotation: -34, duration: 0.45, ease: 'back.out(2)' }, T + 12.6);
    tl.to(q('.p-arm.r'), { rotation: 34, duration: 0.45, ease: 'back.out(2)' }, T + 12.6);
    tl.to(q('.p-arm.l'), { rotation: -6, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 13.3);
    tl.to(q('.p-arm.r'), { rotation: 6, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 13.3);
    B.pikoMood(tl, q, 'happy', T + 18.0, 0.4);
    B.look(tl, q, 'bobo', 4, -2, T + 17.5, 0.4);
    tl.to(q('.bobo'), { rotation: -2.5, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, T + 17.6);

    /* rama-rama menghampiri menjelang akhir */
    tl.to(q('.y2'), { x: -60, y: 150, duration: 2.6, ease: 'sine.inOut' }, T + 17.2);
    tl.to(q('.y4'), { x: 70, y: -110, duration: 2.6, ease: 'sine.inOut' }, T + 17.2);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
