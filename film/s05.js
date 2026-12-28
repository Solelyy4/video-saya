/* Babak 05 — Bengkel Tok Rahim (02:00–02:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  var sparks = '';
  var sp = [[-40, -90], [30, -120], [90, -60], [120, 10], [-70, 10]];
  for (var i = 0; i < sp.length; i++) {
    sparks += '<div class="spark spk' + i + '" style="left:' + (980 + sp[i][0]) + 'px;top:' + (520 + sp[i][1]) + 'px;width:16px;height:16px;opacity:0;"></div>';
  }

  var html =
  '<div class="cam">' +
    B.workshopSet() +
    /* Tok di bangku */
    '<div class="tokW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' +
      B.kid('rahim', 'left:600px;top:436px;transform:scale(1.02);') +
    '</div>' +
    '<div class="abs" style="left:760px;top:520px;width:230px;height:140px;border-radius:22px;background:radial-gradient(ellipse,rgba(255,220,120,.28),rgba(255,220,120,0) 70%);"></div>' +
    sparks +
    /* KIKO terapung */
    '<div class="kikoWrap" style="position:absolute;left:1180px;top:420px;width:156px;height:150px;transform:scale(0.85);">' + B.kiko('left:0;top:0;') + '</div>' +
    /* kanak-kanak masuk dari pintu kiri */
    '<div class="wSara" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('sara', 'left:420px;top:600px;transform:scale(.92);') + '</div>' +
    '<div class="wAmir" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('amir', 'left:700px;top:616px;transform:scale(.92);') + '</div>' +
    '<div class="wDan" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('danial', 'left:1260px;top:620px;transform:scale(.92);') + '</div>' +
    /* bayang lantai */
    '<div class="abs" style="left:580px;top:792px;width:220px;height:30px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.35),rgba(0,0,0,0) 70%);"></div>' +
    '<div class="abs" style="left:1180px;top:600px;width:110px;height:22px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.3),rgba(0,0,0,0) 70%);"></div>' +
    '<div class="wkDim" style="position:absolute;left:0;top:0;width:1920px;height:1080px;background:#060810;opacity:0;z-index:20;"></div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    /* kamera lembut */
    tl.fromTo(q('.cam'), { scale: 1.03, x: -10, y: 0 }, { scale: 1.0, x: 0, y: 0, duration: 4.0, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { x: 500, duration: 2.6, ease: 'power2.inOut' }, T + 24.6);
    tl.to(q('.cam'), { scale: 1.04, duration: 2.6, ease: 'sine.inOut' }, T + 24.6);

    /* Tok membaiki radio 120–126 */
    tl.to(q('.tokW .rahim .k-arm.l'), { rotation: -58, duration: 0.5, ease: 'sine.inOut' }, T + 0.2);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: -72, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 7, immediateRender: false }, T + 0.3);
    tl.to(q('.tokW .rahim .k-head'), { rotation: -8, duration: 0.5, ease: 'sine.inOut' }, T + 0.2);
    tl.to(q('.tokW .rahim .k-head'), { rotation: -3, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 8 }, T + 0.8);
    B.look(tl, q, '.tokW .rahim', 4, 6, T + 0.2);

    /* percikan radio pada 121.3, 122.9, 124.6 */
    var st = [1.3, 2.9, 4.6, 6.1];
    for (var s = 0; s < st.length; s++) {
      tl.to(q('.wk-radio'), { x: -6, duration: 0.06, yoyo: true, repeat: 3, ease: 'sine.inOut' }, T + st[s]);
      tl.to(q('.wk-radio-dial'), { opacity: 0.3, duration: 0.08, yoyo: true, repeat: 5, ease: 'none' }, T + st[s]);
      for (var k = 0; k < sp.length; k++) {
        if ((k + s) % 2 === 0) {
          tl.fromTo(q('.spk' + k), { opacity: 0, x: 0, y: 0, scale: 1 }, { opacity: 1, duration: 0.04 }, T + st[s]);
          tl.to(q('.spk' + k), { x: sp[k][0] * 1.5, y: sp[k][1] * 1.5, opacity: 0, scale: 0.3, duration: 0.5, ease: 'power2.out' }, T + st[s] + 0.04);
        }
      }
    }
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: 0, duration: 0.4 }, T + 7.0);

    /* kanak-kanak masuk 121.6–125.6 */
    tl.fromTo(q('.wSara'), { x: -620 }, { x: 0, duration: 3.6, ease: 'sine.out' }, T + 1.8);
    tl.fromTo(q('.wAmir'), { x: -760 }, { x: 0, duration: 3.8, ease: 'sine.out' }, T + 1.5);
    tl.fromTo(q('.wDan'), { x: -520 }, { x: 0, duration: 3.4, ease: 'sine.out' }, T + 2.3);
    B.walk(tl, q, '.wSara .sara', T + 1.8, 3.2, 0.28);
    B.walk(tl, q, '.wAmir .amir', T + 1.5, 3.4, 0.28);
    B.walk(tl, q, '.wDan .danial', T + 2.3, 3.0, 0.26);
    tl.to(q('.wSara .kid, .wAmir .kid, .wDan .kid'), { y: -9, duration: 0.2, ease: 'sine.out', yoyo: true, repeat: 16, immediateRender: false }, T + 1.8);
    tl.to(q('.wSara .k-leg, .wSara .k-arm, .wAmir .k-leg, .wAmir .k-arm, .wDan .k-leg, .wDan .k-arm'), { rotation: 0, duration: 0.3, ease: 'sine.out' }, T + 5.5);
    tl.to(q('.wSara'), { y: -8, duration: 0.25, ease: 'sine.out', yoyo: true, repeat: 3 }, T + 5.4);
    tl.to(q('.wAmir'), { y: -8, duration: 0.25, ease: 'sine.out', yoyo: true, repeat: 3 }, T + 5.4);
    tl.to(q('.wDan'), { y: -8, duration: 0.25, ease: 'sine.out', yoyo: true, repeat: 3 }, T + 5.4);
    /* KIKO terapung masuk */
    tl.fromTo(q('.kikoWrap'), { x: -860, opacity: 0 }, { x: 0, opacity: 1, duration: 2.2, ease: 'sine.out' }, T + 4.4);
    B.float(tl, q, '.kikoWrap', T + 6.6, -12, 0.9, 22);

    /* Tok perasan & terkejut 126.0 */
    var sur = T + 6.0;
    tl.to(q('.tokW .rahim .k-head'), { rotation: 12, duration: 0.35, ease: 'back.out(2)' }, sur);
    B.look(tl, q, '.tokW .rahim', 7, -3, sur, 0.25);
    B.brows(tl, q, '.tokW .rahim', true, sur, 12);
    tl.to(q('.tokW .rahim .k-torso'), { y: -20, duration: 0.2, ease: 'power2.out' }, sur);
    tl.to(q('.tokW .rahim .k-torso'), { y: 0, duration: 0.35, ease: 'bounce.out' }, sur + 0.2);
    tl.to(q('.tokW .rahim .k-mouth'), { scaleY: 1.7, scaleX: 0.8, duration: 0.2, ease: 'back.out(2)' }, sur + 0.05);
    tl.to(q('.wSara .sara .k-head, .wAmir .amir .k-head, .wDan .danial .k-head'), { rotation: -7, duration: 0.3, ease: 'back.out(2)' }, sur + 0.2);
    B.look(tl, q, '.wSara .sara', -2, -4, sur + 0.2);
    B.look(tl, q, '.wAmir .amir', 0, -4, sur + 0.2);
    B.look(tl, q, '.wDan .danial', -6, -4, sur + 0.2);

    /* k05a Tok 128.0–132.2 */
    var t5a = T + 8.0;
    tl.to(q('.tokW .rahim .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.2 }, t5a - 0.1);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: -84, duration: 0.4, ease: 'back.out(2)' }, t5a + 0.1);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: -98, duration: 0.26, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t5a + 0.9);
    B.say(tl, q, '.tokW .rahim .k-mouth', t5a, 3.8);
    tl.to(q('.tokW .rahim .k-head'), { rotation: 6, duration: 0.35, ease: 'sine.inOut' }, t5a + 0.3);
    tl.to(q('.wDan .danial .k-head'), { rotation: 4, duration: 0.4 }, t5a + 0.6);
    tl.to(q('.wSara .sara .k-head'), { rotation: -3, duration: 0.4 }, t5a + 0.6);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: 0, duration: 0.4 }, t5a + 4.0);

    /* k05b Amir 134.2–137.2 */
    var t5b = T + 14.2;
    B.look(tl, q, '.tokW .rahim', 5, 1, t5b - 0.2);
    tl.to(q('.tokW .rahim .k-head'), { rotation: 2, duration: 0.35 }, t5b - 0.1);
    B.brows(tl, q, '.tokW .rahim', false, t5b + 0.1);
    tl.to(q('.wAmir .amir .k-head'), { rotation: 8, duration: 0.35, ease: 'back.out(2)' }, t5b - 0.2);
    B.look(tl, q, '.wAmir .amir', -6, -4, t5b - 0.2);
    B.say(tl, q, '.wAmir .amir .k-mouth', t5b, 2.5);
    tl.to(q('.wAmir .amir .k-arm.r'), { rotation: -120, duration: 0.35, ease: 'back.out(2)' }, t5b + 0.05);
    tl.to(q('.wAmir .amir .k-arm.r'), { rotation: -104, duration: 0.25, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t5b + 0.8);
    tl.to(q('.wAmir .amir .k-arm.r'), { rotation: 0, duration: 0.4 }, t5b + 2.5);
    tl.to(q('.wAmir .amir .k-head'), { rotation: 0, duration: 0.35 }, t5b + 2.7);
    /* Danial & Sara pandang Amir */
    B.look(tl, q, '.wDan .danial', -6, -1, t5b + 0.1);
    B.look(tl, q, '.wSara .sara', -5, -1, t5b + 0.1);
    tl.to(q('.wDan .danial .k-head'), { rotation: -6, duration: 0.4 }, t5b + 0.2);

    /* k05c Tok 138.4–143.8 */
    var t5c = T + 18.4;
    tl.to(q('.tokW .rahim .k-head'), { rotation: -4, duration: 0.4, ease: 'sine.inOut' }, t5c - 0.3);
    B.look(tl, q, '.tokW .rahim', 2, 3, t5c - 0.3);
    B.brows(tl, q, '.tokW .rahim', true, t5c - 0.1, 8);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: -150, duration: 0.4, ease: 'back.out(2)' }, t5c + 0.2);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: -150, x: 8, duration: 0.4, ease: 'sine.inOut', yoyo: true, repeat: 5, immediateRender: false }, t5c + 0.9);
    B.say(tl, q, '.tokW .rahim .k-mouth', t5c, 5.2);
    tl.to(q('.wSara .sara .k-head'), { rotation: 6, duration: 0.4 }, t5c + 0.6);
    tl.to(q('.wAmir .amir .k-head'), { rotation: 6, duration: 0.4 }, t5c + 0.7);
    tl.to(q('.wDan .danial .k-head'), { rotation: -8, duration: 0.4 }, t5c + 0.8);
    tl.to(q('.wDan .danial .k-brow.l'), { rotation: 10, duration: 0.3 }, t5c + 1.2);
    tl.to(q('.wDan .danial .k-brow.r'), { rotation: -10, duration: 0.3 }, t5c + 1.2);
    tl.to(q('.kikoWrap'), { y: -20, duration: 0.3, ease: 'back.out(2)' }, t5c + 1.0);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: 0, x: 0, duration: 0.4 }, t5c + 5.6);

    /* Tok berjalan ke pintu & mengunci 144.4–148.8 */
    var go = T + 24.0;
    tl.to(q('.tokW .rahim .k-arm.l'), { rotation: 0, duration: 0.3 }, go);
    tl.to(q('.tokW .rahim .k-head'), { rotation: -6, duration: 0.3 }, go);
    tl.to(q('.tokW'), { x: -500, duration: 3.0, ease: 'sine.inOut' }, go);
    B.walk(tl, q, '.tokW .rahim', go, 3.0, 0.3);
    tl.to(q('.tokW .rahim .k-leg.l, .tokW .rahim .k-leg.r, .tokW .rahim .k-arm.l, .tokW .rahim .k-arm.r'), { rotation: 0, duration: 0.3 }, go + 3.05);
    var lk = T + 27.2;
    tl.to(q('.wk-door-bolt'), { x: 0, scaleX: 1.15, duration: 0.35, ease: 'back.out(2)' }, lk);
    tl.fromTo(q('.wk-door-bolt'), { opacity: 0.2, x: -70, scaleX: 0.5 }, { opacity: 1, x: 0, scaleX: 1.1, duration: 0.3, ease: 'back.out(2)' }, lk);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: -96, duration: 0.3, ease: 'back.out(2)' }, lk - 3.0);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: -80, duration: 0.25, ease: 'sine.inOut' }, lk + 0.4);
    tl.to(q('.wk-door-bolt'), { x: 0, scaleX: 1.0, duration: 0.25, ease: 'sine.out' }, lk + 0.45);
    tl.to(q('.wk-door-bolt'), { opacity: 0.75, duration: 0.4 }, lk + 0.9);
    tl.to(q('.tokW .rahim .k-arm.r'), { rotation: 0, duration: 0.4 }, lk + 1.4);
    tl.to(q('.wk-lever-glow'), { opacity: 0.9, duration: 0.5, ease: 'sine.inOut' }, T + 28.6);
    tl.to(q('.wk-lever-glow'), { opacity: 0.3, duration: 0.4, ease: 'sine.inOut' }, T + 29.4);
    tl.to(q('.wkDim'), { opacity: 0.55, duration: 1.2, ease: 'sine.in', immediateRender: false }, T + 28.6);
    tl.set(q('.wk-door-bolt'), { x: -70, scaleX: 0.5, opacity: 0.2 }, T);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
