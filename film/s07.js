/* Scene 07 — Planet Terbalik (120–140s) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function house(x, w, h, c1, c2, roofC, seed, cols) {
    var r = B.rng(seed), out = '';
    out += '<div class="abs" style="left:' + x + 'px;top:296px;width:' + w + 'px;height:' + (h + 52) + 'px">' +
      '<div class="abs" style="left:0;top:0;width:' + w + 'px;height:' + h + 'px;border-radius:8px 8px 4px 4px;background:linear-gradient(180deg,' + c1 + ' 0%,' + c2 + ' 100%);box-shadow:inset 8px 0 0 rgba(255,255,255,.16),inset -8px 0 0 rgba(0,0,40,.22)"></div>' +
      '<div class="abs" style="left:-10px;top:' + (h - 10) + 'px;width:' + (w + 20) + 'px;height:62px;border-radius:0 0 50% 50% / 0 0 100% 100%;background:linear-gradient(180deg,' + roofC + ' 0%,rgba(0,0,0,.25));' +
        'background-color:' + roofC + ';box-shadow:0 8px 0 rgba(0,0,20,.25)"></div>' +
      '<div class="abs" style="left:' + (w - 26) + 'px;top:' + (h + 30) + 'px;width:22px;height:44px;border-radius:0 0 8px 8px;background:#4a3a6a"></div>';
    var rows = Math.max(2, Math.floor((h - 30) / 62));
    for (var j = 0; j < rows; j++) {
      for (var i = 0; i < cols; i++) {
        var lit = r() > 0.35;
        var ww = (w - 40 - (cols - 1) * 14) / cols;
        out += '<div class="abs" style="left:' + (20 + i * (ww + 14)) + 'px;top:' + (22 + j * 60) + 'px;width:' + ww + 'px;height:40px;border-radius:6px;' +
          'background:' + (lit ? 'linear-gradient(180deg,#ffe9a0,#ffbf4a)' : '#1c2452') + ';box-shadow:inset 0 0 0 4px rgba(20,20,60,.45)' + (lit ? ',0 0 16px rgba(255,210,110,.5)' : '') + '"></div>';
      }
    }
    out += '</div>';
    return out;
  }

  function tree(x, h, c1, c2) {
    return '<div class="abs" style="left:' + x + 'px;top:296px;width:140px;height:' + (h + 120) + 'px">' +
      '<div class="abs" style="left:62px;top:0;width:18px;height:' + h + 'px;border-radius:8px;background:linear-gradient(90deg,#a8784a,#6a4526)"></div>' +
      '<div class="abs" style="left:6px;top:' + (h - 20) + 'px;width:130px;height:112px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#e6ffb8 0%,' + c1 + ' 42%,' + c2 + ' 100%);box-shadow:0 10px 0 rgba(10,50,30,.25)"></div>' +
      '<div class="abs" style="left:54px;top:' + (h + 48) + 'px;width:34px;height:34px;border-radius:50%;background:radial-gradient(circle at 36% 30%,#ffd0e0,#ff5a8a 70%);box-shadow:0 5px 0 rgba(80,10,30,.25)"></div>' +
    '</div>';
  }

  var drops = '', rd = B.rng(707);
  for (var i = 0; i < 22; i++) {
    var sz = 14 + Math.floor(rd() * 26);
    drops += '<div class="drop" style="position:absolute;left:' + Math.floor(60 + rd() * 1760) + 'px;top:' + Math.floor(340 + rd() * 620) + 'px;width:' + sz + 'px;height:' + Math.round(sz * 1.35) + 'px;' +
      'border-radius:50% 50% 50% 50% / 68% 68% 32% 32%;transform:rotate(180deg);background:radial-gradient(circle at 38% 30%,#ffffff 0%,#a6e8ff 34%,#4aa8f0 100%);' +
      'box-shadow:inset -3px -3px 0 rgba(20,80,160,.22),0 0 10px rgba(140,220,255,.55);opacity:' + (0.55 + rd() * 0.4).toFixed(2) + '"></div>';
  }

  var windowsBG = '';
  (function () {
    var r = B.rng(708);
    for (var k = 0; k < 12; k++) {
      var x = 60 + k * 160 + Math.floor(r() * 60);
      var top = 300 + Math.floor(r() * 50);
      windowsBG += '<div class="abs" style="left:' + x + 'px;top:' + top + 'px;width:110px;height:14px;border-radius:7px;background:linear-gradient(90deg,rgba(255,240,180,.65),rgba(255,220,140,0))"></div>';
    }
  })();

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#a6d8ff 0%,#c8ecff 26%,#eaf6ff 52%,#ffe9c8 78%,#ffc9a8 100%)"></div>' +
    '<div class="abs" style="left:120px;top:760px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle at 50% 50%,rgba(255,250,210,.85) 0%,rgba(255,230,160,.35) 42%,rgba(255,220,150,0) 70%)"></div>' +
    '<div class="abs" style="left:200px;top:820px;width:300px;height:300px;border-radius:50%;background:radial-gradient(circle at 40% 36%,#fffbe0 0%,#ffe27a 45%,#ffb347 85%)"></div>' +
    /* awan di bawah (langit terbalik) */
    '<div class="cloud" style="left:760px;top:880px;width:420px;height:84px;transform:scaleY(-1);background:linear-gradient(180deg,#ffffff 0%,#ffe6d6 100%)"></div>' +
    '<div class="cloud" style="left:1380px;top:820px;width:320px;height:70px;transform:scaleY(-1);background:linear-gradient(180deg,#ffffff 0%,#ffe6d6 100%)"></div>' +
    '<div class="cloud" style="left:20px;top:930px;width:360px;height:76px;transform:scaleY(-1);background:linear-gradient(180deg,#ffffff 0%,#ffe6d6 100%)"></div>' +
    /* sungai air terapung di bawah */
    '<div class="abs" style="left:0;top:1010px;width:1920px;height:90px;background:linear-gradient(180deg,rgba(120,200,255,0),rgba(90,170,255,.55) 40%,rgba(60,130,240,.8) 100%)"></div>' +
    '<div class="abs" style="left:0;top:1000px;width:1920px;height:16px;border-radius:8px;background:linear-gradient(90deg,rgba(255,255,255,.2),rgba(255,255,255,.75) 30%,rgba(255,255,255,.35) 60%,rgba(255,255,255,.8) 85%,rgba(255,255,255,.2))"></div>' +
    drops +
    B.bubbles(10, 200, 520, 1500, 420, 709, 12, 30) +
    /* tanah & rumput di siling */
    '<div class="abs" style="left:0;top:0;width:1920px;height:262px;background:linear-gradient(180deg,#3a2a5e 0%,#4a3572 46%,#5c3f6a 100%)"></div>' +
    '<div class="abs grass" style="left:0;top:248px;width:1920px;height:50px;border-radius:0 0 26px 26px;background:linear-gradient(180deg,#2f9a5a 0%,#6fe08a 45%,#b6ffb0 100%);box-shadow:0 12px 0 rgba(10,60,40,.25)"></div>' +
    '<div class="abs" style="left:0;top:40px;width:1920px;height:150px">' + windowsBG + '</div>' +
    /* rumah & pokok tergantung */
    tree(60, 150, '#5fd67a', '#1f8a5a') +
    house(210, 220, 190, '#ffb0c8', '#d85a8a', '#c83a6a', 71, 2) +
    house(470, 250, 230, '#a6d8ff', '#4a7ad8', '#2a4aa8', 72, 3) +
    tree(760, 190, '#ffd27a', '#e08a2a') +
    house(890, 210, 170, '#d6c2ff', '#7a58d8', '#4a2aa8', 73, 2) +
    house(1150, 260, 250, '#ffe9a0', '#f0a83a', '#c86a1a', 74, 3) +
    tree(1440, 160, '#8ff0d8', '#1f9a8a') +
    house(1550, 240, 210, '#ffc2a0', '#e86a4a', '#b83a2a', 75, 2) +
    /* tiang lampu tergantung */
    '<div class="abs" style="left:1690px;top:296px;width:14px;height:150px;border-radius:7px;background:linear-gradient(90deg,#5a5f8a,#2a2e58)"></div>' +
    '<div class="abs" style="left:1664px;top:436px;width:66px;height:36px;border-radius:18px;background:linear-gradient(180deg,#ffe27a,#ffb02e);box-shadow:0 0 36px rgba(255,220,120,.85)"></div>' +
    /* Bobo berjalan di siling (terbalik) */
    '<div class="walkb" style="position:absolute;left:700px;top:304px;width:246px;height:336px;transform-origin:50% 50%">' +
      '<div class="bobo ch" style="left:0;top:0;transform:scale(1.12)">' +
        '<div class="b-pack"></div><div class="b-body"></div><div class="b-pocket"></div>' +
        '<div class="b-strap l"></div><div class="b-strap r"></div><div class="b-hood"></div>' +
        '<div class="b-arm l"><div class="sleeve"></div><div class="paw"></div></div>' +
        '<div class="b-arm r"><div class="sleeve"></div><div class="paw"></div></div>' +
        '<div class="b-head"><div class="b-ear l"></div><div class="b-ear r"></div>' +
          '<div class="b-face"><div class="b-patch l"></div><div class="b-patch r"></div>' +
            '<div class="b-brow l"></div><div class="b-brow r"></div>' +
            '<div class="b-eye l"><div class="b-pupil"></div></div><div class="b-eye r"><div class="b-pupil"></div></div>' +
            '<div class="b-cheek l"></div><div class="b-cheek r"></div><div class="b-nose"></div>' +
            '<div class="b-mouth"><i></i></div></div></div>' +
        '<div class="b-leg l"></div><div class="b-leg r"></div><div class="b-shoe l"></div><div class="b-shoe r"></div>' +
      '</div>' +
    '</div>' +
    /* Piko terapung (terbalik) */
    '<div class="walkp" style="position:absolute;left:1090px;top:452px;width:168px;height:196px;transform-origin:50% 50%">' +
      '<div class="piko ch" style="left:0;top:0;transform:scale(1.05)">' +
        '<div class="p-glow"></div><div class="p-jet"></div><div class="p-antenna"></div><div class="p-bulb"></div>' +
        '<div class="p-arm l"></div><div class="p-arm r"></div>' +
        '<div class="p-body"><div class="p-spec"></div>' +
          '<div class="p-visor"><div class="p-eye l"></div><div class="p-eye r"></div><div class="p-mouth"></div></div>' +
          '<div class="p-lamp l"></div><div class="p-lamp r"></div></div>' +
      '</div>' +
    '</div>' +
  '</div>';

  function anim(tl, q, t0) {
    var T = t0;
    /* kamera miring perlahan seperti dunia terbalik */
    tl.fromTo(q('.cam'), { rotation: -3.2, scale: 1.15, x: 30, y: -20 }, { rotation: 0, scale: 1.0, x: 0, y: 0, duration: 4.6, ease: 'power2.inOut' }, T);
    tl.to(q('.cam'), { rotation: 2.2, scale: 1.065, x: -26, y: 10, duration: 8.4, ease: 'sine.inOut' }, T + 4.6);
    tl.to(q('.cam'), { rotation: 0, scale: 1.03, x: 0, y: 0, duration: 6.8, ease: 'sine.inOut' }, T + 13.0);

    /* tetapan awal transform watak */
    tl.set(q('.walkb'), { rotation: 180 }, T);
    tl.set(q('.walkp'), { rotation: 180 }, T);

    /* titisan air naik ke siling */
    tl.to(q('.drop'), { y: -1200, duration: 24, ease: 'none', stagger: { each: 0.85, from: 'random' } }, T);
    tl.to(q('.bub'), { y: -900, duration: 22, ease: 'none', stagger: { each: 1.3, from: 'random' } }, T);

    /* Bobo berjalan di siling */
    tl.to(q('.walkb'), { x: 360, duration: 7.6, ease: 'sine.inOut' }, T + 0.6);
    tl.to(q('.walkb'), { y: 10, duration: 0.42, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, T + 0.8);
    tl.to(q('.walkb .b-leg.l'), { rotation: 22, duration: 0.38, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 0.8);
    tl.to(q('.walkb .b-leg.r'), { rotation: -22, duration: 0.38, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 0.8);
    tl.to(q('.walkb .b-arm.l'), { rotation: -26, duration: 0.38, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 0.8);
    tl.to(q('.walkb .b-arm.r'), { rotation: 26, duration: 0.38, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 0.8);

    /* Piko terapung */
    tl.to(q('.walkp'), { y: -20, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 4, immediateRender: false }, T + 0.4);
    tl.to(q('.walkp .p-glow'), { scaleX: 1.14, opacity: 0.7, duration: 0.6, ease: 'sine.inOut', yoyo: true, repeat: 13, immediateRender: false }, T + 1.0);

    /* Bobo tergoyang & bertanya (6.0 s) */
    tl.to(q('.walkb'), { rotation: 170, duration: 0.5, ease: 'sine.inOut' }, T + 5.2);
    tl.to(q('.walkb'), { rotation: 191, duration: 0.55, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 5.75);
    tl.to(q('.walkb'), { rotation: 180, duration: 0.5, ease: 'sine.inOut' }, T + 8.55);
    B.brows(tl, q, true, 16, T + 5.6);
    B.say(tl, q, 'bobo', T + 6.0, 2.2);
    B.look(tl, q, 'bobo', 4, -3, T + 6.0, 0.3);
    tl.to(q('.walkb .b-arm.l'), { rotation: 88, duration: 0.35, ease: 'back.out(2)' }, T + 6.0);
    tl.to(q('.walkb .b-arm.r'), { rotation: -88, duration: 0.35, ease: 'back.out(2)' }, T + 6.0);
    tl.to(q('.walkb .b-arm.l'), { rotation: 10, duration: 0.5, ease: 'power2.out' }, T + 8.6);
    tl.to(q('.walkb .b-arm.r'), { rotation: -10, duration: 0.5, ease: 'power2.out' }, T + 8.6);
    B.blink(tl, q, 'bobo', T + 10.2);

    /* Piko berputar tegak untuk menjawab (13.2 s) */
    tl.to(q('.walkp'), { rotation: 360, duration: 1.1, ease: 'power2.inOut' }, T + 12.0);
    B.pikoMood(tl, q, 'normal', T + 12.4, 0.3);
    B.look(tl, q, 'piko', -5, 2, T + 12.8, 0.3);
    B.say(tl, q, 'piko', T + 13.2, 2.24);
    tl.to(q('.walkp .p-arm.l'), { rotation: -60, duration: 0.3, ease: 'back.out(2)' }, T + 13.2);
    tl.to(q('.walkp .p-arm.r'), { rotation: 60, duration: 0.3, ease: 'back.out(2)' }, T + 13.2);
    tl.to(q('.walkp .p-arm.l'), { rotation: 0, duration: 0.45, ease: 'power2.out' }, T + 15.9);
    tl.to(q('.walkp .p-arm.r'), { rotation: 0, duration: 0.45, ease: 'power2.out' }, T + 15.9);
    tl.to(q('.walkp'), { y: 0, duration: 1.2, ease: 'sine.inOut', yoyo: true, repeat: 3, immediateRender: false }, T + 13.6);
    B.brows(tl, q, true, 10, T + 15.2);
    B.look(tl, q, 'bobo', -7, 4, T + 13.6, 0.4);
    B.blink(tl, q, 'bobo', T + 16.8);

    /* Bobo cuba tegak semula (komedi) */
    tl.to(q('.walkb'), { rotation: 195, duration: 0.7, ease: 'back.out(2)' }, T + 16.6);
    tl.to(q('.walkb'), { rotation: 190, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 17.5);
    B.pikoMood(tl, q, 'happy', T + 17.4, 0.3);
    tl.to(q('.walkp'), { x: 40, y: -30, duration: 0.8, ease: 'sine.inOut' }, T + 18.6);
    B.look(tl, q, 'piko', -6, 0, T + 17.8, 0.4);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
