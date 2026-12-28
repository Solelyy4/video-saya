/* Zon 3D (bahagian 2): parlimen, bandar & kampung. */
(function () {
  "use strict";
  var W = window.LAW_WORLD, F = W.F, Z = W.Z;
  W.ZONES = W.ZONES || {};
  W.ZONE_ORDER = W.ZONE_ORDER || [];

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
  // 3. PARLIMEN
  // =====================================================================
  W.ZONES.parliament = { name: "parliament", index: 3, build: function () {
    var g = new THREE.Group();
    var refs = { group: g };
    F.plane(g, 36, 36, 0x3b322b, 0, 0, 0, { roughness: 0.9 });
    F.plane(g, 12.5, 16, 0x1c4638, -1.3, 0.012, 1.2, { roughness: 0.95 });
    F.plane(g, 11.3, 1.0, 0x2d6a54, -1.3, 0.016, 5.9, { roughness: 0.95 });
    // dinding belakang
    F.box(g, 28, 13, 0.6, 0x4d311d, 0, 6.5, -8.2, { roughness: 0.88 });
    F.box(g, 28, 5.2, 0.25, 0xd9c09a, 0, 2.9, -7.82, { roughness: 0.9 });
    F.box(g, 28, 1.35, 0.34, 0x30200f, 0, 0.7, -7.76, { roughness: 0.9 });
    F.box(g, 28, 0.26, 0.32, 0xc39a45, 0, 5.55, -7.72, { metalness: 0.3, roughness: 0.5 });
    F.box(g, 28, 0.26, 0.32, 0xc39a45, 0, 7.7, -7.72, { metalness: 0.3, roughness: 0.5 });
    // panel kayu belakang speaker
    F.box(g, 6.4, 5.0, 0.35, 0x6e4424, -1.8, 4.6, -7.55, { roughness: 0.8 });
    F.box(g, 5.7, 4.3, 0.22, 0x3e2816, -1.8, 4.6, -7.32, { roughness: 0.8 });
    var gold = F.mat(0xd9b45c, { metalness: 0.5, roughness: 0.35 });
    F.mesh(g, new THREE.TorusGeometry(1.25, 0.085, 10, 32), gold, -1.8, 5.35, -7.14);
    // bintang 14 penjuru ringkas
    for (var st = 0; st < 14; st++) {
      var a = st * Math.PI * 2 / 14;
      var ray = F.mesh(g, new THREE.BoxGeometry(0.07, 0.52, 0.06), gold, -1.8 + Math.cos(a) * 0.42, 5.35 + Math.sin(a) * 0.42, -7.11, false, false);
      ray.rotation.z = a - Math.PI / 2;
    }
    F.mesh(g, new THREE.SphereGeometry(0.22, 12, 8), gold, -1.8, 5.35, -7.08);
    F.sign(g, "DEWAN RAKYAT", "PARLIMEN MALAYSIA", 8.8, 1.15, -1.8, 8.95, -7.88, 0, "#2a190c", "#ffe9bd", "#d9b45c");
    // pentas speaker
    F.box(g, 6.6, 0.34, 3.0, 0x3a2514, -1.8, 0.17, -4.55, { roughness: 0.85 });
    F.box(g, 1.45, 2.65, 0.28, 0x351d0e, -1.8, 2.55, -5.9, { roughness: 0.82 });
    F.box(g, 1.7, 0.22, 0.38, 0xc39a45, -1.8, 3.94, -5.9, { metalness: 0.35, roughness: 0.5 });
    F.box(g, 1.55, 0.22, 1.0, 0x351d0e, -1.8, 1.78, -5.45, { roughness: 0.82 });
    F.box(g, 1.55, 1.1, 0.24, 0x5a2a25, -1.8, 2.35, -5.78, { roughness: 0.85 });
    F.box(g, 3.6, 1.1, 1.0, 0x6a3e20, -1.8, 0.34 + 0.55, -4.45, { roughness: 0.8 });
    F.box(g, 3.85, 0.12, 1.2, 0x3c2211, -1.8, 1.5, -4.45, { roughness: 0.75 });
    F.sign(g, "SPEAKER", "", 1.9, 0.34, -1.8, 0.9, -3.93, 0, "#321c0d", "#f6d689", "#c39a45");
    // bendera
    F.flag(g, -4.75, 0.34, -4.0, 0.18, "malaysia", 1.12);
    F.flag(g, 1.15, 0.34, -4.0, -0.18, "state", 1.12);
    // bangku hijau kiri & kanan
    function benches(cx, rows) {
      for (var r = 0; r < rows.length; r++) {
        var b = new THREE.Group();
        F.mesh(b, new THREE.BoxGeometry(4.7, 0.46, 0.62), F.mat(0x1e5f45, { roughness: 0.7 }), 0, 0.5, 0);
        F.mesh(b, new THREE.BoxGeometry(4.7, 0.72, 0.16), F.mat(0x1a513b, { roughness: 0.7 }), 0, 0.92, -0.3);
        F.mesh(b, new THREE.BoxGeometry(4.8, 0.1, 0.8), F.mat(0x6d4624, { roughness: 0.75 }), 0, 0.82, 0.55);
        F.mesh(b, new THREE.BoxGeometry(4.8, 0.07, 0.07), F.mat(0xc39a45, { metalness: 0.35, roughness: 0.5 }), 0, 1.3, -0.3);
        F.mesh(b, new THREE.BoxGeometry(4.8, 0.07, 0.07), F.mat(0xc39a45, { metalness: 0.35, roughness: 0.5 }), 0, 0.73, 0.05);
        for (var sd = -1; sd <= 1; sd += 2) F.mesh(b, new THREE.BoxGeometry(0.26, 0.72, 0.7), F.mat(0x56361d, { roughness: 0.8 }), sd * 2.05, 0.36, 0.0);
        b.position.set(cx, 0, rows[r]);
        g.add(b);
      }
    }
    benches(-6.7, [-1.9, -3.2, -4.5]);
    benches(3.25, [-1.9, -3.2, -4.5]);
    // meja tengah
    var mt = new THREE.Group();
    F.box(mt, 3.3, 0.9, 1.45, 0x63391c, 0, 0.45, 0);
    F.box(mt, 3.55, 0.11, 1.68, 0x3d2211, 0, 0.96, 0);
    for (var pp = -1; pp <= 1; pp++) {
      F.mesh(mt, new THREE.CylinderGeometry(0.022, 0.022, 0.48, 8), F.mat(0x22262c, { metalness: 0.5, roughness: 0.4 }), pp * 0.9, 1.24, 0.05);
      F.mesh(mt, new THREE.SphereGeometry(0.055, 8, 6), F.mat(0x111317, { roughness: 0.4 }), pp * 0.9 + 0.06, 1.5, 0.05);
    }
    F.box(mt, 0.46, 0.04, 0.32, 0xf1ead8, -0.35, 1.04, 0.32);
    F.box(mt, 0.42, 0.04, 0.3, 0xf1ead8, 0.38, 1.04, -0.25);
    F.box(mt, 0.3, 0.2, 0.3, 0x111111, 1.45, 1.12, 0);
    F.cyl(mt, 0.035, 0.05, 0.22, 0xc39a45, 1.45, 1.28, 0, 10, { metalness: 0.5, roughness: 0.4 });
    mt.position.set(-1.7, 0, -2.35);
    g.add(mt);
    // tiang
    for (var ci = 0; ci < 2; ci++) {
      var cx = ci === 0 ? -8.0 : 4.4;
      F.box(g, 1.0, 8.2, 1.0, 0xd4bd98, cx, 4.1, -4.6, { roughness: 0.9 });
      F.box(g, 1.26, 0.34, 1.26, 0x3e2917, cx, 0.17, -4.6);
      F.box(g, 1.26, 0.34, 1.26, 0x3e2917, cx, 8.05, -4.6);
      F.box(g, 1.12, 0.18, 1.12, 0xc39a45, cx, 7.55, -4.6, { metalness: 0.3, roughness: 0.5 });
    }
    // lampu gantung
    for (var li = 0; li < 3; li++) {
      var lx = -5.4 + li * 3.4;
      F.cyl(g, 0.03, 0.03, 1.3, 0x1c120b, lx, 8.4, -1.0, 6);
      F.mesh(g, new THREE.CylinderGeometry(0.34, 0.5, 0.5, 6), F.mat(0xd9b45c, { metalness: 0.45, roughness: 0.4, side: THREE.DoubleSide }), lx, 7.55, -1.0);
      F.mesh(g, new THREE.SphereGeometry(0.17, 12, 9), F.mat(0xfff0c8, { emissive: 0xffc56a, emissiveIntensity: 1.7 }), lx, 7.3, -1.0, false, false);
    }
    var pl = new THREE.PointLight(F.C(0xffd08a), 0.5, 20, 2);
    pl.position.set(-1.8, 5.6, 2.0); g.add(pl);
    refs.flags = [];
    return refs;
  } };

  // =====================================================================
  // 4. BANDAR
  // =====================================================================
  function makeCar(color) {
    var c = new THREE.Group();
    var bodyM = F.mat(color, { roughness: 0.45, metalness: 0.25 });
    F.mesh(c, new THREE.BoxGeometry(3.0, 0.62, 1.4), bodyM, 0, 0.58, 0);
    F.mesh(c, new THREE.BoxGeometry(1.62, 0.56, 1.24), bodyM, -0.15, 1.12, 0);
    F.mesh(c, new THREE.BoxGeometry(1.42, 0.42, 1.27), F.mat(0x1e3144, { roughness: 0.25, metalness: 0.3, emissive: 0x0e1a26, emissiveIntensity: 0.3 }), -0.15, 1.14, 0);
    F.mesh(c, new THREE.BoxGeometry(0.9, 0.2, 1.3), bodyM, -0.15, 1.42, 0);
    var wheelG = new THREE.CylinderGeometry(0.32, 0.32, 0.24, 14);
    var wheelM = F.mat(0x15171a, { roughness: 0.8 });
    for (var wx = -1; wx <= 1; wx += 2) for (var wz = -1; wz <= 1; wz += 2) {
      var w = F.mesh(c, wheelG, wheelM, wx * 0.96, 0.34, wz * 0.68);
      w.rotation.x = Math.PI / 2;
      F.mesh(c, new THREE.CylinderGeometry(0.16, 0.16, 0.26, 12), F.mat(0xb9bcc2, { metalness: 0.6, roughness: 0.35 }), wx * 0.96, 0.34, wz * 0.68).rotation.x = Math.PI / 2;
    }
    F.mesh(c, new THREE.BoxGeometry(0.08, 0.18, 0.3), F.mat(0xfff3c4, { emissive: 0xffd98a, emissiveIntensity: 0.9 }), 1.51, 0.64, 0.42, false, false);
    F.mesh(c, new THREE.BoxGeometry(0.08, 0.18, 0.3), F.mat(0xfff3c4, { emissive: 0xffd98a, emissiveIntensity: 0.9 }), 1.51, 0.64, -0.42, false, false);
    F.mesh(c, new THREE.BoxGeometry(0.08, 0.16, 0.28), F.mat(0xc0392b, { emissive: 0x7a1f18, emissiveIntensity: 0.6 }), -1.51, 0.64, 0.42, false, false);
    F.mesh(c, new THREE.BoxGeometry(0.08, 0.16, 0.28), F.mat(0xc0392b, { emissive: 0x7a1f18, emissiveIntensity: 0.6 }), -1.51, 0.64, -0.42, false, false);
    return c;
  }

  W.ZONES.city = { name: "city", index: 4, build: function () {
    var g = new THREE.Group();
    var refs = { group: g, cars: [] };
    F.plane(g, 80, 80, 0xbdb3a2, 0, 0, -4, { roughness: 0.95 });
    // jalan & kaki lima
    F.plane(g, 50, 4.9, 0x3d444c, 0, 0.015, -4.8, { roughness: 0.92 });
    F.box(g, 50, 0.14, 0.38, 0xc0b8a8, 0, 0.07, -2.42);
    F.box(g, 50, 0.14, 0.38, 0xc0b8a8, 0, 0.07, -7.2);
    for (var dx = -16; dx <= 16; dx += 3.2) F.box(g, 1.2, 0.02, 0.13, 0xf1e3b8, dx, 0.04, -4.8, { roughness: 0.8, emissive: 0x6b5a30, emissiveIntensity: 0.15 });
    for (var zx = 0; zx < 5; zx++) F.box(g, 0.42, 0.022, 3.9, 0xf0eadc, -7.0 + zx * 0.78, 0.042, -4.8, { roughness: 0.85 });
    // petak kuning tepi jalan
    F.plane(g, 12, 0.16, 0xe0b84a, -1.0, 0.035, -2.85, { roughness: 0.9 });
    // bangunan shophouse
    var defs = [
      { x: -8.0, w: 3.75, h: 6.3, col: 0xe1cdac, sign: "KOPITIAM", sub: "KOPI & ROTI" },
      { x: -4.15, w: 3.75, h: 7.1, col: 0xb7cfd3, sign: "PEJABAT PEGUAM", sub: "GUAMAN & Nasihat" },
      { x: -0.3, w: 3.75, h: 6.6, col: 0xe6c2a2, sign: "KEDAI BUKU", sub: "BUKU UNDANG-UNDANG" },
      { x: 3.55, w: 3.75, h: 7.4, col: 0xdcd08e, sign: "BANK TEMPATAN", sub: "PERBANKAN & KEWANGAN" },
      { x: 7.4, w: 3.75, h: 6.4, col: 0xb5d0bb, sign: "KEDAI UBAT", sub: "KESIHATAN" }
    ];
    for (var i = 0; i < defs.length; i++) {
      var d = defs[i];
      var bz = -10.4;
      F.box(g, d.w, d.h, 3.4, d.col, d.x, d.h / 2, bz, { roughness: 0.9 });
      var roof = F.mesh(g, gableGeo(1.95, 1.35, d.w / 2 + 0.12), F.mat(i % 2 ? 0x7a3a2c : 0x6b3028, { roughness: 0.88 }), d.x, d.h, bz);
      roof.rotation.y = Math.PI / 2;
      // kaki lima/tiang
      for (var cc = -1; cc <= 1; cc++) {
        F.box(g, 0.22, 3.0, 0.22, 0x5a3d29, d.x + cc * (d.w / 2 - 0.12), 1.5, -8.5);
      }
      // tingkat atas: tingkap & shutter
      for (var w = -1; w <= 1; w++) {
        if (w === 0 && i % 2 === 0) continue;
        F.box(g, 0.82, 1.45, 0.1, 0x2f4c64, d.x + w * 1.1, d.h - 1.8, -8.64, { roughness: 0.4, metalness: 0.2, emissive: 0x1a3045, emissiveIntensity: 0.28 });
        F.box(g, 0.36, 1.45, 0.08, 0x7c5b3c, d.x + w * 1.1 - 0.58, d.h - 1.8, -8.58);
        F.box(g, 0.36, 1.45, 0.08, 0x7c5b3c, d.x + w * 1.1 + 0.58, d.h - 1.8, -8.58);
        F.box(g, 1.05, 0.12, 0.18, 0xe9e2d2, d.x + w * 1.1, d.h - 2.6, -8.56);
      }
      // pintu & tingkap bawah
      F.box(g, 0.92, 2.25, 0.12, 0x392a1f, d.x + 0.75, 1.125, -8.62);
      F.box(g, 0.7, 0.95, 0.1, 0x2f4c64, d.x - 0.95, 1.55, -8.63, { roughness: 0.35, metalness: 0.2, emissive: 0x1a3045, emissiveIntensity: 0.5 });
      F.sign(g, d.sign, d.sub, d.w - 0.45, 0.72, d.x, 3.42, -8.52, 0, "#1d3047", "#ffe7b0", "#d9b45c");
      // lampu dinding
      F.mesh(g, new THREE.SphereGeometry(0.1, 8, 6), F.mat(0xffe6b0, { emissive: 0xffbf66, emissiveIntensity: 1.6 }), d.x - d.w / 2 + 0.35, 2.45, -8.4, false, false);
    }
    // menara moden di belakang
    var tw = [
      [6.4, -21, 5.2, 23, 4.0, 0x527894], [-9.5, -24, 4.8, 18, 4.0, 0x607f96], [-1.8, -27, 4.0, 27, 3.4, 0x466d8c]
    ];
    for (var t = 0; t < tw.length; t++) {
      var q = tw[t];
      F.box(g, q[2], q[3], q[4], q[5], q[0], q[3] / 2, q[1], { roughness: 0.55, metalness: 0.2 });
      for (var fl = 0; fl < 7; fl++) {
        F.box(g, q[2] - 0.5, 0.18, 0.08, 0x9fc3da, q[0], 3.2 + fl * 2.7, q[1] + q[4] / 2 + 0.03, { roughness: 0.3, metalness: 0.3, emissive: 0x2a4458, emissiveIntensity: 0.3 });
      }
    }
    // pokok & lampu
    F.tree(g, -6.2, -6.7, 1.05, "round", 71);
    F.tree(g, 1.15, -6.7, 1.0, "round", 72);
    F.tree(g, 9.3, -6.5, 1.15, "palm", 73);
    Z.lampPost(g, -5.4, -2.1, 4.2, 1);
    Z.lampPost(g, 0.9, -2.1, 4.2, -1);
    Z.lampPost(g, 6.0, -2.1, 4.2, 1);
    // perhentian bas
    var bs = new THREE.Group();
    F.box(bs, 3.1, 0.14, 1.25, 0x2f5c7a, 0, 2.65, 0);
    F.box(bs, 3.1, 0.34, 0.1, 0x244a63, 0, 2.42, 0.62);
    for (var bp = -1; bp <= 1; bp += 2) F.box(bs, 0.1, 2.6, 0.1, 0x2b3138, bp * 1.4, 1.3, -0.45);
    F.box(bs, 2.0, 0.12, 0.45, 0x83552f, 0, 0.55, 0.2);
    F.box(bs, 0.1, 0.55, 0.42, 0x2b3138, -0.8, 0.28, 0.2);
    F.box(bs, 0.1, 0.55, 0.42, 0x2b3138, 0.8, 0.28, 0.2);
    F.box(bs, 2.3, 0.5, 0.08, 0x23384a, 0, 2.3, -0.45);
    bs.position.set(-6.4, 0, -1.35); bs.rotation.y = 0.1; g.add(bs);
    F.sign(g, "HENTIAN BAS", "", 2.1, 0.42, -6.4, 2.47, -0.78, 0.1, "#1d3047", "#ffe7b0", "#d9b45c");
    // kereta bergerak
    var carDefs = [
      { col: 0xc0392b, z: -3.65, dir: 1, speed: 1.7, x0: -11.0 },
      { col: 0x2a8f8a, z: -6.0, dir: -1, speed: 1.35, x0: 10.5 },
      { col: 0xe0b84a, z: -3.65, dir: 1, speed: 1.5, x0: 2.0 }
    ];
    for (var cd = 0; cd < carDefs.length; cd++) {
      var car = makeCar(carDefs[cd].col);
      car.position.set(carDefs[cd].x0, 0.02, carDefs[cd].z);
      car.rotation.y = carDefs[cd].dir > 0 ? 0 : Math.PI;
      g.add(car);
      refs.cars.push({ obj: car, z: carDefs[cd].z, dir: carDefs[cd].dir, speed: carDefs[cd].speed, x0: carDefs[cd].x0 });
    }
    var parked = makeCar(0x3f5f8f);
    parked.position.set(3.6, 0.02, -6.05); parked.rotation.y = Math.PI;
    g.add(parked);
    // gunung & awan
    F.hills(g, -40, [[-16, -1, 18, 5.5, 9, 0x8aa0a6], [9, -1.5, 17, 6.0, 9, 0x98abb0]]);
    refs.clouds = F.clouds(g, 13.5, 0xffffff, 51);
    return refs;
  } };

  // =====================================================================
  // 5. KAMPUNG (rumah Minangkabau Negeri Sembilan)
  // =====================================================================
  W.ZONES.kampung = { name: "kampung", index: 5, build: function () {
    var g = new THREE.Group();
    var refs = { group: g };
    F.plane(g, 90, 90, 0x6d9c53, 0, 0, -4, { roughness: 1 });
    var yard = F.mesh(g, new THREE.CircleGeometry(6.8, 36), F.mat(0xc2a36d, { roughness: 1 }), -1.9, 0.012, 0.5, false, true);
    yard.rotation.x = -Math.PI / 2; yard.scale.set(1.35, 0.8, 1);
    // rumah adat
    var h = new THREE.Group();
    var wood = 0x5c371e, woodD = 0x3c2212, wallC = 0xe3c98f, roofC = 0x5b2418, gold = 0xd9b45c;
    for (var sx = -1; sx <= 1; sx++) {
      for (var sz = -1; sz <= 1; sz += 2) {
        var px = sx * 2.75, pz = sz * 1.2 - 0.1;
        F.box(h, 0.24, 1.36, 0.24, woodD, px, 0.68, pz);
      }
    }
    F.box(h, 0.22, 1.36, 0.22, woodD, 0, 0.68, -1.3);
    F.box(h, 6.3, 0.22, 3.2, wood, 0, 1.45, -0.1);
    F.box(h, 6.3, 0.22, 1.35, 0x6d4324, 0, 1.45, 2.15);
    // dinding
    F.box(h, 5.4, 2.5, 2.8, wallC, 0, 2.85, -0.1, { roughness: 0.92 });
    // panel kayu & ukiran
    for (var v = -1; v <= 1; v++) {
      F.box(h, 0.16, 2.5, 0.12, wood, v * 2.62, 2.85, 1.31);
    }
    F.box(h, 5.6, 0.18, 0.16, wood, 0, 1.72, 1.33);
    F.box(h, 5.6, 0.18, 0.16, wood, 0, 3.98, 1.33);
    F.box(h, 5.4, 0.12, 0.12, wood, 0, 2.25, 1.34);
    // pintu
    F.box(h, 0.88, 1.95, 0.13, 0x3a2011, 1.0, 2.64, 1.33);
    F.box(h, 0.72, 1.78, 0.08, 0x6b3f22, 1.0, 2.64, 1.38);
    F.box(h, 0.12, 0.12, 0.07, gold, 1.27, 2.55, 1.44, { metalness: 0.45, roughness: 0.4 });
    // tingkap berukir
    function jwin(cx, cy, w, hh) {
      F.box(h, w, hh, 0.12, 0x3a2415, cx, cy, 1.33);
      F.box(h, w - 0.2, hh - 0.2, 0.09, 0x27414d, cx, cy, 1.39, { roughness: 0.4, emissive: 0x142733, emissiveIntensity: 0.3 });
      F.box(h, 0.07, hh, 0.06, 0xb98a44, cx, cy, 1.45, { metalness: 0.2, roughness: 0.5 });
      F.box(h, w, 0.07, 0.06, 0xb98a44, cx, cy, 1.45, { metalness: 0.2, roughness: 0.5 });
      for (var k = -1; k <= 1; k += 2) {
        var dm = F.box(h, 0.17, 0.17, 0.06, 0x8a5c2c, cx + k * (w / 2 + 0.16), cy, 1.35);
        dm.rotation.z = Math.PI / 4;
      }
    }
    jwin(-1.45, 3.0, 0.9, 1.05);
    jwin(-0.3, 3.0, 0.9, 1.05);
    F.box(h, 0.1, 1.05, 0.9, 0x3a2415, -2.72, 3.0, 0.0);
    // bumbung bergonjong
    var roof = F.mesh(h, gableGeo(2.55, 2.25, 3.85), F.mat(roofC, { roughness: 0.88, flatShading: true }), 0, 4.14, 0.05);
    roof.rotation.y = Math.PI / 2;
    F.box(h, 7.75, 0.15, 0.22, 0x8a3b24, 0, 6.42, 0.05);
    for (var hsd = -1; hsd <= 1; hsd += 2) {
      var horn = new THREE.Group();
      F.box(horn, 1.25, 0.22, 0.3, roofC, hsd * 0.55, 0.18, 0);
      horn.children[0].rotation.z = hsd * 0.45;
      F.box(horn, 0.95, 0.2, 0.26, roofC, hsd * 1.25, 0.66, 0);
      horn.children[1].rotation.z = hsd * 0.95;
      F.mesh(horn, new THREE.ConeGeometry(0.15, 0.52, 6), F.mat(gold, { metalness: 0.4, roughness: 0.45 }), hsd * 1.62, 1.2, 0).rotation.z = -hsd * 0.35;
      horn.position.set(hsd * 3.62, 6.18, 0.05);
      h.add(horn);
    }
    // anjung & tangga
    var railM = F.mat(0x7a4a27, { roughness: 0.85 });
    function rail(x1, x2, z) {
      F.mesh(h, new THREE.BoxGeometry(x2 - x1, 0.1, 0.12), railM, (x1 + x2) / 2, 2.28, z);
      F.mesh(h, new THREE.BoxGeometry(x2 - x1, 0.08, 0.1), railM, (x1 + x2) / 2, 1.86, z);
      var n = Math.max(2, Math.round((x2 - x1) / 0.38));
      for (var q = 0; q <= n; q++) {
        var bx = x1 + (x2 - x1) * q / n;
        F.mesh(h, new THREE.BoxGeometry(0.08, 0.68, 0.08), railM, bx, 1.92, z);
      }
    }
    rail(-3.05, -2.95, 2.78);
    rail(-2.95, -2.95, 2.78);
    F.box(h, 0.16, 0.82, 1.2, railM, -3.02, 1.98, 2.2);
    F.box(h, 0.16, 0.82, 1.2, railM, -1.82, 1.98, 2.2);
    rail(-2.95, -1.9, 2.78);
    rail(-1.0, 3.02, 2.78);
    for (var postx = -1.0; postx <= 3.05; postx += 1.35) F.box(h, 0.15, 2.35, 0.15, woodD, postx, 1.18, 2.76);
    // tangga turun
    for (var stp = 0; stp < 4; stp++) {
      F.box(h, 1.12, 0.16, 0.42, 0x8a5c33, -2.42, 1.23 - stp * 0.36, 3.18 + stp * 0.4);
      F.box(h, 0.12, 0.95 - stp * 0.32, 0.12, woodD, -2.98, 0.75 - stp * 0.16, 3.18 + stp * 0.4);
      F.box(h, 0.12, 0.95 - stp * 0.32, 0.12, woodD, -1.86, 0.75 - stp * 0.16, 3.18 + stp * 0.4);
    }
    // lampu anjung
    for (var lx = -1; lx <= 1; lx += 2) {
      F.cyl(h, 0.02, 0.02, 0.35, 0x20140c, 0.2 + lx * 0.8, 3.95, 2.2, 6);
      F.mesh(h, new THREE.SphereGeometry(0.11, 10, 8), F.mat(0xffe6ae, { emissive: 0xffbf66, emissiveIntensity: 1.5 }), 0.2 + lx * 0.8, 3.74, 2.2, false, false);
    }
    h.position.set(-1.8, 0, -5.6);
    h.rotation.y = 0.05;
    g.add(h);
    // sawah padi
    function paddy(cx, cz, w, d, rows) {
      F.box(g, w, 0.06, d, 0x8e9a3b, cx, 0.03, cz, { roughness: 1 });
      for (var r = 0; r < rows; r++) {
        var zz = cz - d / 2 + (r + 0.5) * d / rows;
        F.box(g, w - 0.3, 0.18, 0.28, 0x6f9a35, cx, 0.14, zz, { roughness: 1 });
        for (var q2 = 0; q2 < 5; q2++) {
          F.mesh(g, new THREE.ConeGeometry(0.14, 0.4, 5), F.mat(q2 % 2 ? 0x88ad3f : 0x7b9f36, { roughness: 0.95 }), cx - (w - 0.8) / 2 + q2 * (w - 0.8) / 4, 0.3, zz, false, false);
        }
      }
    }
    paddy(5.2, -1.8, 4.4, 3.8, 5);
    paddy(-7.3, -3.6, 2.8, 3.2, 4);
    // pokok kelapa & hutan
    F.tree(g, -6.4, -2.0, 1.25, "palm", 61);
    F.tree(g, 3.9, -4.6, 1.38, "palm", 62);
    F.tree(g, -5.5, -8.4, 1.1, "palm", 63);
    F.tree(g, 4.6, -9.2, 1.25, "round", 64);
    F.tree(g, -8.3, -10.2, 1.3, "round", 65);
    F.tree(g, 7.8, -10.8, 1.25, "round", 66);
    // papan tanda
    var sg = new THREE.Group();
    F.box(sg, 0.16, 1.7, 0.16, 0x4c2d17, -1.25, 0.85, 0);
    F.box(sg, 0.16, 1.7, 0.16, 0x4c2d17, 1.25, 0.85, 0);
    F.box(sg, 3.05, 0.92, 0.13, 0x5e391d, 0, 1.52, 0);
    F.sign(sg, "ADAT PERPATIH", "NEGERI SEMBILAN", 2.86, 0.8, 0, 1.52, 0.075, 0, "#3a2514", "#ffe7b0", "#d9b45c");
    sg.position.set(-5.3, 0, -1.1); sg.rotation.y = 0.3; g.add(sg);
    // pagar kayu rendah
    for (var fx = 0; fx < 8; fx++) {
      F.box(g, 0.09, 0.85, 0.09, 0x5a3b22, 2.0 + fx * 0.72, 0.425, -2.25);
    }
    F.box(g, 5.3, 0.09, 0.07, 0x6b4628, 4.52, 0.68, -2.25);
    F.box(g, 5.3, 0.09, 0.07, 0x6b4628, 4.52, 0.36, -2.25);
    // bukit & awan
    F.hills(g, -36, [[-17, -1.5, 17, 7, 9, 0x6c8e7a], [2, -2, 22, 8.5, 10, 0x7d9d84], [21, -1.5, 15, 6, 8, 0x648577]]);
    refs.clouds = F.clouds(g, 11.8, 0xfff2df, 67);
    var sd = F.mesh(g, new THREE.SphereGeometry(2.0, 20, 12), F.mat(0xffe2a8, { emissive: 0xffc56a, emissiveIntensity: 0.8 }), 9.5, 9.2, -34, false, false);
    refs.sunDisc = sd;
    return refs;
  } };
})();
