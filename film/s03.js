/* Babak 03 — Penemuan KIKO (01:00–01:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  var kikosparks = '';
  var kp = [[-70, -40], [80, -64], [-96, 30], [104, 24], [10, -96], [-40, 90]];
  for (var i = 0; i < kp.length; i++) {
    kikosparks += '<div class="spark cyan kp' + i + '" style="position:absolute;left:' + (80 + kp[i][0]) + 'px;top:' + (70 + kp[i][1]) + 'px;width:20px;height:20px;opacity:0;"></div>';
  }

  var html =
  '<div class="cam">' +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;">' + B.sky('morning') + '</div>' +
    '<div class="abs" style="left:0;top:700px;width:1920px;height:380px;background:linear-gradient(180deg,#8fd05a 0%,#5aa83e 45%,#3f8a32 100%);box-shadow:inset 0 14px 0 rgba(255,255,240,.22);"></div>' +
    B.tree(90, 380, 1.2, false) + B.tree(1660, 400, 1.25, true) + B.tree(1480, 520, 0.8, false) +
    B.coconut(300, 300, 0.9, false) + B.coconut(1320, 280, 0.85, true) +
    /* barisan semak */
    '<div class="bush" style="left:520px;top:560px;transform:scale(1.4);"></div>' +
    '<div class="bush" style="left:780px;top:500px;transform:scale(1.55);"></div>' +
    '<div class="bush" style="left:1080px;top:560px;transform:scale(1.3);"></div>' +
    '<div class="bush" style="left:1240px;top:620px;transform:scale(1.05);"></div>' +
    /* kesan hentakan */
    '<div class="abs" style="left:770px;top:760px;width:460px;height:110px;border-radius:50%;background:radial-gradient(ellipse,rgba(30,50,20,.5) 0%,rgba(30,50,20,0) 70%);"></div>' +
    '<div class="abs glow" style="left:740px;top:560px;width:520px;height:420px;background:radial-gradient(ellipse,rgba(90,225,255,.26) 0%,rgba(90,225,255,0) 68%);"></div>' +
    /* KIKO dalam semak */
    '<div class="kikoWrap" style="position:absolute;left:884px;top:642px;width:156px;height:150px;">' +
      B.kiko('left:0;top:0;transform:rotate(-26deg);') +
      kikosparks +
    '</div>' +
    /* kanak-kanak masuk */
    '<div class="wSara" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('sara', 'left:350px;top:626px;transform:scale(.94);') + '</div>' +
    '<div class="wAmir" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('amir', 'left:584px;top:602px;transform:scale(.95);') + '</div>' +
    '<div class="wDan" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('danial', 'left:1136px;top:606px;transform:scale(.95);') + '</div>' +
    /* bayang bawah KIKO */
    '<div class="kikoShadow" style="position:absolute;left:900px;top:812px;width:130px;height:26px;border-radius:50%;background:radial-gradient(ellipse,rgba(10,30,40,.45),rgba(10,30,40,0) 70%);"></div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    /* kamera perlahan menghampiri */
    tl.fromTo(q('.cam'), { scale: 1.04, x: -6, y: 0 }, { scale: 1.1, x: 0, y: -26, duration: 9.0, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.06, x: 0, y: -10, duration: 9.0, ease: 'sine.inOut' }, T + 9.0);
    tl.to(q('.cam'), { scale: 1.02, x: 0, y: 0, duration: 6.0, ease: 'sine.inOut' }, T + 18.0);
    tl.to(q('.cam .sky .c1'), { x: 70, duration: 30, ease: 'none' }, T);
    tl.to(q('.cam .sky .c2'), { x: -50, duration: 30, ease: 'none' }, T);

    /* kanak-kanak mendekati semak 0–4.6 */
    tl.fromTo(q('.wSara'), { x: -460 }, { x: 0, duration: 4.4, ease: 'sine.out' }, T + 0.1);
    tl.fromTo(q('.wAmir'), { x: -480 }, { x: 0, duration: 4.2, ease: 'sine.out' }, T + 0.0);
    tl.fromTo(q('.wDan'), { x: 460 }, { x: 0, duration: 4.4, ease: 'sine.out' }, T + 0.3);
    B.walk(tl, q, '.wSara .sara', T + 0.1, 4.0, 0.3);
    B.walk(tl, q, '.wAmir .amir', T + 0.0, 3.8, 0.3);
    B.walk(tl, q, '.wDan .danial', T + 0.3, 4.0, 0.28);
    tl.to(q('.wSara .kid, .wAmir .kid, .wDan .kid'), { y: -9, duration: 0.22, ease: 'sine.out', yoyo: true, repeat: 18, immediateRender: false }, T + 0.1);
    tl.to(q('.wSara .k-leg, .wSara .k-arm, .wAmir .k-leg, .wAmir .k-arm, .wDan .k-leg, .wDan .k-arm'), { rotation: 0, duration: 0.3, ease: 'sine.out' }, T + 4.2);

    /* melihat KIKO */
    B.look(tl, q, '.wAmir .amir', 3, 5, T + 4.2);
    B.look(tl, q, '.wSara .sara', 5, 5, T + 4.2);
    B.look(tl, q, '.wDan .danial', -4, 5, T + 4.4);
    tl.to(q('.wAmir .amir .k-head'), { rotation: 8, duration: 0.5, ease: 'sine.inOut' }, T + 4.3);
    tl.to(q('.wSara .sara .k-head'), { rotation: 6, duration: 0.5, ease: 'sine.inOut' }, T + 4.3);
    tl.to(q('.wDan .danial .k-head'), { rotation: -8, duration: 0.5, ease: 'sine.inOut' }, T + 4.4);
    tl.to(q('.wAmir .amir .k-torso'), { rotation: 8, y: 12, duration: 0.5, ease: 'sine.inOut' }, T + 4.4);
    tl.to(q('.wSara .sara .k-torso'), { rotation: 6, y: 10, duration: 0.5, ease: 'sine.inOut' }, T + 4.5);

    /* KIKO berkelip & but semasa reboot 4.6–7.2 */
    tl.set(q('.kiko'), { autoAlpha: 0.25 }, T + 4.6);
    for (var b = 0; b < 9; b++) {
      tl.to(q('.kiko'), { autoAlpha: (b % 2 === 0) ? 0.95 : 0.18, duration: 0.12, ease: 'none' }, T + 4.65 + b * 0.24);
    }
    tl.to(q('.kiko'), { autoAlpha: 1, duration: 0.15 }, T + 6.85);
    tl.to(q('.kiko .kk-eye, .kiko .kk-mouth'), { autoAlpha: 0, duration: 0.01 }, T + 6.4);
    tl.to(q('.kiko .kk-eye'), { autoAlpha: 1, scaleX: 0.2, scaleY: 0.2, duration: 0.01 }, T + 6.8);
    tl.to(q('.kiko .kk-eye'), { autoAlpha: 1, scaleX: 1, scaleY: 1, duration: 0.35, ease: 'back.out(3)' }, T + 6.82);
    tl.to(q('.kiko .kk-mouth'), { autoAlpha: 1, duration: 0.2 }, T + 7.2);
    tl.to(q('.kiko .kk-visor'), { boxShadow: 'inset 0 4px 0 rgba(255,255,255,.14), 0 0 0 4px #6f84a6, 0 0 26px rgba(90,225,255,.75)', duration: 0.4 }, T + 6.9);
    tl.to(q('.kiko'), { rotation: 0, duration: 0.6, ease: 'back.out(2)' }, T + 6.4);
    tl.to(q('.kikoWrap'), { y: -64, duration: 0.9, ease: 'power2.out' }, T + 7.0);
    /* percikan elektrik */
    var kt = [4.6, 5.2, 5.8, 6.4, 7.0];
    for (var k = 0; k < kp.length; k++) {
      var st = kt[k % kt.length];
      tl.fromTo(q('.kp' + k), { opacity: 0, x: 0, y: 0, scale: 1 }, { opacity: 1, duration: 0.05 }, T + st);
      tl.to(q('.kp' + k), { x: kp[k][0] * 0.9, y: kp[k][1] * 0.9, opacity: 0, scale: 0.3, duration: 0.45, ease: 'power2.out' }, T + st + 0.04);
    }
    tl.to(q('.kiko'), { rotation: 5, duration: 0.08, yoyo: true, repeat: 5, ease: 'sine.inOut' }, T + 4.7);
    tl.to(q('.kikoShadow'), { scaleX: 0.8, opacity: 0.6, duration: 0.9, ease: 'power2.out' }, T + 7.0);

    /* apungan KIKO */
    B.float(tl, q, '.kikoWrap', T + 7.9, -12, 1.3, 15);
    tl.to(q('.kiko .kk-bulb'), { opacity: 0.4, duration: 0.3, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T + 7.8);

    /* kanak-kanak terkejut 7.3 */
    B.brows(tl, q, '.wAmir .amir', true, T + 7.3, 11);
    B.brows(tl, q, '.wSara .sara', true, T + 7.3, 9);
    B.brows(tl, q, '.wDan .danial', true, T + 7.3, 11);
    tl.to(q('.wAmir .amir .k-mouth, .wSara .sara .k-mouth, .wDan .danial .k-mouth'), { scaleY: 1.55, scaleX: 0.85, duration: 0.22, ease: 'back.out(2)' }, T + 7.3);
    tl.to(q('.wAmir .amir .k-torso'), { rotation: 0, y: 0, duration: 0.4, ease: 'back.out(2)' }, T + 7.3);
    tl.to(q('.wSara .sara .k-torso'), { rotation: 0, y: 0, duration: 0.4, ease: 'back.out(2)' }, T + 7.4);
    tl.to(q('.wDan .danial .k-torso'), { rotation: 0, y: -18, duration: 0.25, ease: 'power2.out' }, T + 7.3);
    tl.to(q('.wDan .danial .k-torso'), { rotation: 0, y: 0, duration: 0.35, ease: 'bounce.out' }, T + 7.55);
    tl.to(q('.wDan .danial .k-arm.l, .wDan .danial .k-arm.r'), { rotation: -64, duration: 0.3, ease: 'back.out(2)' }, T + 7.4);
    tl.to(q('.wDan .danial .k-arm.l, .wDan .danial .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 8.4);

    /* k03a KIKO 9.6–14.77 */
    tl.to(q('.wAmir .amir .k-mouth, .wSara .sara .k-mouth, .wDan .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 8.6);
    B.look(tl, q, '.wAmir .amir', 4, 4, T + 9.4);
    B.say(tl, q, '.kiko .kk-mouth', T + 9.6, 5.1);
    tl.to(q('.kiko .kk-mouth'), { scaleY: 2.2, duration: 0.1, ease: 'sine.inOut' }, T + 9.6);
    B.kikoMood(tl, q, 'scan', T + 9.4);
    B.look(tl, q, '.kiko', -4, 2, T + 9.4, 0.6);
    tl.to(q('.kiko'), { rotation: -6, duration: 0.8, ease: 'sine.inOut', yoyo: true, repeat: 1 }, T + 9.8);
    B.look(tl, q, '.kiko', 4, -2, T + 12.0, 0.6);
    B.kikoMood(tl, q, 'normal', T + 13.2);
    tl.to(q('.kiko .kk-mouth'), { scaleY: 1, duration: 0.2 }, T + 14.7);

    /* k03b Amir 15.4–18.37 */
    tl.to(q('.wAmir'), { y: -26, duration: 0.2, ease: 'power2.out' }, T + 15.3);
    tl.to(q('.wAmir'), { y: 0, duration: 0.3, ease: 'bounce.out' }, T + 15.5);
    tl.to(q('.wAmir .amir .k-arm.l, .wAmir .amir .k-arm.r'), { rotation: -132, duration: 0.35, ease: 'back.out(2)' }, T + 15.35);
    B.say(tl, q, '.wAmir .amir .k-mouth', T + 15.4, 2.85);
    B.brows(tl, q, '.wAmir .amir', true, T + 15.3, 11);
    tl.to(q('.wAmir .amir .k-head'), { rotation: -6, duration: 0.3 }, T + 15.35);
    B.kikoMood(tl, q, 'happy', T + 15.5);
    B.look(tl, q, '.kiko', -5, 1, T + 15.4);
    B.look(tl, q, '.wDan .danial', -4, 3, T + 15.5);
    B.look(tl, q, '.wSara .sara', 3, 3, T + 15.6);
    tl.to(q('.wAmir .amir .k-arm.l, .wAmir .amir .k-arm.r'), { rotation: 0, duration: 0.4, ease: 'sine.inOut' }, T + 17.8);
    tl.to(q('.wAmir .amir .k-head'), { rotation: 0, duration: 0.3 }, T + 18.1);
    B.brows(tl, q, '.wAmir .amir', false, T + 18.3);

    /* k03c Danial 19.0–22.30 */
    tl.to(q('.wDan .danial .k-torso'), { rotation: -8, x: -16, duration: 0.4, ease: 'sine.inOut' }, T + 18.8);
    tl.to(q('.wDan .danial .k-head'), { rotation: -10, duration: 0.4, ease: 'sine.inOut' }, T + 18.8);
    B.say(tl, q, '.wDan .danial .k-mouth', T + 19.0, 3.1);
    tl.to(q('.wDan .danial .k-arm.l'), { rotation: -70, duration: 0.4, ease: 'back.out(2)' }, T + 19.2);
    tl.to(q('.wDan .danial .k-arm.r'), { rotation: 40, duration: 0.4, ease: 'back.out(2)' }, T + 19.4);
    tl.to(q('.wDan .danial .k-arm.l'), { rotation: -86, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 2 }, T + 20.6);
    B.kikoMood(tl, q, 'normal', T + 19.6);
    B.look(tl, q, '.kiko', -4, 2, T + 19.4);
    tl.to(q('.kiko'), { rotation: 12, duration: 0.5, ease: 'back.out(2)' }, T + 20.2);
    tl.to(q('.wDan .danial .k-arm.l, .wDan .danial .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 22.3);
    tl.to(q('.wDan .danial .k-head'), { rotation: 0, duration: 0.4 }, T + 22.5);
    tl.to(q('.wDan .danial .k-torso'), { rotation: 0, x: 0, duration: 0.4, ease: 'sine.inOut' }, T + 22.5);

    /* k03d KIKO 23.2–27.39 */
    tl.to(q('.kiko'), { rotation: 0, duration: 0.4, ease: 'back.out(2)' }, T + 22.9);
    B.say(tl, q, '.kiko .kk-mouth', T + 23.2, 4.1);
    tl.to(q('.kiko .kk-mouth'), { scaleY: 1.7, duration: 0.1 }, T + 23.2);
    tl.to(q('.kiko .kk-eye'), { scaleY: 0.55, duration: 0.2, ease: 'sine.out' }, T + 23.3);
    tl.to(q('.kiko'), { x: -14, duration: 0.5, ease: 'sine.inOut' }, T + 23.6);
    tl.to(q('.kiko'), { x: 0, duration: 0.5, ease: 'sine.inOut' }, T + 24.8);
    tl.to(q('.kiko .kk-eye'), { scaleY: 1, duration: 0.25 }, T + 27.2);
    tl.to(q('.kiko .kk-mouth'), { scaleY: 1, duration: 0.25 }, T + 27.3);
    B.look(tl, q, '.wAmir .amir', 4, 3, T + 23.4);
    B.look(tl, q, '.wSara .sara', 5, 2, T + 23.6);
    B.look(tl, q, '.wDan .danial', 2, 4, T + 23.8);

    /* Danial kecewa 27.6–30 */
    B.sad(tl, q, '.wDan .danial', true, T + 27.8);
    tl.to(q('.wDan .danial .k-head'), { rotation: 8, y: 8, duration: 0.5, ease: 'sine.inOut' }, T + 27.8);
    tl.to(q('.wDan .danial .k-arm.l, .wDan .danial .k-arm.r'), { rotation: 14, duration: 0.5, ease: 'sine.inOut' }, T + 27.8);
    tl.to(q('.wDan .danial .k-torso'), { scaleY: 0.96, y: 8, duration: 0.5, ease: 'sine.inOut' }, T + 27.8);
    tl.to(q('.wAmir .amir .k-head'), { rotation: 8, duration: 0.4 }, T + 28.0);
    tl.to(q('.wSara .sara .k-head'), { rotation: 5, duration: 0.4 }, T + 28.2);
    B.look(tl, q, '.wAmir .amir', 4, 2, T + 28.1);
    B.look(tl, q, '.wSara .sara', 4, 2, T + 28.2);
    tl.to(q('.wSara .sara .k-eye'), { scaleY: 0.45, duration: 0.2 }, T + 28.6);
    tl.to(q('.wSara .sara .k-eye'), { scaleY: 1, duration: 0.25 }, T + 29.1);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
