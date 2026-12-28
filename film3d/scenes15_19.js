/* Babak 16-20 (indeks 15-19): kristal tenaga, perlumbaan pulang, misi terakhir, kampung, roti canai. */
(function () {
  "use strict";
  var CH = window.CHOREO3D, F = window.F3D;
  var mix = CH.mix, ss = CH.ss, PI = Math.PI;

  // ---------- BABAK 16: KRISTAL TENAGA ----------
  CH.scenes[15] = function (lt, t, ctx, R) {
    var zx = 300, c = ctx.cast, cv = ctx.zones.cave.refs, i;
    var warn = ss(13.5, 15.0, lt);
    var run = ss(23.0, 30.0, lt);
    var ryTurn = ss(22.4, 23.6, lt);
    var wAmt = ss(22.6, 23.4, lt) * (1 - ss(28.8, 30.0, lt));
    var wPh = lt * 8.4;
    var ka = CH.talking(t, "kiko"), aa = CH.talking(t, "amir");
    var pickup = ss(20.2, 22.9, lt);
    var watch = ss(19.8, 20.6, lt) * (1 - ss(22.4, 23.4, lt));
    if (warn > 0.01) {
      cv.pedLight.color.copy(F.C(0xff7a4a));
      cv.pedLight.intensity = 1.2 + warn * (0.5 + 0.5 * Math.sin(t * 10));
      cv.purpleLight.color.copy(F.C(0xff5a7a));
      cv.purpleLight.intensity = 0.8 + warn * 0.4 * Math.sin(t * 9);
      for (i = 0; i < cv.crystalMats.length; i++) cv.crystalMats[i].emissiveIntensity = 1.2 + warn * 0.5 * Math.abs(Math.sin(t * 7 + i));
    }
    var ku = CH.poseKiko(c.kiko, zx, mix(-1.0, 4.6, run), 1.0, mix(1.8, 1.6, run), mix(0.25, PI / 2, ryTurn), t, {
      ph: 0.3, arms: ka ? 0.45 : 0.15, ringSpeed: (ka || run > 0.1) ? 5.5 : 2.8,
      tiltX: -0.15 * run, sway: 0.08
    });
    if (warn > 0.3) {
      ku.glowMat.emissive.copy(F.C(0xff7a3a));
      ku.glowMat.emissiveIntensity = 1.4 + 0.6 * Math.sin(t * 11);
    }
    var sx = mix(0.45, 4.9, run);
    var sz = mix(2.1, 1.8, run);
    if (lt > 20.2) {
      cv.pedCrystal.visible = false;
      cv.beam.visible = false;
      R.carry.group.visible = true;
      var sy = mix(1.75, 1.25, ss(20.4, 22.8, lt));
      var cx = mix(0, sx + 0.25, pickup);
      var cz = mix(0, sz + 0.35, pickup);
      var cy = sy + Math.sin(pickup * PI) * 0.55 + Math.abs(Math.sin(wPh)) * 0.03 * wAmt;
      R.carry.group.position.set(zx + cx, cy, cz);
      R.carry.ring.rotation.z = t * 3;
      R.carry.ring.rotation.x = PI / 2 + 0.3 * Math.sin(t * 2);
      R.carry.core.rotation.y = t * 1.6;
      R.carry.light.intensity = 0.9 + 0.3 * Math.sin(t * 7);
    }
    CH.poseKid(c.amir, {
      zx: zx, x: -0.5 + 4.7 * run, z: 2.5 + 0.1 * run, ry: mix(0.15, PI / 2, ryTurn),
      walk: { phase: wPh + 1.2, amt: wAmt },
      gesture: (aa && run < 0.1) ? 1 : 0,
      headPitch: -0.05 - 0.22 * watch, headYaw: 0.25 * watch, talk: aa
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: sx, z: sz, ry: mix(0.0, PI / 2, ryTurn),
      walk: { phase: wPh, amt: wAmt },
      armR: (lt > 20.2 && wAmt < 0.1) ? { x: -1.25, z: 0.15 } : undefined,
      headPitch: -0.05 - 0.2 * pickup * (1 - run), headYaw: 0.0, talk: false
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: 1.15 + 4.45 * run, z: 2.5 - 0.2 * run, ry: mix(-0.2, PI / 2, ryTurn),
      walk: { phase: wPh + 2.4, amt: wAmt },
      headPitch: -0.05 - 0.22 * watch, headYaw: 0.22 * watch, talk: false
    }, t);
  };

  // ---------- BABAK 17: PERLUMBAAN PULANG ----------
  CH.scenes[16] = function (lt, t, ctx, R) {
    var zx = 100, c = ctx.cast, w = ctx.zones.workshop.refs, i;
    var insT = 24.6;
    var stab = ss(insT, insT + 1.3, lt);
    var alarm = 1 - stab;
    if (stab < 0.5) {
      w.core.visible = false;
      w.glowRingMat.emissiveIntensity = 0.35 + 0.8 * Math.abs(Math.sin(t * 12));
      w.machineLight.intensity = 0.42 + (0.3 + 0.5 * Math.abs(Math.sin(t * 11))) * alarm;
    } else {
      w.core.visible = true;
      w.core.scale.setScalar(0.85 + 0.15 * stab);
      w.coreMat.emissiveIntensity = 0.7 + 1.2 * stab + 0.25 * Math.sin(t * 6);
      w.glowRingMat.emissiveIntensity = 0.5 + 1.3 * stab + 0.15 * Math.sin(t * 5);
      w.machineLight.intensity = 0.5 + 0.9 * stab + 0.1 * Math.sin(t * 5);
    }
    R.socket.ring.visible = lt < insT;
    R.socket.ring.rotation.z = t * (2.0 + 2.0 * alarm);
    R.socket.glowMat.opacity = 0.45 + 0.35 * Math.sin(t * (6 + 3 * alarm));
    if (alarm > 0.02) {
      R.beacon.mesh.visible = true;
      R.beacon.mat.emissiveIntensity = 0.2 + alarm * (1.3 + 0.75 * Math.sin(t * 10));
      w.alarmLight.intensity = alarm * (1.2 + 0.6 * Math.sin(t * 10));
      R.hazard.visible = true;
      R.hazard.material.opacity = alarm * (0.3 + 0.25 * Math.sin(t * 10));
    }
    if (lt > 2.0 && lt < insT - 0.4) CH.sparks(R, 2.6, 1.9, 1.1, lt, true);
    var ra = CH.talking(t, "rahim"), sa = CH.talking(t, "sara"), da = CH.talking(t, "danial");
    var runIn = ss(0.0, 14.0, lt);
    var wAmt = ss(0.0, 0.6, lt) * (1 - ss(13.4, 14.4, lt));
    var wPh = lt * 9.0;
    var dash = ss(26.6, 30.0, lt);
    function ryOf(markRy) {
      return mix(mix(1.45, markRy, ss(12.6, 14.2, lt)), 1.3, ss(26.6, 27.4, lt));
    }
    // Rahim
    CH.poseKid(c.rahim, {
      zx: zx, x: mix(1.2, 1.9, dash), z: mix(1.2, 1.35, dash), ry: mix(-0.35, 0.9, dash),
      walk: { phase: lt * 6.5, amt: (dash > 0.02 && dash < 0.98) ? 1 : 0 },
      gesture: ra ? 1 : 0,
      armL: (!ra && lt < 13) ? { x: -0.3, z: -1.5 - 0.2 * Math.sin(t * 6) } : undefined,
      headPitch: 0.0, headYaw: -0.15, talk: ra,
      bob: Math.sin(t * 1.8) * 0.03 + Math.abs(Math.sin(t * 4)) * 0.06 * stab * (1 - dash)
    }, t);
    // Sara + kristal
    var sx = mix(mix(-6.3, -0.7, runIn), 2.9, dash);
    var sz = mix(mix(3.3, 2.05, runIn), 2.15, dash);
    var sWalk = Math.min(1, wAmt + dash);
    var fly = ss(20.2, insT - 0.2, lt);
    var sHold = ss(14.0, 15.2, lt);
    if (lt < insT) {
      R.carry.group.visible = true;
      var hx, hy, hz;
      if (lt < 20.2) {
        hx = mix(sx + 0.42, sx + 0.18, sHold);
        hy = 1.15 + Math.abs(Math.sin(wPh)) * 0.04 * wAmt;
        hz = mix(sz + 0.02, sz + 0.36, sHold);
      } else {
        var p0x = sx + 0.18, p0y = 1.2, p0z = sz + 0.36;
        hx = mix(p0x, 2.4, fly);
        hy = mix(p0y, 2.05, fly) + Math.sin(fly * PI) * 0.55;
        hz = mix(p0z, 0.96, fly);
      }
      R.carry.group.position.set(zx + hx, hy, hz);
      R.carry.ring.rotation.z = t * 3.4;
      R.carry.core.rotation.y = t * 1.7;
      R.carry.light.intensity = 0.9 + 0.3 * Math.sin(t * 7);
    }
    var held = lt < 20.6;
    CH.poseKid(c.sara, {
      zx: zx, x: sx, z: sz, ry: ryOf(0.25),
      walk: { phase: wPh + 2.0, amt: sWalk },
      armL: held ? { x: -1.05, z: -0.18 } : undefined,
      armR: held ? { x: -1.05, z: 0.18 } : undefined,
      headPitch: -0.05 + 0.08 * stab, headYaw: 0.15, talk: sa,
      bob: Math.abs(Math.sin(t * 4.5)) * 0.05 * stab * (1 - dash)
    }, t);
    // Amir
    CH.poseKid(c.amir, {
      zx: zx, x: mix(mix(-5.5, 0.0, runIn), 3.5, dash), z: mix(mix(3.3, 2.0, runIn), 1.85, dash),
      ry: ryOf(0.1), walk: { phase: wPh + 1.0, amt: Math.min(1, wAmt + dash) },
      headPitch: -0.05 - 0.08 * stab, headYaw: 0.12, talk: false,
      bob: Math.abs(Math.sin(t * 4.3)) * 0.05 * stab * (1 - dash)
    }, t);
    // Danial
    CH.poseKid(c.danial, {
      zx: zx, x: mix(mix(-4.7, 0.8, runIn), 3.9, dash), z: mix(mix(3.4, 2.3, runIn), 2.05, dash),
      ry: ryOf(0.15), walk: { phase: wPh + 3.0, amt: Math.min(1, wAmt + dash) },
      gesture: (da && lt < 26) ? 1 : 0,
      headPitch: -0.06 + 0.05 * stab,
      headYaw: 0.12 + 0.25 * Math.sin(t * 2.2) * (lt > 16 && lt < 20 ? 1 : 0),
      talk: da, bob: Math.abs(Math.sin(t * 4.2)) * 0.05 * stab * (1 - dash)
    }, t);
    // KIKO
    CH.poseKiko(c.kiko, zx, mix(mix(-5.8, -0.2, runIn), 3.2, dash), 0.92, mix(mix(3.2, 1.6, runIn), 1.9, dash),
      mix(mix(1.35, 0.1, ss(12.6, 14.2, lt)), 1.25, ss(26.6, 27.4, lt)), t, {
        ph: 0.5, arms: 0.25, ringSpeed: 2.8 + 2.5 * stab,
        tiltX: -0.12 * (wAmt + dash), sway: 0.08,
        bob: 0.1 * Math.sin(t * 2.2) + Math.abs(Math.sin(t * 5)) * 0.2 * stab * (1 - dash)
      });
  };

  // ---------- BABAK 18: MISI TERAKHIR ----------
  CH.scenes[17] = function (lt, t, ctx, R) {
    var zx = 100, c = ctx.cast, w = ctx.zones.workshop.refs;
    var sa = CH.talking(t, "sara"), da = CH.talking(t, "danial"), aa = CH.talking(t, "amir");
    var reach = ss(13.8, 14.8, lt) * (1 - ss(17.6, 18.8, lt));
    var pulled = ss(15.0, 16.0, lt);
    var cheer = ss(16.5, 17.4, lt) * (1 - 0.55 * ss(21.5, 24.0, lt));
    var surge = ss(15.3, 16.1, lt) * (1 - ss(21.5, 25.0, lt));
    var confuse = ss(10.0, 10.8, lt) * (1 - ss(13.2, 14.0, lt));
    w.leverArm.rotation.x = 0.95 * pulled;
    w.core.visible = true;
    w.core.scale.setScalar(1 + 0.12 * surge * (0.6 + 0.4 * Math.sin(t * 12)));
    w.coreMat.emissiveIntensity = 1.75 + 0.35 * Math.sin(t * 4.5) + 1.2 * surge * (0.7 + 0.3 * Math.sin(t * 12));
    w.glowRingMat.emissiveIntensity = 1.6 + 0.25 * Math.sin(t * 5) + 0.8 * surge;
    w.machineLight.intensity = 1.15 + 0.2 * Math.sin(t * 5) + 0.6 * surge;
    w.ring1.rotation.y = t * (1.4 + 2.8 * surge);
    w.ring2.rotation.y = -t * (1.05 + 2.2 * surge);
    if (lt > 15.6 && lt < 18.0) CH.sparks(R, 4.9, 1.5, 1.95, lt, true);
    CH.poseKid(c.rahim, {
      zx: zx, x: 2.35, z: 1.3, ry: 0.85,
      bob: Math.sin(t * 1.8) * 0.03 + Math.abs(Math.sin(t * 5)) * 0.05 * cheer,
      armR: cheer > 0.1 ? { x: -0.4, z: 1.6 * cheer + 0.15 * Math.sin(t * 5) } : undefined,
      headPitch: 0.02, headYaw: 0.15, talk: false
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: 3.2, z: 2.35, ry: 0.75,
      bob: Math.sin(t * 1.7 + 1) * 0.025 + Math.abs(Math.sin(t * 5.5)) * 0.09 * cheer,
      armR: (sa || lt < 10) ? { x: -0.85, z: 1.3 + 0.12 * Math.sin(t * 5) } :
        (cheer > 0.1 ? { x: -0.4, z: 1.85 * cheer + 0.2 * Math.sin(t * 6) } : undefined),
      armL: cheer > 0.1 ? { x: -0.4, z: -1.85 * cheer - 0.2 * Math.sin(t * 6) } : undefined,
      headPitch: -0.05, headYaw: -0.2, talk: sa
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: 6.05, z: 2.05, ry: -0.35,
      bob: Math.sin(t * 2.0 + 0.4) * 0.025 + Math.abs(Math.sin(t * 5.5)) * 0.09 * cheer,
      armR: reach > 0.05 ? { x: -1.35 * reach, z: 0.15 * reach } :
        (da ? { x: -1.15 + 0.2 * Math.sin(t * 4.6), z: 0.3 } :
          (confuse > 0.1 ? { x: -0.4, z: 1.35 * confuse * (0.6 + 0.4 * Math.sin(t * 3.5)) } : undefined)),
      armL: cheer > 0.1 ? { x: -0.4, z: -1.85 * cheer - 0.2 * Math.sin(t * 6 + 1) } :
        (confuse > 0.1 ? { x: -0.4, z: -1.35 * confuse * (0.6 - 0.4 * Math.sin(t * 3.5)) } : undefined),
      headPitch: confuse * 0.08, headYaw: confuse * 0.5 * Math.sin(t * 2.6) + (da ? 0.15 : 0), talk: da
    }, t);
    CH.poseKid(c.amir, {
      zx: zx, x: 4.05, z: 2.85, ry: 0.25,
      bob: Math.sin(t * 1.9 + 0.7) * 0.025 + Math.abs(Math.sin(t * 5.5 + 0.6)) * 0.09 * cheer,
      gesture: (aa && cheer < 0.3) ? 1 : 0,
      armL: cheer > 0.1 ? { x: -0.4, z: -1.85 * cheer - 0.2 * Math.sin(t * 6 + 2) } : undefined,
      armR: (cheer > 0.1 && !aa) ? { x: -0.4, z: 1.85 * cheer + 0.2 * Math.sin(t * 6) } : undefined,
      headPitch: -0.04, headYaw: 0.2, talk: aa
    }, t);
    CH.poseKiko(c.kiko, zx, 3.75, 1.0, 1.75, 0.15, t, {
      ph: 0.6, arms: 0.25 + 0.3 * cheer, ringSpeed: 2.8 + 5 * surge + 2 * cheer,
      bob: 0.1 * Math.sin(t * 2.2) + Math.abs(Math.sin(t * 5.5)) * 0.24 * cheer, sway: 0.1
    });
  };

  // ---------- BABAK 19: KAMPUNG KEMBALI TENANG ----------
  CH.scenes[18] = function (lt, t, ctx, R) {
    var zx = 0, c = ctx.cast, i;
    R.roti.visible = true;
    R.pod.group.visible = true;
    R.pod.light.intensity = 0.25;
    R.pod.glowMat.emissiveIntensity = 0.5 + 0.2 * Math.sin(t * 3);
    for (i = 0; i < R.pod.smoke.length; i++) {
      R.pod.smoke[i].position.set(0.15 + i * 0.3, 1.05 + i * 0.35, -0.2 + i * 0.12);
      R.pod.smoke[i].scale.setScalar(0.55 + i * 0.1);
    }
    var ra = CH.talking(t, "rahim"), aa = CH.talking(t, "amir");
    var deflate = ss(22.6, 24.2, lt);
    var face = ss(22.8, 23.8, lt) * (1 - ss(27.0, 28.0, lt));
    var chuck = ss(22.5, 23.5, lt);
    CH.poseKid(c.rahim, {
      zx: zx, x: -1.0, z: 1.25, ry: 0.35,
      bob: Math.sin(t * 1.8) * 0.025 + Math.abs(Math.sin(t * 7)) * 0.03 * chuck,
      gesture: ra ? 1 : 0, headPitch: 0.02, headYaw: 0.25 * chuck, talk: ra, lean: 0.05 * chuck
    }, t);
    CH.poseKid(c.amir, {
      zx: zx, x: 0.0, z: 2.15, ry: 0.1,
      bob: Math.sin(t * 1.9 + 0.7) * 0.025 - 0.03 * deflate,
      lean: 0.2 * deflate, gesture: (aa && deflate < 0.4) ? 1 : 0,
      armR: (aa && deflate >= 0.4) ? { x: -0.3, z: 0.2 } : undefined,
      headPitch: -0.04 + 0.26 * deflate, headYaw: 0.1, talk: aa
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: 0.95 + 0.2 * face, z: 1.95, ry: -0.15 + 0.5 * face,
      bob: Math.abs(Math.sin(t * 5.2)) * 0.06 * face + Math.sin(t * 1.7 + 1) * 0.02 * (1 - face),
      armR: face > 0.05 ? { x: -0.3, z: 2.05 + 0.12 * Math.sin(t * 9) } : undefined,
      headPitch: -0.04, headYaw: 0.15 * face, talk: false
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: 1.9 - 0.2 * face, z: 2.25, ry: -0.2 - 0.5 * face,
      bob: Math.abs(Math.sin(t * 5.2 + 0.3)) * 0.06 * face + Math.sin(t * 2.0 + 0.4) * 0.02 * (1 - face),
      armR: face > 0.05 ? { x: -0.3, z: 2.05 + 0.12 * Math.sin(t * 9) } : undefined,
      headPitch: -0.04, headYaw: -0.1 * face, talk: false
    }, t);
    CH.poseKiko(c.kiko, zx, 1.45, 0.95, 1.55, -0.05, t, {
      ph: 0.3, arms: 0.3, ringSpeed: chuck > 0.3 ? 4.4 : 2.8,
      bob: 0.1 * Math.sin(t * 2.2) + Math.abs(Math.sin(t * 4.4)) * 0.12 * chuck, sway: 0.12
    });
  };

  // ---------- BABAK 20: ROTI CANAI & PLOT TWIST ----------
  CH.scenes[19] = function (lt, t, ctx, R) {
    var zx = 0, c = ctx.cast, vr = ctx.zones.village.refs, i;
    R.roti.visible = true;
    R.pod.group.visible = true;
    R.pod.light.intensity = 0.22;
    R.pod.glowMat.emissiveIntensity = 0.45 + 0.2 * Math.sin(t * 3);
    for (i = 0; i < R.pod.smoke.length; i++) {
      R.pod.smoke[i].position.set(0.15 + i * 0.3, 1.05 + i * 0.35, -0.2 + i * 0.12);
      R.pod.smoke[i].scale.setScalar(0.55 + i * 0.1);
    }
    vr.ffMat.opacity = 0.85 + 0.2 * Math.sin(t * 2.3);
    var ka = CH.talking(t, "kiko"), aa = CH.talking(t, "amir"), da = CH.talking(t, "danial");
    var grow = ss(6.5, 23.5, lt);
    var N = R.newObject;
    N.group.visible = true;
    N.group.scale.setScalar(0.55 + 1.35 * grow);
    N.group.position.y = 9.2 + 0.4 * Math.sin(t * 1.3) + 0.3 * grow;
    N.group.rotation.y = Math.sin(t * 0.8) * 0.25;
    N.beamMat.opacity = 0.06 + 0.14 * (0.5 + 0.5 * Math.sin(t * 4.2));
    N.core.scale.set(1 + 0.2 * Math.sin(t * 6), 0.6 + 0.12 * Math.sin(t * 6), 1 + 0.2 * Math.sin(t * 6));
    var alert = ss(7.0, 8.0, lt);
    var look = ss(8.2, 10.2, lt);
    var hold = ss(15.4, 16.4, lt) * (1 - ss(20.2, 21.0, lt));
    var bite = ss(20.2, 21.2, lt);
    R.handRoti.visible = true;
    var ku = CH.poseKiko(c.kiko, zx, 0.1 + 0.35 * alert, 0.95 + 0.2 * alert, 1.15, 0.05 + 0.45 * alert, t, {
      ph: 0.4, arms: ka ? 0.5 : (alert > 0.3 ? 0.35 : 0.12), ringSpeed: 2.8 + 4.5 * alert, sway: 0.08,
      bob: 0.1 * Math.sin(t * 2.2) + 0.06 * alert
    });
    if (alert > 0.2) {
      ku.glowMat.emissive.copy(F.C(0xff7a3a));
      ku.glowMat.emissiveIntensity = 1.4 + 0.6 * Math.sin(t * 11);
    }
    CH.poseKid(c.rahim, {
      zx: zx, x: -0.5, z: 1.2, ry: 0.3 + 0.3 * look,
      bob: Math.sin(t * 1.8) * 0.025 + (1 - look) * Math.abs(Math.sin(t * 5)) * 0.015,
      headPitch: -0.03 - 0.34 * look, headYaw: 0.35 * look, talk: false
    }, t);
    var excite = ss(13.4, 14.2, lt);
    CH.poseKid(c.amir, {
      zx: zx, x: 1.45, z: 1.9, ry: -0.25 + 0.45 * look,
      bob: Math.sin(t * 1.9 + 0.7) * 0.025 + Math.abs(Math.sin(t * 5.5)) * 0.07 * excite,
      armR: (aa || excite > 0.3) ? { x: -0.9, z: 1.5 + 0.25 * Math.sin(t * 6) } : undefined,
      headPitch: -0.05 - 0.35 * look, headYaw: 0.3 * look + (aa ? 0.15 : 0), talk: aa
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: -0.85, z: 1.8, ry: 0.4 + 0.35 * look,
      bob: Math.sin(t * 1.7 + 1) * 0.025,
      headPitch: -0.04 - 0.32 * look, headYaw: 0.35 * look, talk: false
    }, t);
    var raise = Math.max(hold, bite);
    CH.poseKid(c.danial, {
      zx: zx, x: 0.55, z: 1.85, ry: 0.1 + 0.35 * look,
      bob: Math.sin(t * 2.0 + 0.4) * 0.025 + Math.abs(Math.sin(t * 5)) * 0.05 * hold,
      armR: raise > 0.05 ? { x: mix(-1.2, -2.3, bite), z: mix(0.5, -0.4, bite) } : undefined,
      headPitch: -0.04 - 0.3 * look - 0.08 * bite, headYaw: 0.15 * look, talk: da
    }, t);
  };
})();
