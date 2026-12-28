/* Zon 3D (bahagian 1): utiliti tekstur, kampus, perpustakaan & mahkamah. */
(function () {
  "use strict";
  var W = window.LAW_WORLD, F = W.F;
  W.ZONES = W.ZONES || {};
  W.ZONE_ORDER = [];
  var Z = W.Z = {};

  Z.bookshelfTexture = function (seed) {
    var c = document.createElement("canvas");
    c.width = 1024; c.height = 512;
    var g = c.getContext("2d");
    g.fillStyle = "#3a2416"; g.fillRect(0, 0, 1024, 512);
    var rnd = F.rng(seed || 5);
    var cols = ["#7d2f2a", "#274c6e", "#2f6048", "#8a6a2f", "#5a3670", "#a0522d", "#b08d57", "#3a6f7a", "#6e2c44", "#c9b28a"];
    var rows = 5, rh = 512 / rows;
    for (var r = 0; r < rows; r++) {
      var y0 = r * rh;
      g.fillStyle = "#2a180e"; g.fillRect(0, y0, 1024, rh);
      g.fillStyle = "#5d3a20"; g.fillRect(0, y0 + rh - 14, 1024, 14);
      var x = 12;
      while (x < 1005) {
        var w = 14 + rnd() * 22;
        var h = rh * (0.55 + rnd() * 0.3);
        if (rnd() < 0.06) { x += 15 + rnd() * 28; continue; }
        g.fillStyle = cols[Math.floor(rnd() * cols.length)];
        g.fillRect(x, y0 + rh - 14 - h, w, h);
        g.fillStyle = "rgba(255,235,190,0.28)";
        g.fillRect(x + 3, y0 + rh - 14 - h + 10, Math.max(3, w - 6), 4);
        g.fillRect(x + 3, y0 + rh - 14 - h * 0.55, Math.max(3, w - 6), 3);
        x += w + 2;
      }
    }
    var t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  };

  Z.mosaicTexture = function () {
    var c = document.createElement("canvas");
    c.width = 512; c.height = 512;
    var g = c.getContext("2d");
    g.fillStyle = "#c9a678"; g.fillRect(0, 0, 512, 512);
    var cols = ["#1f6f66", "#e8d8b6", "#b8893e", "#2d4f5c", "#8f3b32"];
    for (var y = 0; y < 8; y++) {
      for (var x = 0; x < 8; x++) {
        var cx = x * 64 + 32, cy = y * 64 + 32;
        g.fillStyle = cols[(x + y * 3) % cols.length];
        if ((x + y) % 2 === 0) {
          g.beginPath();
          g.moveTo(cx, cy - 25); g.lineTo(cx + 25, cy); g.lineTo(cx, cy + 25); g.lineTo(cx - 25, cy);
          g.closePath(); g.fill();
        } else {
          g.fillRect(cx - 15, cy - 15, 30, 30);
        }
        g.strokeStyle = "#e8d8b6"; g.lineWidth = 2;
        g.strokeRect(x * 64 + 3, y * 64 + 3, 58, 58);
      }
    }
    var t = new THREE.CanvasTexture(c);
    t.encoding = THREE.sRGBEncoding;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 2);
    t.anisotropy = 4;
    return t;
  };

  Z.lampPost = function (g, x, z, h, armDir) {
    F.cyl(g, 0.07, 0.11, h, 0x2c3138, x, h / 2, z, 10, { metalness: 0.45, roughness: 0.45 });
    F.cyl(g, 0.2, 0.26, 0.18, 0x2c3138, x, 0.09, z, 10, { metalness: 0.45, roughness: 0.45 });
    var dir = armDir || 1;
    var arm = F.mesh(g, new THREE.BoxGeometry(0.9, 0.07, 0.07), F.mat(0x2c3138, { metalness: 0.45, roughness: 0.45 }), x + dir * 0.4, h - 0.08, z);
    var bulbM = F.mat(0xfff0c2, { emissive: 0xffc76b, emissiveIntensity: 1.6, roughness: 0.4 });
    F.mesh(g, new THREE.SphereGeometry(0.2, 12, 9), bulbM, x + dir * 0.82, h - 0.25, z, false, false);
    F.cyl(g, 0.3, 0.14, 0.16, 0x252a30, x + dir * 0.82, h - 0.06, z, 12, { metalness: 0.4, roughness: 0.5 });
  };

  Z.bench = function (g, x, z, ry, color) {
    var b = new THREE.Group();
    var m = F.mat(color || 0x6b4326, { roughness: 0.85 });
    F.mesh(b, new THREE.BoxGeometry(2.2, 0.12, 0.62), m, 0, 0.48, 0);
    F.mesh(b, new THREE.BoxGeometry(2.2, 0.14, 0.12), m, 0, 0.92, -0.28);
    F.mesh(b, new THREE.BoxGeometry(2.2, 0.12, 0.1), m, 0, 0.7, -0.28);
    for (var i = -1; i <= 1; i += 2) {
      F.mesh(b, new THREE.BoxGeometry(0.12, 0.48, 0.52), F.mat(0x2f3236, { metalness: 0.4, roughness: 0.5 }), i * 0.92, 0.24, 0);
    }
    b.position.set(x, 0, z);
    if (ry) b.rotation.y = ry;
    g.add(b);
    return b;
  };

  // =====================================================================
  // 0. KAMPUS
  // =====================================================================
  W.ZONES.campus = { name: "campus", index: 0, build: function () {
    var g = new THREE.Group();
    var refs = { group: g };
    F.plane(g, 90, 90, 0x6ea75b, 0, 0, -6, { roughness: 1 });
    // plaza & path
    var plaza = F.mesh(g, new THREE.CircleGeometry(6.4, 40), F.mat(0xd3c4a4, { roughness: 0.95 }), -0.6, 0.012, 0.9, false, true);
    plaza.rotation.x = -Math.PI / 2; plaza.scale.set(1.22, 0.66, 1);
    var plazaIn = F.mesh(g, new THREE.CircleGeometry(5.4, 40), F.mat(0xc4b08d, { roughness: 0.95 }), -0.6, 0.016, 0.9, false, true);
    plazaIn.rotation.x = -Math.PI / 2; plazaIn.scale.set(1.22, 0.66, 1);
    var path = F.mesh(g, new THREE.PlaneGeometry(3.8, 14), F.mat(0xd9caa9, { roughness: 0.95 }), -0.8, 0.018, 3.4, false, true);
    path.rotation.x = -Math.PI / 2;
    // bangunan fakulti
    F.box(g, 16.4, 5.2, 3.2, 0xe8dcc4, -0.6, 2.6, -10.4, { roughness: 0.9 });
    F.box(g, 17.0, 0.4, 3.8, 0x7b3b2c, -0.6, 5.4, -10.4, { roughness: 0.85 });
    F.box(g, 3.6, 8.8, 3.5, 0xdfd0b3, -0.6, 4.4, -10.6, { roughness: 0.9 });
    F.box(g, 4.1, 0.4, 4.0, 0x6f3327, -0.6, 8.98, -10.6, { roughness: 0.85 });
    var cone = F.mesh(g, new THREE.ConeGeometry(2.9, 2.2, 4), F.mat(0x7b3b2c, { roughness: 0.85 }), -0.6, 10.2, -10.6);
    cone.rotation.y = Math.PI / 4;
    // jam
    F.mesh(g, new THREE.CylinderGeometry(0.62, 0.62, 0.12, 24), F.mat(0xfff4dc, { roughness: 0.4, emissive: 0xffe6b0, emissiveIntensity: 0.25 }), -0.6, 7.25, -8.82).rotation.x = Math.PI / 2;
    F.box(g, 0.07, 0.44, 0.06, 0x2b2018, -0.6, 7.42, -8.72, { roughness: 0.5 });
    F.box(g, 0.34, 0.07, 0.06, 0x2b2018, -0.47, 7.25, -8.72, { roughness: 0.5 });
    F.mesh(g, new THREE.TorusGeometry(0.62, 0.06, 8, 24), F.mat(0xd9b45c, { metalness: 0.5, roughness: 0.4 }), -0.6, 7.25, -8.74, false, false);
    // tiang & tingkap
    for (var ci = 0; ci < 6; ci++) {
      var cx = -7.5 + ci * 2.75;
      if (Math.abs(cx + 0.6) < 2.0) continue;
      F.cyl(g, 0.18, 0.2, 4.7, 0xf3ead8, cx, 2.45, -8.5, 12, { roughness: 0.85 });
      F.box(g, 0.5, 0.16, 0.5, 0xd9b45c, cx, 4.85, -8.5, { metalness: 0.35, roughness: 0.5 });
      F.box(g, 0.5, 0.16, 0.5, 0xd9b45c, cx, 0.1, -8.5, { metalness: 0.35, roughness: 0.5 });
    }
    for (var wy = 0; wy < 2; wy++) {
      for (var wx = 0; wx < 4; wx++) {
        var bx = -6.6 + wx * 1.75;
        if (wx >= 1 && wx <= 2) continue;
        F.box(g, 0.95, 1.35, 0.1, 0x35546e, bx, 1.55 + wy * 2.05, -8.78, { roughness: 0.35, metalness: 0.2, emissive: 0x1b344b, emissiveIntensity: 0.35 });
        F.box(g, 1.08, 0.1, 0.14, 0xf3ead8, bx, 0.86 + wy * 2.05, -8.74);
      }
      for (var wx2 = 0; wx2 < 4; wx2++) {
        var bx2 = 1.2 + wx2 * 1.55;
        F.box(g, 0.95, 1.35, 0.1, 0x35546e, bx2, 1.55 + wy * 2.05, -8.78, { roughness: 0.35, metalness: 0.2, emissive: 0x1b344b, emissiveIntensity: 0.35 });
        F.box(g, 1.08, 0.1, 0.14, 0xf3ead8, bx2, 0.86 + wy * 2.05, -8.74);
      }
    }
    // pintu masuk
    F.box(g, 2.1, 2.8, 0.16, 0x3a281b, -0.6, 1.4, -8.76);
    F.box(g, 0.12, 2.8, 0.2, 0xd9b45c, -0.6, 1.4, -8.7);
    F.sign(g, "FAKULTI UNDANG-UNDANG", "KAMPUS KEADILAN", 6.2, 1.15, -0.6, 4.45, -8.66, 0, "#10284a", "#fff2d4", "#e2b95b");
    // sepanduk
    F.sign(g, "KEADILAN UNTUK SEMUA", "", 2.3, 0.55, -4.9, 3.1, -8.72, 0, "#7c1f2b", "#ffe7b0", "#e2b95b");
    // pokok & lampu
    F.tree(g, -7.2, -1.4, 1.45, "round", 11);
    F.tree(g, 4.4, -3.2, 1.3, "round", 12);
    F.tree(g, -7.8, 3.8, 1.15, "palm", 13);
    F.tree(g, 3.6, 3.4, 1.15, "round", 14);
    F.tree(g, -9.4, -6.4, 1.38, "round", 15);
    Z.lampPost(g, -5.1, 1.4, 3.4, 1);
    Z.lampPost(g, 2.6, -1.2, 3.4, -1);
    Z.lampPost(g, -6.1, -4.9, 3.4, 1);
    Z.bench(g, -4.9, -2.2, 0.35, 0x6b4326);
    Z.bench(g, 2.1, -5.2, -0.2, 0x6b4326);
    // tugu kecil & bendera
    F.box(g, 2.8, 0.75, 0.8, 0xb9ab92, -6.1, 0.375, -3.9, { roughness: 0.9 });
    F.sign(g, "UNDANG-UNDANG", "KEADILAN · KEBEBASAN", 2.6, 0.68, -6.1, 0.82, -3.48, 0, "#243c5c", "#fff0cc", "#e2b95b");
    refs.flags = [];
    refs.flags.push(F.flag(g, -3.5, 0, -7.8, 0.15, "malaysia", 1.0));
    refs.flags.push(F.flag(g, 2.3, 0, -7.8, -0.15, "state", 1.0));
    // gunung & awan
    F.hills(g, -34, [[-18, -2, 16, 7, 9, 0x6d8a86], [3, -2.5, 20, 8, 10, 0x7b9891], [21, -1.8, 15, 6, 8, 0x637f7e]]);
    refs.clouds = F.clouds(g, 11.2, 0xffffff, 33);
    return refs;
  } };

  // =====================================================================
  // 1. PERPUSTAKAAN
  // =====================================================================
  W.ZONES.library = { name: "library", index: 1, build: function () {
    var g = new THREE.Group();
    var refs = { group: g };
    F.plane(g, 34, 34, 0x6b4831, 0, 0, 0, { roughness: 0.9 });
    var rugB = F.plane(g, 9.2, 6.6, 0xb08a4a, -1.5, 0.012, 0.6, { roughness: 0.95 });
    var rug = F.plane(g, 8.4, 5.8, 0x7a282d, -1.5, 0.016, 0.6, { roughness: 0.95 });
    var rugIn = F.plane(g, 7.2, 4.6, 0x913539, -1.5, 0.02, 0.6, { roughness: 0.95 });
    // dinding belakang & panel kayu
    F.box(g, 28, 12, 0.6, 0x402b1e, 0, 6, -8.3, { roughness: 0.9 });
    F.box(g, 28, 1.4, 0.24, 0x2d1c12, 0, 0.7, -7.95, { roughness: 0.9 });
    // meja balut buku (tekstur)
    var shelfMat = new THREE.MeshStandardMaterial({ map: Z.bookshelfTexture(21), roughness: 0.85 });
    var shelf = new THREE.Mesh(new THREE.PlaneGeometry(15.4, 5.1), shelfMat);
    shelf.position.set(-2.2, 2.25, -7.94); g.add(shelf);
    F.box(g, 15.8, 0.22, 0.35, 0x36200f, -2.2, 4.9, -7.8);
    F.box(g, 15.8, 0.26, 0.4, 0x36200f, -2.2, 0.03, -7.78);
    for (var sx = 0; sx < 6; sx++) {
      F.box(g, 0.2, 5.1, 0.34, 0x3e2514, -9.6 + sx * 3.08, 2.5, -7.78);
    }
    // balkoni mezzanine
    F.box(g, 26, 0.28, 2.4, 0x4b2f1c, 0, 5.25, -6.6, { roughness: 0.85 });
    for (var bi = 0; bi < 18; bi++) {
      F.cyl(g, 0.045, 0.045, 0.95, 0x2e1b0f, -11 + bi * 1.32, 5.86, -5.46, 6);
    }
    F.box(g, 26, 0.14, 0.14, 0x6b4327, 0, 6.36, -5.46);
    // tingkap tinggi bercahaya
    var winMat = F.mat(0xffddb0, { emissive: 0xffb15a, emissiveIntensity: 0.72, roughness: 0.5 });
    F.box(g, 3.2, 4.0, 0.14, 0xffddb0, 8.7, 3.2, -7.95, { emissive: 0xffb15a, emissiveIntensity: 0.6, roughness: 0.5 });
    F.box(g, 3.7, 0.22, 0.24, 0x2d1c12, 8.7, 1.15, -7.86);
    F.box(g, 3.7, 0.22, 0.24, 0x2d1c12, 8.7, 5.25, -7.86);
    for (var wb = 0; wb < 2; wb++) F.box(g, 0.11, 4.1, 0.18, 0x2d1c12, 7.7 + wb * 2.0, 3.2, -7.86);
    F.box(g, 3.1, 0.11, 0.18, 0x2d1c12, 8.7, 3.2, -7.86);
    // tiang
    for (var pi = 0; pi < 2; pi++) {
      var px = pi === 0 ? -8.9 : 5.4;
      F.box(g, 0.8, 8.6, 0.8, 0x7a583c, px, 4.3, -5.9, { roughness: 0.85 });
      F.box(g, 1.05, 0.35, 1.05, 0x4b2f1c, px, 0.175, -5.9);
      F.box(g, 1.05, 0.35, 1.05, 0x4b2f1c, px, 8.4, -5.9);
    }
    // papan tanda
    F.sign(g, "PERPUSTAKAAN UNDANG-UNDANG", "", 7.6, 0.9, -2.2, 7.45, -7.9, 0, "#2c1a10", "#ffe7b5", "#c79a4a");
    // meja bacaan
    function table(x, z) {
      var t = new THREE.Group();
      F.mesh(t, new THREE.BoxGeometry(3.4, 0.16, 1.35), F.mat(0x7d4d29, { roughness: 0.7 }), 0, 0.86, 0);
      F.mesh(t, new THREE.BoxGeometry(3.2, 0.1, 1.15), F.mat(0x5e361b, { roughness: 0.8 }), 0, 0.74, 0);
      for (var lx = -1; lx <= 1; lx += 2) for (var lz = -1; lz <= 1; lz += 2) {
        F.mesh(t, new THREE.BoxGeometry(0.16, 0.76, 0.16), F.mat(0x4f2d18, { roughness: 0.85 }), lx * 1.45, 0.38, lz * 0.52);
      }
      // lampu hijau
      F.mesh(t, new THREE.CylinderGeometry(0.19, 0.25, 0.08, 14), F.mat(0xb08d3e, { metalness: 0.55, roughness: 0.35 }), 0, 1.04, 0);
      F.mesh(t, new THREE.CylinderGeometry(0.045, 0.07, 0.24, 10), F.mat(0xb08d3e, { metalness: 0.55, roughness: 0.35 }), 0, 1.24, 0);
      var shade = F.mesh(t, new THREE.CylinderGeometry(0.15, 0.32, 0.24, 14, 1, true), F.mat(0x1f6b4d, { roughness: 0.5, side: THREE.DoubleSide, emissive: 0x0f4a31, emissiveIntensity: 0.45 }), 0, 1.4, 0);
      F.mesh(t, new THREE.SphereGeometry(0.08, 10, 8), F.mat(0xfff2c7, { emissive: 0xffca70, emissiveIntensity: 1.8 }), 0, 1.33, 0, false, false);
      // buku bertimbun
      F.mesh(t, new THREE.BoxGeometry(0.42, 0.06, 0.3), F.mat(0x7c2c2c, { roughness: 0.8 }), -1.0, 0.97, 0.15);
      F.mesh(t, new THREE.BoxGeometry(0.38, 0.05, 0.28), F.mat(0x2e5978, { roughness: 0.8 }), -0.98, 1.03, 0.14).rotation.y = 0.25;
      F.mesh(t, new THREE.BoxGeometry(0.3, 0.05, 0.4), F.mat(0xb08d3e, { roughness: 0.8 }), 1.0, 0.97, -0.05).rotation.y = -0.3;
      t.position.set(x, 0, z);
      g.add(t);
      return t;
    }
    table(-4.6, -2.4);
    table(1.1, -2.4);
    // glob
    var globe = new THREE.Group();
    F.cyl(globe, 0.34, 0.42, 0.09, 0x4b2f1c, 0, 0.05, 0, 16);
    F.cyl(globe, 0.055, 0.075, 0.85, 0x6d4525, 0, 0.5, 0, 10);
    F.sph(globe, 0.42, 0x2f6f9e, 0, 1.18, 0, 1, 1, 1, { roughness: 0.5, emissive: 0x17364d, emissiveIntensity: 0.2 });
    F.sph(globe, 0.16, 0x4e8c56, -0.13, 1.3, 0.32, 1.1, 0.8, 0.4, { roughness: 0.8 });
    F.sph(globe, 0.13, 0x4e8c56, 0.17, 1.05, 0.34, 0.8, 1.2, 0.35, { roughness: 0.8 });
    F.sph(globe, 0.11, 0x4e8c56, 0.05, 1.22, -0.38, 1.0, 0.9, 0.4, { roughness: 0.8 });
    F.mesh(globe, new THREE.TorusGeometry(0.46, 0.025, 8, 24), F.mat(0xd9b45c, { metalness: 0.55, roughness: 0.35 }), 0, 1.18, 0).rotation.y = Math.PI / 2;
    refs.globe = globe;
    globe.position.set(-6.8, 0, -3.1);
    g.add(globe);
    // tangga bergerak
    var ladder = new THREE.Group();
    for (var lr = -1; lr <= 1; lr += 2) {
      var rail = F.mesh(ladder, new THREE.BoxGeometry(0.08, 4.9, 0.08), F.mat(0x8f6239, { roughness: 0.75 }), lr * 0.32, 2.45, 0);
    }
    for (var rg = 0; rg < 10; rg++) F.mesh(ladder, new THREE.CylinderGeometry(0.035, 0.035, 0.64, 8), F.mat(0x8f6239, { roughness: 0.75 }), 0, 0.4 + rg * 0.44, 0).rotation.z = Math.PI / 2;
    ladder.position.set(-3.6, 0.15, -7.25);
    ladder.rotation.x = -0.22;
    g.add(ladder);
    // lampu gantung
    refs.bulbs = [];
    for (var li = 0; li < 4; li++) {
      var lx = -6.0 + li * 3.1;
      F.cyl(g, 0.025, 0.025, 1.0, 0x1c1410, lx, 8.0, -2.0, 6);
      F.mesh(g, new THREE.ConeGeometry(0.55, 0.5, 16, 1, true), F.mat(0x9a6a35, { roughness: 0.5, metalness: 0.25, side: THREE.DoubleSide }), lx, 7.35, -2.0);
      var bm = F.mat(0xfff0c8, { emissive: 0xffc56a, emissiveIntensity: 1.7 });
      F.mesh(g, new THREE.SphereGeometry(0.19, 12, 9), bm, lx, 7.22, -2.0, false, false);
      refs.bulbs.push(bm);
    }
    var pl = new THREE.PointLight(F.C(0xffcf8a), 0.55, 18, 2);
    pl.position.set(-3.2, 5.4, 1.5); g.add(pl);
    // pokok hiasan
    F.tree(g, 4.3, -5.3, 0.95, "palm", 44);
    return refs;
  } };

  // =====================================================================
  // 2. MAHKAMAH
  // =====================================================================
  W.ZONES.court = { name: "court", index: 2, build: function () {
    var g = new THREE.Group();
    var refs = { group: g, judgeSlot: { x: -1.65, y: 0.32, z: -3.05 } };
    F.plane(g, 34, 34, 0x3a2a20, 0, 0, 0, { roughness: 0.9 });
    // permaidani
    F.plane(g, 2.9, 15, 0xc49a45, -1.65, 0.012, 1.2, { roughness: 0.95 });
    F.plane(g, 2.5, 14.6, 0x6f2027, -1.65, 0.016, 1.2, { roughness: 0.95 });
    // dinding kayu
    F.box(g, 28, 13, 0.6, 0x4a2b18, 0, 6.5, -8.0, { roughness: 0.88 });
    F.box(g, 28, 1.8, 0.3, 0x35200f, 0, 0.9, -7.6, { roughness: 0.9 });
    for (var pi = 0; pi < 7; pi++) {
      var ppx = -10.5 + pi * 3.1;
      F.box(g, 0.22, 11.5, 0.24, 0x2e1a0d, ppx, 5.75, -7.62, { roughness: 0.85 });
    }
    F.box(g, 28, 0.28, 0.3, 0x9d7738, 0, 3.65, -7.62, { metalness: 0.25, roughness: 0.55 });
    F.box(g, 28, 0.22, 0.3, 0x9d7738, 0, 10.9, -7.62, { metalness: 0.25, roughness: 0.55 });
    // lambang neraca keadilan
    var gold = F.mat(0xd9b45c, { metalness: 0.55, roughness: 0.35, emissive: 0x3a2a08, emissiveIntensity: 0.25 });
    F.mesh(g, new THREE.TorusGeometry(1.7, 0.09, 10, 36), gold, -1.65, 5.55, -7.56);
    F.mesh(g, new THREE.CylinderGeometry(0.075, 0.095, 2.1, 10), gold, -1.65, 5.55, -7.48);
    F.mesh(g, new THREE.BoxGeometry(2.45, 0.13, 0.13), gold, -1.65, 6.15, -7.48);
    F.mesh(g, new THREE.CylinderGeometry(0.42, 0.5, 0.12, 20), gold, -1.65, 4.47, -7.48);
    for (var si = -1; si <= 1; si += 2) {
      F.mesh(g, new THREE.CylinderGeometry(0.022, 0.022, 0.85, 8), gold, -1.65 + si * 1.05, 5.72, -7.45, false, false);
      var pan = F.mesh(g, new THREE.SphereGeometry(0.42, 16, 10, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), gold, -1.65 + si * 1.05, 5.34, -7.45);
      pan.scale.y = 0.55;
      F.mesh(g, new THREE.TorusGeometry(0.42, 0.04, 8, 22), gold, -1.65 + si * 1.05, 5.34, -7.45).rotation.x = Math.PI / 2;
    }
    F.sign(g, "MAHKAMAH KEADILAN", "SISTEM KEHAKIMAN MALAYSIA", 8.4, 1.1, -1.65, 8.55, -7.55, 0, "#2a160b", "#ffe9bd", "#d9b45c");
    // tiang
    for (var ci = 0; ci < 2; ci++) {
      var cxx = ci === 0 ? -6.3 : 3.0;
      F.box(g, 1.0, 7.2, 1.0, 0x8a6644, cxx, 3.6, -4.4, { roughness: 0.85 });
      F.box(g, 1.25, 0.4, 1.25, 0x3a2213, cxx, 0.2, -4.4);
      F.box(g, 1.25, 0.4, 1.25, 0x3a2213, cxx, 7.2, -4.4);
      F.box(g, 1.12, 0.16, 1.12, 0xc49a45, cxx, 6.7, -4.4, { metalness: 0.3, roughness: 0.5 });
      F.box(g, 1.12, 0.16, 1.12, 0xc49a45, cxx, 0.65, -4.4, { metalness: 0.3, roughness: 0.5 });
    }
    // pentas hakim
    F.box(g, 6.2, 0.32, 3.0, 0x3a2315, -1.65, 0.16, -2.95, { roughness: 0.85 });
    F.box(g, 3.2, 0.15, 0.55, 0x50321e, -1.65, 0.075, -1.2, { roughness: 0.85 });
    // meja hakim
    F.box(g, 4.9, 1.18, 0.8, 0x6a3f22, -1.65, 0.32 + 0.59, -2.0, { roughness: 0.78 });
    F.box(g, 5.15, 0.12, 1.0, 0x462815, -1.65, 1.56, -2.02, { roughness: 0.72 });
    F.box(g, 4.2, 0.62, 0.07, 0x7a4a28, -1.65, 0.9, -1.575, { roughness: 0.75 });
    F.sign(g, "MAHKAMAH", "", 2.5, 0.42, -1.65, 0.95, -1.535, 0, "#3a2213", "#f7d98c", "#c49a45");
    F.box(g, 0.52, 0.13, 0.52, 0x3a2213, -0.45, 1.69, -2.0, { roughness: 0.8 });
    F.box(g, 0.36, 0.075, 0.14, 0x5f3a1d, -0.45, 1.78, -2.0, { roughness: 0.6 });
    // kerusi hakim tinggi
    F.box(g, 1.2, 2.55, 0.24, 0x351d0f, -1.65, 2.2, -3.72, { roughness: 0.8 });
    F.box(g, 1.42, 0.2, 0.34, 0x8a5a2e, -1.65, 3.48, -3.72, { roughness: 0.7 });
    for (var cx = -1; cx <= 1; cx += 2) F.box(g, 0.16, 2.2, 0.2, 0x351d0f, -1.65 + cx * 0.6, 2.15, -3.5);
    F.box(g, 1.36, 0.18, 0.9, 0x351d0f, -1.65, 1.78, -3.35, { roughness: 0.8 });
    // meja kerani
    var ct = new THREE.Group();
    F.box(ct, 2.3, 0.9, 1.0, 0x5a341c, 0, 0.45, 0);
    F.box(ct, 2.5, 0.1, 1.15, 0x402512, 0, 0.95, 0);
    F.box(ct, 0.42, 0.05, 0.3, 0xf2ead8, 0, 1.02, 0.1);
    F.box(ct, 0.36, 0.05, 0.28, 0xf2ead8, 0.1, 1.07, -0.15);
    ct.position.set(1.55, 0, -0.35); ct.rotation.y = -0.2; g.add(ct);
    // bendera
    refs.flags = [];
    refs.flags.push(F.flag(g, -4.35, 0.32, -4.2, 0.15, "malaysia", 1.08));
    refs.flags.push(F.flag(g, 1.05, 0.32, -4.2, -0.15, "state", 1.08));
    // lampu gantung
    for (var li = 0; li < 2; li++) {
      var lx = li === 0 ? -4.6 : 1.3;
      F.cyl(g, 0.03, 0.03, 1.6, 0x1c120b, lx, 7.9, -0.5, 6);
      F.mesh(g, new THREE.ConeGeometry(0.5, 0.55, 16, 1, true), F.mat(0xb8893e, { metalness: 0.4, roughness: 0.45, side: THREE.DoubleSide }), lx, 7.05, -0.5);
      F.mesh(g, new THREE.SphereGeometry(0.17, 12, 9), F.mat(0xfff0c8, { emissive: 0xffc56a, emissiveIntensity: 1.8 }), lx, 6.92, -0.5, false, false);
    }
    // bangku galeri sisi
    Z.bench(g, -5.7, 2.7, 0.55, 0x5c341b);
    Z.bench(g, 1.8, 2.9, -0.5, 0x5c341b);
    var pl = new THREE.PointLight(F.C(0xffd08a), 0.5, 20, 2);
    pl.position.set(-1.65, 5.2, 2.0); g.add(pl);
    return refs;
  } };
})();
