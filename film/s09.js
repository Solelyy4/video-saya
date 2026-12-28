/* Scene 09 — Naga Mini (160–180s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function shroom(left, top, w, h, c1, c2, glow, seed, stemF) {
    var sf = stemF || 0.3;
    var capH = Math.round(w * 0.56), stemW = Math.round(w * sf), stemH = h - Math.round(capH * 0.4);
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

  var bcols = [['#ffffff', '#ffb0e6', '#e04ab0'], ['#ffffff', '#a6f0ff', '#2a9ae0'], ['#ffffff', '#fff3a0', '#f0a01e'], ['#ffffff', '#c9b0ff', '#7a4ae0'], ['#ffffff', '#b8ffc8', '#2ab06a']];
  var bubs = '', rb = B.rng(909);
  for (var i = 0; i < 11; i++) {
    var sz = 30 + Math.floor(rb() * 44), c = bcols[i % bcols.length];
    bubs += '<div class="bb" style="position:absolute;left:' + Math.floor(rb() * 60) + 'px;top:' + Math.floor(rb() * 40) + 'px;width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;opacity:0;' +
      'background:radial-gradient(circle at 32% 28%,#ffffff 0%,' + c[1] + ' 34%,' + c[2] + ' 78%,rgba(255,255,255,.65) 100%);' +
      'box-shadow:inset -4px -5px 0 rgba(60,20,110,.18),0 0 16px ' + c[1] + '"></div>';
  }

  var bushBloss = '';
  (function () {
    var r = B.rng(911), cols = ['#ff9fe0', '#7ff0ff', '#ffe27a', '#c9a0ff'];
    for (var k = 0; k < 9; k++) {
      var s = 18 + Math.floor(r() * 20);
      bushBloss += '<div class="abs" style="left:' + Math.floor(30 + r() * 450) + 'px;top:' + Math.floor(10 + r() * 150) + 'px;width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ffffff 0%,' + cols[k % 4] + ' 55%,' + cols[(k + 2) % 4] + ' 100%);box-shadow:0 0 18px ' + cols[k % 4] + '"></div>';
    }
  })();

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#07102e 0%,#10204e 26%,#241f64 52%,#3e2070 76%,#1a1240 100%)"></div>' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px">' + B.stars(80, 1920, 540, 901, 4) + '</div>' +
    '<div class="beam" style="position:absolute;left:560px;top:-140px;width:170px;height:1200px;transform-origin:50% 0;transform:rotate(14deg);background:linear-gradient(180deg,rgba(160,240,255,.30),rgba(160,240,255,0));border-radius:80px"></div>' +
    '<div class="beam" style="position:absolute;left:1000px;top:-140px;width:140px;height:1200px;transform-origin:50% 0;transform:rotate(-4deg);background:linear-gradient(180deg,rgba(200,170,255,.28),rgba(200,170,255,0));border-radius:80px"></div>' +
    '<div class="beam" style="position:absolute;left:1360px;top:-140px;width:150px;height:1200px;transform-origin:50% 0;transform:rotate(-16deg);background:linear-gradient(180deg,rgba(255,170,230,.26),rgba(255,170,230,0));border-radius:80px"></div>' +

    /* cendawan latar */
    shroom(80, 420, 420, 580, '#7ff0ff', '#2a8ae0', 'rgba(90,220,255,.62)', 92) +
    shroom(1480, 380, 460, 610, '#c9a0ff', '#5a2ad0', 'rgba(170,120,255,.62)', 93) +
    shroom(700, 600, 200, 380, '#ffe27a', '#d87a12', 'rgba(255,210,100,.5)', 94) +
    shroom(1120, 640, 170, 330, '#8ff0d0', '#1a9a90', 'rgba(110,240,210,.5)', 95) +
    shroom(1600, 760, 180, 230, '#ffb0e8', '#c03ad0', 'rgba(255,130,230,.6)', 96) +

    /* lantai */
    '<div class="abs" style="left:-80px;top:888px;width:2080px;height:310px;border-radius:50% 50% 0 0;background:radial-gradient(ellipse at 50% 10%,#1f4a6a 0%,#122a4a 46%,#0a142e 100%)"></div>' +
    '<div class="abs" style="left:720px;top:928px;width:600px;height:32px;border-radius:16px;background:radial-gradient(ellipse at center,rgba(255,170,240,.4),rgba(255,170,240,0) 72%)"></div>' +

    /* naga di sebalik cendawan & semak */
    '<div class="dinowrap" style="position:absolute;left:590px;top:540px;width:280px;height:340px;z-index:5;transform-origin:50% 100%">' +
      B.dino('left:0;top:0;transform:scale(1.05)') +
    '</div>' +
    '<div class="hidecap" style="z-index:8">' +
      shroom(200, 430, 420, 560, '#ffb0e8', '#c03ad0', 'rgba(255,130,230,.62)', 97, 0.42) +
    '</div>' +
    '<div class="abs bush" style="left:250px;top:648px;width:520px;height:330px;z-index:8;border-radius:46% 54% 0 0 / 60% 64% 0 0;background:radial-gradient(circle at 36% 22%,#2f8a94 0%,#18465e 46%,#0a2236 100%);box-shadow:inset -18px -10px 0 rgba(4,20,40,.3),0 0 40px rgba(60,180,200,.25)">' +
      bushBloss +
    '</div>' +

    /* gelembung sabun pelangi dari mulut naga */
    '<div class="bub9" style="position:absolute;left:710px;top:696px;width:60px;height:60px;z-index:12">' + bubs + '</div>' +

    bfly(340, 300, 0.95, 'y1') + bfly(1340, 240, 1.0, 'y2') + bfly(1700, 500, 0.8, 'y3') +
    B.sparkles(24, 120, 260, 1700, 620, 908, 18) +

    /* watak */
    '<div class="gsh" style="left:866px;top:888px;width:250px;height:38px;opacity:.5"></div>' +
    B.bobo('left:878px;top:584px;transform:scale(1.1);z-index:10') +
    '<div class="gsh" style="left:1140px;top:780px;width:180px;height:34px;opacity:.4"></div>' +
    B.piko('left:1154px;top:562px;transform:scale(1.06);z-index:10') +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;
    /* kamera perlahan menghampiri naga */
    tl.fromTo(q('.cam'), { scale: 1.09, x: 26, y: 6 }, { scale: 1.0, x: 0, y: 0, duration: 3.6, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.05, x: -24, y: -4, duration: 8.6, ease: 'sine.inOut' }, T + 3.6);
    tl.to(q('.cam'), { scale: 1.0, x: 0, y: 0, duration: 7.4, ease: 'sine.inOut' }, T + 12.4);

    tl.to(q('.beam'), { opacity: 0.55, duration: 3.0, ease: 'sine.inOut', yoyo: true, repeat: 4, stagger: 0.5, immediateRender: false }, T + 0.4);
    tl.to(q('.shroomwrap'), { rotation: 1.3, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: 6, stagger: { each: 0.22, from: 'center' }, immediateRender: false }, T + 0.8);
    tl.to(q('.bwl'), { scaleX: 0.25, duration: 0.17, ease: 'sine.inOut', yoyo: true, repeat: 111, immediateRender: false }, T + 0.2);
    tl.to(q('.bwr'), { scaleX: 0.25, duration: 0.17, ease: 'sine.inOut', yoyo: true, repeat: 111, immediateRender: false }, T + 0.2);
    tl.to(q('.y1'), { x: 130, duration: 4.0, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 0.4);
    tl.to(q('.y1'), { y: 50, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.4);
    tl.to(q('.y2'), { x: -140, duration: 4.4, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 0.6);
    tl.to(q('.y2'), { y: 40, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 0.6);
    tl.to(q('.y3'), { x: -120, duration: 3.8, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 0.7);
    tl.to(q('.y3'), { y: -46, duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: 6, immediateRender: false }, T + 0.7);
    tl.to(q('.spk'), { scale: 1.5, opacity: 0.35, duration: 1.3, ease: 'sine.inOut', yoyo: true, repeat: 13, stagger: 0.06, immediateRender: false }, T + 0.6);

    /* waktu diam: Bobo & Piko */
    tl.to(q('.bobo'), { y: -9, duration: 1.25, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 0.5);
    tl.to(q('.piko'), { y: -16, duration: 1.15, ease: 'sine.inOut', yoyo: true, repeat: 15, immediateRender: false }, T + 1.0);
    tl.to(q('.p-glow'), { scaleX: 1.14, opacity: 0.65, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 27, immediateRender: false }, T + 1.0);

    /* 1.6 s: semak bergegar — ada sesuatu! */
    tl.to(q('.hidecap'), { rotation: 2.2, duration: 0.2, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 1.6);
    tl.to(q('.bush'), { scaleX: 1.03, scaleY: 0.97, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 4, transformOrigin: '50% 100%' }, T + 1.7);
    B.pikoMood(tl, q, 'wow', T + 2.3, 0.3);
    B.look(tl, q, 'piko', -7, 2, T + 2.3, 0.35);
    B.look(tl, q, 'bobo', -8, 1, T + 2.6, 0.4);
    B.brows(tl, q, true, 14, T + 2.7);

    /* 3.4 s: naga keluar dari sebalik cendawan */
    tl.fromTo(q('.dinowrap'), { x: -320 }, { x: 0, duration: 1.15, ease: 'power3.out' }, T + 3.4);
    tl.to(q('.dinowrap .dino'), { scaleX: 1.1, scaleY: 0.98, duration: 0.16, ease: 'power2.out' }, T + 4.5);
    tl.to(q('.dinowrap .dino'), { scaleX: 1.05, scaleY: 1.05, duration: 0.5, ease: 'elastic.out(1,0.45)' }, T + 4.66);
    tl.to(q('.dinowrap .dino-head'), { rotation: -6, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 4.9);
    B.look(tl, q, 'bobo', -8, 0, T + 4.4, 0.4);
    B.look(tl, q, 'piko', -8, 0, T + 4.4, 0.35);
    B.pikoMood(tl, q, 'panic', T + 4.2, 0.3);
    B.pikoMood(tl, q, 'wow', T + 5.2, 0.3);
    /* naga melihat sekeliling */
    tl.to(q('.dino-pupil'), { x: 6, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 4.8);
    tl.to(q('.dino-eye'), { scaleY: 0.12, duration: 0.08, ease: 'power2.in' }, T + 5.8);
    tl.to(q('.dino-eye'), { scaleY: 1, duration: 0.12, ease: 'power2.out' }, T + 5.9);
    tl.to(q('.dino-wing.l'), { rotation: -38, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 4.6);
    tl.to(q('.dino-wing.r'), { rotation: 38, duration: 0.24, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, T + 4.6);

    /* 6.0 s: Bobo teruja */
    B.look(tl, q, 'bobo', -8, -2, T + 5.6, 0.4);
    B.say(tl, q, 'bobo', T + 6.0, 3.35);
    tl.to(q('.b-arm.l'), { rotation: 72, duration: 0.35, ease: 'back.out(2)' }, T + 5.9);
    tl.to(q('.b-arm.r'), { rotation: -72, duration: 0.35, ease: 'back.out(2)' }, T + 5.9);
    tl.to(q('.b-arm.l'), { rotation: 42, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 6.4);
    tl.to(q('.b-arm.r'), { rotation: -42, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 6.4);
    tl.to(q('.bobo'), { y: -22, duration: 0.3, ease: 'power2.out' }, T + 6.0);
    tl.to(q('.bobo'), { y: 0, duration: 0.3, ease: 'power2.in' }, T + 6.3);
    tl.to(q('.bobo'), { y: -18, duration: 0.28, ease: 'power2.out' }, T + 7.5);
    tl.to(q('.bobo'), { y: 0, duration: 0.28, ease: 'power2.in' }, T + 7.78);
    tl.to(q('.dinowrap .dino-head'), { rotation: 6, duration: 0.5, ease: 'back.out(2)' }, T + 6.4);
    tl.to(q('.dinowrap .dino-pupil'), { y: -3, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 6.8);
    tl.to(q('.dinowrap .dino-head'), { rotation: 0, duration: 0.4, ease: 'sine.inOut' }, T + 8.0);
    tl.to(q('.b-arm.l'), { rotation: 10, duration: 0.5, ease: 'power2.out' }, T + 9.7);
    tl.to(q('.b-arm.r'), { rotation: -10, duration: 0.5, ease: 'power2.out' }, T + 9.7);
    tl.to(q('.bobo'), { rotation: 2.2, duration: 0.9, ease: 'sine.inOut', yoyo: true, repeat: 1, immediateRender: false }, T + 8.6);

    /* 9.8 s: naga tarik nafas... */
    tl.to(q('.dinowrap .dino-head'), { rotation: -10, duration: 0.75, ease: 'sine.inOut' }, T + 9.8);
    tl.to(q('.dinowrap .dino'), { scaleX: 1.13, scaleY: 0.93, duration: 0.85, ease: 'sine.inOut' }, T + 9.9);
    tl.to(q('.dinowrap .dino-eye'), { scaleX: 0.8, scaleY: 0.72, duration: 0.5, ease: 'sine.inOut' }, T + 10.0);
    /* 11.0 s: ...dan menghembus gelembung sabun! */
    tl.to(q('.dinowrap .dino'), { scaleX: 1.06, scaleY: 1.0, duration: 0.18, ease: 'power2.out' }, T + 11.0);
    tl.to(q('.dinowrap .dino-head'), { rotation: 6, duration: 0.2, ease: 'power2.out' }, T + 11.0);
    tl.to(q('.dinowrap .dino-eye'), { scaleX: 1.12, scaleY: 1.14, duration: 0.2, ease: 'back.out(2)' }, T + 11.0);
    tl.to(q('.dinowrap .dino-mouth'), { scaleY: 1.9, scaleX: 0.86, duration: 0.14, ease: 'power2.out' }, T + 11.0);
    tl.to(q('.dinowrap .dino-mouth'), { scaleY: 1.0, scaleX: 1, duration: 0.4, ease: 'sine.inOut' }, T + 12.3);
    /* gelembung */
    var bx = [-150, 60, 240, -40, 180, 30, 300, -100, 120, 210, -20];
    var by = [-210, -330, -170, -420, -270, -160, -380, -330, -460, -230, -260];
    var bsz = [1.0, 1.35, 0.9, 1.2, 1.5, 0.85, 1.25, 1.1, 0.95, 1.4, 0.8];
    var bbs = q('.bb');
    for (var i = 0; i < 11; i++) {
      tl.fromTo(bbs + ':nth-child(' + (i + 1) + ')', { x: 0, y: 0, scale: 0.15, opacity: 0 },
        { x: bx[i], y: by[i], scale: bsz[i], opacity: 0.95, duration: 2.4, ease: 'power1.out' }, T + 11.0 + i * 0.11);
    }
    tl.to(q('.bb'), { rotation: 20, duration: 1.4, ease: 'sine.inOut', yoyo: true, repeat: 2, immediateRender: false }, T + 11.3);
    tl.to(q('.bb'), { opacity: 0, duration: 0.8, ease: 'power1.in', stagger: 0.08 }, T + 14.55);

    /* Bobo ketawa */
    tl.to(q('.b-mouth'), { scaleY: 1.0, scaleX: 1.15, duration: 0.14, ease: 'back.out(2)' }, T + 10.7);
    tl.to(q('.b-mouth'), { scaleY: 0.82, scaleX: 1.1, duration: 0.16, ease: 'sine.inOut', yoyo: true, repeat: 14 }, T + 10.9);
    tl.to(q('.b-mouth'), { scaleY: 0.35, scaleX: 1, duration: 0.2, ease: 'power2.out' }, T + 13.6);
    tl.to(q('.bobo'), { y: -16, duration: 0.2, ease: 'sine.out', yoyo: true, repeat: 11, immediateRender: false }, T + 10.8);
    tl.to(q('.b-arm.l'), { rotation: 66, duration: 0.3, ease: 'back.out(2)' }, T + 10.8);
    tl.to(q('.b-arm.r'), { rotation: -66, duration: 0.3, ease: 'back.out(2)' }, T + 10.8);
    tl.to(q('.b-arm.l'), { rotation: 30, duration: 0.9, ease: 'power2.out' }, T + 13.6);
    tl.to(q('.b-arm.r'), { rotation: -30, duration: 0.9, ease: 'power2.out' }, T + 13.6);
    tl.to(q('.bobo'), { rotation: 4, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 10.8);
    B.look(tl, q, 'bobo', -8, 0, T + 10.8, 0.35);

    /* naga malu */
    tl.to(q('.dinowrap .dino-eye'), { scaleX: 1, scaleY: 0.9, duration: 0.4, ease: 'sine.inOut' }, T + 12.6);
    tl.to(q('.dino-brow'), { opacity: 1, duration: 0.35, ease: 'power2.out' }, T + 12.8);
    tl.to(q('.dino-brow.l'), { rotation: -22, duration: 0.4, ease: 'back.out(2)' }, T + 12.8);
    tl.to(q('.dino-brow.r'), { rotation: 22, duration: 0.4, ease: 'back.out(2)' }, T + 12.8);
    tl.to(q('.dino-cheek'), { opacity: 0.95, duration: 0.5, ease: 'power2.out' }, T + 12.9);
    tl.to(q('.dino-pupil'), { y: 5, x: -3, duration: 0.4, ease: 'sine.inOut' }, T + 12.9);
    tl.to(q('.dinowrap .dino-head'), { rotation: 9, y: 8, duration: 0.6, ease: 'sine.inOut' }, T + 13.0);
    tl.to(q('.dinowrap .dino'), { scaleX: 1.0, scaleY: 1.0, duration: 0.5, ease: 'sine.inOut' }, T + 13.0);
    tl.to(q('.dinowrap .dino-mouth'), { scaleY: 0.35, duration: 0.3, ease: 'power2.out' }, T + 13.2);
    tl.to(q('.dinowrap .dino-wing.l'), { rotation: 4, duration: 0.5, ease: 'sine.inOut' }, T + 13.0);
    tl.to(q('.dinowrap .dino-wing.r'), { rotation: -4, duration: 0.5, ease: 'sine.inOut' }, T + 13.0);

    /* 13.2 s: Piko */
    B.look(tl, q, 'piko', -6, 2, T + 12.8, 0.4);
    B.pikoMood(tl, q, 'happy', T + 13.0, 0.35);
    tl.to(q('.piko'), { x: -34, duration: 1.2, ease: 'sine.inOut' }, T + 13.0);
    B.say(tl, q, 'piko', T + 13.2, 2.96);
    tl.to(q('.p-arm.l'), { rotation: -44, duration: 0.35, ease: 'back.out(2)' }, T + 13.1);
    tl.to(q('.p-arm.r'), { rotation: 44, duration: 0.35, ease: 'back.out(2)' }, T + 13.1);
    tl.to(q('.p-arm.l'), { rotation: -14, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 13.7);
    tl.to(q('.p-arm.r'), { rotation: 14, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 13.7);
    tl.to(q('.dino-pupil'), { x: 6, y: -2, duration: 0.4, ease: 'sine.inOut' }, T + 13.4);
    tl.to(q('.dinowrap .dino-head'), { rotation: 4, y: 4, duration: 0.6, ease: 'sine.inOut' }, T + 13.8);
    tl.to(q('.dinowrap .dino-head'), { rotation: -3, y: 0, duration: 0.5, ease: 'sine.inOut' }, T + 16.6);
    tl.to(q('.dinowrap .dino'), { scaleX: 1.07, scaleY: 1.03, duration: 0.35, ease: 'back.out(2)' }, T + 16.6);

    /* 16.8 s: naga ceria semula, mengajak mereka ikut */
    tl.to(q('.dino-brow'), { opacity: 0, duration: 0.4 }, T + 16.9);
    tl.to(q('.dino-cheek'), { opacity: 0.35, duration: 0.4 }, T + 16.9);
    tl.to(q('.dino-pupil'), { x: 0, y: 0, duration: 0.35, ease: 'sine.inOut' }, T + 16.9);
    tl.to(q('.dinowrap .dino-wing.l'), { rotation: -34, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 17.2);
    tl.to(q('.dinowrap .dino-wing.r'), { rotation: 34, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 5 }, T + 17.2);
    tl.to(q('.dinowrap'), { x: 160, duration: 1.7, ease: 'sine.inOut' }, T + 18.0);
    tl.to(q('.dinowrap'), { y: -26, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 18.0);
    tl.to(q('.bobo'), { x: 90, duration: 1.6, ease: 'sine.inOut' }, T + 18.1);
    tl.to(q('.bobo'), { y: -14, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 18.1);
    tl.to(q('.piko'), { x: 70, duration: 1.6, ease: 'sine.inOut' }, T + 18.2);
    B.look(tl, q, 'bobo', -8, 0, T + 18.0, 0.35);
    B.pikoMood(tl, q, 'happy', T + 18.2, 0.3);
    tl.to(q('.dino-pupil'), { x: 6, duration: 0.3, ease: 'sine.inOut' }, T + 18.2);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
