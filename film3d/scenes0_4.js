/* Babak 1-5 (indeks 0-4): kampung pagi, objek misteri, KIKO, isyarat, bengkel. */
(function () {
  "use strict";
  var CH = window.CHOREO3D;
  var mix = CH.mix, ss = CH.ss;

  // ---------- BABAK 1: PAGI DI KAMPUNG ----------
  CH.scenes[0] = function (lt, t, ctx, R) {
    var zx = 0, c = ctx.cast;
    var enter = ss(0.4, 5.0, lt);
    var danIn = enter < 1;
    var up = ss(24, 27, lt);
    var dTalk = CH.talking(t, "danial");
    CH.poseKid(c.danial, {
      zx: zx, x: mix(4.6, 1.6, enter), z: mix(-0.2, 1.35, enter),
      ry: mix(0.9, 0.25, enter) + up * 0.3,
      walk: { phase: lt * 8.2, amt: danIn ? 1 : 0 },
      gesture: dTalk ? 1 : 0,
      armR: (!dTalk && up > 0.02) ? { x: 0, z: 2.0 * up } : undefined,
      headPitch: -0.08 - up * 0.42, headYaw: up * 0.32, talk: dTalk
    }, t);
    var aTalk = CH.talking(t, "amir");
    CH.poseKid(c.amir, {
      zx: zx, x: 0.5, z: 1.62, ry: -0.08 + up * 0.3,
      bob: Math.sin(t * 1.8) * 0.012,
      gesture: aTalk ? 1 : 0,
      headPitch: -0.06 - up * 0.42, headYaw: up * 0.3, talk: aTalk
    }, t);
    var sTalk = CH.talking(t, "sara");
    CH.poseKid(c.sara, {
      zx: zx, x: -0.45, z: 1.58, ry: 0.22 + up * 0.28,
      bob: Math.sin(t * 1.6 + 1) * 0.012,
      armR: (up > 0.02 && !sTalk) ? { x: 0, z: up * (2.1 + 0.22 * Math.sin(t * 4.2)) } : undefined,
      gesture: sTalk ? 1 : 0,
      headPitch: -0.05 - up * 0.45, headYaw: up * 0.32, talk: sTalk
    }, t);
  };

  // ---------- BABAK 2: OBJEK MISTERI ----------
  CH.scenes[1] = function (lt, t, ctx, R) {
    var zx = 0, c = ctx.cast, vr = ctx.zones.village.refs, i;
    if (lt > 0.3 && lt < 8.2) {
      var u = ss(0.3, 8.0, lt);
      vr.ufo.visible = true;
      vr.ufo.position.set(mix(-14, 13, u), mix(11.5, 9.0, u) + Math.sin(u * 5) * 0.4, mix(-16, -13, u));
      vr.ufo.rotation.y = u * 2.2;
      vr.ufo.scale.setScalar(0.85 + 0.15 * Math.sin(t * 3));
    }
    var fallT = 26.8;
    if (lt > 21.6 && lt < fallT) {
      var fu = ss(21.6, fallT, lt);
      vr.streak.visible = true;
      vr.streak.position.set(mix(9.5, 3.9, fu), mix(13.0, 1.45, fu), mix(-11, 0.9, fu));
      vr.streak.rotation.z = -0.75 + Math.sin(t * 9) * 0.1;
      vr.streak.scale.setScalar(0.8 + 0.5 * fu);
    }
    var hit = lt >= fallT;
    var stagger = 0;
    if (hit) {
      var since = lt - fallT;
      var impact = 1 - ss(0, 1.2, since);
      stagger = Math.max(0, 1 - since / 0.8);
      R.pod.group.visible = true;
      R.pod.light.intensity = 0.8 + 3.0 * impact + 0.3 * Math.sin(t * 6);
      R.pod.glowMat.emissiveIntensity = 1.2 + 2.0 * impact + 0.4 * Math.sin(t * 6);
      for (i = 0; i < R.pod.smoke.length; i++) {
        var sm = R.pod.smoke[i];
        var rise = (since * 0.35 + i * 0.25) % 1;
        sm.position.set(0.15 + i * 0.3 + Math.sin(t * 0.9 + i) * 0.18, 1.1 + i * 0.25 + rise * 1.0, -0.2 + i * 0.12);
        sm.scale.setScalar(0.55 + rise * 0.8);
      }
    }
    var sky = 1 - ss(13.5, 15.5, lt);
    var lookPod = ss(26.6, 28.2, lt);
    var da = CH.talking(t, "danial"), aa = CH.talking(t, "amir"), sa = CH.talking(t, "sara");
    var eat = ss(19.5, 21.0, lt) * (1 - ss(25.8, 27.2, lt));
    CH.poseKid(c.amir, {
      zx: zx, x: 0.5, z: 1.62, ry: -0.05 + lookPod * 0.5,
      bob: Math.sin(t * 1.8) * 0.012 + stagger * 0.02,
      armR: (sky > 0.05 && !aa) ? { x: 0, z: sky * (1.95 + 0.2 * Math.sin(t * 3.4)) } : undefined,
      gesture: aa ? 1 : 0, lean: -0.1 * stagger,
      headPitch: -0.06 - sky * 0.38, headYaw: sky * 0.25 + lookPod * 0.35, talk: aa
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: -0.45, z: 1.58, ry: 0.22 + lookPod * 0.5,
      bob: Math.sin(t * 1.6 + 1) * 0.012,
      armR: (sky > 0.05 && !sa) ? { x: -1.7 * sky, z: 0.55 - 0.25 * sky + 0.12 * Math.sin(t * 3.1) } : undefined,
      gesture: sa ? 1 : 0, lean: -0.08 * stagger,
      headPitch: -0.05 - sky * 0.35, headYaw: sky * (0.3 + 0.18 * Math.sin(t * 0.9)) + lookPod * 0.4, talk: sa
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: 1.6, z: 1.35, ry: 0.25 + lookPod * 0.3,
      bob: Math.sin(t * 2.0 + 0.5) * 0.015,
      armR: (eat > 0.02 && !da) ? { x: -2.35 * eat, z: -0.4 * eat } : undefined,
      gesture: da ? 1 : 0, lean: -0.1 * stagger,
      headPitch: -0.08 - sky * 0.32 + 0.1 * lookPod, headYaw: -0.12 * sky + lookPod * 0.35, talk: da
    }, t);
  };

  // ---------- BABAK 3: ROBOT KIKO ----------
  CH.scenes[2] = function (lt, t, ctx, R) {
    var zx = 0, c = ctx.cast, i;
    R.pod.group.visible = true;
    R.pod.light.intensity = 0.45 + 0.1 * Math.sin(t * 3);
    R.pod.glowMat.emissiveIntensity = 0.8 + 0.3 * Math.sin(t * 5);
    for (i = 0; i < R.pod.smoke.length; i++) {
      var rise = (t * 0.22 + i * 0.25) % 1;
      R.pod.smoke[i].position.set(0.15 + i * 0.3 + Math.sin(t * 0.9 + i) * 0.18, 1.0 + i * 0.25 + rise * 0.9, -0.2 + i * 0.12);
      R.pod.smoke[i].scale.setScalar(0.55 + rise * 0.7);
    }
    var emerge = ss(1.0, 7.2, lt);
    var move = ss(7.2, 11.0, lt);
    var kx = mix(mix(3.9, 2.25, emerge), 0.95, move);
    var kz = mix(mix(0.9, 0.55, emerge), 1.05, move);
    var ky = mix(0.45, 0.85, emerge);
    var appear = ss(0.5, 1.4, lt);
    if (appear > 0.03) {
      var kTalk = CH.talking(t, "kiko");
      var ku = CH.poseKiko(c.kiko, zx, kx, ky, kz, 0.15, t, { ph: 0.4, arms: kTalk ? 0.55 : 0.1, ringSpeed: lt > 27 ? 6 : 2.8 });
      if (lt < 9.4) ku.glowMat.emissiveIntensity = 0.35 + 0.4 * Math.abs(Math.sin(t * 17));
    }
    var gather = ss(5.0, 11.0, lt);
    var gw = (gather > 0.02 && gather < 0.98) ? 1 : 0;
    var aa = CH.talking(t, "amir"), sa = CH.talking(t, "sara"), da = CH.talking(t, "danial");
    CH.poseKid(c.amir, {
      zx: zx, x: mix(0.5, 0.1, gather), z: mix(1.62, 1.98, gather), ry: mix(0.25, 0.3, gather),
      walk: { phase: 5 + gather * 7, amt: gw },
      gesture: aa ? 1 : 0, headPitch: -0.1, headYaw: 0.15, talk: aa,
      bob: Math.sin(t * 1.9) * 0.025
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: mix(-0.45, -0.95, gather), z: mix(1.58, 1.4, gather), ry: mix(0.25, 0.4, gather),
      walk: { phase: 2 + gather * 7, amt: gw },
      gesture: sa ? 1 : 0, headPitch: -0.1, headYaw: 0.25, talk: sa,
      bob: Math.sin(t * 1.7 + 1) * 0.025
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: mix(1.6, 1.72, gather), z: mix(1.35, 1.82, gather), ry: mix(0.3, -0.3, gather),
      walk: { phase: 8 + gather * 9, amt: gw },
      gesture: da ? 1 : 0, headPitch: 0.02, headYaw: -0.15, talk: da,
      bob: Math.sin(t * 2.1 + 0.5) * 0.025
    }, t);
  };

  // ---------- BABAK 4: ISYARAT DARI BENGKEL ----------
  CH.scenes[3] = function (lt, t, ctx, R) {
    var zx = 0, c = ctx.cast, i;
    var go = ss(18, 28.6, lt);
    var wAmt = ss(17.6, 18.4, lt) * (1 - ss(28.2, 29.0, lt));
    var wPh = lt * 8.4;
    var sigVis = ss(1.5, 3.5, lt) * (1 - ss(20.0, 22.5, lt));
    if (sigVis > 0.02) {
      R.signal.group.visible = true;
      R.signal.group.position.y = 6.8 + Math.sin(t * 1.2) * 0.25;
      for (i = 0; i < R.signal.rings.length; i++) {
        var rr = R.signal.rings[i];
        rr.scale.setScalar((0.75 + 0.25 * Math.sin(t * 3.0 - i * 1.1)) * sigVis + 0.4);
        R.signal.mats[i].opacity = Math.max(0, (0.5 + 0.35 * Math.sin(t * 3.0 - i * 1.1)) * sigVis);
      }
      R.signal.core.rotation.y = t * 2.2;
      R.signal.core.scale.setScalar(0.9 + 0.2 * Math.sin(t * 5));
    }
    var ryTurn = ss(17.5, 19.5, lt);
    ctx.tablet.visible = true;
    var da = CH.talking(t, "danial"), aa = CH.talking(t, "amir"), sa = CH.talking(t, "sara");
    var tabletLook = 1 - ss(12.5, 14.5, lt);
    CH.poseKid(c.danial, {
      zx: zx, x: 1.45 - 7.4 * go, z: 1.65, ry: mix(-0.2, -1.45, ryTurn),
      walk: { phase: wPh + 1.5, amt: wAmt },
      armL: { x: -1.15, z: -0.12 },
      armR: da ? { x: -1.1 + Math.sin(t * 4.6) * 0.2, z: 0.32 } : { x: -0.92 + Math.sin(t * 5.2) * 0.14, z: 0.22 },
      headPitch: 0.3 * tabletLook - 0.04 * (1 - tabletLook), headYaw: -0.08, talk: da
    }, t);
    CH.poseKid(c.amir, {
      zx: zx, x: 0.05 - 7.2 * go, z: 1.9 - 0.5 * go, ry: mix(0.25, -1.45, ryTurn),
      walk: { phase: wPh, amt: wAmt },
      gesture: (aa && go < 0.5) ? 1 : 0,
      armR: (aa && go >= 0.5) ? { x: -1.4, z: 2.0 } : undefined,
      headPitch: -0.06, headYaw: mix(0.0, 0.2, tabletLook), talk: aa
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: -0.85 - 7.2 * go, z: 1.35 - 0.35 * go, ry: mix(0.4, -1.45, ryTurn),
      walk: { phase: wPh + 2.2, amt: wAmt },
      gesture: (sa && go < 0.5) ? 1 : 0,
      headPitch: -0.05, headYaw: 0.15 * tabletLook, talk: sa
    }, t);
    CH.poseKiko(c.kiko, zx, 0.75 - 7.2 * go, 0.85, 0.95 + 0.1 * go, mix(0.1, -1.35, ryTurn), t, {
      ph: 1.1, arms: 0.25, ringSpeed: 2.8 + 3 * go, tiltX: -0.12 * wAmt
    });
  };

  // ---------- BABAK 5: BENGKEL TOK RAHIM ----------
  CH.scenes[4] = function (lt, t, ctx, R) {
    var zx = 100, c = ctx.cast, w = ctx.zones.workshop.refs;
    w.core.visible = false;
    w.glowRingMat.emissiveIntensity = 0.35 + 0.12 * Math.sin(t * 3.1);
    w.machineLight.intensity = 0.42 + 0.1 * Math.sin(t * 2.7);
    R.socket.ring.visible = true;
    R.socket.ring.rotation.z = t * 0.6;
    R.socket.glowMat.opacity = 0.45 + 0.35 * Math.sin(t * 4);
    var ent = ss(0.2, 7.0, lt);
    var wAmt = ss(0.3, 0.9, lt) * (1 - ss(6.0, 7.0, lt));
    var wPh = lt * 8.0;
    var turn = ss(5.5, 7.4, lt);
    var ra = CH.talking(t, "rahim"), aa = CH.talking(t, "amir"), sa = CH.talking(t, "sara"), da = CH.talking(t, "danial");
    var surprise = Math.exp(-Math.pow((lt - 8.1) / 0.8, 2));
    var stroke = ss(17.5, 19.0, lt) * (1 - ss(25.0, 26.2, lt));
    var leave = ss(25.5, 30.0, lt);
    CH.poseKid(c.rahim, {
      zx: zx, x: mix(-1.3, 0.0, leave), z: mix(1.0, 0.65, leave),
      ry: mix(0.45, 1.15, leave),
      walk: { phase: lt * 6.5, amt: (leave > 0.02 && leave < 0.98) ? 1 : 0 },
      bob: Math.abs(Math.sin(t * 8)) * 0.03 * surprise,
      armL: surprise > 0.1 ? { x: -0.3 * surprise, z: -2.0 * surprise } : undefined,
      armR: surprise > 0.1 ? { x: -0.3 * surprise, z: 2.0 * surprise } : (stroke > 0.1 ? { x: -2.25 * stroke, z: -0.45 * stroke } : undefined),
      gesture: (ra && stroke < 0.3 && surprise < 0.3) ? 1 : 0,
      headPitch: stroke * 0.15, headYaw: mix(0.15, 0.3, leave), talk: ra
    }, t);
    CH.poseKid(c.amir, {
      zx: zx, x: mix(4.2, 0.1, ent), z: mix(3.3, 2.0, ent), ry: mix(-1.25, 0.3, turn),
      walk: { phase: wPh, amt: wAmt }, gesture: aa ? 1 : 0,
      headPitch: -0.02, headYaw: 0.1, talk: aa, bob: Math.sin(t * 1.9) * 0.02
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: mix(3.4, -0.85, ent), z: mix(3.4, 2.05, ent), ry: mix(-1.25, 0.38, turn),
      walk: { phase: wPh + 2.1, amt: wAmt }, gesture: sa ? 1 : 0,
      headPitch: -0.03, headYaw: 0.12, talk: sa, bob: Math.sin(t * 1.7 + 1) * 0.02
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: mix(4.6, 0.85, ent), z: mix(3.5, 2.15, ent), ry: mix(-1.25, 0.2, turn),
      walk: { phase: wPh + 3.4, amt: wAmt }, gesture: da ? 1 : 0,
      headPitch: 0.02, headYaw: -0.1, talk: da, bob: Math.sin(t * 2.0 + 0.5) * 0.02
    }, t);
    CH.poseKiko(c.kiko, zx, mix(4.1, 0.35, ent), 0.85, mix(3.0, 1.5, ent), mix(-1.1, 0.15, turn), t, {
      ph: 0.7, arms: 0.15, tiltX: -0.1 * wAmt
    });
  };
})();
