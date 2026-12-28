/* Babak 6-10 (indeks 5-9): makmal rahsia, mesin kristal, sarung tangan, larian, dusun durian. */
(function () {
  "use strict";
  var CH = window.CHOREO3D;
  var mix = CH.mix, ss = CH.ss;

  function missingMachine(w, t, alarm) {
    w.core.visible = false;
    w.glowRingMat.emissiveIntensity = 0.35 + alarm * 0.75 * Math.abs(Math.sin(t * 12));
    w.machineLight.intensity = 0.42 + 0.1 * Math.sin(t * 2.7) + alarm * (0.25 + 0.45 * Math.abs(Math.sin(t * 11)));
  }

  // ---------- BABAK 6: MAKMAL RAHSIA ----------
  CH.scenes[5] = function (lt, t, ctx, R) {
    var zx = 100, c = ctx.cast, w = ctx.zones.workshop.refs;
    missingMachine(w, t, 0);
    R.socket.ring.visible = true;
    R.socket.ring.rotation.z = t * 0.5;
    R.socket.glowMat.opacity = 0.4 + 0.25 * Math.sin(t * 3.4);
    var ra = CH.talking(t, "rahim"), aa = CH.talking(t, "amir"), sa = CH.talking(t, "sara"), da = CH.talking(t, "danial");
    var step = ss(11.5, 13.5, lt) * (1 - ss(22.5, 25.0, lt));
    var laugh = ss(18.0, 18.6, lt) * (1 - ss(21.4, 22.2, lt));
    var open = ss(24.2, 25.2, lt) * (1 - ss(27.0, 28.0, lt));
    var leave = ss(27.4, 30.0, lt);
    CH.poseKid(c.rahim, {
      zx: zx, x: mix(-1.1, 0.0, leave), z: mix(0.95, 0.72, leave), ry: mix(0.55, 1.1, leave),
      walk: { phase: lt * 6.5, amt: (leave > 0.02 && leave < 0.98) ? 1 : 0 },
      bob: Math.abs(Math.sin(t * 8.5)) * 0.03 * laugh,
      gesture: (ra && laugh < 0.4) ? 1 : 0,
      armR: laugh >= 0.4 ? { x: -0.5, z: 0.9 + 0.25 * Math.sin(t * 9) } : undefined,
      headPitch: 0.04, headYaw: mix(0.15, 0.28, leave), talk: ra
    }, t);
    CH.poseKid(c.amir, {
      zx: zx, x: 0.35, z: 1.95, ry: 0.2, bob: Math.sin(t * 1.9) * 0.025,
      gesture: aa ? 1 : 0, headPitch: -0.03, headYaw: 0.12, talk: aa
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: 1.15, z: 1.65, ry: 0.35, bob: Math.sin(t * 1.7 + 1) * 0.025,
      gesture: (sa && open < 0.4) ? 1 : 0,
      armL: open >= 0.4 ? { x: -0.5, z: -1.7 - 0.12 * Math.sin(t * 5) } : undefined,
      armR: open >= 0.4 ? { x: -0.5, z: 1.7 + 0.12 * Math.sin(t * 5) } : undefined,
      headPitch: -0.08, headYaw: 0.1, talk: sa
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: mix(-0.15, -0.62, step), z: mix(2.15, 1.98, step), ry: 0.15,
      lean: 0.12 * step, bob: Math.sin(t * 2.0 + 0.5) * 0.025,
      gesture: da ? 1 : 0, headPitch: -0.04, headYaw: 0.08, talk: da
    }, t);
    CH.poseKiko(c.kiko, zx, 1.6, 0.85, 1.3, -0.15, t, {
      ph: 0.3, arms: 0.15, ringSpeed: (da ? 5.2 : 2.8), tiltX: -0.05
    });
  };

  // ---------- BABAK 7: MESIN KRISTAL ----------
  CH.scenes[6] = function (lt, t, ctx, R) {
    var zx = 100, c = ctx.cast, w = ctx.zones.workshop.refs;
    var alarm = ss(24.5, 25.2, lt);
    missingMachine(w, t, alarm);
    R.socket.ring.visible = true;
    R.socket.ring.rotation.z = t * (0.5 + alarm * 2.5);
    R.socket.glowMat.opacity = 0.45 + 0.3 * Math.sin(t * (4 + alarm * 5));
    if (alarm > 0.01) {
      R.beacon.mesh.visible = true;
      R.beacon.mat.emissiveIntensity = alarm * (1.4 + 0.8 * Math.sin(t * 9));
      w.alarmLight.intensity = alarm * (1.2 + 0.6 * Math.sin(t * 9));
      R.hazard.visible = true;
      R.hazard.material.opacity = alarm * (0.3 + 0.25 * Math.sin(t * 9));
    }
    var ra = CH.talking(t, "rahim"), sa = CH.talking(t, "sara"), da = CH.talking(t, "danial"), ka = CH.talking(t, "kiko");
    var sStep = ss(10.8, 12.4, lt) * (1 - ss(18.0, 20.0, lt));
    var rise = ss(15.0, 17.0, lt);
    var hands = ss(21.0, 22.0, lt) * (1 - ss(24.4, 25.4, lt));
    var raLook = ss(6.0, 7.0, lt) * (1 - ss(10.5, 11.5, lt));
    CH.poseKid(c.rahim, {
      zx: zx, x: 1.0, z: 1.35, ry: 0.35, bob: Math.sin(t * 1.8) * 0.02,
      armR: (raLook > 0.05 && !ra) ? { x: -0.4, z: 1.25 * raLook + 0.08 * Math.sin(t * 4) } : undefined,
      gesture: ra ? 1 : 0, headPitch: 0.02, headYaw: mix(0.18, 0.4, raLook) + alarm * 0.2 * Math.sin(t * 3), talk: ra,
      lean: -0.06 * alarm
    }, t);
    CH.poseKid(c.amir, {
      zx: zx, x: -0.55, z: 2.15, ry: 0.3, bob: Math.sin(t * 1.9 + 0.6) * 0.025,
      gesture: alarm > 0.4 ? 0 : 0,
      armR: alarm > 0.3 ? { x: -0.5, z: 0.5 + 0.1 * Math.sin(t * 6) } : undefined,
      headPitch: -0.02 - alarm * 0.1, headYaw: 0.15 + alarm * 0.3 * Math.sin(t * 2.4), lean: -0.08 * alarm
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: 0.2 + 0.3 * sStep, z: 1.85, ry: 0.12, bob: Math.sin(t * 1.7 + 1) * 0.025,
      gesture: sa ? 1 : 0, headPitch: -0.04, headYaw: 0.1 + alarm * 0.25 * Math.sin(t * 2.2 + 1), talk: sa, lean: -0.07 * alarm
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: -1.35, z: 2.3, ry: 0.35, bob: Math.sin(t * 2.0 + 0.4) * 0.025,
      armL: hands > 0.05 ? { x: -2.45 * hands, z: -0.45 * hands } : undefined,
      armR: hands > 0.05 ? { x: -2.45 * hands, z: 0.45 * hands } : undefined,
      gesture: (da && hands < 0.4) ? 1 : 0, headPitch: -0.02, headYaw: 0.18 + alarm * 0.25 * Math.sin(t * 2.6), talk: da, lean: -0.07 * alarm
    }, t);
    CH.poseKiko(c.kiko, zx, mix(1.55, 2.0, rise), mix(0.9, 1.32, rise), mix(1.2, 1.12, rise), mix(-0.1, -0.35, rise), t, {
      ph: 0.3, arms: ka ? 0.45 : 0.1, ringSpeed: rise > 0.2 ? (ka ? 6 : 3.4) : 2.8, tiltX: 0.14 * rise
    });
  };

  // ---------- BABAK 8: SARUNG TANGAN AJAIB ----------
  CH.scenes[7] = function (lt, t, ctx, R) {
    var zx = 100, c = ctx.cast, w = ctx.zones.workshop.refs;
    missingMachine(w, t, 1);
    R.socket.ring.visible = true;
    R.socket.ring.rotation.z = t * 3.0;
    R.socket.glowMat.opacity = 0.5 + 0.3 * Math.sin(t * 9);
    R.beacon.mesh.visible = true;
    R.beacon.mat.emissiveIntensity = 1.4 + 0.8 * Math.sin(t * 9);
    w.alarmLight.intensity = 1.15 + 0.55 * Math.sin(t * 9);
    R.hazard.visible = true;
    R.hazard.material.opacity = 0.3 + 0.25 * Math.sin(t * 9);
    var aa = CH.talking(t, "amir"), sa = CH.talking(t, "sara"), da = CH.talking(t, "danial"), ra = CH.talking(t, "rahim");
    var tryLever = ss(8.0, 9.0, lt) * (1 - ss(23.0, 24.0, lt));
    var throwUp = ss(13.4, 14.2, lt) * (1 - ss(16.6, 17.6, lt));
    var back = ss(25.2, 30.0, lt);
    if (tryLever > 0.05) {
      w.leverArm.rotation.x = tryLever * (-0.2 + 0.55 * Math.sin(lt * 4.6));
      CH.sparks(R, 5.0, 1.45, 1.95, lt, true);
    }
    ctx.tablet.visible = true;
    CH.poseKid(c.amir, {
      zx: zx, x: 4.65 - 0.7 * back, z: 1.95 + 0.25 * back, ry: mix(0.15, 0.45, back),
      walk: { phase: lt * 6.5, amt: (back > 0.02 && back < 0.98) ? 1 : 0 },
      armL: tryLever > 0.05 ? { x: -1.25 + 0.25 * Math.sin(lt * 4.6), z: -0.2 } : undefined,
      armR: throwUp > 0.05 ? { x: -0.4, z: 2.15 * throwUp + 0.1 * Math.sin(t * 8) } :
        (tryLever > 0.05 ? { x: -1.15 - 0.3 * Math.sin(lt * 4.6), z: 0.2 } : undefined),
      gesture: (aa && throwUp < 0.3 && tryLever < 0.3) ? 1 : 0,
      headPitch: -0.02, headYaw: mix(0.0, 0.15, back), talk: aa
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: 0.55, z: 2.05, ry: 0.25, bob: Math.sin(t * 1.7 + 1) * 0.03,
      gesture: sa ? 1 : 0, headYaw: mix(0.15, -0.1, back), headPitch: -0.02, talk: sa
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: 1.7, z: 2.15, ry: 0.35, bob: Math.sin(t * 2.0 + 0.4) * 0.03,
      armL: { x: -1.15, z: -0.12 },
      armR: da ? { x: -1.55 + 0.2 * Math.sin(t * 4.6), z: 0.35 } : { x: -0.85 + 0.12 * Math.sin(t * 5), z: 0.22 },
      headPitch: 0.08, headYaw: 0.12, talk: da
    }, t);
    CH.poseKid(c.rahim, {
      zx: zx, x: -0.55, z: 1.45, ry: 0.5, bob: Math.sin(t * 1.8) * 0.025,
      gesture: ra ? 1 : 0, armR: (back > 0.3 && !ra) ? { x: 0, z: 1.3 } : undefined,
      headPitch: 0.02, headYaw: 0.2, talk: ra
    }, t);
    CH.poseKiko(c.kiko, zx, 1.15, 0.9, 1.65, -0.1, t, {
      ph: 0.9, arms: 0.3, ringSpeed: 4.2
    });
  };

  // ---------- BABAK 9: LARIAN KE DUSUN ----------
  CH.scenes[8] = function (lt, t, ctx, R) {
    var zx = 200, c = ctx.cast;
    var wa = ss(0.0, 0.8, lt) * (1 - ss(28.6, 30.0, lt));
    var ph = lt * 8.6;
    var baseZ = -4.6 + lt * 0.175;
    var aa = CH.talking(t, "amir"), sa = CH.talking(t, "sara"), da = CH.talking(t, "danial");
    var cur = CH.activeLine(t);
    var duo = cur && cur[2] === "duo";
    var slow = ss(15.6, 16.8, lt) * (1 - ss(20.0, 21.4, lt));
    var giveUp = ss(22.0, 23.5, lt) * (1 - ss(26.0, 27.5, lt));
    ctx.tablet.visible = true;
    CH.poseKid(c.amir, {
      zx: zx, x: -0.7 + Math.sin(lt * 0.8) * 0.22, z: baseZ + 0.85, ry: Math.sin(lt * 0.6) * 0.10,
      walk: { phase: ph, amt: wa },
      armR: (duo || aa) ? { x: -1.1, z: 1.75 + 0.35 * Math.sin(t * 7) } : undefined,
      headPitch: -0.06, headYaw: duo ? 0.25 : 0.0, talk: aa || duo
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: 0.75 + Math.sin(lt * 0.7 + 1) * 0.22, z: baseZ, ry: Math.sin(lt * 0.55 + 0.8) * 0.10,
      walk: { phase: ph + 2.0, amt: wa },
      armR: (duo || sa) ? { x: -1.1, z: 1.75 + 0.35 * Math.sin(t * 7 + 1) } : undefined,
      headPitch: -0.05, headYaw: duo ? 0.2 : 0.0, talk: sa || duo
    }, t);
    var dlag = -0.95 - 0.9 * ss(16.0, 20.5, lt) + 0.55 * ss(21.0, 27.0, lt);
    CH.poseKid(c.danial, {
      zx: zx, x: -0.1 + Math.sin(lt * 0.9 + 2) * 0.2, z: baseZ + dlag, ry: Math.sin(lt * 0.5 + 1.6) * 0.1 + slow * 0.25 * Math.sin(t * 1.4),
      walk: { phase: ph + 3.6, amt: wa * (1 - 0.65 * slow) },
      armL: { x: -1.25 + 0.08 * Math.sin(t * 8), z: -0.1 },
      armR: da ? { x: -1.3 + 0.18 * Math.sin(t * 4.6), z: 0.3 } : undefined,
      gesture: 0, bob: slow * Math.abs(Math.sin(t * 7)) * 0.04 - giveUp * 0.02,
      headPitch: 0.1, headYaw: slow * 0.2, talk: da
    }, t);
    CH.poseKiko(c.kiko, zx, 0.45 + Math.sin(lt * 0.75 + 0.5) * 0.3, 1.0, baseZ + 0.35, 0.0, t, {
      ph: 0.5, arms: 0.35, ringSpeed: 4.4, tiltX: -0.2, sway: 0.06
    });
  };

  // ---------- BABAK 10: DUSUN DURIAN ----------
  CH.scenes[9] = function (lt, t, ctx, R) {
    var zx = 200, c = ctx.cast, f = ctx.zones.forest.refs, i;
    R.durianPile.visible = true;
    // durian terbang
    var defs = [
      [1.5, 9.5, -8.5, 4.8, -3.0, 7.5, 4.4, 2.6, 1.1],
      [3.5, 11.5, 8.5, 4.5, -4.0, -7.5, 5.0, 2.2, 1.3],
      [5.5, 13.0, 0.5, 7.6, -8.0, 1.6, 3.0, 4.2, 0.8]
    ];
    for (i = 0; i < 3; i++) {
      var d = defs[i];
      if (lt > d[0] && lt < d[1]) {
        var u = (lt - d[0]) / (d[1] - d[0]);
        var dur = f.flyDurians[i];
        dur.visible = true;
        dur.position.set(mix(d[2], d[5], u), mix(d[3], d[6], u) + Math.sin(u * Math.PI) * d[8], mix(d[4], d[7], u));
        dur.rotation.set(lt * (2 + i * 0.7), lt * (1.5 + i * 0.5), lt * 1.8 + i);
        dur.scale.setScalar(1.05 + 0.15 * Math.sin(t * 6 + i));
      }
    }
    var arr = ss(0.0, 3.0, lt);
    var wAmt = 1 - ss(2.2, 3.0, lt);
    var duck = ss(15.6, 16.4, lt) * (1 - ss(19.8, 20.8, lt));
    var da = CH.talking(t, "danial"), ka = CH.talking(t, "kiko"), aa = CH.talking(t, "amir");
    var seeMonkey = ss(27.2, 28.6, lt);
    var steals = lt >= 26.5;
    function kidPose(k, x, z, ry, walkOff, talk, gesture, extra) {
      var o = {
        zx: zx, x: x, y: -0.17 * duck, z: z + 1.3 * (1 - arr), ry: ry + seeMonkey * 0.38,
        walk: { phase: lt * 7.2 + walkOff, amt: arr < 0.98 ? wAmt : 0 },
        lean: 0.5 * duck, headPitch: -0.04 + 0.26 * duck + seeMonkey * -0.08, headYaw: 0.18 * seeMonkey,
        talk: talk, bob: Math.sin(t * 1.8 + walkOff) * 0.02 * (1 - duck)
      };
      if (duck > 0.05) {
        o.armL = { x: -2.4 * duck, z: -0.28 * duck };
        o.armR = { x: -2.4 * duck, z: 0.28 * duck };
      } else if (gesture) {
        o.gesture = 1;
      }
      if (extra) for (var kk in extra) o[kk] = extra[kk];
      CH.poseKid(k, o, t);
    }
    kidPose(c.amir, -0.6, 1.9, 0.15, 0, aa, aa, null);
    kidPose(c.sara, 0.45, 1.75, -0.1, 2.1, false, false, null);
    kidPose(c.danial, 1.2, 2.1, 0.1, 4.2, da, da, null);
    CH.poseKiko(c.kiko, zx, 0.15 + 0.15 * seeMonkey, mix(1.05, 0.55, duck), 1.45, 0.05 + seeMonkey * 0.35, t, {
      ph: 0.2, arms: ka ? 0.4 : 0.12, ringSpeed: (lt > 10.5 && lt < 13.0) ? 6 : 2.8,
      tiltX: 0.25 * duck, antenna: !steals, sway: 0.08
    });
    // monyet mencuri modul tenaga
    if (lt > 25.8) {
      var mIn = ss(25.8, 28.4, lt);
      var mx = mix(4.8, 2.7, mIn), mz = mix(0.5, 1.35, mIn);
      CH.poseMonkey(c.monkey, zx, mx, 0, mz, -0.45, t, {
        hop: 0.14, freq: 3.6, armRx: -1.35, armRz: 0.2, armLx: 0.2, banana: false
      });
      R.orb.group.visible = true;
      R.orb.group.position.set(zx + mx - 0.28, 0.82 + Math.abs(Math.sin(t * 3.6)) * 0.14, mz + 0.46);
      R.orb.ring.rotation.z = t * 4;
      R.orb.ring.rotation.y = t * 2;
    }
  };
})();
