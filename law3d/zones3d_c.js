/* Zon 3D (bahagian 3): Borneo, Syariah & pelabuhan. */
(function () {
  "use strict";
  var W = window.LAW_WORLD, F = W.F, Z = W.Z;
  W.ZONES = W.ZONES || {};

  function gableGeo(w, h, d) {
    var v = [
      -w, 0, d, 0, h, d, 0, h, -d, -w, 0, d, 0, h, -d, -w, 0, -d,
      w, 0, d, w, 0, -d, 0, h, -d, w, 0, d, 0, h, -d, 0, h, d,
      -w, 0, d, w, 0, d, 0, h, d, w, 0, -d, -w, 0, -d, 0, h, -d
    ];
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    geo.computeVertexNormals();
    return geo;
  }

  // =====================================================================
  // 6. BORNEO
  // =====================================================================
  W.ZONES.borneo = { name: "borneo", index: 6, build: function () {
    var g = new THREE.Group();
    var refs = { group: g, waves: [] };
    F.plane(g, 95, 95, 0x3f6c40, 0, 0, -4, { roughness: 1 });
    // tebing & sungai
    var river = F.mesh(g, new THREE.PlaneGeometry(42, 4.5), F.mat(0x2c7f90, { roughness: 0.25, metalness: 0.18, emissive: 0x0f3f4d, emissiveIntensity: 0.35 }), 0, 0.008, -3.6, false, true);
    river.rotation.x = -Math.PI / 2;
    F.box(g, 46, 0.26, 0.48, 0x5d4735, 0, 0.12, -1.36, { roughness: 1 });
    F.box(g, 46, 0.26, 0.5, 0x5d4735, 0, 0.12, -5.86, { roughness: 1 });
    var waveMat = new THREE.MeshBasicMaterial({ color: F.C(0xd7f2f4), transparent: true, opacity: 0.32, depthWrite: false });
    for (var wi = 0; wi < 10; wi++) {
      var wm = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 6), waveMat);
      wm.scale.set(1.0 + (wi % 3) * 0.4, 0.035, 0.16);
      wm.position.set(-12 + wi * 2.4, 0.045, -2.2 - (wi % 3) * 0.95);
      g.add(wm);
      refs.waves.push({ m: wm, x0: wm.position.x, speed: 0.35 + (wi % 4) * 0.13 });
    }
    // perahu kecil
    var boat = new THREE.Group();
    F.box(boat, 2.4, 0.34, 0.7, 0x6e492b, 0, 0.16, 0, { roughness: 0.8 });
    F.mesh(boat, new THREE.ConeGeometry(0.34, 0.8, 4), F.mat(0x6e492b, { roughness: 0.8 }), 1.5, 0.16, 0).rotation.z = -Math.PI / 2;
    F.mesh(boat, new THREE.ConeGeometry(0.34, 0.8, 4), F.mat(0x6e492b, { roughness: 0.8 }), -1.5, 0.16, 0).rotation.z = Math.PI / 2;
    F.box(boat, 0.18, 0.12, 0.72, 0x4a2f1b, 0.3, 0.38, 0);
    F.box(boat, 0.18, 0.12, 0.72, 0x4a2f1b, -0.4, 0.38, 0);
    boat.position.set(1.8, 0.0, -3.55);
    g.add(boat);
    refs.boat = boat;
    // rumah panjang
    var lh = new THREE.Group();
    for (var px = -5; px <= 5; px += 1.66) {
      for (var pz = -1; pz <= 1; pz += 2) {
        F.box(lh, 0.22, 1.5, 0.22, 0x3d2a1c, px, 0.75, pz * 1.05);
      }
    }
    F.box(lh, 11.6, 0.24, 3.1, 0x4d3320, 0, 1.55, 0, { roughness: 0.88 });
    F.box(lh, 10.8, 2.55, 2.8, 0x5e3f28, 0, 2.94, 0, { roughness: 0.9 });
    // panel muka depan berwarna
    var pcols = [0x6e4a2d, 0x3c2a1e, 0x9c3e2d, 0xd0bd97, 0x5b3d25, 0x2e4a47, 0x7a4a2c, 0x3c2a1e, 0x9c3e2d, 0x6e4a2d];
    for (var pc = 0; pc < 10; pc++) {
      F.box(lh, 0.98, 2.38, 0.08, pcols[pc], -4.86 + pc * 1.08, 2.92, 1.44, { roughness: 0.85 });
      if (pc % 3 === 1) {
        F.box(lh, 0.64, 1.55, 0.07, 0x2b1b10, -4.86 + pc * 1.08, 2.6, 1.5);
      } else {
        F.box(lh, 0.56, 0.72, 0.07, 0x203b40, -4.86 + pc * 1.08, 3.5, 1.5, { roughness: 0.4, emissive: 0x122a30, emissiveIntensity: 0.3 });
      }
    }
    // perisai hiasan
    for (var sh = -3; sh <= 3; sh++) {
      F.mesh(lh, new THREE.CylinderGeometry(0.34, 0.34, 0.1, 14), F.mat(sh % 2 ? 0xb44a34 : 0xd9b45c, { roughness: 0.6 }), sh * 1.48, 3.62, 1.54).rotation.x = Math.PI / 2;
      F.mesh(lh, new THREE.SphereGeometry(0.13, 10, 8), F.mat(0x2b1b10, { roughness: 0.6 }), sh * 1.48, 3.62, 1.61, false, false).scale.z = 0.5;
    }
    // bumbung
    var lhRoof = F.mesh(lh, gableGeo(2.15, 1.85, 6.1), F.mat(0x4a392b, { roughness: 0.9, flatShading: true }), 0, 4.2, 0);
    lhRoof.rotation.y = Math.PI / 2;
    F.box(lh, 12.2, 0.16, 0.24, 0x2f241b, 0, 6.02, 0);
    // anjung & tangga
    F.box(lh, 11.6, 0.16, 1.0, 0x5d3d25, 0, 1.58, 1.95, { roughness: 0.86 });
    F.mesh(lh, new THREE.BoxGeometry(11.4, 0.1, 0.11), F.mat(0x4c2f1b), 0, 2.42, 2.42);
    for (var br = -5.4; br <= 5.4; br += 1.2) F.box(lh, 0.1, 0.82, 0.1, 0x4c2f1b, br, 2.0, 2.42);
    for (var st = 0; st < 5; st++) {
      F.box(lh, 1.2, 0.16, 0.4, 0x7a5230, 0, 1.42 - st * 0.3, 2.62 + st * 0.38);
    }
    lh.position.set(-1.2, 0, -8.2);
    g.add(lh);
    // papan tanda
    var sg = new THREE.Group();
    F.box(sg, 0.16, 1.9, 0.16, 0x382517, -1.7, 0.95, 0);
    F.box(sg, 0.16, 1.9, 0.16, 0x382517, 1.7, 0.95, 0);
    F.box(sg, 3.8, 1.0, 0.14, 0x3c2a1c, 0, 1.72, 0);
    F.sign(sg, "SABAH & SARAWAK", "UNDANG-UNDANG ADAT ANAK NEGERI", 3.55, 0.86, 0, 1.72, 0.08, 0, "#2c2018", "#ffe7b0", "#d9b45c");
    sg.position.set(-6.2, 0, -4.6); sg.rotation.y = 0.24; g.add(sg);
    // hutan hujan
    var treeDefs = [
      [-8.8, -4.4, 1.75, "big", 81], [5.4, -4.6, 1.6, "big", 82], [-10.4, -10.5, 2.1, "big", 83],
      [7.2, -10.8, 2.0, "big", 84], [1.6, -14.0, 2.25, "big", 85], [-5.2, -14.5, 2.0, "big", 86],
      [10.4, -15.0, 2.0, "big", 87], [-8.5, 1.8, 1.15, "palm", 88], [4.4, 1.4, 1.1, "palm", 89]
    ];
    for (var ti = 0; ti < treeDefs.length; ti++) {
      var td = treeDefs[ti];
      F.tree(g, td[0], td[1], td[2], td[3], td[4]);
    }
    // semak, batu & paku-pakis
    var rnd = F.rng(808);
    for (var bi = 0; bi < 26; bi++) {
      var bx = (rnd() < 0.5 ? -1 : 1) * (4.9 + rnd() * 6.5);
      var bz = -10 + rnd() * 12;
      if (bz > -1.6 && bx > -6 && bx < 3) continue;
      var bs = 0.45 + rnd() * 0.7;
      F.sph(g, bs, bi % 2 ? 0x275c36 : 0x1f5230, bx, bs * 0.45, bz, 1.35, 0.72, 1.0, { roughness: 1, flatShading: true });
    }
    for (var ri = 0; ri < 10; ri++) {
      var rx = -7 + rnd() * 14;
      if (Math.abs(rx + 1.5) < 2.2) rx += 4.5;
      F.sph(g, 0.42, 0x6d756f, rx, 0.2, -1.75 - rnd() * 0.4, 1.25, 0.7, 1.0, { roughness: 1, flatShading: true });
    }
    // bukit & awan
    F.hills(g, -44, [[-18, -2, 20, 9, 10, 0x4f7a76], [1, -2.5, 24, 11, 11, 0x628b84], [22, -2, 18, 8, 9, 0x466f71]]);
    refs.clouds = F.clouds(g, 13.2, 0xeaf2ea, 90);
    return refs;
  } };

  // =====================================================================
  // 7. SYARIAH
  // =====================================================================
  W.ZONES.syariah = { name: "syariah", index: 7, build: function () {
    var g = new THREE.Group();
    var refs = { group: g, judgeSlot: { x: -1.65, y: 0.3, z: -2.95 } };
    F.plane(g, 90, 90, 0xd5b688, 0, 0, 0, { roughness: 0.98 });
    var mos = new THREE.Mesh(new THREE.PlaneGeometry(20, 12), new THREE.MeshStandardMaterial({ map: Z.mosaicTexture(), roughness: 0.82 }));
    mos.rotation.x = -Math.PI / 2;
    mos.position.set(-1.4, 0.015, 0.8);
    mos.receiveShadow = true;
    g.add(mos);
    // fasad
    var cream = 0xe8d4aa, cream2 = 0xf0e0bf, teal = 0x1e6f65, tealD = 0x184b44, gold = 0xd9b45c;
    F.box(g, 19.5, 4.2, 1.2, cream, -1.5, 2.1, -7.45, { roughness: 0.92 });
    F.box(g, 7.2, 6.0, 1.5, cream2, -1.65, 3.0, -7.25, { roughness: 0.92 });
    F.box(g, 3.9, 5.0, 1.3, cream, -6.75, 2.5, -7.4, { roughness: 0.92 });
    F.box(g, 3.9, 5.0, 1.3, cream, 3.45, 2.5, -7.4, { roughness: 0.92 });
    F.box(g, 19.9, 0.22, 1.45, gold, -1.5, 4.22, -7.45, { metalness: 0.3, roughness: 0.5 });
    F.box(g, 7.4, 0.22, 1.65, gold, -1.65, 6.02, -7.25, { metalness: 0.3, roughness: 0.5 });
    // gerbang utama
    F.box(g, 2.5, 3.4, 0.18, tealD, -1.65, 1.7, -6.48, { roughness: 0.6 });
    var arch = F.mesh(g, new THREE.TorusGeometry(1.26, 0.22, 10, 26, Math.PI), F.mat(teal, { roughness: 0.55 }), -1.65, 3.38, -6.44);
    var archOut = F.mesh(g, new THREE.TorusGeometry(1.52, 0.07, 8, 28, Math.PI), F.mat(gold, { metalness: 0.45, roughness: 0.4 }), -1.65, 3.38, -6.4);
    for (var ac = -1; ac <= 1; ac += 2) {
      F.cyl(g, 0.19, 0.22, 3.4, cream2, -1.65 + ac * 1.47, 1.7, -6.42, 14, { roughness: 0.85 });
      F.box(g, 0.56, 0.18, 0.56, gold, -1.65 + ac * 1.47, 3.42, -6.42, { metalness: 0.35, roughness: 0.5 });
      F.box(g, 0.54, 0.16, 0.54, teal, -1.65 + ac * 1.47, 0.08, -6.42);
    }
    // gerbang sisi
    var sArches = [-7.35, -5.55, 2.1, 3.95];
    for (var sa = 0; sa < sArches.length; sa++) {
      var ax = sArches[sa];
      F.box(g, 1.12, 1.95, 0.14, tealD, ax, 1.55, -6.72, { roughness: 0.6 });
      F.mesh(g, new THREE.TorusGeometry(0.56, 0.11, 8, 22, Math.PI), F.mat(teal, { roughness: 0.55 }), ax, 2.52, -6.68);
      F.box(g, 1.0, 0.16, 0.45, 0xd8c096, ax, 0.08, -6.6);
    }
    // papan tanda
    F.sign(g, "MAHKAMAH SYARIAH", "", 5.6, 0.86, -1.65, 5.08, -6.43, 0, "#133f38", "#ffe7ae", "#d9b45c");
    // kubah utama & drum
    F.cyl(g, 2.18, 2.2, 0.48, cream2, -1.65, 6.28, -7.25, 28, { roughness: 0.88 });
    F.mesh(g, new THREE.TorusGeometry(2.17, 0.1, 8, 32), F.mat(gold, { metalness: 0.45, roughness: 0.4 }), -1.65, 6.53, -7.25).rotation.x = Math.PI / 2;
    var dome = F.mesh(g, new THREE.SphereGeometry(2.02, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), F.mat(teal, { roughness: 0.42, metalness: 0.22 }), -1.65, 6.54, -7.25);
    dome.scale.y = 1.02;
    F.cyl(g, 0.055, 0.07, 0.7, gold, -1.65, 8.3, -7.25, 8, { metalness: 0.5, roughness: 0.35 });
    F.mesh(g, new THREE.TorusGeometry(0.24, 0.055, 8, 20, Math.PI * 1.25), F.mat(gold, { metalness: 0.5, roughness: 0.35 }), -1.65, 8.82, -7.25).rotation.z = 0.7;
    F.mesh(g, new THREE.SphereGeometry(0.09, 10, 8), F.mat(gold, { metalness: 0.5, roughness: 0.35 }), -1.65, 9.02, -7.25);
    // kubah kecil
    for (var wd = -1; wd <= 1; wd += 2) {
      var dx = wd < 0 ? -6.75 : 3.45;
      F.cyl(g, 1.12, 1.14, 0.36, cream2, dx, 5.05, -7.4, 22, { roughness: 0.88 });
      F.mesh(g, new THREE.SphereGeometry(1.04, 22, 11, 0, Math.PI * 2, 0, Math.PI / 2), F.mat(teal, { roughness: 0.45, metalness: 0.2 }), dx, 5.2, -7.4);
      F.mesh(g, new THREE.SphereGeometry(0.12, 10, 8), F.mat(gold, { metalness: 0.5, roughness: 0.35 }), dx, 6.34, -7.4);
    }
    // menara
    for (var mn = -1; mn <= 1; mn += 2) {
      var mx = mn < 0 ? -8.35 : 5.05;
      F.box(g, 0.96, 2.2, 0.96, cream, mx, 1.1, -6.9, { roughness: 0.9 });
      F.cyl(g, 0.34, 0.4, 5.4, cream2, mx, 4.7, -6.9, 14, { roughness: 0.88 });
      F.cyl(g, 0.64, 0.6, 0.16, gold, mx, 6.35, -6.9, 14, { metalness: 0.35, roughness: 0.45 });
      F.cyl(g, 0.25, 0.3, 1.8, cream2, mx, 7.25, -6.9, 14, { roughness: 0.88 });
      F.mesh(g, new THREE.ConeGeometry(0.38, 1.05, 14), F.mat(teal, { roughness: 0.45 }), mx, 8.62, -6.9);
      F.mesh(g, new THREE.SphereGeometry(0.12, 10, 8), F.mat(gold, { metalness: 0.5, roughness: 0.35 }), mx, 9.22, -6.9);
      F.mesh(g, new THREE.TorusGeometry(0.21, 0.045, 8, 18, Math.PI * 1.25), F.mat(gold, { metalness: 0.5, roughness: 0.35 }), mx, 9.46, -6.9).rotation.z = 0.7;
    }
    // pokok tamar
    F.tree(g, -7.1, -2.7, 1.5, "palm", 101);
    F.tree(g, 3.9, -3.0, 1.42, "palm", 102);
    F.tree(g, -5.7, -5.1, 1.18, "palm", 103);
    // pancuran air
    var ft = new THREE.Group();
    F.mesh(ft, new THREE.CylinderGeometry(1.0, 1.08, 0.38, 20), F.mat(0xdcc49c, { roughness: 0.85 }), 0, 0.19, 0);
    F.mesh(ft, new THREE.CylinderGeometry(0.84, 0.84, 0.05, 20), F.mat(0x2f95a0, { roughness: 0.2, metalness: 0.2, emissive: 0x14515a, emissiveIntensity: 0.45 }), 0, 0.39, 0, false, false);
    F.mesh(ft, new THREE.CylinderGeometry(0.12, 0.18, 1.25, 12), F.mat(0xc7a874, { roughness: 0.8 }), 0, 0.9, 0);
    F.mesh(ft, new THREE.CylinderGeometry(0.5, 0.24, 0.18, 18), F.mat(0xc7a874, { roughness: 0.8 }), 0, 1.55, 0);
    var jet = F.mesh(ft, new THREE.CylinderGeometry(0.035, 0.09, 0.62, 8), F.mat(0xc9edf1, { roughness: 0.15, metalness: 0.1, emissive: 0x5ab8c2, emissiveIntensity: 0.5, transparent: true, opacity: 0.72 }), 0, 1.94, 0, false, false);
    ft.position.set(1.15, 0, -2.25);
    g.add(ft);
    refs.fountainJet = jet;
    // tanglung
    function lantern(x, z) {
      F.cyl(g, 0.055, 0.075, 2.75, 0x5d4a2e, x, 1.375, z, 8, { metalness: 0.3, roughness: 0.5 });
      F.box(g, 0.55, 0.07, 0.07, 0x5d4a2e, x + 0.2, 2.7, z, { metalness: 0.3, roughness: 0.5 });
      F.cyl(g, 0.05, 0.05, 0.18, 0x5d4a2e, x + 0.45, 2.6, z, 6);
      F.mesh(g, new THREE.CylinderGeometry(0.22, 0.28, 0.42, 6), F.mat(0xffd88a, { emissive: 0xffb64d, emissiveIntensity: 1.5, roughness: 0.4 }), x + 0.45, 2.3, z, false, false);
      F.mesh(g, new THREE.ConeGeometry(0.28, 0.22, 6), F.mat(0x8a6a35, { metalness: 0.45, roughness: 0.45 }), x + 0.45, 2.62, z, false, false);
      F.mesh(g, new THREE.ConeGeometry(0.06, 0.22, 6), F.mat(0x8a6a35, { metalness: 0.45, roughness: 0.45 }), x + 0.45, 2.03, z, false, false);
    }
    lantern(-5.75, -1.45);
    lantern(1.95, -1.25);
    // bangku batu hiasan
    F.box(g, 2.4, 0.18, 0.6, 0xd9c39a, -6.0, 0.5, 2.9);
    F.box(g, 0.35, 0.5, 0.55, 0xc4ab80, -6.9, 0.25, 2.9);
    F.box(g, 0.35, 0.5, 0.55, 0xc4ab80, -5.1, 0.25, 2.9);
    var pl = new THREE.PointLight(F.C(0xffc983), 0.55, 22, 2);
    pl.position.set(-1.7, 5.0, 2.0); g.add(pl);
    F.hills(g, -48, [[-17, -2, 22, 9, 10, 0x8f6b78], [5, -2, 24, 9.5, 10, 0xa2787c]]);
    refs.clouds = F.clouds(g, 13.0, 0xffd7b2, 111);
    return refs;
  } };

  // =====================================================================
  // 8. PELABUHAN
  // =====================================================================
  function crane(parent, x, z, sc, flip) {
    var c = new THREE.Group();
    var yel = 0xe0a52e, yelD = 0xc48a1e;
    for (var lx = -1; lx <= 1; lx += 2) {
      for (var lz = -1; lz <= 1; lz += 2) {
        F.box(c, 0.32, 9.4, 0.32, yel, lx * 1.15, 4.7, lz * 0.72);
      }
      F.box(c, 0.24, 0.24, 1.8, yelD, lx * 1.15, 4.2, 0);
      F.box(c, 0.24, 0.24, 1.8, yelD, lx * 1.15, 7.3, 0);
    }
    F.box(c, 2.9, 0.36, 0.36, yel, 0, 9.3, 0.72);
    F.box(c, 2.9, 0.36, 0.36, yel, 0, 9.3, -0.72);
    F.box(c, 0.34, 0.34, 1.9, yelD, -1.15, 9.3, 0);
    F.box(c, 0.34, 0.34, 1.9, yelD, 1.15, 9.3, 0);
    // kabin
    F.box(c, 1.1, 1.0, 1.05, 0xd89324, -1.1, 8.35, 0.8);
    F.box(c, 0.86, 0.52, 0.08, 0x203a4a, -1.1, 8.46, 1.36, { roughness: 0.3, metalness: 0.2, emissive: 0x122736, emissiveIntensity: 0.4 });
    // boom condong ke arah air
    var dx = flip ? -1 : 1;
    var boom = F.mesh(c, new THREE.BoxGeometry(10.2, 0.34, 0.34), F.mat(yel, { roughness: 0.6, metalness: 0.2 }), dx * 2.4, 10.2, -0.3);
    boom.rotation.z = dx * 0.12;
    var cw = F.box(c, 1.6, 0.8, 1.0, 0x6b7075, -dx * 2.6, 9.5, -0.72);
    // kabel & kontena tergantung
    F.cyl(c, 0.035, 0.035, 5.4, 0x2b3035, dx * 5.4, 7.5, -0.3, 6);
    F.box(c, 1.7, 0.24, 1.2, yelD, dx * 5.4, 4.75, -0.3);
    F.box(c, 1.42, 0.8, 1.1, 0x1f7d7a, dx * 5.4, 4.2, -0.3);
    c.position.set(x, 0, z);
    c.scale.setScalar(sc);
    parent.add(c);
    return c;
  }

  W.ZONES.port = { name: "port", index: 8, build: function () {
    var g = new THREE.Group();
    var refs = { group: g, waves: [] };
    F.plane(g, 95, 95, 0x8e979b, 0, 0, 0, { roughness: 0.94 });
    // laut
    var sea = F.mesh(g, new THREE.PlaneGeometry(150, 76), F.mat(0x2a6e8a, { roughness: 0.3, metalness: 0.15, emissive: 0x0d3448, emissiveIntensity: 0.35 }), 0, -0.2, -42.2, false, true);
    sea.rotation.x = -Math.PI / 2;
    // tebing dermaga
    F.box(g, 48, 0.5, 0.45, 0x70787c, 0, 0.05, -4.22);
    F.box(g, 48, 0.03, 0.26, 0xe0b23a, 0, 0.025, -3.78, { roughness: 0.8 });
    var rnd = F.rng(1212);
    for (var bi = -3; bi <= 3; bi++) {
      F.cyl(g, 0.2, 0.25, 0.52, 0x2f353a, bi * 3.2, 0.3, -3.5, 12, { metalness: 0.4, roughness: 0.5 });
      F.cyl(g, 0.27, 0.27, 0.1, 0x1d2226, bi * 3.2, 0.58, -3.5, 12, { metalness: 0.4, roughness: 0.5 });
    }
    // ombak
    var waveMat = new THREE.MeshBasicMaterial({ color: F.C(0xd4eef4), transparent: true, opacity: 0.28, depthWrite: false });
    for (var wi = 0; wi < 14; wi++) {
      var wm = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 6), waveMat);
      wm.scale.set(1.1 + (wi % 4) * 0.45, 0.035, 0.17);
      wm.position.set(-16 + wi * 2.4, -0.15, -5.6 - (wi % 5) * 1.15);
      g.add(wm);
      refs.waves.push({ m: wm, x0: wm.position.x, speed: 0.5 + (wi % 4) * 0.14 });
    }
    // kapal kargo
    var ship = new THREE.Group();
    F.box(ship, 12.8, 0.7, 2.5, 0x3d2424, 0, 0.2, 0);
    F.box(ship, 13.2, 1.8, 2.9, 0x7a2f2b, 0, 0.82, 0, { roughness: 0.65 });
    F.box(ship, 13.3, 0.18, 3.0, 0xf0eee4, 0, 1.3, 0, { roughness: 0.7 });
    F.box(ship, 12.4, 0.16, 2.55, 0x8a9195, 0, 1.82, 0, { roughness: 0.7 });
    F.box(ship, 3.2, 2.5, 2.2, 0xf1efe8, -4.25, 3.12, 0, { roughness: 0.7 });
    F.box(ship, 2.76, 0.78, 2.24, 0x1e374b, -4.25, 3.62, 0, { roughness: 0.3, metalness: 0.2, emissive: 0x102433, emissiveIntensity: 0.35 });
    F.box(ship, 2.1, 0.72, 1.8, 0xf1efe8, -4.25, 4.7, 0);
    F.box(ship, 1.7, 0.42, 1.84, 0x1e374b, -4.25, 4.76, 0, { roughness: 0.3, metalness: 0.2 });
    F.cyl(ship, 0.34, 0.4, 1.5, 0x1f4d7a, -5.1, 5.35, -0.2, 14, { roughness: 0.55 });
    F.cyl(ship, 0.365, 0.365, 0.2, 0xe0b23a, -5.1, 5.65, -0.2, 14, { roughness: 0.6 });
    F.cyl(ship, 0.05, 0.06, 3.2, 0xe8e6dc, 4.6, 3.5, 0, 8);
    F.box(ship, 1.6, 0.1, 0.1, 0xe8e6dc, 4.6, 4.5, 0);
    var contCols = [0xb63a32, 0x1f7d7a, 0x2d5a9b, 0xd19a35, 0x2f7d4a, 0xa8482e, 0xbf5a2c, 0x3a6f9a];
    var cpos = [[-1.7, 0], [-1.7, -1], [0.0, 0], [0.0, -1], [1.7, 0], [1.7, -1], [3.3, 0], [3.3, -1]];
    for (var ci = 0; ci < cpos.length; ci++) {
      var stack = (ci % 3 === 0) ? 2 : 1;
      for (var ly = 0; ly < stack; ly++) {
        F.box(ship, 1.5, 0.76, 1.15, contCols[(ci + ly * 3) % contCols.length], cpos[ci][0] - 1.1, 2.3 + ly * 0.8, cpos[ci][1] * 0.62, { roughness: 0.7 });
      }
    }
    ship.position.set(0.8, 0, -9.2);
    g.add(ship);
    refs.ship = ship;
    // kren
    crane(g, -4.4, -3.55, 0.66, false);
    crane(g, 3.6, -3.6, 0.66, false);
    // kontena di dermaga (kanan)
    var stackCols = [0xb63a32, 0x1f7d7a, 0xd19a35, 0x2d5a9b, 0x2f7d4a];
    F.box(g, 2.9, 1.05, 1.25, stackCols[0], 5.0, 0.525, -1.2, { roughness: 0.75 });
    F.box(g, 2.9, 1.05, 1.25, stackCols[1], 5.0, 1.575, -1.2, { roughness: 0.75 });
    F.box(g, 2.9, 1.05, 1.25, stackCols[2], 5.05, 2.63, -1.2, { roughness: 0.75 });
    F.box(g, 2.9, 1.05, 1.25, stackCols[3], 8.2, 0.525, -0.4, { roughness: 0.75 });
    F.box(g, 2.9, 1.05, 1.25, stackCols[4], 8.25, 1.575, -0.4, { roughness: 0.75 });
    for (var sx2 = 0; sx2 < 2; sx2++) {
      var bx2 = sx2 === 0 ? 5.0 : 8.2;
      for (var ly2 = 0; ly2 < 3; ly2++) {
        if (sx2 === 1 && ly2 === 2) continue;
        F.box(g, 0.08, 0.9, 1.27, 0x202428, bx2 - 0.92, 0.55 + ly2 * 1.05, sx2 === 0 ? -1.2 : -0.4);
        F.box(g, 0.08, 0.9, 1.27, 0x202428, bx2 + 0.92, 0.55 + ly2 * 1.05, sx2 === 0 ? -1.2 : -0.4);
      }
    }
    // gudang kiri
    F.box(g, 8.2, 4.6, 3.2, 0x7d888e, -8.9, 2.3, -1.9, { roughness: 0.8, metalness: 0.1 });
    F.box(g, 8.6, 0.28, 3.7, 0x3f5666, -8.9, 4.74, -1.9, { roughness: 0.7 });
    F.box(g, 3.8, 3.2, 0.18, 0x4b565d, -8.9, 1.6, -0.22, { roughness: 0.8 });
    for (var dr = -1; dr <= 1; dr += 2) F.box(g, 0.08, 3.1, 0.06, 0x2c3439, -8.9 + dr * 0.95, 1.6, -0.11);
    F.sign(g, "PELABUHAN", "GUDANG KONTENA", 4.4, 0.9, -8.9, 4.12, -0.26, 0, "#16324a", "#ffe9b8", "#d9b45c");
    // forklift kecil
    var fl = new THREE.Group();
    F.box(fl, 1.15, 0.72, 0.85, 0xe0a52e, 0, 0.62, 0);
    F.box(fl, 0.7, 0.72, 0.72, 0x353b40, -0.1, 1.32, 0);
    F.box(fl, 0.12, 2.1, 0.12, 0x4a5258, 0.68, 1.1, 0.32);
    F.box(fl, 0.12, 2.1, 0.12, 0x4a5258, 0.68, 1.1, -0.32);
    F.box(fl, 0.9, 0.08, 0.08, 0x4a5258, 1.1, 0.2, 0.32);
    F.box(fl, 0.9, 0.08, 0.08, 0x4a5258, 1.1, 0.2, -0.32);
    F.mesh(fl, new THREE.CylinderGeometry(0.25, 0.25, 0.2, 12), F.mat(0x1a1d20), -0.4, 0.26, 0.45).rotation.x = Math.PI / 2;
    F.mesh(fl, new THREE.CylinderGeometry(0.25, 0.25, 0.2, 12), F.mat(0x1a1d20), 0.38, 0.26, 0.45).rotation.x = Math.PI / 2;
    F.mesh(fl, new THREE.CylinderGeometry(0.25, 0.25, 0.2, 12), F.mat(0x1a1d20), -0.4, 0.26, -0.45).rotation.x = Math.PI / 2;
    F.mesh(fl, new THREE.CylinderGeometry(0.25, 0.25, 0.2, 12), F.mat(0x1a1d20), 0.38, 0.26, -0.45).rotation.x = Math.PI / 2;
    fl.position.set(-5.7, 0, -2.6); fl.rotation.y = -0.35; g.add(fl);
    // lampu & latar jauh
    Z.lampPost(g, -2.3, -2.85, 4.4, 1);
    Z.lampPost(g, 2.3, -2.85, 4.4, 1);
    F.box(g, 6.5, 9.5, 5.2, 0x72818a, 8.5, 4.75, -25.5, { roughness: 0.85 });
    F.box(g, 5.0, 13.0, 4.5, 0x63757f, -6.0, 6.5, -28.0, { roughness: 0.85 });
    F.box(g, 1.0, 15.0, 1.0, 0x596a72, 14.0, 7.5, -27.0, { roughness: 0.85 });
    F.hills(g, -46, [[-22, -2, 26, 7, 12, 0x5d7884], [16, -2, 22, 6.5, 10, 0x68838d]]);
    refs.clouds = F.clouds(g, 12.6, 0xffffff, 133);
    return refs;
  } };
})();
