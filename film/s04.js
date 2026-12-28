/* Babak 04 — Hologram Peta (01:30–02:00) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  var pts = [[66, 196], [128, 178], [190, 160], [250, 142], [304, 126], [262, 96], [214, 112]];
  var mapDots = '';
  for (var i = 0; i < pts.length; i++) {
    mapDots += '<div class="abs mdot' + i + '" style="left:' + pts[i][0] + 'px;top:' + pts[i][1] + 'px;width:10px;height:10px;border-radius:50%;background:#7dffd8;box-shadow:0 0 10px #7dffd8;"></div>';
  }

  var holoInner =
    '<div class="abs hlabel" style="left:20px;top:16px;width:168px;height:34px;border-radius:10px;font-size:19px;color:#9fe8ff;background:rgba(30,90,160,.55);border:2px solid rgba(120,230,255,.5);">PETA ISYARAT</div>' +
    '<div class="abs" style="left:26px;top:60px;width:368px;height:206px;border-radius:14px;background:linear-gradient(180deg,rgba(30,80,130,.55),rgba(10,40,90,.6));box-shadow:inset 0 0 0 2px rgba(120,230,255,.35);">' +
      '<div class="abs" style="left:10px;top:122px;width:330px;height:8px;border-radius:4px;background:rgba(120,230,255,.32);transform:rotate(-10deg);"></div>' +
      '<div class="abs" style="left:40px;top:156px;width:270px;height:8px;border-radius:4px;background:rgba(120,230,255,.22);transform:rotate(-10deg);"></div>' +
      mapDots +
      '<div class="abs hdot" style="left:326px;top:94px;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle,#ffffff,#ffcf4a 55%,#ff8a3a);box-shadow:0 0 0 10px rgba(255,207,74,.25),0 0 24px #ffcf4a;"></div>' +
      '<div class="abs hring" style="left:309px;top:77px;width:60px;height:60px;border-radius:50%;border:3px solid rgba(255,207,74,.85);"></div>' +
      '<div class="abs" style="left:196px;top:10px;width:128px;height:30px;border-radius:8px;font-size:17px;font-weight:800;color:#ffe9a8;background:rgba(10,30,60,.8);display:flex;align-items:center;justify-content:center;">BENGKEL TOK</div>' +
    '</div>' +
    '<div class="abs" style="left:28px;top:272px;width:360px;height:8px;border-radius:4px;background:linear-gradient(90deg,#35d6ff,rgba(53,214,255,.15));"></div>' +
    '<div class="abs" style="left:28px;top:282px;font-size:15px;font-weight:600;color:#8fe8ff;letter-spacing:1px;">ISYARAT LOKASI: 98%</div>';

  function rider(cls, x, top) {
    return '<div class="rider ' + cls + '" style="left:' + x + 'px;top:' + top + 'px;">' +
      B.bike('left:0;top:160px;') + B.kid(cls, 'left:38px;top:58px;transform:scale(.72);') + '</div>';
  }

  var wTrees = '';
  var tx = [40, 360, 700, 1050, 1420, 1800, 2160, 2520];
  for (var t = 0; t < tx.length; t++) {
    wTrees += B.tree(tx[t], 500 + (t % 3) * 30, 0.85 + (t % 2) * 0.16, t % 2 === 1);
  }

  var html =
  '<div class="cam">' +
    '<div class="shot sA">' +
      B.sky('morning') +
      '<div class="abs" style="left:0;top:720px;width:1920px;height:360px;background:linear-gradient(180deg,#8fd05a 0%,#5aa83e 45%,#3f8a32 100%);box-shadow:inset 0 14px 0 rgba(255,255,240,.22);"></div>' +
      '<div class="abs" style="left:700px;top:860px;width:700px;height:120px;border-radius:50%;background:radial-gradient(ellipse,rgba(120,220,255,.35),rgba(120,220,255,0) 70%);"></div>' +
      B.tree(1540, 420, 1.1, true) + B.tree(60, 430, 1.05, false) + B.coconut(1700, 330, 0.8, true) +
      '<div class="bush" style="left:300px;top:760px;transform:scale(0.9);"></div>' +
      '<div class="bush" style="left:1420px;top:770px;transform:scale(1.0);"></div>' +
      /* KIKO & projektor */
      '<div class="abs hbeam" style="left:950px;top:392px;width:180px;height:250px;transform:rotate(-14deg);background:linear-gradient(180deg,rgba(110,230,255,.4),rgba(110,230,255,0));border-radius:50%;"></div>' +
      '<div class="kikoWrap" style="position:absolute;left:874px;top:566px;width:156px;height:150px;transform:scale(0.9);">' + B.kiko('left:0;top:0;') + '</div>' +
      '<div class="kikoShadow" style="position:absolute;left:900px;top:700px;width:120px;height:24px;border-radius:50%;background:radial-gradient(ellipse,rgba(10,30,40,.4),rgba(10,30,40,0) 70%);"></div>' +
      B.holoPanel('hMain', 'left:720px;top:118px;transform:scale(1.15);transform-origin:50% 100%;', holoInner) +
      /* kanak-kanak */
      '<div class="pSara" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('sara', 'left:120px;top:660px;transform:scale(.95);') + '</div>' +
      '<div class="pAmir" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('amir', 'left:380px;top:684px;transform:scale(.95);') + '</div>' +
      '<div class="pDan" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('danial', 'left:1440px;top:664px;transform:scale(.95);') + '</div>' +
    '</div>' +
    '<div class="shot sB">' +
      '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,#4fa4ee 0%,#8fd0f8 38%,#d8f0fb 58%,#ffe9c2 80%,#ffd89c 100%);"></div>' +
      '<div class="abs" style="left:1420px;top:80px;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#fffbe0,#ffe680 52%,#ffb23c 100%);box-shadow:0 0 0 34px rgba(255,228,140,.2),0 0 100px 52px rgba(255,214,110,.3);"></div>' +
      '<div class="cloud" style="left:180px;top:120px;width:290px;"></div><div class="cloud" style="left:860px;top:96px;width:210px;height:50px;"></div><div class="cloud" style="left:1160px;top:220px;width:240px;height:52px;"></div>' +
      '<div class="abs" style="left:-160px;top:430px;width:1400px;height:400px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#93d5ae 0%,#5fae8a 60%,#448e76 100%);"></div>' +
      '<div class="abs" style="left:760px;top:390px;width:1500px;height:460px;border-radius:50% 50% 0 0 / 100% 100% 0 0;background:linear-gradient(180deg,#7cc6a4 0%,#4f9e84 58%,#357a68 100%);"></div>' +
      '<div class="world wB" style="width:3000px;height:1080px;">' +
        '<div class="paddy" style="left:-100px;top:660px;width:3200px;height:210px;border-radius:0;"></div>' +
        B.coconut(520, 320, 0.85, false) + B.coconut(1720, 300, 0.9, true) + B.coconut(2380, 320, 0.84, false) +
        wTrees +
        '<div class="abs" style="left:-100px;top:826px;width:3200px;height:150px;background:linear-gradient(180deg,#dcc298 0%,#c0a276 60%,#a08258 100%);box-shadow:inset 0 12px 0 rgba(255,250,235,.3);"></div>' +
        '<div class="abs" style="left:-100px;top:862px;width:3200px;height:12px;background:repeating-linear-gradient(90deg,rgba(255,255,255,.6) 0 90px,rgba(255,255,255,0) 90px 180px);"></div>' +
        '<div class="abs" style="left:-100px;top:972px;width:3200px;height:140px;background:linear-gradient(180deg,#6fbb4a 0%,#3f8a30 100%);"></div>' +
        '<div class="signpost" style="position:absolute;left:1460px;top:560px;width:330px;height:96px;">' +
          '<div class="abs" style="left:150px;top:80px;width:20px;height:140px;border-radius:8px;background:linear-gradient(90deg,#a87848,#6a4624);"></div>' +
          '<div class="abs hlabel" style="left:0;top:0;width:330px;height:88px;border-radius:14px;background:linear-gradient(180deg,#2f6f8f,#1f4a66);border:6px solid #f3d27a;font-size:30px;color:#ffe9a8;box-shadow:0 8px 0 rgba(20,10,0,.3);">BENGKEL →</div>' +
        '</div>' +
        rider('sara', 560, 590) + rider('amir', 900, 586) + rider('danial', 1240, 582) +
      '</div>' +
    '</div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;
    tl.set(q('.sB'), { autoAlpha: 0 }, T);
    tl.to(q('.cam'), { scale: 1.03, duration: 9.2, ease: 'sine.out' }, T);
    tl.to(q('.sA .sky .c1'), { x: 60, duration: 9.2, ease: 'none' }, T);
    tl.to(q('.sA .sky .c3'), { x: -50, duration: 9.2, ease: 'none' }, T);

    /* hologram menyala 90.5–92 */
    tl.set(q('.hMain'), { autoAlpha: 0, scale: 1.15 }, T);
    tl.to(q('.hMain'), { autoAlpha: 1, duration: 0.25 }, T + 0.5);
    tl.fromTo(q('.hMain'), { scaleY: 0.12, scaleX: 0.7 }, { scaleY: 1, scaleX: 1, duration: 0.7, ease: 'back.out(1.6)' }, T + 0.5);
    tl.to(q('.hMain'), { opacity: 0.82, duration: 0.1, yoyo: true, repeat: 5, ease: 'none' }, T + 1.2);
    tl.fromTo(q('.hMain .hdot'), { scale: 0.4 }, { scale: 1.25, duration: 0.5, ease: 'back.out(3)' }, T + 1.1);
    tl.fromTo(q('.hMain .hring'), { scale: 0.3, opacity: 0.9 }, { scale: 2.3, opacity: 0, duration: 1.5, ease: 'power1.out', repeat: 5 }, T + 1.2);
    tl.fromTo(q('.hMain .mdot'), { opacity: 0.2 }, { opacity: 1, duration: 0.25, stagger: 0.09, ease: 'sine.out' }, T + 1.0);
    B.kikoMood(tl, q, 'scan', T + 0.4);
    tl.to(q('.hbeam'), { opacity: 0.7, duration: 0.12, yoyo: true, repeat: 9, ease: 'none' }, T + 0.6);
    tl.to(q('.kikoWrap'), { y: -10, duration: 1.0, ease: 'sine.inOut', yoyo: true, repeat: 8, immediateRender: false }, T);

    B.look(tl, q, '.pSara .sara', 6, -5, T + 0.4);
    B.look(tl, q, '.pAmir .amir', 6, -5, T + 0.4);
    B.look(tl, q, '.pDan .danial', -6, -5, T + 0.4);
    tl.to(q('.pAmir .amir .k-head'), { rotation: 8, duration: 0.5 }, T + 0.6);
    tl.to(q('.pDan .danial .k-head'), { rotation: -8, duration: 0.5 }, T + 0.6);
    tl.to(q('.pSara .sara .k-head'), { rotation: 7, duration: 0.5 }, T + 0.6);
    B.brows(tl, q, '.pDan .danial', true, T + 1.6, 10);
    tl.to(q('.pDan .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.22, ease: 'back.out(2)' }, T + 1.8);
    tl.to(q('.pDan .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 3.6);

    /* k04a Sara 96.0 */
    tl.to(q('.pSara .sara .k-head'), { rotation: 6, duration: 0.35, ease: 'back.out(2)' }, T + 5.8);
    B.say(tl, q, '.pSara .sara .k-mouth', T + 6.0, 3.5);
    tl.to(q('.pSara .sara .k-arm.r'), { rotation: -116, duration: 0.4, ease: 'back.out(2)' }, T + 6.0);
    tl.to(q('.pSara .sara .k-arm.r'), { rotation: -132, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 6.7);
    tl.to(q('.pAmir .amir .k-head'), { rotation: 10, duration: 0.4 }, T + 6.3);
    B.look(tl, q, '.pAmir .amir', 8, -6, T + 6.2);
    B.look(tl, q, '.pDan .danial', -8, -6, T + 6.2);
    tl.to(q('.hMain .hring'), { scale: 1.0, opacity: 0.8, duration: 0.4, ease: 'back.out(2)', yoyo: true, repeat: 3 }, T + 6.2);
    tl.to(q('.pSara .sara .k-arm.r'), { rotation: 0, duration: 0.4, ease: 'sine.inOut' }, T + 9.9);
    tl.to(q('.pSara .sara .k-head'), { rotation: 0, duration: 0.35 }, T + 10.3);

    /* k04b Amir 100.8 */
    tl.to(q('.pAmir'), { y: -18, duration: 0.2, ease: 'power2.out' }, T + 10.6);
    tl.to(q('.pAmir'), { y: 0, duration: 0.3, ease: 'bounce.out' }, T + 10.8);
    tl.to(q('.pAmir .amir .k-arm.l, .pAmir .amir .k-arm.r'), { rotation: -128, duration: 0.35, ease: 'back.out(2)' }, T + 10.65);
    tl.to(q('.pAmir .amir .k-head'), { rotation: -6, duration: 0.3, ease: 'back.out(2)' }, T + 10.65);
    B.say(tl, q, '.pAmir .amir .k-mouth', T + 10.8, 2.25);
    B.brows(tl, q, '.pAmir .amir', true, T + 10.6, 11);
    B.look(tl, q, '.pSara .sara', 4, -2, T + 10.9);
    B.look(tl, q, '.pDan .danial', -4, -2, T + 11.0);
    tl.to(q('.pAmir .amir .k-arm.l, .pAmir .amir .k-arm.r'), { rotation: 0, duration: 0.4, ease: 'sine.inOut' }, T + 13.1);
    tl.to(q('.pAmir .amir .k-head'), { rotation: 8, duration: 0.4 }, T + 13.4);
    B.brows(tl, q, '.pAmir .amir', false, T + 13.5);

    /* k04c Danial 104.0 */
    tl.to(q('.pDan .danial .k-torso'), { rotation: 8, x: -14, duration: 0.4, ease: 'sine.inOut' }, T + 13.7);
    tl.to(q('.pDan .danial .k-head'), { rotation: 10, duration: 0.4, ease: 'back.out(2)' }, T + 13.7);
    B.say(tl, q, '.pDan .danial .k-mouth', T + 14.0, 4.4);
    B.sad(tl, q, '.pDan .danial', true, T + 14.3);
    tl.to(q('.pDan .danial .k-arm.l, .pDan .danial .k-arm.r'), { rotation: 30, duration: 0.45, ease: 'back.out(2)' }, T + 14.0);
    tl.to(q('.pDan .danial .k-arm.l'), { rotation: 58, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 15.1);
    tl.to(q('.pDan .danial .k-arm.r'), { rotation: 58, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 15.1);
    B.look(tl, q, '.pSara .sara', -3, -3, T + 14.4);
    B.look(tl, q, '.pAmir .amir', 8, -4, T + 14.6);
    tl.to(q('.pSara .sara .k-head'), { rotation: -4, duration: 0.4 }, T + 14.8);
    tl.to(q('.pAmir .amir .k-head'), { rotation: 0, duration: 0.4 }, T + 14.8);
    tl.to(q('.pDan .danial .k-arm.l, .pDan .danial .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 18.7);
    B.sad(tl, q, '.pDan .danial', false, T + 19.0);
    tl.to(q('.pDan .danial .k-head'), { rotation: 0, duration: 0.4 }, T + 19.0);
    tl.to(q('.pDan .danial .k-torso'), { rotation: 0, x: 0, duration: 0.4 }, T + 19.0);

    /* holo tutup 109.3 */
    tl.to(q('.hMain'), { autoAlpha: 0, scaleY: 0.2, duration: 0.35, ease: 'power2.in' }, T + 19.3);
    tl.to(q('.hbeam'), { opacity: 0, duration: 0.35 }, T + 19.3);
    B.kikoMood(tl, q, 'normal', T + 19.8);

    /* ---- Shot B: berbasikal ke bengkel 110–120 ---- */
    tl.to(q('.sA'), { autoAlpha: 0, duration: 0.45, ease: 'power1.inOut' }, T + 19.6);
    tl.set(q('.sB'), { autoAlpha: 1 }, T + 20.05);
    tl.fromTo(q('.sB'), { opacity: 0 }, { opacity: 1, duration: 0.45 }, T + 20.0);
    tl.fromTo(q('.sB .wB'), { x: 0 }, { x: -760, duration: 9.5, ease: 'none' }, T + 20.0);
    tl.to(q('.sB .rider'), { x: 420, duration: 9.5, ease: 'none' }, T + 20.0);
    tl.to(q('.sB .bk-wheel'), { rotation: 760, duration: 9.5, ease: 'none' }, T + 20.0);
    tl.to(q('.sB .rider'), { y: -7, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 30, immediateRender: false }, T + 20.0);
    tl.to(q('.sB .rider .k-leg.l'), { rotation: 26, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 32, immediateRender: false }, T + 20.0);
    tl.to(q('.sB .rider .k-leg.r'), { rotation: -22, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 32, immediateRender: false }, T + 20.0);
    /* kanak-kanak bercakap sesama sendiri semasa berbasikal */
    tl.to(q('.sB .danial .k-head'), { rotation: -8, duration: 0.35, ease: 'back.out(2)' }, T + 21.6);
    B.say(tl, q, '.sB .danial .k-mouth', T + 21.8, 1.8);
    tl.to(q('.sB .danial .k-head'), { rotation: 0, duration: 0.35 }, T + 24.0);
    tl.to(q('.sB .sara .k-head'), { rotation: -8, duration: 0.35, ease: 'back.out(2)' }, T + 25.4);
    B.say(tl, q, '.sB .sara .k-mouth', T + 25.6, 1.7);
    tl.to(q('.sB .sara .k-head'), { rotation: 0, duration: 0.35 }, T + 27.6);
    tl.to(q('.sB .amir .k-arm.r'), { rotation: -86, duration: 0.3, ease: 'back.out(2)' }, T + 27.8);
    tl.to(q('.sB .amir .k-arm.r'), { rotation: 0, duration: 0.3 }, T + 28.5);
    tl.to(q('.sB .sBsign, .sB .signpost'), { scaleX: 1.06, duration: 0.2, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T + 25.0);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
