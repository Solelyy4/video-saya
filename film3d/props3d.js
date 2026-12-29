/* Prop dan kesan khas tambahan untuk setiap zon filem 3D. */
(function () {
  "use strict";
  var F = window.F3D;
  var P = {};
  window.PROPS3D = P;
  var C = F.C;

  P.init = function (ctx) {
    var R = {};
    var vg = ctx.zones.village.refs.group;
    var wg = ctx.zones.workshop.refs.group;
    var fg = ctx.zones.forest.refs.group;
    var cg = ctx.zones.cave.refs.group;
    var vdg = ctx.zones["void"] ? ctx.zones["void"].refs.group : null;

    // ================= VILLAGE =================
    // pod jatuh
    var pod = new THREE.Group();
    pod.position.set(3.9, 0, 0.9);
    vg.add(pod);
    F.mesh(pod, new THREE.CylinderGeometry(1.5, 1.7, 0.08, 20), F.mat(0x33261e, { roughness: 1 }), 0, 0.04, 0, false, true);
    var podMetal = new THREE.MeshStandardMaterial({ color: C(0xb9c4d4), metalness: 0.65, roughness: 0.28 });
    var podBody = F.mesh(pod, new THREE.SphereGeometry(0.55, 18, 14), podMetal, 0, 0.58, 0);
    podBody.scale.set(1, 1.12, 0.92);
    podBody.rotation.z = 0.35;
    var podRing = F.mesh(pod, new THREE.TorusGeometry(0.57, 0.06, 8, 22), F.mat(0xff9f43, { roughness: 0.4 }), 0, 0.58, 0);
    podRing.rotation.x = Math.PI / 2;
    podRing.rotation.z = 0.15;
    var podGlowMat = new THREE.MeshStandardMaterial({ color: C(0x8ff4ff), emissive: C(0x22c4f5), emissiveIntensity: 1.5, roughness: 0.25 });
    F.mesh(pod, new THREE.SphereGeometry(0.24, 14, 10), podGlowMat, 0, 1.24, 0).scale.set(1, 0.5, 1);
    var podLight = new THREE.PointLight(C(0x6fe8ff), 1.3, 11, 2);
    podLight.position.set(0, 1.4, 0.5);
    pod.add(podLight);
    var podSmoke = [];
    for (var ps = 0; ps < 4; ps++) {
      podSmoke.push(F.mesh(pod, new THREE.SphereGeometry(0.28 + ps * 0.05, 10, 8), F.mat(0x9a9a9a, { roughness: 1 }), 0.5 + ps * 0.2, 1.2 + ps * 0.5, -0.2 + ps * 0.1, false, false));
    }
    pod.visible = false;
    R.pod = { group: pod, light: podLight, smoke: podSmoke, glowMat: podGlowMat };

    // isyarat gelombang dari arah bengkel
    var sig = new THREE.Group();
    sig.position.set(-5.6, 6.8, -9.0);
    vg.add(sig);
    var sigMats = [
      new THREE.MeshBasicMaterial({ color: C(0x7fe9ff), transparent: true, opacity: 0.9, fog: false }),
      new THREE.MeshBasicMaterial({ color: C(0xff8fe0), transparent: true, opacity: 0.8, fog: false }),
      new THREE.MeshBasicMaterial({ color: C(0xffe08a), transparent: true, opacity: 0.7, fog: false })
    ];
    var sigRings = [];
    for (var sr = 0; sr < 3; sr++) {
      var ringM = new THREE.Mesh(new THREE.TorusGeometry(0.8 + sr * 0.55, 0.06 - sr * 0.012, 8, 28), sigMats[sr]);
      ringM.rotation.y = 0.35;
      sig.add(ringM);
      sigRings.push(ringM);
    }
    var sigCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), new THREE.MeshBasicMaterial({ color: C(0x9ff6ff), fog: false }));
    sig.add(sigCore);
    sig.visible = false;
    R.signal = { group: sig, rings: sigRings, mats: sigMats, core: sigCore };

    // roti canai & dal di atas meja warung
    var roti = new THREE.Group();
    roti.position.set(1.45, 1.075, 0.18);
    vg.add(roti);
    F.mesh(roti, new THREE.CylinderGeometry(0.3, 0.3, 0.025, 20), F.mat(0xf2efe4, { roughness: 0.7 }), 0, 0.012, 0, false, false);
    var leaf = F.mesh(roti, new THREE.PlaneGeometry(0.42, 0.42), F.mat(0x3f8a3f, { roughness: 0.8 }), 0, 0.03, 0, false, false);
    leaf.rotation.x = -Math.PI / 2;
    leaf.rotation.z = 0.4;
    var rotiMats = [0xd9a441, 0xe3b04e, 0xcf973a];
    var rpos = [[0, 0.05, 0, 0.2], [0.05, 0.075, 0.03, 0.19], [-0.03, 0.1, -0.02, 0.18]];
    for (var ri = 0; ri < 3; ri++) {
      var rd = F.mesh(roti, new THREE.SphereGeometry(rpos[ri][3], 14, 8), F.mat(rotiMats[ri], { roughness: 0.7 }), rpos[ri][0], rpos[ri][1], rpos[ri][2], false, false);
      rd.scale.y = 0.22;
    }
    F.mesh(roti, new THREE.CylinderGeometry(0.13, 0.1, 0.09, 14), F.mat(0xd8d2c4, { roughness: 0.6 }), 0.34, 0.055, 0.02, false, false);
    F.mesh(roti, new THREE.CylinderGeometry(0.105, 0.105, 0.02, 14), F.mat(0xb56b2a, { roughness: 0.5, emissive: 0x3a1e08, emissiveIntensity: 0.3 }), 0.34, 0.103, 0.02, false, false);
    F.mesh(roti, new THREE.CylinderGeometry(0.07, 0.06, 0.11, 12), F.mat(0x3a3a3a, { roughness: 0.6 }), -0.3, 0.06, 0.16, false, false);
    roti.visible = false;
    R.roti = roti;

    // objek baharu menghampiri planet (babak 20)
    var no = new THREE.Group();
    no.position.set(3.6, 6.0, -24);
    vg.add(no);
    var noMetal = new THREE.MeshStandardMaterial({ color: C(0x6b4a6a), metalness: 0.6, roughness: 0.3, emissive: C(0x3a1030), emissiveIntensity: 0.6 });
    var noBody = F.mesh(no, new THREE.SphereGeometry(1.4, 20, 12), noMetal, 0, 0, 0, false, false);
    noBody.scale.set(1.8, 0.26, 1.1);
    var noGlowMat = new THREE.MeshBasicMaterial({ color: C(0xff5a6a), fog: false });
    var noCore = F.mesh(no, new THREE.SphereGeometry(0.45, 14, 10), noGlowMat, 0, 0.12, 0, false, false);
    noCore.scale.set(1, 0.6, 1);
    var noRing = F.mesh(no, new THREE.TorusGeometry(1.9, 0.07, 8, 30), noGlowMat, 0, 0, 0, false, false);
    noRing.rotation.x = Math.PI / 2;
    var noLights = [];
    for (var nl = 0; nl < 6; nl++) {
      var na = nl * Math.PI / 3;
      noLights.push(F.mesh(no, new THREE.SphereGeometry(0.14, 8, 6), nl % 2 ? noGlowMat : new THREE.MeshBasicMaterial({ color: C(0xffc46b), fog: false }), Math.cos(na) * 2.1, -0.1, Math.sin(na) * 1.3, false, false));
    }
    var noBeamMat = new THREE.MeshBasicMaterial({ color: C(0xff6a7a), transparent: true, opacity: 0.13, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    var noBeam = new THREE.Mesh(new THREE.ConeGeometry(2.4, 9, 18, 1, true), noBeamMat);
    noBeam.rotation.x = Math.PI;
    noBeam.position.y = -4.5;
    no.add(noBeam);
    no.visible = false;
    R.newObject = { group: no, beam: noBeam, beamMat: noBeamMat, core: noCore };

    // ================= WORKSHOP =================
    var wr = ctx.zones.workshop.refs;
    // soket kristal di depan mesin
    var socketRing = F.mesh(wg, new THREE.TorusGeometry(0.52, 0.07, 10, 26), F.mat(0x2d3440, { metalness: 0.6, roughness: 0.4 }), 2.4, 2.05, 0.86, false, false);
    var socketGlow = new THREE.MeshBasicMaterial({ color: C(0xff8a4a), transparent: true, opacity: 0.85, fog: false });
    var socketInner = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.025, 8, 24), socketGlow);
    socketInner.position.set(0, 0, 0.055);
    socketRing.add(socketInner);
    socketRing.visible = false;
    R.socket = { ring: socketRing, glowMat: socketGlow };

    // cincin amaran lantai
    var hazard = new THREE.Mesh(new THREE.RingGeometry(1.55, 1.85, 36), new THREE.MeshBasicMaterial({ color: C(0xff5a3a), transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending, fog: false }));
    hazard.rotation.x = -Math.PI / 2;
    hazard.position.set(2.4, 0.035, 0.4);
    hazard.visible = false;
    R.hazard = hazard;
    wg.add(hazard);

    // lampu amaran atas mesin
    var beaconMat = new THREE.MeshStandardMaterial({ color: C(0xff5a4a), emissive: C(0xff2a1a), emissiveIntensity: 0.2, roughness: 0.35 });
    var beacon = F.mesh(wg, new THREE.SphereGeometry(0.17, 12, 8), beaconMat, 2.4, 3.28, 0.4, false, false);
    beacon.scale.set(1, 0.8, 1);
    R.beacon = { mesh: beacon, mat: beaconMat };

    // percikan elektrik
    var sparkMat = new THREE.MeshBasicMaterial({ color: C(0xffd06a), fog: false });
    var sparks = [];
    for (var sp = 0; sp < 10; sp++) {
      var sk = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), sp % 2 ? sparkMat : new THREE.MeshBasicMaterial({ color: C(0x9ff6ff), fog: false }));
      sk.visible = false;
      wg.add(sk);
      sparks.push(sk);
    }
    R.sparks = sparks;

    // ================= FOREST =================
    var pile = new THREE.Group();
    pile.position.set(2.0, 0, 2.7);
    fg.add(pile);
    var dp = [[0, 0.28, 0], [0.55, 0.26, 0.2], [-0.45, 0.27, 0.25], [0.15, 0.27, -0.5], [-0.15, 0.55, 0.0]];
    for (var di = 0; di < dp.length; di++) {
      var dd = F.makeDurian(0.95);
      dd.position.set(dp[di][0], dp[di][1], dp[di][2]);
      dd.rotation.y = di * 0.8;
      pile.add(dd);
    }
    R.durianPile = pile;

    // modul tenaga yang dicuri monyet
    var orb = new THREE.Group();
    var orbMat = new THREE.MeshStandardMaterial({ color: C(0x9ff6ff), emissive: C(0x22c4f5), emissiveIntensity: 1.8, roughness: 0.25 });
    var orbBall = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 10), orbMat);
    orb.add(orbBall);
    var orbRing = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.025, 8, 20), F.mat(0xff9f43, { roughness: 0.4 }));
    orbRing.rotation.x = 1.2;
    orb.add(orbRing);
    var orbLight = new THREE.PointLight(C(0x6fe8ff), 0.9, 5, 2);
    orb.add(orbLight);
    orb.visible = false;
    ctx.scene.add(orb);
    R.orb = { group: orb, ring: orbRing, mat: orbMat };

    // pisang tambahan di tangan kiri monyet
    var bunch = new THREE.Group();
    var bMat = F.mat(0xffd23f, { roughness: 0.55 });
    for (var bi = 0; bi < 3; bi++) {
      var b = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.034, 6, 12, Math.PI * 1.1), bMat);
      b.rotation.z = 0.5 + (bi - 1) * 0.28;
      b.position.set((bi - 1) * 0.07, -0.03 * bi, 0.04 * bi);
      bunch.add(b);
    }
    bunch.position.set(0, -0.42, 0.08);
    bunch.visible = false;
    ctx.cast.monkey.userData.armL.add(bunch);
    R.bunch = bunch;

    // ================= CAVE =================
    // bola disko & lampu parti (babak 15)
    var rod = F.mesh(cg, new THREE.CylinderGeometry(0.03, 0.03, 3.6, 6), F.mat(0x2a2a30, { roughness: 0.6 }), 0, 6.7, 1.2, false, false);
    rod.visible = false;
    var disco = new THREE.Group();
    disco.position.set(0, 4.8, 1.2);
    cg.add(disco);
    var discoMat = new THREE.MeshStandardMaterial({ color: C(0xdfe6f2), metalness: 0.75, roughness: 0.18, emissive: C(0x556688), emissiveIntensity: 0.6, flatShading: true });
    var ball = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 1), discoMat);
    disco.add(ball);
    var pColors = [0xff5ad0, 0x5ae8ff, 0xffc85a];
    var partyLights = [];
    var ppos = [[-2.6, 2.8, 2.2], [2.6, 2.9, 2.2], [0, 3.4, -2.2]];
    for (var pl = 0; pl < 3; pl++) {
      var pL = new THREE.PointLight(C(pColors[pl]), 0, 13, 2);
      pL.position.set(ppos[pl][0], ppos[pl][1], ppos[pl][2]);
      cg.add(pL);
      partyLights.push(pL);
    }
    var partyRing = [];
    for (var pr = 0; pr < 10; pr++) {
      var pm = new THREE.MeshBasicMaterial({ color: C(pColors[pr % 3]), fog: false });
      var orbP = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), pm);
      partyRing.push(orbP);
      disco.add(orbP);
    }
    var floorGlowMat = new THREE.MeshBasicMaterial({ color: C(0xff5ad0), transparent: true, opacity: 0.0, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false });
    var floorGlow = new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), floorGlowMat);
    floorGlow.rotation.x = -Math.PI / 2;
    floorGlow.position.set(0, 0.225, 0.4);
    cg.add(floorGlow);
    disco.visible = false;
    rod.visible = false;
    R.disco = { group: disco, ball: ball, ring: partyRing, lights: partyLights, rod: rod, floor: floorGlow, floorMat: floorGlowMat, mat: discoMat, colors: [C(0xff5ad0), C(0x5ae8ff), C(0xffc85a)] };

    // kristal yang dibawa (babak 16-18)
    var carry = new THREE.Group();
    var carryMat = new THREE.MeshStandardMaterial({ color: C(0x8ff4ff), emissive: C(0x27c8f5), emissiveIntensity: 1.7, roughness: 0.22, metalness: 0.1, flatShading: true });
    var carryCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), carryMat);
    carryCore.scale.set(0.8, 1.55, 0.8);
    carry.add(carryCore);
    var carryRing = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.022, 8, 22), carryMat);
    carryRing.rotation.x = Math.PI / 2;
    carry.add(carryRing);
    var carryLight = new THREE.PointLight(C(0x6fe8ff), 1.0, 7, 2);
    carry.add(carryLight);
    carry.visible = false;
    ctx.scene.add(carry);
    R.carry = { group: carry, core: carryCore, ring: carryRing, light: carryLight, mat: carryMat };

    // roti canai di tangan Danial (babak 20)
    var handRoti = new THREE.Group();
    var hr = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 8), F.mat(0xd9a441, { roughness: 0.7 }));
    hr.scale.set(1, 0.28, 1);
    handRoti.add(hr);
    handRoti.position.set(0, -0.44, 0.09);
    handRoti.rotation.x = 1.2;
    handRoti.visible = false;
    ctx.cast.danial.userData.armR.add(handRoti);
    R.handRoti = handRoti;

    buildGavel(vg);
    buildCourthouse(vg);
    buildScales(vg);
    buildPillars(vg);
    buildSociety(vg);
    buildSiren(vg);
    buildLawBook(vg);
    buildCity(vg);
    buildPrison(vg);
    buildCourtroom(vg);
    buildConstitution(vg);
    buildBalai(vg);
    buildCourt(vg);

    // ================= VOID =================
    if (vdg) {
      // portal besar: cincin neon + teras + kilat
      var portal = new THREE.Group();
      portal.position.set(-2.4, 0, -1.2);
      vdg.add(portal);
      var portalRingMat = new THREE.MeshStandardMaterial({ color: C(0x8ff4ff), emissive: C(0x27c8f5), emissiveIntensity: 1.5, roughness: 0.3 });
      var portalRing = F.mesh(portal, new THREE.TorusGeometry(1.5, 0.11, 10, 34), portalRingMat, 0, 1.75, 0, false, false);
      portalRing.rotation.x = 0.08;
      var portalRing2 = F.mesh(portal, new THREE.TorusGeometry(1.85, 0.05, 8, 30), F.mat(0xff7ad9, { roughness: 0.35, emissive: C(0xff4fc4), emissiveIntensity: 1.1 }), 0, 1.75, 0, false, false);
      portalRing2.rotation.x = 0.08;
      portalRing2.rotation.y = 0.1;
      var portalCoreMat = new THREE.MeshStandardMaterial({ color: C(0x8ff4ff), emissive: C(0x22c4f5), emissiveIntensity: 2.0, roughness: 0.2 });
      var portalCore = F.mesh(portal, new THREE.SphereGeometry(0.55, 18, 14), portalCoreMat, 0, 1.75, 0, false, false);
      portalCore.scale.set(1, 1.5, 1);
      var portalLight = new THREE.PointLight(C(0x5fe9ff), 1.4, 16, 2);
      portalLight.position.set(0, 1.9, 0.4);
      portal.add(portalLight);
      var portalBolts = [];
      var boltMat = new THREE.MeshBasicMaterial({ color: C(0xbdf9ff), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      var boltGeo = new THREE.BoxGeometry(0.05, 1.4, 0.05);
      for (var pb = 0; pb < 6; pb++) {
        var bolt = F.mesh(portal, boltGeo, boltMat, 0, 0, 0, false, false);
        bolt.scale.set(1, 0.8 + (pb % 3) * 0.35, 1);
        bolt.rotation.z = (pb / 6) * Math.PI * 2;
        bolt.position.set(Math.cos(pb * 1.1) * 1.1, 1.75 + Math.sin(pb * 1.7) * 1.1, Math.sin(pb * 1.3) * 0.5);
        bolt.visible = false;
        portalBolts.push(bolt);
      }
      portal.visible = false;
      R.portal = { group: portal, ring: portalRing, ring2: portalRing2, core: portalCore, coreMat: portalCoreMat, light: portalLight, bolts: portalBolts, boltMat: boltMat };

      // api unggun sihir
      var fire = new THREE.Group();
      fire.position.set(2.6, 0, 0.4);
      vdg.add(fire);
      var logMat = F.mat(0x2a2138, { roughness: 0.95 });
      F.mesh(fire, new THREE.CylinderGeometry(0.06, 0.08, 0.9, 6), logMat, 0.14, 0.12, 0, false, false).rotation.z = 0.9;
      F.mesh(fire, new THREE.CylinderGeometry(0.06, 0.08, 0.9, 6), logMat, -0.14, 0.12, 0.05, false, false).rotation.z = -0.9;
      var flameMat = new THREE.MeshStandardMaterial({ color: C(0xb579ff), emissive: C(0x9a3fe0), emissiveIntensity: 2.2, roughness: 0.3 });
      var flameCore = F.mesh(fire, new THREE.ConeGeometry(0.34, 0.95, 7), flameMat, 0, 0.55, 0, false, false);
      var flameInner = F.mesh(fire, new THREE.ConeGeometry(0.18, 0.55, 6), F.mat(0x8ff4ff, { emissive: C(0x27c8f5), emissiveIntensity: 2.4, roughness: 0.25 }), 0, 0.42, 0, false, false);
      var flameLight = new THREE.PointLight(C(0xb579ff), 1.4, 12, 2);
      flameLight.position.set(0, 0.7, 0);
      fire.add(flameLight);
      fire.visible = false;
      R.fire = { group: fire, core: flameCore, inner: flameInner, light: flameLight, coreMat: flameMat };

      // mercun kejutan (pancutan zarah)
      var burst = new THREE.Group();
      burst.position.set(0.6, 0.1, 0.6);
      vdg.add(burst);
      var burstGeo = new THREE.SphereGeometry(0.05, 8, 6);
      var burstMats = [F.mat(0xffe08a, { emissive: 0xffb020, emissiveIntensity: 2, roughness: 0.3 }), F.mat(0x7fe9ff, { emissive: 0x22c4f5, emissiveIntensity: 2, roughness: 0.3 }), F.mat(0xff8fe0, { emissive: 0xff4fc4, emissiveIntensity: 2, roughness: 0.3 })];
      var bursts = [];
      var rndB = F.rng(777);
      for (var bs = 0; bs < 26; bs++) {
        var b = F.mesh(burst, burstGeo, burstMats[bs % 3], 0, 0, 0, false, false);
        b.userData.vel = new THREE.Vector3((rndB() - 0.5) * 2.4, rndB() * 2.6 + 1.0, (rndB() - 0.5) * 2.4);
        b.visible = false;
        bursts.push(b);
      }
      burst.visible = false;
      R.burst = { group: burst, parts: bursts };
    }

    ctx.props = R;
    return R;
  };

  // ---- blok kecil (semua di atas paras s=0, induk menentukannya) ----
  function buildGavel(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.CylinderGeometry(1.05, 1.25, 0.5, 14), F.mat(0x8a5a2a, { roughness: 0.8 }), 0, 0.25, 0);
    F.mesh(g, new THREE.BoxGeometry(2.3, 0.5, 1.5), F.mat(0xa06a35, { roughness: 0.75 }), 0, 0.72, 0);
    F.mesh(g, new THREE.BoxGeometry(1.05, 1.05, 1.05), F.mat(0x6b4220, { roughness: 0.85 }), 0, 1.5, 0);
    F.mesh(g, new THREE.BoxGeometry(1.5, 0.22, 1.5), F.mat(0x8a5a2a, { roughness: 0.75 }), 0, 2.1, 0);
    var hg = new THREE.Group();
    hg.position.set(0, 2.6, 0);
    F.mesh(hg, new THREE.CylinderGeometry(0.3, 0.3, 1.0, 12), F.mat(0xc8963c, { roughness: 0.5, metalness: 0.2 }), 0, 0, 0);
    var hd = F.mesh(hg, new THREE.CylinderGeometry(0.34, 0.34, 0.16, 12), F.mat(0xe8b84a, { roughness: 0.35, metalness: 0.35 }), 0, 0.56, 0);
    F.mesh(hg, new THREE.CylinderGeometry(0.34, 0.34, 0.16, 12), F.mat(0xe8b84a, { roughness: 0.35, metalness: 0.35 }), 0, -0.56, 0);
    hg.rotation.z = 0.9;
    g.add(hg);
    parent.add(g);
    return { group: g, hammer: hg, head: hd };
  }

  function buildCourthouse(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.BoxGeometry(6.4, 0.4, 4.6), F.mat(0xcfc4a8, { roughness: 0.9 }), 0, 0.2, 0);
    F.mesh(g, new THREE.BoxGeometry(5.6, 2.2, 3.8), F.mat(0xe8dcc0, { roughness: 0.85 }), 0, 1.5, 0);
    var colM = F.mat(0xf5edd8, { roughness: 0.7 });
    for (var i = 0; i < 5; i++) F.mesh(g, new THREE.CylinderGeometry(0.22, 0.26, 2.2, 10), colM, -2.2 + i * 1.1, 1.5, 2.1);
    F.mesh(g, new THREE.BoxGeometry(6.0, 0.5, 4.2), F.mat(0xd8ccae, { roughness: 0.85 }), 0, 2.85, 0);
    F.mesh(g, new THREE.CylinderGeometry(1.15, 1.3, 1.0, 14), F.mat(0xe8dcc0, { roughness: 0.85 }), 0, 3.6, 0);
    F.mesh(g, new THREE.SphereGeometry(1.15, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), F.mat(0x9a7a4a, { roughness: 0.5, metalness: 0.25 }), 0, 4.1, 0);
    F.mesh(g, new THREE.BoxGeometry(0.12, 0.8, 0.12), F.mat(0xc8963c, { roughness: 0.4, metalness: 0.4 }), 0, 5.1, 0);
    parent.add(g);
    return { group: g };
  }

  function buildScales(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.CylinderGeometry(0.7, 0.9, 0.4, 12), F.mat(0x8a5a2a, { roughness: 0.8 }), 0, 0.2, 0);
    F.mesh(g, new THREE.CylinderGeometry(0.12, 0.16, 2.6, 10), F.mat(0xc8963c, { roughness: 0.4, metalness: 0.35 }), 0, 1.7, 0);
    var beam = new THREE.Group();
    beam.position.set(0, 3.0, 0);
    F.mesh(beam, new THREE.BoxGeometry(2.4, 0.1, 0.1), F.mat(0xc8963c, { roughness: 0.4, metalness: 0.35 }), 0, 0, 0);
    var panM = F.mat(0xe8b84a, { roughness: 0.35, metalness: 0.4 });
    [-1.1, 1.1].forEach(function (dx) {
      F.mesh(beam, new THREE.CylinderGeometry(0.015, 0.015, 0.7, 6), panM, dx, -0.35, 0);
      F.mesh(beam, new THREE.CylinderGeometry(0.34, 0.26, 0.08, 12), panM, dx, -0.72, 0);
    });
    g.add(beam);
    parent.add(g);
    return { group: g, beam: beam };
  }

  function buildPillars(parent) {
    var g = new THREE.Group();
    var m = F.mat(0xf5edd8, { roughness: 0.75 });
    var cap = F.mat(0xd8ccae, { roughness: 0.8 });
    for (var i = 0; i < 4; i++) {
      var x = -1.8 + i * 1.2;
      F.mesh(g, new THREE.BoxGeometry(0.7, 0.25, 0.7), cap, x, 0.12, 0);
      F.mesh(g, new THREE.CylinderGeometry(0.24, 0.28, 2.4, 10), m, x, 1.45, 0);
      F.mesh(g, new THREE.BoxGeometry(0.66, 0.22, 0.66), cap, x, 2.75, 0);
    }
    F.mesh(g, new THREE.BoxGeometry(5.4, 0.5, 1.0), cap, 0, 3.1, 0);
    F.mesh(g, new THREE.BoxGeometry(5.8, 0.28, 1.3), cap, 0, 3.5, 0);
    parent.add(g);
    return { group: g };
  }

  function buildSociety(parent) {
    var g = new THREE.Group();
    var skin = F.mat(0xd9a06a, { roughness: 0.8 });
    var shirts = [0x3a7bd5, 0xd94f4f, 0x4aa85a, 0xc8963c, 0x8a5ad5, 0x35b8b0];
    for (var i = 0; i < 6; i++) {
      var a = i / 6 * Math.PI * 2;
      var x = Math.cos(a) * 1.35, z = Math.sin(a) * 1.35;
      var fig = new THREE.Group();
      fig.position.set(x, 0, z);
      fig.rotation.y = -a + Math.PI / 2;
      F.mesh(fig, new THREE.CylinderGeometry(0.22, 0.28, 0.8, 8), F.mat(shirts[i], { roughness: 0.85 }), 0, 0.75, 0);
      F.mesh(fig, new THREE.SphereGeometry(0.2, 10, 8), skin, 0, 1.32, 0);
      F.mesh(fig, new THREE.BoxGeometry(0.09, 0.45, 0.09), skin, 0.24, 0.95, 0).rotation.z = -0.5;
      F.mesh(fig, new THREE.BoxGeometry(0.09, 0.45, 0.09), skin, -0.24, 0.95, 0).rotation.z = 0.5;
      g.add(fig);
    }
    parent.add(g);
    return { group: g, figures: g.children.slice() };
  }

  function buildSiren(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.CylinderGeometry(0.9, 1.1, 0.3, 12), F.mat(0x555b66, { roughness: 0.7 }), 0, 0.15, 0);
    var lampM = new THREE.MeshStandardMaterial({ color: C(0xff5a4a), emissive: C(0xff3a2a), emissiveIntensity: 1.6, roughness: 0.3 });
    var lamp = F.mesh(g, new THREE.CylinderGeometry(0.32, 0.42, 0.7, 12), lampM, 0, 0.65, 0);
    parent.add(g);
    return { group: g, lamp: lamp, mat: lampM };
  }

  function buildLawBook(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.BoxGeometry(3.4, 0.4, 2.6), F.mat(0x8a5a2a, { roughness: 0.8 }), 0, 0.2, 0);
    var coverM = F.mat(0x7a1f2a, { roughness: 0.6 });
    var pageM = F.mat(0xf2e8cf, { roughness: 0.9 });
    var pages = new THREE.Group();
    pages.position.set(0, 0.55, 0);
    F.mesh(pages, new THREE.BoxGeometry(1.5, 0.14, 2.0), coverM, -0.78, 0, 0).rotation.z = 0.12;
    F.mesh(pages, new THREE.BoxGeometry(1.5, 0.14, 2.0), coverM, 0.78, 0, 0).rotation.z = -0.12;
    F.mesh(pages, new THREE.BoxGeometry(1.35, 0.1, 1.85), pageM, -0.76, 0.12, 0).rotation.z = 0.12;
    F.mesh(pages, new THREE.BoxGeometry(1.35, 0.1, 1.85), pageM, 0.76, 0.12, 0).rotation.z = -0.12;
    g.add(pages);
    F.mesh(g, new THREE.BoxGeometry(0.16, 0.5, 0.16), F.mat(0xc8963c, { roughness: 0.4, metalness: 0.4 }), 0, 0.62, 0);
    parent.add(g);
    return { group: g, pages: pages };
  }

  function buildCity(parent) {
    var g = new THREE.Group();
    var cols = [0x9aa8b8, 0xb8a890, 0x8a98a8, 0xc0b098, 0xa8988a];
    for (var i = 0; i < 5; i++) {
      var h = 1.6 + (i % 3) * 1.1;
      var x = -2.2 + i * 1.1;
      var b = F.mesh(g, new THREE.BoxGeometry(0.85, h, 0.85), F.mat(cols[i], { roughness: 0.9 }), x, h / 2, (i % 2) * 0.5 - 0.25);
      for (var w = 0; w < 3; w++) {
        F.mesh(g, new THREE.BoxGeometry(0.16, 0.2, 0.02), F.mat(0xffe89a, { roughness: 0.5 }), x - 0.22 + w * 0.22, h * 0.35 + w * 0.3, (i % 2) * 0.5 - 0.25 + 0.44);
      }
    }
    parent.add(g);
    return { group: g };
  }

  function buildPrison(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.BoxGeometry(4.2, 2.4, 0.5), F.mat(0x8a8f99, { roughness: 0.95 }), 0, 1.2, -0.6);
    var barM = F.mat(0x5a6068, { roughness: 0.5, metalness: 0.5 });
    for (var i = 0; i < 7; i++) F.mesh(g, new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8), barM, -1.5 + i * 0.5, 1.1, 0.4);
    F.mesh(g, new THREE.BoxGeometry(3.4, 0.12, 0.12), barM, 0, 2.1, 0.4);
    F.mesh(g, new THREE.BoxGeometry(3.4, 0.12, 0.12), barM, 0, 0.2, 0.4);
    F.mesh(g, new THREE.CylinderGeometry(0.28, 0.28, 0.5, 10), F.mat(0x6a4a2a, { roughness: 0.8 }), 1.2, 0.55, -0.2);
    parent.add(g);
    return { group: g };
  }

  function buildCourtroom(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.BoxGeometry(3.6, 0.16, 2.8), F.mat(0xb08a50, { roughness: 0.85 }), 0, 0.08, 0);
    F.mesh(g, new THREE.BoxGeometry(1.2, 1.1, 0.7), F.mat(0x6b4220, { roughness: 0.8 }), 0, 0.55, -0.9);
    F.mesh(g, new THREE.BoxGeometry(1.5, 0.14, 0.9), F.mat(0x8a5a2a, { roughness: 0.75 }), 0, 1.15, -0.9);
    var benchM = F.mat(0xa06a35, { roughness: 0.8 });
    for (var i = 0; i < 2; i++) {
      F.mesh(g, new THREE.BoxGeometry(2.6, 0.5, 0.3), benchM, 0, 0.25, 0.6 + i * 0.7);
      F.mesh(g, new THREE.BoxGeometry(2.6, 0.4, 0.08), benchM, 0, 0.65, 0.75 + i * 0.7);
    }
    parent.add(g);
    return { group: g };
  }

  function buildConstitution(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.CylinderGeometry(0.9, 1.1, 0.5, 14), F.mat(0xcfc4a8, { roughness: 0.85 }), 0, 0.25, 0);
    var sheet = F.mesh(g, new THREE.BoxGeometry(1.6, 1.1, 0.06), F.mat(0xf2e8cf, { roughness: 0.85 }), 0, 1.15, 0);
    sheet.rotation.x = -0.25;
    F.mesh(g, new THREE.BoxGeometry(1.4, 0.9, 0.02), F.mat(0xe0d2ae, { roughness: 0.9 }), 0, 1.15, 0.04).rotation.x = -0.25;
    F.mesh(g, new THREE.BoxGeometry(0.2, 0.2, 0.03), F.mat(0xc8963c, { roughness: 0.4, metalness: 0.4 }), 0.55, 1.55, 0.06).rotation.x = -0.25;
    parent.add(g);
    return { group: g, sheet: sheet };
  }

  function buildBalai(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.BoxGeometry(3.4, 1.6, 2.4), F.mat(0xe0cfa5, { roughness: 0.85 }), 0, 0.8, 0);
    var roof = F.mesh(g, new THREE.ConeGeometry(2.6, 1.4, 4), F.mat(0x9c4a2f, { roughness: 0.9 }), 0, 2.3, 0);
    roof.rotation.y = Math.PI / 4;
    F.mesh(g, new THREE.BoxGeometry(0.6, 1.0, 0.06), F.mat(0x5a3a1a, { roughness: 0.8 }), 0, 0.5, 1.22);
    F.mesh(g, new THREE.BoxGeometry(0.3, 0.5, 0.06), F.mat(0xcfe8f5, { roughness: 0.3 }), -1.0, 0.9, 1.22);
    F.mesh(g, new THREE.BoxGeometry(0.3, 0.5, 0.06), F.mat(0xcfe8f5, { roughness: 0.3 }), 1.0, 0.9, 1.22);
    parent.add(g);
    return { group: g };
  }

  function buildCourt(parent) {
    var g = new THREE.Group();
    F.mesh(g, new THREE.BoxGeometry(4.6, 0.3, 3.4), F.mat(0xcfc4a8, { roughness: 0.9 }), 0, 0.15, 0);
    F.mesh(g, new THREE.BoxGeometry(3.8, 0.3, 2.7), F.mat(0xd8ccae, { roughness: 0.9 }), 0, 0.45, 0);
    var colM = F.mat(0xf5edd8, { roughness: 0.7 });
    [-1.4, -0.47, 0.47, 1.4].forEach(function (x) {
      F.mesh(g, new THREE.CylinderGeometry(0.16, 0.19, 1.8, 10), colM, x, 1.5, 1.2);
      F.mesh(g, new THREE.CylinderGeometry(0.16, 0.19, 1.8, 10), colM, x, 1.5, -1.2);
    });
    F.mesh(g, new THREE.BoxGeometry(4.2, 0.4, 3.0), F.mat(0xe8dcc0, { roughness: 0.85 }), 0, 2.6, 0);
    F.mesh(g, new THREE.ConeGeometry(2.2, 1.0, 4), F.mat(0x9c4a2f, { roughness: 0.9 }), 0, 3.3, 0).rotation.y = Math.PI / 4;
    parent.add(g);
    return { group: g };
  }
})();
