/* Babak 13 — Gua Tersembunyi (06:00–06:30) */
(function () {
  var B = window.__bm;
  window.__scenes = window.__scenes || [];

  var html =
  '<div class="cam">' +
    B.caveSet() +
    '<div class="abs" style="left:0;top:0;width:1920px;height:1080px;background:linear-gradient(180deg,rgba(4,8,24,.38),rgba(4,8,24,0) 30%,rgba(4,8,24,0) 72%,rgba(4,8,24,.42));"></div>' +
    /* denyutan cahaya kristal */
    '<div class="abs" style="left:-60px;top:360px;width:520px;height:520px;border-radius:50%;background:radial-gradient(circle,rgba(95,243,255,.3) 0%,rgba(95,243,255,0) 68%);"></div>' +
    '<div class="abs" style="left:440px;top:380px;width:460px;height:460px;border-radius:50%;background:radial-gradient(circle,rgba(255,216,106,.22) 0%,rgba(255,216,106,0) 68%);"></div>' +
    /* kristal di atas pedestal */
    '<div class="pedBeam" style="position:absolute;left:880px;top:120px;width:150px;height:560px;border-radius:50%;background:linear-gradient(180deg,rgba(140,240,255,0),rgba(140,240,255,.45) 60%,rgba(140,240,255,.12));opacity:.75;"></div>' +
    '<div class="pedCrys" style="position:absolute;left:914px;top:545px;width:74px;height:96px;z-index:4;">' + B.crystal('', 'transform:scale(0.88);') + '</div>' +
    '<div class="abs" style="left:830px;top:640px;width:300px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(100,225,255,.42),rgba(100,225,255,0) 70%);"></div>' +
    /* kumpulan kanak-kanak */
    '<div class="grp" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' +
      '<div class="kDanW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('danial', 'left:150px;top:662px;transform:scale(.9);') + '</div>' +
      '<div class="kAmirW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('amir', 'left:320px;top:644px;transform:scale(.92);') + '</div>' +
      '<div class="kSaraW" style="position:absolute;left:0;top:0;width:1920px;height:1080px;">' + B.kid('sara', 'left:492px;top:650px;transform:scale(.92);') + '</div>' +
    '</div>' +
    /* KIKO */
    '<div class="kikoWrap" style="position:absolute;left:760px;top:300px;width:156px;height:150px;transform:scale(0.92);">' + B.kiko('left:0;top:0;') + '</div>' +
    '<div class="abs scanRing" style="left:690px;top:235px;width:300px;height:300px;border-radius:50%;border:6px solid rgba(120,240,255,.9);box-shadow:0 0 30px rgba(120,240,255,.7);opacity:0;"></div>' +
    /* monyet pencuri */
    '<div class="mkyW" style="position:absolute;left:1690px;top:612px;width:118px;height:142px;transform:scale(1.05);z-index:6;">' + B.monkey('left:0;top:0;', 'holding') + '</div>' +
    '<div class="abs dustM" style="left:900px;top:790px;width:300px;height:60px;border-radius:50%;background:radial-gradient(ellipse,rgba(200,220,255,.5),rgba(200,220,255,0) 70%);opacity:0;"></div>' +
  '</div>';

  function anim(tl, q, t0, L) {
    var T = t0;

    /* kamera perlahan meneroka gua, kemudian menghampiri pedestal */
    tl.fromTo(q('.cam'), { scale: 1.07, x: 20, y: 10 }, { scale: 1.0, x: 0, y: 0, duration: 6.0, ease: 'sine.inOut' }, T);
    tl.to(q('.cam'), { scale: 1.1, y: 34, duration: 6.0, ease: 'sine.inOut' }, T + 22.8);
    tl.to(q('.pedBeam'), { opacity: 0.35, duration: 1.1, ease: 'sine.inOut', yoyo: true, repeat: 24, immediateRender: false }, T);
    tl.to(q('.pedCrys'), { y: -10, rotation: 8, duration: 1.6, ease: 'sine.inOut', yoyo: true, repeat: 15, immediateRender: false }, T);

    /* kumpulan masuk 364.8–366.8 */
    tl.set(q('.grp'), { x: -560, autoAlpha: 0 }, T);
    tl.to(q('.grp'), { autoAlpha: 1, duration: 0.3 }, T + 4.8);
    tl.to(q('.grp'), { x: 0, duration: 2.0, ease: 'sine.out' }, T + 4.8);
    B.walk(tl, q, '.kDanW .danial', T + 4.9, 1.8, 0.3);
    B.walk(tl, q, '.kAmirW .amir', T + 4.8, 1.9, 0.3);
    B.walk(tl, q, '.kSaraW .sara', T + 4.85, 1.9, 0.3);
    tl.to(q('.kDanW .danial .k-leg, .kDanW .danial .k-arm, .kAmirW .amir .k-leg, .kAmirW .amir .k-arm, .kSaraW .sara .k-leg, .kSaraW .sara .k-arm'), { rotation: 0, duration: 0.3 }, T + 6.85);
    tl.fromTo(q('.kDanW'), { y: 0 }, { y: -8, duration: 0.22, ease: 'sine.inOut', yoyo: true, repeat: 7 }, T + 4.9);

    /* KIKO meluncur masuk */
    tl.set(q('.kikoWrap'), { x: -360, autoAlpha: 0 }, T);
    tl.to(q('.kikoWrap'), { autoAlpha: 1, duration: 0.3 }, T + 4.9);
    tl.to(q('.kikoWrap'), { x: 0, duration: 1.9, ease: 'sine.out' }, T + 4.9);
    B.float(tl, q, '.kikoWrap', T + 7.0, -10, 0.9, 24);
    tl.to(q('.pedCrys'), { rotation: 0, duration: 0.4 }, T + 18.0);

    /* kanak-kanak kagum 366.4–366.9 */
    B.look(tl, q, '.kSaraW .sara', 6, -5, T + 6.3, 0.4);
    B.look(tl, q, '.kAmirW .amir', 6, -5, T + 6.3, 0.4);
    B.look(tl, q, '.kDanW .danial', 6, -5, T + 6.3, 0.4);
    tl.to(q('.kSaraW .sara .k-head, .kAmirW .amir .k-head'), { rotation: 7, duration: 0.45 }, T + 6.4);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 8, duration: 0.45 }, T + 6.5);
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.5, scaleX: 0.85, duration: 0.25, ease: 'back.out(2)' }, T + 6.5);
    B.brows(tl, q, '.kSaraW .sara', true, T + 6.5, 10);
    B.brows(tl, q, '.kAmirW .amir', true, T + 6.5, 10);
    B.brows(tl, q, '.kDanW .danial', true, T + 6.6, 10);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -122, duration: 0.4, ease: 'back.out(2)' }, T + 6.6);
    tl.to(q('.kAmirW .amir .k-arm.r'), { rotation: -100, duration: 0.3, ease: 'sine.inOut', yoyo: true, repeat: 3 }, T + 7.4);
    tl.to(q('.kAmirW .amir .k-mouth, .kSaraW .sara .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1, scaleX: 1, duration: 0.25 }, T + 8.9);

    /* k13a Sara 367.0–369.39 */
    var t13a = T + 7.0;
    B.look(tl, q, '.kSaraW .sara', 3, -5, t13a - 0.2, 0.3);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: -5, duration: 0.3, ease: 'back.out(2)' }, t13a - 0.15);
    B.say(tl, q, '.kSaraW .sara .k-mouth', t13a, 2.25);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: -124, duration: 0.4, ease: 'back.out(2)' }, t13a + 0.1);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: -140, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t13a + 0.9);
    tl.to(q('.kSaraW .sara .k-arm.l, .kSaraW .sara .k-arm.r'), { rotation: 0, duration: 0.4 }, t13a + 2.5);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 4, duration: 0.35 }, t13a + 2.6);
    B.look(tl, q, '.kAmirW .amir', 5, -3, t13a + 0.3, 0.35);
    B.look(tl, q, '.kDanW .danial', 5, -3, t13a + 0.3, 0.35);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 4, duration: 0.4 }, t13a + 0.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 4, duration: 0.4 }, t13a + 0.4);

    /* k13b KIKO 370.6–374.21 */
    var t13b = T + 10.6;
    B.kikoMood(tl, q, 'scan', t13b - 0.3);
    tl.to(q('.kikoWrap'), { x: -30, duration: 0.45, ease: 'sine.out' }, t13b - 0.3);
    tl.fromTo(q('.scanRing'), { opacity: 0.95, scale: 0.3 }, { opacity: 0, scale: 2.1, duration: 1.4, ease: 'power1.out', repeat: 1 }, t13b + 0.2);
    tl.to(q('.pedCrys'), { rotation: 16, duration: 0.5, ease: 'sine.inOut', yoyo: true, repeat: 4 }, t13b + 0.4);
    B.say(tl, q, '.kikoWrap .kiko .kk-mouth', t13b, 3.4);
    tl.to(q('.kikoWrap .kiko .kk-mouth'), { scaleY: 2.0, duration: 0.12 }, t13b);
    tl.to(q('.kikoWrap'), { x: 20, duration: 0.6, ease: 'sine.inOut' }, t13b + 0.7);
    tl.to(q('.kikoWrap'), { x: -10, duration: 0.6, ease: 'sine.inOut' }, t13b + 1.9);
    tl.to(q('.kikoWrap'), { x: 0, duration: 0.6, ease: 'sine.inOut' }, t13b + 3.2);
    tl.to(q('.kikoWrap .kiko .kk-mouth'), { scaleY: 1, duration: 0.2 }, t13b + 3.5);
    B.look(tl, q, '.kAmirW .amir', 8, -4, t13b + 0.2, 0.35);
    B.look(tl, q, '.kSaraW .sara', 8, -4, t13b + 0.2, 0.35);
    B.look(tl, q, '.kDanW .danial', 8, -4, t13b + 0.2, 0.35);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: 9, duration: 0.4 }, t13b + 0.3);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 9, duration: 0.4 }, t13b + 0.3);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 9, duration: 0.4 }, t13b + 0.35);
    B.kikoMood(tl, q, 'normal', t13b + 3.8);

    /* k13c Danial 375.2–378.48 */
    var t13c = T + 15.2;
    tl.to(q('.kDanW .danial .k-head'), { rotation: -6, duration: 0.3, ease: 'back.out(2)' }, t13c - 0.2);
    B.look(tl, q, '.kDanW .danial', 0, -2, t13c - 0.2, 0.3);
    B.brows(tl, q, '.kDanW .danial', true, t13c - 0.2, 9);
    B.say(tl, q, '.kDanW .danial .k-mouth', t13c, 3.15);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: -110, duration: 0.35, ease: 'back.out(2)' }, t13c + 0.3);
    tl.to(q('.kDanW .danial .k-arm.l'), { rotation: -132, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t13c + 1.0);
    tl.to(q('.kDanW .danial .k-arm.r'), { rotation: -92, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 5 }, t13c + 1.0);
    tl.to(q('.kDanW .danial .k-torso'), { y: -8, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 6 }, t13c + 0.6);
    B.look(tl, q, '.kAmirW .amir', -5, 2, t13c + 0.4, 0.35);
    B.look(tl, q, '.kSaraW .sara', -5, 2, t13c + 0.4, 0.35);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: -6, duration: 0.4 }, t13c + 0.4);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: -6, duration: 0.4 }, t13c + 0.45);
    B.sad(tl, q, '.kSaraW .sara', true, t13c + 1.3);
    tl.to(q('.kDanW .danial .k-arm.l, .kDanW .danial .k-arm.r'), { rotation: 0, duration: 0.35 }, t13c + 3.1);
    B.sad(tl, q, '.kSaraW .sara', false, t13c + 3.4);

    /* k13d KIKO 379.6–381.85 */
    var t13d = T + 19.6;
    B.kikoMood(tl, q, 'alert', t13d - 0.25);
    tl.to(q('.kikoWrap'), { x: 34, duration: 0.3, ease: 'back.out(2)' }, t13d - 0.25);
    tl.to(q('.kikoWrap'), { x: 18, duration: 0.35, ease: 'sine.inOut' }, t13d + 0.5);
    B.say(tl, q, '.kikoWrap .kiko .kk-mouth', t13d, 2.0);
    tl.to(q('.kikoWrap .kiko .kk-mouth'), { scaleY: 1.9, duration: 0.1 }, t13d);
    tl.to(q('.kikoWrap .kiko .kk-mouth'), { scaleY: 1, duration: 0.2 }, t13d + 2.3);
    tl.to(q('.kikoWrap'), { x: 0, duration: 0.5, ease: 'sine.inOut' }, t13d + 2.5);
    B.kikoMood(tl, q, 'normal', t13d + 2.4);
    tl.to(q('.kDanW .danial .k-head'), { rotation: -8, y: 6, duration: 0.35, ease: 'sine.inOut' }, t13d + 1.0);
    B.sad(tl, q, '.kDanW .danial', true, t13d + 1.2);
    tl.to(q('.kAmirW .amir .k-head'), { rotation: 4, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t13d + 1.6);
    tl.to(q('.kSaraW .sara .k-head'), { rotation: -3, duration: 0.35, ease: 'sine.inOut', yoyo: true, repeat: 3 }, t13d + 1.8);
    B.sad(tl, q, '.kDanW .danial', false, T + 23.0);
    tl.to(q('.kDanW .danial .k-head'), { rotation: 0, y: 0, duration: 0.35 }, T + 23.0);

    /* 381.8–385.6 kumpulan melangkah ke pedestal */
    tl.to(q('.grp'), { x: 190, duration: 3.9, ease: 'sine.inOut' }, T + 21.8);
    B.walk(tl, q, '.kDanW .danial', T + 22.0, 3.0, 0.34);
    B.walk(tl, q, '.kAmirW .amir', T + 22.1, 3.1, 0.34);
    B.walk(tl, q, '.kSaraW .sara', T + 22.2, 3.1, 0.34);
    tl.to(q('.kDanW .danial .k-leg, .kDanW .danial .k-arm, .kAmirW .amir .k-leg, .kAmirW .amir .k-arm, .kSaraW .sara .k-leg, .kSaraW .sara .k-arm'), { rotation: 0, duration: 0.3 }, T + 25.4);
    tl.to(q('.grp'), { y: -7, duration: 0.28, ease: 'sine.inOut', yoyo: true, repeat: 12 }, T + 21.9);
    B.look(tl, q, '.kSaraW .sara', 8, -4, T + 21.8, 0.4);
    B.look(tl, q, '.kAmirW .amir', 8, -4, T + 21.8, 0.4);
    B.look(tl, q, '.kDanW .danial', 8, -4, T + 21.8, 0.4);
    tl.to(q('.kSaraW .sara .k-head, .kAmirW .amir .k-head, .kDanW .danial .k-head'), { rotation: 7, duration: 0.45 }, T + 21.9);
    tl.to(q('.kikoWrap'), { x: 260, duration: 3.8, ease: 'sine.inOut' }, T + 22.3);
    tl.to(q('.kikoWrap'), { y: -26, duration: 0.4, ease: 'back.out(2)' }, T + 25.3);
    B.kikoMood(tl, q, 'happy', T + 25.2);

    /* monyet mencuri kristal 386.4–389.2 */
    var mk = T + 26.2;
    tl.set(q('.mkyW'), { autoAlpha: 0, x: 0, y: 0 }, T);
    tl.set(q('.mkyW'), { autoAlpha: 1 }, mk);
    tl.fromTo(q('.mkyW'), { x: 200, y: -50 }, { x: 30, y: 0, duration: 0.6, ease: 'sine.out' }, mk);
    hop(tl, q, '.mkyW', mk + 0.7, -130, -70, 0.5);
    hop(tl, q, '.mkyW', mk + 1.3, -140, -90, 0.5);
    tl.to(q('.mkyW'), { x: -250, duration: 0.5, ease: 'sine.inOut' }, mk + 1.9);
    tl.to(q('.mkyW'), { y: -60, duration: 0.25, ease: 'power2.out' }, mk + 1.9);
    tl.to(q('.mkyW'), { y: 0, duration: 0.25, ease: 'power2.in' }, mk + 2.15);
    tl.to(q('.mkyW .m-arm.r'), { rotation: -100, duration: 0.25, ease: 'back.out(2)' }, mk + 2.05);
    /* sentuh kristal di pedestal */
    tl.to(q('.pedCrys'), { autoAlpha: 0, duration: 0.12 }, mk + 2.15);
    tl.to(q('.pedBeam'), { opacity: 0.1, duration: 0.4 }, mk + 2.15);
    tl.to(q('.dustM'), { opacity: 1, duration: 0.15 }, mk + 2.2);
    tl.to(q('.dustM'), { opacity: 0, scaleX: 1.4, duration: 0.6 }, mk + 2.4);
    tl.to(q('.mkyW'), { rotation: 6, duration: 0.45, ease: 'sine.inOut' }, mk + 2.5);
    tl.to(q('.mkyW'), { rotation: -5, duration: 0.4, ease: 'sine.inOut' }, mk + 2.95);
    tl.to(q('.mkyW'), { rotation: 0, duration: 0.35 }, mk + 3.35);
    tl.to(q('.mkyW .m-arm.r'), { rotation: -20, duration: 0.3 }, mk + 2.6);

    /* kanak-kanak & KIKO terkejut 389.0 */
    var sh = T + 28.7;
    tl.to(q('.kSaraW .sara .k-head, .kAmirW .amir .k-head, .kDanW .danial .k-head'), { rotation: -10, duration: 0.22, ease: 'back.out(2)' }, sh);
    tl.to(q('.kSaraW .sara .k-mouth, .kAmirW .amir .k-mouth, .kDanW .danial .k-mouth'), { scaleY: 1.7, scaleX: 0.8, duration: 0.18, ease: 'back.out(2)' }, sh);
    B.brows(tl, q, '.kSaraW .sara', true, sh, 12);
    B.brows(tl, q, '.kAmirW .amir', true, sh, 12);
    B.brows(tl, q, '.kDanW .danial', true, sh, 12);
    tl.to(q('.grp'), { x: 150, duration: 0.35, ease: 'power2.out' }, sh);
    tl.to(q('.kikoWrap'), { y: -50, duration: 0.2, ease: 'power2.out' }, sh);
    B.kikoMood(tl, q, 'alert', sh);
    tl.to(q('.cam'), { x: 18, duration: 0.07, yoyo: true, repeat: 5, ease: 'sine.inOut' }, sh);
    tl.to(q('.cam'), { x: 0, duration: 0.1 }, sh + 0.5);
  }

  function hop(tl, q, sel, t, dx, dy, dur) {
    tl.to(q(sel), { x: '+=' + dx, duration: dur, ease: 'sine.inOut' }, t);
    tl.to(q(sel), { y: dy, duration: dur * 0.5, ease: 'power2.out' }, t);
    tl.to(q(sel), { y: 0, duration: dur * 0.5, ease: 'power2.in' }, t + dur * 0.5);
  }

  window.__scenes.push({ html: html, anim: anim });
})();
