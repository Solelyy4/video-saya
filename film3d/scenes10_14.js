/* Babak 11-15 (indeks 10-14): monyet, jambatan, gua, penjaga, mod hiburan. */
(function () {
  "use strict";
  var CH = window.CHOREO3D;
  var mix = CH.mix, ss = CH.ss, PI = Math.PI;

  // ---------- BABAK 11: JANGAN TAKUTKAN DIA ----------
  CH.scenes[10] = function (lt, t, ctx, R) {
    var zx = 200, c = ctx.cast;
    R.durianPile.visible = true;
    var aa = CH.talking(t, "amir"), sa = CH.talking(t, "sara"), da = CH.talking(t, "danial");
    var stolen = lt < 18.4;
    var trade = ss(12.0, 17.5, lt);
    // monyet
    var back = ss(26.2, 29.4, lt);
    var mx = mix(1.55 + 0.25 * Math.sin(lt * 0.8) * (1 - trade) + mix(0, -0.55, trade), 5.6, back);
    var mz = mix(1.6 + 0.2 * Math.cos(lt * 0.9) * (1 - trade) + mix(0, 0.3, trade), 0.3, back);
    var mry = mix(0.15 * Math.sin(lt * 0.7), 1.25, ss(25.8, 27.0, lt));
    var happy = ss(18.4, 19.4, lt) * (1 - ss(25.8, 26.8, lt));
    CH.poseMonkey(c.monkey, zx, mx, 0, mz, mry + back * 0.2, t, {
      hop: mix(0.16, 0.2, happy), freq: 3.4,
      armRx: stolen ? -1.35 : mix(-1.1, -0.8, happy), armRz: 0.2,
      armLx: stolen ? 0.2 : -1.05 * happy - 0.15, armLz: -0.2,
      banana: lt > 11.6, headPitch: stolen ? 0 : -0.08
    });
    if (stolen) {
      R.orb.group.visible = true;
      R.orb.group.position.set(zx + mx - 0.08, 0.86 + Math.abs(Math.sin(t * 3.4)) * 0.16, mz + 0.38);
      R.orb.ring.rotation.z = t * 4;
      R.orb.ring.rotation.y = t * 2;
    }
    R.bunch.visible = lt > 18.4 && back < 0.7;
    var bye = ss(25.6, 26.6, lt);
    var wave = bye * (1 - back * 0.6);
    CH.poseKid(c.amir, {
      zx: zx, x: 0.15, z: 2.3, ry: 0.12 + bye * 0.2, bob: Math.sin(t * 1.9) * 0.025,
      gesture: (aa && !wave) ? 1 : 0,
      armR: wave > 0.05 ? { x: -0.2, z: 1.9 + 0.35 * Math.sin(t * 6) } : undefined,
      headPitch: -0.04, headYaw: 0.15, talk: aa
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: -0.95, z: 2.05, ry: 0.3 + bye * 0.15, bob: Math.sin(t * 1.7 + 1) * 0.025,
      gesture: (sa && !wave) ? 1 : 0,
      armR: wave > 0.05 ? { x: -0.2, z: 1.85 + 0.35 * Math.sin(t * 6 + 1) } : undefined,
      armL: sa ? { x: -0.3, z: -0.55 } : undefined,
      headPitch: -0.04, headYaw: 0.2, talk: sa || (bye > 0.4 && !da)
    }, t);
    CH.poseKid(c.danial, {
      zx: zx, x: -0.45, z: 2.55, ry: 0.15 + bye * 0.2, bob: Math.sin(t * 2.0 + 0.4) * 0.025,
      gesture: (da && !wave) ? 1 : 0,
      armR: wave > 0.05 ? { x: -0.2, z: 1.85 + 0.35 * Math.sin(t * 6 + 2) } :
        ((!da && lt > 9 && lt < 18) ? { x: -1.35, z: 0.25 } : undefined),
      lean: 0.08 * ss(9, 11, lt) * (1 - ss(18, 19.5, lt)),
      headPitch: -0.02, headYaw: 0.15, talk: da
    }, t);
    CH.poseKiko(c.kiko, zx, -0.05, 1.05, 1.8, 0.15 + bye * 0.15, t, {
      ph: 0.6, arms: 0.2, ringSpeed: lt > 18 && lt < 21 ? 5 : 2.8, antenna: !stolen, sway: 0.1
    });
  };

  // ---------- BABAK 12: JAMBATAN KAYU ----------
  CH.scenes[11] = function (lt, t, ctx, R) {
    var zx = 200, c = ctx.cast, f = ctx.zones.forest.refs;
    f.bridge.visible = true;
    R.durianPile.visible = true;
    function yOf(z) { return 0.39 * ss(-3.5, -3.1, z) * (1 - ss(3.1, 3.5, z)); }
    var ph = lt * 7.4;
    var sa = CH.talking(t, "sara"), aa = CH.talking(t, "amir"), da = CH.talking(t, "danial");
    var reach = ss(10.8, 12.0, lt) * (1 - ss(16.0, 17.6, lt));
    var slip = ss(11.0, 12.4, lt) * (1 - ss(14.6, 16.2, lt));
    var thanks = ss(16.0, 17.0, lt) * (1 - ss(20.0, 21.5, lt));
    var balance = ss(18.2, 19.4, lt) * (1 - ss(22.0, 23.2, lt));
    // Sara di depan
    var sz = 3.0 - 0.23 * lt;
    CH.poseKid(c.sara, {
      zx: zx, x: -8.38, y: yOf(sz), z: sz, ry: PI - 0.75 * reach,
      walk: { phase: ph, amt: 1 }, roll: -0.1 * reach,
      armL: reach > 0.05 ? { x: -1.1 * reach, z: -0.35 * reach } : undefined,
      headPitch: 0.04, headYaw: 0.35 * reach + 0.2 * thanks, talk: sa || (thanks > 0.4 && !aa)
    }, t);
    // Amir di tengah, hampir tergelincir
    var az = 4.2 - 0.23 * lt;
    CH.poseKid(c.amir, {
      zx: zx, x: -7.58, y: yOf(az) - 0.03 * slip, z: az, ry: PI - 0.15 * slip,
      roll: -0.42 * slip, walk: { phase: ph + 2.0, amt: 1 - 0.65 * slip },
      armL: slip > 0.05 ? { x: -0.4, z: -1.9 * slip + 0.2 * Math.sin(t * 9) * slip } : undefined,
      armR: slip > 0.05 ? { x: -0.4, z: 1.9 * slip + 0.2 * Math.sin(t * 9 + 1) * slip } : undefined,
      gesture: (aa && slip < 0.3) ? 1 : 0,
      lean: -0.25 * slip, headPitch: 0.12 * slip, headYaw: -0.25 * reach, talk: aa
    }, t);
    // Danial di belakang
    var hurry = ss(22.0, 28.0, lt);
    var dz = 5.6 - 0.23 * lt - 0.9 * hurry;
    CH.poseKid(c.danial, {
      zx: zx, x: -8.05, y: yOf(dz), z: dz, ry: PI,
      walk: { phase: ph + 4.2, amt: 1 - 0.3 * balance },
      armL: balance > 0.05 ? { x: -0.3, z: -1.15 * balance } : undefined,
      armR: balance > 0.05 ? { x: -0.3, z: 1.15 * balance } : undefined,
      gesture: (da && balance < 0.4) ? 1 : 0,
      lean: 0.14 * balance, headPitch: 0.18 * balance, headYaw: 0.15 * Math.sin(t * 2.2) * balance, talk: da
    }, t);
    var kz = 5.0 - 0.23 * lt;
    CH.poseKiko(c.kiko, zx, -8.2, 0.95 + yOf(kz), kz, PI, t, {
      ph: 1.4, arms: 0.3, ringSpeed: 3.2, tiltX: -0.15, sway: 0.08
    });
  };

  // ---------- BABAK 13: GUA TERSEMBUNYI ----------
  CH.scenes[12] = function (lt, t, ctx, R) {
    var zx = 300, c = ctx.cast;
    var ent = ss(0.0, 6.0, lt);
    var wAmt = ss(0.0, 0.5, lt) * (1 - ss(5.2, 6.2, lt));
    var ph = lt * 7.6;
    var sa = CH.talking(t, "sara"), da = CH.talking(t, "danial"), ka = CH.talking(t, "kiko");
    var step = ss(21.5, 26.0, lt);
    var look = ss(6.2, 7.4, lt);
    function kid(k, x, z, ry, off, talk, gesture, extra) {
      var xx = mix(x, x * 0.72, step);
      var zz = mix(mix(6.2 + off * 0.25, z, ent), z - 0.25, step);
      var o = {
        zx: zx, x: xx, z: zz, ry: mix(PI, ry, ss(4.6, 6.2, lt)),
        walk: { phase: ph + off, amt: wAmt > 0.02 ? wAmt : (step > 0.02 && step < 0.98 ? 0.7 : 0) },
        gesture: (gesture && step < 0.5) ? 1 : 0,
        headPitch: -0.08 * look + 0.03,
        headYaw: (k === c.sara) ? 0.45 * Math.sin(t * 1.2) * ss(6.0, 7.5, lt) * (1 - ss(12.5, 14.0, lt)) : 0.08,
        talk: talk !== false,
        bob: Math.sin(t * 1.8 + off) * 0.02
      };
      if (extra) for (var kk in extra) o[kk] = extra[kk];
      CH.poseKid(k, o, t);
    }
    kid(c.amir, -1.0, 2.0, 0.3, 1.0, false, false, null);
    kid(c.sara, 0.7, 1.9, -0.15, 0, sa, sa, null);
    kid(c.danial, 1.5, 2.3, -0.25, 2.0, da, da, null);
    CH.poseKiko(c.kiko, zx, 0.4, 0.95, mix(mix(5.4, 1.7, ent), 1.5, step), 0.05, t, {
      ph: 0.2, arms: ka ? 0.45 : 0.12, ringSpeed: (lt > 9.8 && lt < 13.5) ? 5 : 2.8, sway: 0.08
    });
    var gVis = ss(26.2, 28.0, lt);
    if (gVis > 0.02) {
      CH.poseGuardian(c.guardian, zx, 0, 0, -0.9, 0, t, {
        bob: 0, glow: 0.15 + 2.3 * gVis * (0.65 + 0.35 * Math.sin(t * 7)), headYaw: 0.0
      });
    }
  };

  // ---------- BABAK 14: ROBOT PENJAGA ----------
  CH.scenes[13] = function (lt, t, ctx, R) {
    var zx = 300, c = ctx.cast;
    var aa = CH.talking(t, "amir"), da = CH.talking(t, "danial");
    var stop = ss(4.4, 5.4, lt) * (1 - ss(9.4, 10.4, lt));
    var ponder = ss(19.5, 21.0, lt) * (1 - ss(24.0, 25.0, lt));
    var aside = ss(24.5, 29.0, lt);
    var invite = ss(26.2, 27.8, lt);
    var stepIn = ss(26.0, 29.5, lt);
    var gx = 1.55 * aside;
    var gz = mix(-0.4, 0.75, ss(0.0, 3.5, lt)) - 0.25 * aside;
    var gWalk = (lt < 3.6) ? Math.abs(Math.sin(lt * 3.4)) * 0.08 : ((lt > 24.5 && lt < 29.0) ? Math.abs(Math.sin(lt * 3.4)) * 0.07 : 0);
    CH.poseGuardian(c.guardian, zx, gx, 0, gz, -0.12 + 0.25 * aside, t, {
      bob: gWalk,
      armRx: -1.5 * stop, armRz: 0,
      armLx: -1.15 * invite, armLz: 0,
      headPitch: 0.1 * ponder, headYaw: 0.3 * Math.sin(t * 1.5) * ponder,
      glow: 1.8 + 0.5 * Math.sin(t * 5) + 0.6 * ponder * Math.sin(t * 11)
    });
    function kid(k, x, z, ry, talk, gesture) {
      var xx = mix(x, x * 0.72, stepIn);
      var zz = mix(z, z - 0.28, stepIn);
      CH.poseKid(k, {
        zx: zx, x: xx, z: zz, ry: ry,
        walk: { phase: lt * 7.2, amt: (stepIn > 0.02 && stepIn < 0.98) ? 0.65 : 0 },
        gesture: gesture ? 1 : 0, headPitch: -0.08 + 0.06 * ponder, headYaw: 0.05,
        talk: talk, bob: Math.sin(t * 1.8 + x) * 0.025
      }, t);
    }
    var aStep = ss(9.4, 10.8, lt) * (1 - ss(17.0, 19.0, lt));
    CH.poseKid(c.amir, {
      zx: zx, x: -1.3 + 0.45 * aStep, z: 2.75 - 0.45 * aStep, ry: 0.35,
      walk: { phase: lt * 6.5, amt: (aStep > 0.02 && aStep < 0.98) ? 0.6 : 0 },
      gesture: aa ? 1 : 0, lean: 0.1 * aStep, headPitch: -0.08, headYaw: 0.08, talk: aa,
      bob: Math.sin(t * 1.9) * 0.025
    }, t);
    var dStep = ss(14.0, 15.4, lt) * (1 - ss(20.0, 22.0, lt));
    ctx.tablet.visible = lt > 12.5 && lt < 21.0;
    CH.poseKid(c.danial, {
      zx: zx, x: 0.3 - 0.1 * dStep, z: 3.05 - 0.6 * dStep, ry: 0.05,
      walk: { phase: lt * 7.0, amt: (dStep > 0.02 && dStep < 0.98) ? 0.6 : 0 },
      armL: ctx.tablet.visible ? { x: -1.2, z: -0.12 } : undefined,
      gesture: da ? 1 : 0, lean: 0.08 * dStep, headPitch: -0.06, headYaw: -0.05, talk: da,
      bob: Math.sin(t * 2.0 + 0.4) * 0.025
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: 1.25, z: 2.55, ry: -0.25, bob: Math.sin(t * 1.7 + 1) * 0.025,
      headPitch: -0.08, headYaw: -0.08, talk: false
    }, t);
    CH.poseKiko(c.kiko, zx, 1.9, 1.0, 2.0, -0.35, t, {
      ph: 0.7, arms: 0.15, tiltX: -0.15 * ponder, sway: 0.1, ringSpeed: ponder > 0.5 ? 4.5 : 2.8
    });
  };

  // ---------- BABAK 15: MOD HIBURAN ----------
  CH.scenes[14] = function (lt, t, ctx, R) {
    var zx = 300, c = ctx.cast;
    var party = ss(9.6, 10.6, lt);
    var D = R.disco;
    if (party > 0.02) {
      D.group.visible = true;
      D.rod.visible = true;
      D.floor.visible = true;
      D.group.position.y = mix(7.8, 4.55, ss(9.3, 11.6, lt)) + 0.08 * Math.sin(t * 4);
      D.ball.rotation.y = t * 2.4;
      D.ball.rotation.x = 0.35 + Math.sin(t * 1.3) * 0.2;
      for (var i = 0; i < D.ring.length; i++) {
        var a = i * PI / 5 + t * 1.7;
        D.ring[i].position.set(Math.cos(a) * 1.15, 0.3 * Math.sin(t * 3.2 + i), Math.sin(a) * 1.15);
        var sc = 0.75 + 0.45 * Math.sin(t * 6 + i * 1.3);
        D.ring[i].scale.setScalar(sc);
      }
      for (i = 0; i < D.lights.length; i++) {
        D.lights[i].intensity = party * (1.5 + 0.75 * Math.sin(t * 5 + i * 2.1));
      }
      D.floorMat.opacity = party * (0.26 + 0.12 * Math.sin(t * 5));
      D.floorMat.color.copy(D.colors[Math.floor(t * 2.5) % 3]);
      D.floor.rotation.z = t * 0.4;
      D.mat.emissiveIntensity = 0.8 + 0.5 * Math.sin(t * 9);
    }
    // penjaga
    if (party > 0.45) {
      CH.poseGuardian(c.guardian, zx, 1.25, 0, 0.55, -0.2, t, { dance: true, glow: 2.3 });
      var col = D.colors[Math.floor(t * 3) % 3];
      c.guardian.userData.glowMat.emissive.copy(col);
      c.guardian.userData.coreMat.emissive.copy(col);
    } else {
      CH.poseGuardian(c.guardian, zx, 1.25, 0, 0.55, -0.2, t, {
        glow: 1.8 + 0.4 * Math.sin(t * 5), headYaw: -0.2, headPitch: 0.08
      });
    }
    var da = CH.talking(t, "danial"), sa = CH.talking(t, "sara");
    var groove = ss(25.4, 26.6, lt);
    var fiddle = 1 - ss(9.7, 10.7, lt);
    var recoil = ss(9.8, 10.4, lt) * (1 - ss(11.8, 12.8, lt));
    ctx.tablet.visible = true;
    CH.poseKid(c.danial, {
      zx: zx, x: -0.35, z: 2.45, ry: 0.15,
      bob: Math.abs(Math.sin(t * 4.4)) * 0.07 * groove + Math.abs(Math.sin(t * 7)) * 0.025 * fiddle,
      armL: { x: -1.15, z: -0.12 },
      armR: groove > 0.05 ? { x: -0.5, z: 1.5 * groove + 0.3 * Math.sin(t * 4.4) * groove } :
        (da ? { x: -1.15 + 0.2 * Math.sin(t * 4.6), z: 0.3 } : { x: -1.0 + Math.sin(t * 7) * 0.25, z: 0.3 }),
      lean: -0.1 * recoil, headPitch: 0.28 * fiddle - 0.08 * (1 - fiddle), headYaw: 0.12, talk: da
    }, t);
    CH.poseKid(c.sara, {
      zx: zx, x: 1.05, z: 2.45, ry: -0.25,
      bob: Math.abs(Math.sin(t * 4.4 + 1)) * 0.07 * groove,
      armL: groove > 0.05 ? { x: -0.5, z: -1.5 * groove - 0.1 * Math.sin(t * 4.4) } : undefined,
      armR: groove > 0.05 ? { x: -0.5, z: 1.5 * groove + 0.1 * Math.sin(t * 4.4) } : undefined,
      gesture: (sa && groove < 0.3) ? 1 : 0,
      headPitch: -0.05, headYaw: -0.15, headTilt: Math.sin(t * 4.4) * 0.1 * groove, talk: sa
    }, t);
    CH.poseKid(c.amir, {
      zx: zx, x: 0.55, z: 2.95, ry: -0.05,
      bob: Math.abs(Math.sin(t * 4.4 + 2)) * 0.07 * groove,
      armL: groove > 0.05 ? { x: -0.5, z: -1.4 * groove } : undefined,
      armR: groove > 0.05 ? { x: -0.5, z: 1.4 * groove } : undefined,
      headPitch: -0.06, headYaw: 0.05, headTilt: Math.sin(t * 4.4 + 2) * 0.1 * groove
    }, t);
    CH.poseKiko(c.kiko, zx, -1.55, 1.0, 2.1, 0.35, t, {
      ph: 0.4, arms: 0.4, dance: party > 0.5, ringSpeed: party > 0.5 ? 6 : 2.8
    });
  };
})();
