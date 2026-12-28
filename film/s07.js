/* Babak 07 — Kiraan Masa (03:00–03:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  function sparkSet(prefix, cx, cy, pts) {
    var s = '';
    for (var i = 0; i < pts.length; i++) {
      s += '<div class="spark cyan ' + prefix + i + '" style="left:' + (cx + pts[i][0]) + 'px;top:' + (cy + pts[i][1]) + 'px;width:18px;height:18px;opacity:0;"></div>';
    }
    return s;
  }
  var spA = [[-60, -50], [30, -76], [78, -10], [-84, 26], [10, 60]];
  var spD = [[-40, -30], [50, -56], [-70, 20]];

  function cdScreen(pos) {
    return '<div class="cdWrap" style="position:absolute;left:0;top:0;width:1920px;height:1080px;' + pos + '">' +
      '<div class="holo cdBox" style="left:660px;top:96px;width:600px;height:250px;transform:scale(1);border-radius:26px;">' +
        '<div class="holo-in" style="display:flex;flex-direction:column;align-items:center;justify-content:center;">' +
          '<div class="abs hlabel" style="left:0;top:14px;width:100%;height:34px;font-size:22px;color:#ffb0a0;letter-spacing:4px;text-shadow:0 0 14px rgba(255,110,90,.8);">MASA BERBAKI</div>' +
          '<div class="abs" style="left:0;top:56px;width:100%;height:140px;display:flex;align-items:center;justify-content:center;">' +
            '<span class="cdA" style="font-size:124px;font-weight:800;letter-spacing:8px;color:#ffe9a8;text-shadow:0 0 28px rgba(255,160,90,.85),0 5px 0 rgba(0,0,0,.4);">06:30</span>' +
            '<span class="cdB" style="position:absolute;left:0;top:0;width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:124px;font-weight:800;letter-spacing:8px;color:#ffe9a8;text-shadow:0 0 28px rgba(255,160,90,.85),0 5px 0 rgba(0,0,0,.4);opacity:0;">06:29</span>' +
          '</div>' +
          '<div class="abs" style="left:70px;top:208px;width:460px;height:10px;border-radius:5px;background:linear-gradient(90deg,#ffd86a 0%,#ff8a4a 62%,rgba(255,255,255,.15) 62%);box-shadow:0 0 14px rgba(255,150,80,.6);"></div>' +
        '</div>' +
      '</div>' +
    '</div>';
  }

  var html =
  '<div class="cam">' +
    /* ---------- Shot A: mesin & Tok 180–190.6 ---------- */
    '<div class="shot sA">' +
      '<div class="world wA" style="left:0;top:0;width:1920px;height:1080px;">' +
        B.labSet() +
        '<div class="abs" style="left:500px;top:120px;width:700px;height:860px;">' + B.machine('left:40px;top:60px;transform:scale(1.02);') + '</div>' +
        '<div class="abs" style="left:660px;top:900px;width:420px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.45),rgba(0,0,0,0) 70%);"></div>' +
        '<div class="redGlow" style="position:absolute;left:500px;top:180px;width:700px;height:760px;border-radius:50%;background:radial-gradient(ellipse at 50% 40%,rgba(255,80,70,.22) 0%,rgba(255,80,70,0) 66%);opacity:0.4;"></div>' +
        B.kid('rahim', 'left:1180px;top:444px;transform:scale(1.02);') +
        '<div class="abs" style="left:1200px;top:800px;width:220px;height:32px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.35),rgba(0,0,0,0) 70%);"></div>' +
        sparkSet('spk', 900, 520, spA) +
        '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,6,14,.45),rgba(4,6,14,0) 30%,rgba(4,6,14,0) 70%,rgba(4,6,14,.5));"></div>' +
      '</div>' +
    '</div>' +
    /* ---------- Shot B: Sara 190.6–195.3 ---------- */
    '<div class="shot sB">' +
      B.labSet() +
      '<div class="abs" style="left:1180px;top:150px;width:560px;height:700px;">' + B.machine('left:20px;top:40px;transform:scale(0.86);') + '</div>' +
      B.kid('rahim', 'left:60px;top:470px;transform:scale(1.0);') +
      B.kid('sara', 'left:640px;top:500px;transform:scale(1.28);') +
      '<div class="abs" style="left:600px;top:900px;width:300px;height:44px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.4),rgba(0,0,0,0) 70%);"></div>' +
      '<div class="kikoWrap" style="position:absolute;left:300px;top:250px;width:156px;height:150px;transform:scale(0.86);">' + B.kiko('left:0;top:0;') + '</div>' +
    '</div>' +
    /* ---------- Shot C: KIKO & kiraan masa 195.3–200.6 ---------- */
    '<div class="shot sC">' +
      B.labSet() +
      '<div class="abs" style="left:1080px;top:230px;width:600px;height:700px;">' + B.machine('left:40px;top:80px;transform:scale(0.9);') + '</div>' +
      cdScreen('') +
      '<div class="kikoWrap" style="position:absolute;left:340px;top:470px;width:156px;height:150px;transform:scale(1.3);">' + B.kiko('left:0;top:0;') + '</div>' +
      '<div class="abs" style="left:250px;top:430px;width:340px;height:340px;border-radius:50%;background:radial-gradient(circle,rgba(90,225,255,.28) 0%,rgba(90,225,255,0) 68%);"></div>' +
    '</div>' +
    /* ---------- Shot D: seluruh pasukan & kiraan masa 200.6–210 ---------- */
    '<div class="shot sD">' +
      B.labSet() +
      '<div class="abs" style="left:1150px;top:190px;width:620px;height:760px;">' + B.machine('left:40px;top:50px;transform:scale(0.95);') + '</div>' +
      cdScreen('') +
      B.kid('rahim', 'left:70px;top:470px;transform:scale(1.0);') +
      B.kid('sara', 'left:340px;top:630px;transform:scale(.88);') +
      B.kid('amir', 'left:540px;top:650px;transform:scale(.9);') +
      B.kid('danial', 'left:740px;top:632px;transform:scale(.9);') +
      '<div class="kikoWrap" style="position:absolute;left:560px;top:280px;width:156px;height:150px;transform:scale(0.82);">' + B.kiko('left:0;top:0;') + '</div>' +
      sparkSet('spd', 1400, 520, spD) +
    '</div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;
    tl.set(q('.sB'), { autoAlpha: 0 }, T);
    tl.set(q('.sC'), { autoAlpha: 0 }, T);
    tl.set(q('.sD'), { autoAlpha: 0 }, T);

    /* ===== Shot A ===== */
    tl.fromTo(q('.wA .machine'), { scale: 1.06, y: 0 }, { scale: 1.0, y: -10, duration: 10.4, ease: 'sine.inOut' }, T);
    tl.to(q('.wA .m-socket-glow'), { opacity: 0.35, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 21, immediateRender: false }, T);
    tl.to(q('.wA .redGlow'), { opacity: 0.9, duration: 0.45, ease: 'sine.inOut', yoyo: true, repeat: 21, immediateRender: false }, T);
    tl.to(q('.wA .m-warn.l, .wA .m-warn.r'), { opacity: 0.25, duration: 0.3, ease: 'none', yoyo: true, repeat: 30, immediateRender: false }, T);
    tl.to(q('.wA .m-needle'), { rotation: -34, duration: 0.6, ease: 'back.out(2)' }, T + 1.0);
    tl.to(q('.wA .m-needle'), { rotation: 40, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 12 }, T + 2.2);
    tl.to(q('.wA .m-ring.r1'), { rotation: 120, duration: 10.4, ease: 'none' }, T);
    tl.to(q('.wA .m-ring.r2'), { rotation: -160, duration: 10.4, ease: 'none' }, T);
    /* percikan 183.6, 185.0, 189.0 */
    var sk = [3.6, 5.0, 9.0, 10.1];
    for (var s = 0; s < sk.length; s++) {
      for (var k = 0; k < spA.length; k++) {
        if ((k + s) % 2 === 0) {
          tl.fromTo(q('.wA .spk' + k), { opacity: 0, x: 0, y: 0, scale: 1 }, { opacity: 1, duration: 0.05 }, T + sk[s]);
          tl.to(q('.wA .spk' + k), { x: spA[k][0] * 1.8, y: spA[k][1] * 1.8, opacity: 0, scale: 0.3, duration: 0.55, ease: 'power2.out' }, T + sk[s] + 0.05);
        }
      }
      tl.to(q('.wA .machine'), { x: -5, duration: 0.06, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T + sk[s]);
    }
    /* Tok melihat mesin, kemudian kanak-kanak */
    B.look(tl, q, '.wA .rahim', -7, -3, T + 0.3);
    tl.to(q('.wA .rahim .k-head'), { rotation: -8, duration: 0.5, ease: 'sine.inOut' }, T + 0.3);
    tl.to(q('.wA .rahim .k-arm.l, .wA .rahim .k-arm.r'), { rotation: -26, duration: 0.5, ease: 'back.out(2)' }, T + 1.2);
    tl.to(q('.wA .rahim .k-head'), { rotation: -2, duration: 0.5, ease: 'sine.inOut' }, T + 5.6);

    /* k07a Tok 186.8–190.4 */
    var t7a = T + 6.8;
    tl.to(q('.wA .rahim .k-head'), { rotation: 6, duration: 0.35, ease: 'sine.inOut' }, t7a - 0.35);
    B.brows(tl, q, '.wA .rahim', false, t7a - 0.2);
    B.say(tl, q, '.wA .rahim .k-mouth', t7a, 3.5);
    tl.to(q('.wA .rahim .k-arm.r'), { rotation: -104, duration: 0.4, ease: 'back.out(2)' }, t7a + 0.1);
    tl.to(q('.wA .rahim .k-arm.r'), { rotation: -88, duration: 0.32, ease: 'sine.inOut', yoyo: true, repeat: 4 }, t7a + 0.9);
    tl.to(q('.wA .rahim .k-head'), { rotation: 10, y: 8, duration: 0.5, ease: 'sine.inOut' }, t7a + 2.2);
    tl.to(q('.wA .rahim .k-arm.r'), { rotation: 0, duration: 0.4 }, t7a + 3.3);

    /* ===== Shot B: Sara 190.6–195.3 ===== */
    tl.to(q('.sA'), { autoAlpha: 0, duration: 0.35, ease: 'power1.inOut' }, T + 10.25);
    tl.set(q('.sB'), { autoAlpha: 1 }, T + 10.55);
    tl.fromTo(q('.sB'), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1.0, duration: 0.5, ease: 'power2.out' }, T + 10.55);
    tl.fromTo(q('.sB'), { x: 0 }, { x: -40, duration: 4.6, ease: 'sine.inOut' }, T + 10.6);
    tl.to(q('.sB .m-socket-glow'), { opacity: 0.35, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 10, immediateRender: false }, T + 10.6);
    B.kikoMood(tl, q, 'alert', T + 10.6);
    B.say(tl, q, '.sB .sara .k-mouth', T + 11.6, 3.6);
    tl.to(q('.sB .sara .k-head'), { rotation: -7, duration: 0.4, ease: 'back.out(2)' }, T + 11.4);
    B.look(tl, q, '.sB .sara', -7, -2, T + 11.4);
    B.brows(tl, q, '.sB .sara', true, T + 11.4, 10);
    tl.to(q('.sB .sara .k-arm.r'), { rotation: -130, duration: 0.4, ease: 'back.out(2)' }, T + 11.5);
    tl.to(q('.sB .sara .k-arm.r'), { rotation: -146, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 12.2);
    tl.to(q('.sB .rahim .k-head'), { rotation: 8, duration: 0.4 }, T + 11.7);
    B.look(tl, q, '.sB .rahim', 6, 2, T + 11.7);
    tl.to(q('.sB .sara .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 15.0);
    tl.to(q('.sB .sara .k-head'), { rotation: 0, duration: 0.35 }, T + 15.2);

    /* ===== Shot C: KIKO & kiraan 195.3–200.6 ===== */
    tl.to(q('.sB'), { autoAlpha: 0, duration: 0.3, ease: 'power1.inOut' }, T + 15.1);
    tl.set(q('.sC'), { autoAlpha: 1 }, T + 15.35);
    tl.fromTo(q('.sC'), { opacity: 0, scale: 1.06 }, { opacity: 1, scale: 1.0, duration: 0.45, ease: 'power2.out' }, T + 15.35);
    tl.set(q('.sC .cdWrap'), { autoAlpha: 0, scale: 0.6, y: 20 }, T + 15.35);
    tl.to(q('.sC .cdWrap'), { autoAlpha: 1, scale: 1, y: 0, duration: 0.55, ease: 'back.out(1.6)' }, T + 15.6);
    tl.to(q('.sC .cdWrap'), { scale: 1.03, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 16.3);
    tl.to(q('.sC .cdBox'), { boxShadow: '0 0 0 4px rgba(255,120,90,.75), 0 0 44px rgba(255,120,90,.6)', duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 9, immediateRender: false }, T + 16.2);
    B.kikoMood(tl, q, 'alert', T + 15.4);
    B.say(tl, q, '.sC .kiko .kk-mouth', T + 16.0, 4.0);
    tl.to(q('.sC .kiko .kk-mouth'), { scaleY: 2.2, duration: 0.1 }, T + 16.0);
    tl.to(q('.sC .kikoWrap'), { x: -24, duration: 0.6, ease: 'sine.inOut' }, T + 16.0);
    tl.to(q('.sC .kikoWrap'), { x: 24, duration: 0.6, ease: 'sine.inOut' }, T + 17.2);
    tl.to(q('.sC .kikoWrap'), { x: 0, duration: 0.6, ease: 'sine.inOut' }, T + 18.4);
    tl.to(q('.sC .kiko .kk-eye'), { scaleY: 1.2, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 16.4);
    tl.to(q('.sC .kiko .kk-mouth'), { scaleY: 1, duration: 0.2 }, T + 20.0);
    tl.to(q('.sC .m-socket-glow'), { opacity: 0.3, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 12, immediateRender: false }, T + 15.4);

    /* ===== Shot D: seluruh pasukan 200.6–210 ===== */
    tl.to(q('.sC'), { autoAlpha: 0, duration: 0.3, ease: 'power1.inOut' }, T + 20.3);
    tl.set(q('.sD'), { autoAlpha: 1 }, T + 20.6);
    tl.fromTo(q('.sD'), { opacity: 0, scale: 1.05 }, { opacity: 1, scale: 1.0, duration: 0.5, ease: 'power2.out' }, T + 20.6);
    tl.fromTo(q('.sD .cdWrap'), { autoAlpha: 0, y: -40, scale: 0.8 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, T + 20.7);
    tl.set(q('.sD .cdB'), { opacity: 0 }, T + 20.6);
    tl.to(q('.sD .cdA'), { opacity: 0, duration: 0.08 }, T + 28.2);
    tl.to(q('.sD .cdB'), { opacity: 1, duration: 0.08 }, T + 28.2);
    tl.fromTo(q('.sD .cdBox'), { scale: 1.0 }, { scale: 1.04, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 22 }, T + 21.2);
    tl.to(q('.sD .m-socket-glow'), { opacity: 0.3, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 24, immediateRender: false }, T + 20.6);
    tl.to(q('.sD .machine'), { y: -8, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 16, immediateRender: false }, T + 20.6);
    tl.to(q('.sD .cdB'), { opacity: 1, duration: 0.08 }, T + 28.2);
    B.float(tl, q, '.sD .kikoWrap', T + 20.8, -12, 1.0, 18);
    B.kikoMood(tl, q, 'alert', T + 20.7);

    /* k07d Danial 201.4–205.0 */
    var t7d = T + 21.4;
    tl.to(q('.sD .danial .k-head'), { rotation: 8, duration: 0.35, ease: 'back.out(2)' }, t7d - 0.2);
    B.look(tl, q, '.sD .danial', 4, -6, t7d - 0.2);
    B.brows(tl, q, '.sD .danial', true, t7d - 0.2, 11);
    B.say(tl, q, '.sD .danial .k-mouth', t7d, 3.5);
    tl.to(q('.sD .danial .k-arm.l, .sD .danial .k-arm.r'), { rotation: -140, duration: 0.35, ease: 'back.out(2)' }, t7d + 0.4);
    tl.to(q('.sD .danial .k-arm.l'), { rotation: -160, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 6 }, t7d + 1.0);
    tl.to(q('.sD .danial .k-arm.r'), { rotation: -156, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 6 }, t7d + 1.0);
    tl.to(q('.sD .danial .k-torso'), { rotation: -6, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 8 }, t7d + 0.8);
    tl.to(q('.sD .sara .k-head'), { rotation: -8, duration: 0.4 }, t7d + 0.3);
    B.look(tl, q, '.sD .sara', 5, 1, t7d + 0.3);
    tl.to(q('.sD .amir .k-head'), { rotation: 8, duration: 0.4 }, t7d + 0.4);
    B.look(tl, q, '.sD .amir', -5, 2, t7d + 0.4);
    tl.to(q('.sD .rahim .k-head'), { rotation: 8, y: 8, duration: 0.5, ease: 'sine.inOut' }, t7d + 1.0);
    tl.to(q('.sD .rahim .k-arm.l, .sD .rahim .k-arm.r'), { rotation: 30, duration: 0.4, ease: 'back.out(2)' }, t7d + 1.2);
    /* Danial panik 206–210 */
    tl.to(q('.sD .danial .k-head'), { rotation: 0, duration: 0.3 }, T + 25.6);
    tl.to(q('.sD .danial .k-head'), { rotation: 9, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 13 }, T + 26.0);
    tl.to(q('.sD .danial'), { x: 14, duration: 0.18, ease: 'sine.inOut', yoyo: true, repeat: 13 }, T + 26.0);
    tl.to(q('.sD .sara .k-head'), { rotation: 0, duration: 0.4 }, T + 25.6);
    tl.to(q('.sD .amir .k-head'), { rotation: 0, duration: 0.4 }, T + 25.6);
    tl.to(q('.sD .amir .k-arm.r'), { rotation: -58, duration: 0.4, ease: 'back.out(2)' }, T + 26.2);
    tl.to(q('.sD .amir .k-arm.r'), { rotation: -40, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 27.0);
    tl.to(q('.sD .sara .k-arm.l'), { rotation: -110, duration: 0.5, ease: 'back.out(2)' }, T + 26.4);
    tl.to(q('.sD .sara .k-arm.l'), { rotation: -90, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 4 }, T + 27.2);
    tl.to(q('.sD .cdWrap'), { scale: 1.08, duration: 0.5, ease: 'sine.inOut' }, T + 27.8);
    tl.to(q('.sD'), { scale: 1.04, duration: 1.2, ease: 'sine.in' }, T + 28.8);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
