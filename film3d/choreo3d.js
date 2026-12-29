/* Koreografi filem 3D: utiliti, pose watak dan pengurusan babak. */
(function () {
  "use strict";
  var F = window.F3D, S = window.STORY3D;
  var CH = { scenes: [], zx: { village: 0, workshop: 100, forest: 200, cave: 300, void: 400 } };
  window.CHOREO3D = CH;
  var PI = Math.PI;

  CH.mix = function (a, b, u) { return a + (b - a) * u; };
  CH.ss = function (a, b, x) { return F.smooth(a, b, x); };
  CH.mix = function (a, b, u) { return a + (b - a) * u; };

  CH.activeLine = function (t) {
    for (var i = 0; i < S.LINES.length; i++) {
      var L = S.LINES[i];
      if (t >= L[0] - 0.12 && t <= L[1] + 0.15) return L;
    }
    return null;
  };
  CH.talking = function (t, who) {
    var L = CH.activeLine(t);
    if (!L) return false;
    if (who === "duo") return L[2] === "duo" || L[2] === "amir" || L[2] === "sara";
    return L[2] === who;
  };

  // ---------- pose budak ----------
  CH.poseKid = function (k, o, t) {
    var u = k.userData;
    k.visible = true;
    var ph = o.walk ? o.walk.phase : 0;
    var wa = o.walk ? o.walk.amt : 0;
    var sw = Math.sin(ph) * 0.62 * wa;
    var bob = o.bob || 0;
    if (o.walk && o.walk.bounce !== false) bob += Math.abs(Math.sin(ph)) * 0.035 * wa;
    k.position.set(o.zx + o.x, (o.y || 0) + bob, o.z || 0);
    k.rotation.set(o.pitch || 0, o.ry || 0, o.roll || 0);
    u.legL.rotation.set(sw, 0, 0);
    u.legR.rotation.set(-sw, 0, 0);
    u.armL.rotation.set(-sw * 0.85, 0, 0);
    u.armR.rotation.set(sw * 0.85, 0, 0);
    if (o.armL) {
      if (o.armL.x !== undefined) u.armL.rotation.x = o.armL.x;
      if (o.armL.z !== undefined) u.armL.rotation.z = o.armL.z;
    }
    if (o.armR) {
      if (o.armR.x !== undefined) u.armR.rotation.x = o.armR.x;
      if (o.armR.z !== undefined) u.armR.rotation.z = o.armR.z;
    }
    if (o.gesture) {
      var g = o.gesture;
      u.armR.rotation.x = -1.05 * g + Math.sin(t * 4.6) * 0.14 * g;
      u.armR.rotation.z = 0.35 * g + Math.sin(t * 4.6) * 0.1 * g;
    }
    u.head.rotation.set(o.headPitch || 0, o.headYaw || 0, o.headTilt || 0);
    u.torso.rotation.x = o.lean || 0;
    var open = o.talk && Math.abs(Math.sin(t * 6.5)) > 0.5;
    u.mouth.scale.y = u.mouthBaseY * (open ? 1.8 : 1);
    return u;
  };

  // ---------- pose KIKO ----------
  CH.poseKiko = function (k, zx, x, y, z, ry, t, o) {
    var u = k.userData;
    o = o || {};
    k.visible = true;
    var bob = (o.bob === undefined) ? 0.1 * Math.sin(t * 2.2 + (o.ph || 0)) : o.bob;
    k.position.set(zx + x, y + bob, z);
    k.rotation.set(o.tiltX || 0, ry + Math.sin(t * 0.7 + (o.ph || 0)) * (o.sway === undefined ? 0.1 : o.sway), Math.sin(t * 1.6 + (o.ph || 0)) * 0.05);
    if (o.dance) {
      k.position.y = y + Math.abs(Math.sin(t * 4.4)) * 0.22;
      k.rotation.z = Math.sin(t * 4.4) * 0.22;
      k.rotation.y = ry + Math.sin(t * 2.2) * 0.5;
    }
    u.ringGroup.rotation.y = t * (o.ringSpeed || 2.8);
    u.antennaBall.scale.setScalar(1 + 0.22 * Math.sin(t * 7));
    u.thrust.scale.set(1 + 0.18 * Math.sin(t * 11), 0.55 + 0.14 * Math.sin(t * 11), 1 + 0.18 * Math.sin(t * 11));
    u.glowMat.emissiveIntensity = 1.45 + 0.3 * Math.sin(t * 6);
    u.light.intensity = 0.8 + 0.2 * Math.sin(t * 3);
    var arm = o.arms || 0;
    u.kArmL.rotation.z = -0.55 + Math.sin(t * 2.2) * 0.12 + arm * Math.sin(t * 5);
    u.kArmR.rotation.z = 0.55 - Math.sin(t * 2.2) * 0.12 - arm * Math.sin(t * 5);
    u.antennaBall.visible = (o.antenna !== false);
    return u;
  };

  // ---------- pose penjaga ----------
  CH.poseGuardian = function (g, zx, x, y, z, ry, t, o) {
    g.visible = true;
    o = o || {};
    var u = g.userData;
    g.position.set(zx + x, y + (o.bob || 0), z);
    g.rotation.set(0, ry, 0);
    if (o.dance) {
      g.position.y = y + Math.abs(Math.sin(t * 4.2)) * 0.16;
      g.rotation.z = Math.sin(t * 4.2) * 0.12;
      g.rotation.y = ry + Math.sin(t * 2.1) * 0.45;
      u.armL.rotation.set(-1.5 + Math.sin(t * 4.2) * 1.1, 0, -0.6 + Math.sin(t * 2.1) * 0.7);
      u.armR.rotation.set(-1.5 - Math.sin(t * 4.2) * 1.1, 0, 0.6 + Math.sin(t * 2.1) * 0.7);
      u.head.rotation.set(0, Math.sin(t * 2.1) * 0.25, Math.sin(t * 4.2) * 0.18);
    } else {
      u.armL.rotation.set(o.armLx || 0, 0, o.armLz || 0);
      u.armR.rotation.set(o.armRx || 0, 0, o.armRz || 0);
      u.head.rotation.set(o.headPitch || 0, o.headYaw || 0, 0);
    }
    if (o.glow !== undefined) u.glowMat.emissiveIntensity = o.glow;
    if (o.coreColor) {
      u.coreMat.emissive.copy(o.coreColor);
    }
    return u;
  };

  // ---------- pose monyet ----------
  CH.poseMonkey = function (m, zx, x, y, z, ry, t, o) {
    o = o || {};
    var u = m.userData;
    m.visible = true;
    var hop = (o.hop === undefined) ? 0.08 : o.hop;
    m.position.set(zx + x, y + Math.abs(Math.sin(t * (o.freq || 3.2))) * hop, z);
    m.rotation.set(0, ry + Math.sin(t * 1.4) * (o.sway === undefined ? 0.18 : o.sway), 0);
    u.head.rotation.set(o.headPitch || 0, Math.sin(t * 1.9) * 0.16, Math.sin(t * 1.3) * 0.08);
    u.armL.rotation.set(o.armLx !== undefined ? o.armLx : Math.sin(t * 2.4) * 0.3, 0, o.armLz !== undefined ? o.armLz : -0.15);
    u.armR.rotation.set(o.armRx !== undefined ? o.armRx : Math.sin(t * 2.6 + 1) * 0.3, 0, o.armRz !== undefined ? o.armRz : 0.15);
    u.tail.rotation.y = Math.sin(t * 2.2) * 0.4;
    u.tail.rotation.x = Math.sin(t * 1.7) * 0.15;
    u.banana.rotation.z = Math.sin(t * 3) * 0.15;
    u.banana.visible = !!o.banana;
    return u;
  };

  // ---------- percikan ----------
  CH.sparks = function (R, cx, cy, cz, lt, strong) {
    for (var i = 0; i < R.sparks.length; i++) {
      var sp = R.sparks[i];
      var cyc = lt * 1.9 + i * 0.37;
      var f = ((cyc % 1) + 1) % 1;
      var ang = i * 2.4 + Math.floor(cyc) * 0.7;
      sp.visible = true;
      sp.position.set(cx + Math.cos(ang) * 0.8 * f, cy + Math.sin(ang * 1.7) * 0.55 * f + 0.15 * Math.sin(f * 6), cz + Math.sin(ang) * 0.5 * f);
      sp.scale.setScalar(Math.max(0.05, (1 - f) * (strong ? 1.5 : 1.0)));
    }
  };

  // ---------- set semula ----------
  function resetAll(ctx) {
    var R = ctx.props, c = ctx.cast, i;
    for (var k in c) c[k].visible = false;
    ctx.tablet.visible = false;
    R.handRoti.visible = false;
    var v = ctx.zones.village.refs, w = ctx.zones.workshop.refs, f = ctx.zones.forest.refs, cv = ctx.zones.cave.refs;
    v.ufo.visible = false;
    v.streak.visible = false;
    v.porchLight.intensity = 1.2;
    w.core.visible = true;
    w.core.scale.set(1, 1, 1);
    w.coreMat.emissiveIntensity = 1.5;
    w.glowRingMat.emissiveIntensity = 1.5;
    w.machineLight.intensity = 1.1;
    w.machineLight.color.copy(F.C(0x6fe8ff));
    w.alarmLight.intensity = 0;
    w.leverArm.rotation.x = 0;
    f.bridge.visible = false;
    f.arch.visible = false;
    for (i = 0; i < f.flyDurians.length; i++) f.flyDurians[i].visible = false;
    cv.ped.visible = true;
    cv.pedCrystal.visible = true;
    cv.beam.visible = true;
    cv.ped.position.set(0, 1.55, 0);
    cv.pedCrystal.scale.set(0.8, 1.55, 0.8);
    cv.pedCrystal.rotation.set(0, 0, 0);
    cv.pedLight.intensity = 1.25;
    cv.pedLight.color.copy(F.C(0x5fe9ff));
    cv.purpleLight.intensity = 0.8;
    cv.purpleLight.color.copy(F.C(0xb579ff));

    R.pod.group.visible = false;
    R.pod.light.intensity = 0;
    R.signal.group.visible = false;
    R.roti.visible = false;
    R.newObject.group.visible = false;
    R.socket.ring.visible = false;
    R.hazard.visible = false;
    R.beacon.mesh.visible = false;
    R.beacon.mat.emissiveIntensity = 0.2;
    for (i = 0; i < R.sparks.length; i++) R.sparks[i].visible = false;
    R.durianPile.visible = false;
    R.orb.group.visible = false;
    R.bunch.visible = false;
    R.disco.group.visible = false;
    R.disco.rod.visible = false;
    R.disco.floor.visible = false;
    for (i = 0; i < R.disco.lights.length; i++) R.disco.lights[i].intensity = 0;
    R.carry.group.visible = false;
    c.kiko.userData.antennaBall.visible = true;
    c.kiko.userData.glowMat.emissive.copy(F.C(0x22c4f5));
    c.kiko.userData.glowMat.color.copy(F.C(0x7fe9ff));
    c.kiko.userData.light.color.copy(F.C(0x6fe8ff));
    c.guardian.userData.glowMat.emissiveIntensity = 1.8;
    c.guardian.userData.glowMat.emissive.copy(F.C(0xff7a1a));
    c.guardian.userData.glowMat.color.copy(F.C(0xffb347));
    c.guardian.userData.coreMat.emissive.copy(F.C(0x22c4f5));
    c.monkey.userData.banana.visible = false;
    ctx.scrMat.color.copy(F.C(0x7fe9ff));
    ctx.scrMat.emissive.copy(F.C(0x22c4f5));
  }

  // ---------- persekitaran bergerak ----------
  function envAnim(t, ctx) {
    var v = ctx.zones.village.refs, w = ctx.zones.workshop.refs, f = ctx.zones.forest.refs, cv = ctx.zones.cave.refs, i;
    for (i = 0; i < v.clouds.length; i++) {
      var cl = v.clouds[i];
      cl.position.x = cl.userData.baseX + t * 0.22 * cl.userData.speed;
    }
    for (i = 0; i < v.trees.length; i++) v.trees[i].rotation.z = Math.sin(t * 1.15 + v.trees[i].userData.phase) * 0.022;
    v.bulbMat.emissiveIntensity = 1.45 + 0.28 * Math.sin(t * 3.2);
    v.porchLight.intensity += 0.22 * Math.sin(t * 3.2);
    v.windowMat.emissiveIntensity = 0.95 + 0.12 * Math.sin(t * 2.1 + 0.7);
    v.fireflies.position.y = Math.sin(t * 0.9) * 0.12;
    v.fireflies.rotation.y = Math.sin(t * 0.3) * 0.08;
    v.ffMat.opacity = 0.6 + 0.25 * Math.sin(t * 2.3);
    for (i = 0; i < w.smoke.length; i++) {
      w.smoke[i].position.x = 3.7 + i * 0.25 + Math.sin(t * 0.7 + i * 1.7) * 0.18;
      w.smoke[i].position.y = 6.4 + i * 0.55 + Math.sin(t * 1.1 + i * 0.8) * 0.2;
    }
    for (i = 0; i < w.trees.length; i++) w.trees[i].rotation.z = Math.sin(t * 1.05 + w.trees[i].userData.phase) * 0.02;
    w.ring1.rotation.y = t * 1.4;
    w.ring2.rotation.y = -t * 1.05;
    w.gearA.rotation.z = t * 1.2;
    w.gearB.rotation.z = -t * 1.7;
    w.screenMat.emissiveIntensity = 1.3 + 0.25 * Math.sin(t * 4.2);
    w.bulbMat.emissiveIntensity = 1.45 + 0.25 * Math.sin(t * 3.4 + 1);
    for (i = 0; i < f.trees.length; i++) f.trees[i].rotation.z = Math.sin(t * 1.1 + f.trees[i].userData.phase) * 0.02;
    f.ffMat.opacity = 0.65 + 0.25 * Math.sin(t * 2.6);
    f.fireflies.position.y = Math.sin(t * 0.7) * 0.1;
    for (i = 0; i < cv.crystalMats.length; i++) cv.crystalMats[i].emissiveIntensity = 1.15 + 0.3 * Math.sin(t * 1.8 + i * 0.9);
    cv.pedRing.rotation.z = t * 0.8;
    ctx.scrMat.emissiveIntensity = 1.2 + 0.35 * Math.sin(t * 4.5);
  }

  CH.init = function (ctx) {
    ctx.props = window.PROPS3D.init(ctx);
  };

  CH.apply = function (si, lt, t, ctx) {
    resetAll(ctx);
    envAnim(t, ctx);
    var fn = CH.scenes[si];
    if (fn) fn(lt, t, ctx, ctx.props);
  };
})();
