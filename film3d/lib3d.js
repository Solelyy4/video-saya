/* Pustaka 3D untuk filem low-poly: bahan, langit, dunia dan watak. */
(function () {
  "use strict";
  var F = {};
  window.F3D = F;

  F.C = function (hex) { return new THREE.Color(hex).convertSRGBToLinear(); };
  F.mat = function (color, opt) {
    var o = { color: F.C(color), roughness: 0.82, metalness: 0.0 };
    if (opt) for (var k in opt) o[k] = (k === "emissive" && typeof opt[k] === "number") ? F.C(opt[k]) : opt[k];
    return new THREE.MeshStandardMaterial(o);
  };
  F.mesh = function (parent, geo, material, x, y, z, cast, receive) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = cast !== false;
    m.receiveShadow = receive !== false;
    parent.add(m);
    return m;
  };
  F.rng = function (seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  F.smooth = function (a, b, x) {
    var u = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return u * u * (3 - 2 * u);
  };
  F.clamp01 = function (x) { return Math.min(1, Math.max(0, x)); };
  F.lerp = function (a, b, u) { return a + (b - a) * u; };

  F.hermite = function (ts, vs, t) {
    var n = ts.length, i = 0;
    if (t <= ts[0]) return vs[0].slice();
    if (t >= ts[n - 1]) return vs[n - 1].slice();
    while (i < n - 2 && t > ts[i + 1]) i++;
    var t0 = ts[i], t1 = ts[i + 1], dt = t1 - t0;
    var u = (t - t0) / dt;
    var p0 = vs[i], p1 = vs[i + 1];
    var prev = i > 0 ? vs[i - 1] : vs[i];
    var next = i + 2 < n ? vs[i + 2] : vs[i + 1];
    var tp = i > 0 ? ts[i - 1] : ts[i] - dt;
    var tn = i + 2 < n ? ts[i + 2] : ts[i + 1] + dt;
    var u2 = u * u, u3 = u2 * u;
    var h00 = 2 * u3 - 3 * u2 + 1, h10 = u3 - 2 * u2 + u, h01 = -2 * u3 + 3 * u2, h11 = u3 - u2;
    var out = [];
    for (var k = 0; k < p0.length; k++) {
      var m0 = (p1[k] - prev[k]) / (t1 - tp);
      var m1 = (next[k] - p0[k]) / (tn - t0);
      out.push(h00 * p0[k] + h10 * dt * m0 + h01 * p1[k] + h11 * dt * m1);
    }
    return out;
  };

  // ---------- sky textures ----------
  F.makeSky = function (stops, stars) {
    var c = document.createElement("canvas");
    c.width = 32; c.height = 512;
    var g = c.getContext("2d");
    var gr = g.createLinearGradient(0, 0, 0, 512);
    for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
    g.fillStyle = gr;
    g.fillRect(0, 0, 32, 512);
    if (stars) {
      var rnd = F.rng(9917);
      for (var s = 0; s < 70; s++) {
        var sx = rnd() * 32, sy = rnd() * 300;
        var a = 0.35 + rnd() * 0.6;
        var r = 0.4 + rnd() * 0.9;
        g.fillStyle = "rgba(255,244,220," + a.toFixed(2) + ")";
        g.beginPath(); g.arc(sx, sy, r, 0, Math.PI * 2); g.fill();
      }
    }
    var tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  };

  F.makeSign = function (lines, bg, border, fg) {
    var c = document.createElement("canvas");
    c.width = 1024; c.height = 256;
    var g = c.getContext("2d");
    g.fillStyle = bg; g.fillRect(0, 0, 1024, 256);
    g.strokeStyle = border; g.lineWidth = 12; g.strokeRect(14, 14, 996, 228);
    g.textAlign = "center"; g.textBaseline = "middle";
    if (lines.length === 1) {
      g.fillStyle = fg; g.font = "bold 104px sans-serif";
      g.fillText(lines[0], 512, 130);
    } else {
      g.fillStyle = fg; g.font = "bold 96px sans-serif";
      g.fillText(lines[0], 512, 100);
      g.fillStyle = "#fff2d0"; g.font = "bold 46px sans-serif";
      g.fillText(lines[1], 512, 196);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  };

  // ---------- gable roof prism ----------
  F.gableGeo = function (w, h, d) {
    var v = [
      -w, 0, d, 0, h, d, 0, h, -d,
      -w, 0, d, 0, h, -d, -w, 0, -d,
      w, 0, d, w, 0, -d, 0, h, -d,
      w, 0, d, 0, h, -d, 0, h, d,
      -w, 0, d, w, 0, d, 0, h, d,
      w, 0, -d, -w, 0, -d, 0, h, -d
    ];
    var geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(v, 3));
    geo.computeVertexNormals();
    return geo;
  };

  // ---------- trees ----------
  F.makeTree = function (parent, x, z, s, leafMat, trunkMat, durianMat) {
    var g = new THREE.Group();
    g.position.set(x, 0, z);
    var trunk = F.mesh(g, new THREE.CylinderGeometry(0.16 * s, 0.27 * s, 2.2 * s, 9), trunkMat, 0, 1.1 * s, 0, true, false);
    trunk.rotation.z = 0.04;
    var f1 = F.mesh(g, new THREE.IcosahedronGeometry(1.0 * s, 1), leafMat, 0, 2.8 * s, 0, true, false);
    f1.scale.set(1.08, 0.88, 1.0);
    F.mesh(g, new THREE.IcosahedronGeometry(0.74 * s, 1), leafMat, 0.66 * s, 2.35 * s, 0.2 * s, true, false);
    F.mesh(g, new THREE.IcosahedronGeometry(0.68 * s, 1), leafMat, -0.6 * s, 2.45 * s, -0.24 * s, true, false);
    if (durianMat) {
      var dp = [[0.45, 1.9, 0.55], [-0.5, 1.85, 0.35], [0.05, 1.7, -0.5]];
      for (var i = 0; i < dp.length; i++) {
        var d = F.mesh(g, new THREE.DodecahedronGeometry(0.19 * s, 0), durianMat, dp[i][0] * s, dp[i][1] * s, dp[i][2] * s, false, false);
        d.rotation.set(i * 0.7, i * 1.1, i * 0.4);
      }
    }
    parent.add(g);
    return g;
  };

  // ---------- durian ----------
  F.makeDurian = function (scale) {
    var g = new THREE.Group();
    var shell = F.mat(0x6f7d2e, { roughness: 0.95, flatShading: true });
    var body = new THREE.Mesh(new THREE.DodecahedronGeometry(0.3, 0), shell);
    body.castShadow = true;
    g.add(body);
    var dirs = [
      [1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1],
      [0.7, 0.7, 0], [-0.7, 0.7, 0], [0.7, -0.7, 0], [-0.7, -0.7, 0],
      [0.7, 0, 0.7], [-0.7, 0, 0.7], [0, 0.7, 0.7], [0, -0.7, 0.7],
      [0.7, 0, -0.7], [-0.7, 0, -0.7], [0, 0.7, -0.7], [0, -0.7, -0.7]
    ];
    var spikeGeo = new THREE.ConeGeometry(0.055, 0.17, 5);
    for (var i = 0; i < dirs.length; i++) {
      var d = dirs[i];
      var v = new THREE.Vector3(d[0], d[1], d[2]).normalize();
      var sp = new THREE.Mesh(spikeGeo, shell);
      sp.position.copy(v.clone().multiplyScalar(0.31));
      sp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v);
      g.add(sp);
    }
    var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.18, 6), F.mat(0x5a4026));
    stem.position.y = 0.38;
    g.add(stem);
    if (scale) g.scale.setScalar(scale);
    return g;
  };

  // ---------- small hanging lantern ----------
  F.makeBulb = function (parent, matBulb, x, y, z) {
    var stringM = F.mat(0x2a1c12, { roughness: 1 });
    F.mesh(parent, new THREE.CylinderGeometry(0.014, 0.014, 0.28, 5), stringM, x, y + 0.2, z, false, false);
    return F.mesh(parent, new THREE.SphereGeometry(0.095, 12, 9), matBulb, x, y, z, false, false);
  };

  // =====================================================================
  // VILLAGE
  // =====================================================================
  F.buildVillage = function () {
    var group = new THREE.Group();
    var refs = { group: group, bulbs: [], clouds: [] };
    var bulbMat = new THREE.MeshStandardMaterial({ color: F.C(0xffc46b), emissive: F.C(0xffa63a), emissiveIntensity: 1.5, roughness: 0.4 });
    var windowMat = new THREE.MeshStandardMaterial({ color: F.C(0xffd27a), emissive: F.C(0xffa63d), emissiveIntensity: 1.1, roughness: 0.5 });

    // ground + paths
    var ground = F.mesh(group, new THREE.PlaneGeometry(70, 70, 1, 1), F.mat(0x3d672f, { roughness: 1 }), 0, 0, 0, false, true);
    ground.rotation.x = -Math.PI / 2;
    var path = F.mesh(group, new THREE.PlaneGeometry(2.7, 34, 1, 1), F.mat(0xb08752, { roughness: 1 }), 0.95, 0.012, 0, false, true);
    path.rotation.x = -Math.PI / 2;
    var path2 = F.mesh(group, new THREE.PlaneGeometry(4.2, 1.5, 1, 1), F.mat(0xa67c4a, { roughness: 1 }), -0.9, 0.014, 2.0, false, true);
    path2.rotation.x = -Math.PI / 2;
    path2.rotation.z = 0.2;

    // hills, sun disc, clouds (village only)
    var hillGeo = new THREE.SphereGeometry(1, 18, 12);
    var hillA = F.mat(0x27465a, { roughness: 1, flatShading: true });
    var hillB = F.mat(0x2f5158, { roughness: 1, flatShading: true });
    var hills = [
      [-22, -1.5, -34, 15, 7.5, 8, hillA], [2, -2.0, -38, 18, 8.5, 9, hillB],
      [24, -1.5, -32, 13, 6.0, 8, hillA], [-8, -2.5, -27, 10, 4.2, 6, hillB]
    ];
    for (var hi = 0; hi < hills.length; hi++) {
      var hd = hills[hi];
      var hm = new THREE.Mesh(hillGeo, hd[6]);
      hm.position.set(hd[0], hd[1], hd[2]);
      hm.scale.set(hd[3], hd[4], hd[5]);
      hm.castShadow = false; hm.receiveShadow = false;
      group.add(hm);
    }
    var sunDisc = new THREE.Mesh(new THREE.SphereGeometry(2.6, 22, 14), new THREE.MeshBasicMaterial({ color: F.C(0xffe0a8), fog: false }));
    sunDisc.position.set(-19, 7.4, -44);
    group.add(sunDisc);
    refs.sunDisc = sunDisc;
    var cloudMat = F.mat(0xffc9b0, { roughness: 1, emissive: 0x7a3d36, emissiveIntensity: 0.16 });
    var cloudDefs = [
      [-11, 10.4, -27, 1.0, 0.3], [5.5, 11.6, -32, 1.25, 0.5], [17, 9.4, -26, 0.9, 0.75],
      [-22, 9.0, -24, 0.85, 0.2], [-2, 12.6, -36, 1.1, 0.62]
    ];
    var puffGeo = new THREE.SphereGeometry(1, 12, 8);
    for (var ci = 0; ci < cloudDefs.length; ci++) {
      var cd = cloudDefs[ci];
      var cg = new THREE.Group();
      var puffs = [[0, 0, 0, 2.3], [1.9, -0.25, 0.2, 1.6], [-2.1, -0.3, -0.1, 1.5], [0.7, 0.55, -0.2, 1.5]];
      for (var pi = 0; pi < puffs.length; pi++) {
        var pf = new THREE.Mesh(puffGeo, cloudMat);
        pf.position.set(puffs[pi][0], puffs[pi][1], puffs[pi][2]);
        pf.scale.set(puffs[pi][3] * 1.55, puffs[pi][3] * 0.52, puffs[pi][3] * 0.9);
        cg.add(pf);
      }
      cg.position.set(cd[0], cd[1], cd[2]);
      cg.scale.setScalar(cd[3]);
      cg.userData = { baseX: cd[0], speed: cd[4] };
      group.add(cg);
      refs.clouds.push(cg);
    }

    // warung
    var warung = new THREE.Group();
    warung.position.set(-1.7, 0, -1.1);
    warung.rotation.y = 0.15;
    group.add(warung);
    var wallMat = F.mat(0xe6cf9e, { roughness: 0.92 });
    var woodDark = F.mat(0x5e3a1e, { roughness: 0.9 });
    var woodMid = F.mat(0x7f4f2b, { roughness: 0.88 });
    var roofMat = F.mat(0x8e3322, { roughness: 0.85 });
    var roofTrim = F.mat(0x632417, { roughness: 0.9 });
    var postGeo = new THREE.CylinderGeometry(0.11, 0.13, 0.52, 10);
    var postPos = [[-1.85, -1.25], [1.85, -1.25], [-1.85, 1.25], [1.85, 1.25], [0, -1.25], [0, 1.25]];
    for (var wi = 0; wi < postPos.length; wi++) F.mesh(warung, postGeo, woodDark, postPos[wi][0], 0.26, postPos[wi][1]);
    F.mesh(warung, new THREE.BoxGeometry(4.3, 0.18, 3.1), woodMid, 0, 0.53, 0);
    F.mesh(warung, new THREE.BoxGeometry(4.0, 2.2, 2.8), wallMat, 0, 1.72, 0);
    for (var w2 = 0; w2 < 3; w2++) F.mesh(warung, new THREE.BoxGeometry(4.04, 0.07, 0.06), woodMid, 0, 0.95 + w2 * 0.62, 1.415, false, false);
    F.mesh(warung, new THREE.BoxGeometry(0.98, 1.76, 0.09), woodDark, 0, 1.55, 1.41);
    F.mesh(warung, new THREE.BoxGeometry(0.72, 1.42, 0.05), woodMid, 0, 1.5, 1.46);
    F.mesh(warung, new THREE.SphereGeometry(0.055, 12, 10), F.mat(0xf2c14e, { metalness: 0.7, roughness: 0.3 }), 0.24, 1.52, 1.49);
    F.mesh(warung, new THREE.BoxGeometry(1.3, 0.16, 0.5), woodMid, 0, 0.44, 1.82);
    F.mesh(warung, new THREE.BoxGeometry(1.3, 0.16, 0.5), woodMid, 0, 0.22, 2.08);
    var winXs = [-1.3, 1.3];
    for (var wx = 0; wx < winXs.length; wx++) {
      F.mesh(warung, new THREE.BoxGeometry(0.86, 0.76, 0.08), woodDark, winXs[wx], 1.95, 1.40);
      F.mesh(warung, new THREE.PlaneGeometry(0.68, 0.58), windowMat, winXs[wx], 1.95, 1.447, false, false);
      F.mesh(warung, new THREE.BoxGeometry(0.06, 0.58, 0.03), woodDark, winXs[wx], 1.95, 1.452, false, false);
      F.mesh(warung, new THREE.BoxGeometry(0.68, 0.06, 0.03), woodDark, winXs[wx], 1.95, 1.452, false, false);
    }
    var roof = F.mesh(warung, F.gableGeo(2.45, 1.68, 1.75), roofMat, 0, 2.82, 0);
    roof.castShadow = true;
    var ridge = F.mesh(warung, new THREE.CylinderGeometry(0.075, 0.075, 3.58, 8), roofTrim, 0, 4.5, 0);
    ridge.rotation.x = Math.PI / 2;
    var signMat = new THREE.MeshBasicMaterial({ map: F.makeSign(["WARUNG KOPI", "SERI EMBUN"], "#2f1c12", "#e7b355", "#ffd77a") });
    F.mesh(warung, new THREE.PlaneGeometry(1.85, 0.45), signMat, 0, 3.62, 1.77, false, false);
    var awning = F.mesh(warung, new THREE.BoxGeometry(4.35, 0.1, 1.25), roofTrim, 0, 2.42, 1.9);
    awning.rotation.x = 0.2;
    var porchPostGeo = new THREE.CylinderGeometry(0.07, 0.08, 2.15, 8);
    F.mesh(warung, porchPostGeo, woodMid, -2.02, 1.15, 2.32);
    F.mesh(warung, porchPostGeo, woodMid, 2.02, 1.15, 2.32);
    var bulbXs = [-1.55, -0.35, 0.85, 1.75];
    for (var lb = 0; lb < bulbXs.length; lb++) F.makeBulb(warung, bulbMat, bulbXs[lb], 2.2, 2.22);
    var porchLight = new THREE.PointLight(F.C(0xffb45e), 1.25, 10, 2);
    porchLight.position.set(0.1, 2.05, 2.25);
    warung.add(porchLight);
    refs.porchLight = porchLight;
    // table, stools, mug
    F.mesh(warung, new THREE.CylinderGeometry(0.55, 0.55, 0.08, 18), woodMid, 2.85, 1.02, 1.8);
    F.mesh(warung, new THREE.CylinderGeometry(0.08, 0.1, 0.9, 8), woodDark, 2.85, 0.55, 1.8);
    F.mesh(warung, new THREE.CylinderGeometry(0.3, 0.26, 0.08, 14), woodDark, 3.15, 0.52, 2.55);
    F.mesh(warung, new THREE.CylinderGeometry(0.07, 0.08, 0.44, 8), woodDark, 3.15, 0.28, 2.55);
    F.mesh(warung, new THREE.CylinderGeometry(0.07, 0.06, 0.12, 12), F.mat(0xf3ede0, { roughness: 0.6 }), 2.8, 1.12, 1.85);
    refs.mug = F.mesh(warung, new THREE.CylinderGeometry(0.09, 0.08, 0.05, 12), F.mat(0xffffff, { roughness: 0.6 }), 2.7, 1.09, 1.95);
    // nasi lemak banana leaf packet on table
    var nasi = F.mesh(warung, new THREE.BoxGeometry(0.34, 0.06, 0.26), F.mat(0x3f7a3a, { roughness: 0.8 }), 2.55, 1.09, 1.72);
    nasi.rotation.y = 0.5;

    // trees
    var trunkMat = F.mat(0x5d3a20, { roughness: 0.95 });
    var leafMats = [
      F.mat(0x245a30, { roughness: 0.95, flatShading: true }),
      F.mat(0x2e6b39, { roughness: 0.95, flatShading: true }),
      F.mat(0x1d4d2c, { roughness: 0.95, flatShading: true })
    ];
    var treeDefs = [
      [-6.6, -3.4, 1.55, 0], [5.3, -4.9, 1.35, 1], [6.6, -1.2, 1.1, 2], [-4.2, -7.2, 1.5, 1],
      [1.8, -8.5, 1.7, 0], [9.2, -7.5, 1.4, 2], [-10.5, -1.5, 1.3, 2], [11.5, 1.5, 1.2, 0],
      [-9.5, 4.0, 1.15, 1]
    ];
    refs.trees = [];
    for (var ti = 0; ti < treeDefs.length; ti++) {
      var tr = F.makeTree(group, treeDefs[ti][0], treeDefs[ti][1], treeDefs[ti][2], leafMats[treeDefs[ti][3]], trunkMat);
      tr.userData = { phase: ti * 0.8 };
      refs.trees.push(tr);
    }
    // bushes, rocks, flowers, tufts
    var bushMat = F.mat(0x22512d, { roughness: 1, flatShading: true });
    var bushGeo = new THREE.IcosahedronGeometry(1, 1);
    var bushDefs = [
      [-5.0, 0.35, 0.2, 0.75], [-4.6, 0.3, 0.9, 0.55], [2.9, 0.35, -1.6, 0.7],
      [3.6, 0.3, -0.9, 0.55], [-0.9, 0.3, -4.6, 0.85], [4.6, 0.3, 0.4, 0.5],
      [-6.9, 0.3, 1.6, 0.68], [7.6, 0.3, 2.0, 0.62]
    ];
    for (var bi = 0; bi < bushDefs.length; bi++) {
      var bd = bushDefs[bi];
      var bm = F.mesh(group, bushGeo, bushMat, bd[0], bd[1] * bd[3] + 0.12, bd[2], true, true);
      bm.scale.set(bd[3] * 1.25, bd[3] * 0.72, bd[3]);
    }
    var rockMat = F.mat(0x8a8f96, { roughness: 1, flatShading: true });
    var rockGeo = new THREE.DodecahedronGeometry(0.4, 0);
    var rockDefs = [[3.2, 2.9, 0.5], [4.0, 3.3, 0.32], [-5.6, 2.6, 0.45], [-0.6, 5.8, 0.4], [6.2, 4.8, 0.6]];
    for (var ri = 0; ri < rockDefs.length; ri++) {
      var rm = F.mesh(group, rockGeo, rockMat, rockDefs[ri][0], rockDefs[ri][2] * 0.45, rockDefs[ri][1], true, true);
      rm.scale.set(rockDefs[ri][2] * 1.4, rockDefs[ri][2] * 0.8, rockDefs[ri][2]);
      rm.rotation.set(0.3 * ri, 0.7 * ri, 0.2 * ri);
    }
    var rnd = F.rng(20261229);
    var tuftGeo = new THREE.ConeGeometry(0.075, 0.24, 5);
    var tuftMat = F.mat(0x548c3f, { roughness: 1 });
    for (var tI = 0; tI < 70; tI++) {
      var tx = rnd() * 20 - 10, tz = rnd() * 13 - 7;
      if (Math.abs(tx - 0.95) < 1.7 && tz < 8) continue;
      if (tx > -4.6 && tx < 1.4 && tz > -2.6 && tz < 1.8) continue;
      var tf = F.mesh(group, tuftGeo, tuftMat, tx, 0.11, tz, false, false);
      tf.rotation.y = rnd() * 3.14;
      tf.scale.setScalar(0.7 + rnd() * 0.7);
    }
    var flowerGeo = new THREE.SphereGeometry(0.065, 8, 6);
    var flowerMats = [
      F.mat(0xffd166, { emissive: 0x6b4a00, emissiveIntensity: 0.3 }),
      F.mat(0xff7aa2, { emissive: 0x5a1428, emissiveIntensity: 0.25 }),
      F.mat(0xfff4e0, { emissive: 0x555555, emissiveIntensity: 0.25 }),
      F.mat(0xc792ff, { emissive: 0x2c1650, emissiveIntensity: 0.25 })
    ];
    for (var fi = 0; fi < 44; fi++) {
      var fx = rnd() * 19 - 9.5, fz = rnd() * 12 - 6.5;
      if (Math.abs(fx - 0.95) < 1.5 && fz < 8) continue;
      if (fx > -4.6 && fx < 1.4 && fz > -2.6 && fz < 1.8) continue;
      F.mesh(group, flowerGeo, flowerMats[fi % 4], fx, 0.085, fz, false, false);
    }
    // fireflies
    var ffPos = new Float32Array(34 * 3);
    var rnd2 = F.rng(77123);
    for (var ffi = 0; ffi < 34; ffi++) {
      ffPos[ffi * 3] = rnd2() * 9 - 4.5;
      ffPos[ffi * 3 + 1] = 0.5 + rnd2() * 2.3;
      ffPos[ffi * 3 + 2] = rnd2() * 4.5 - 0.5;
    }
    var ffGeo = new THREE.BufferGeometry();
    ffGeo.setAttribute("position", new THREE.BufferAttribute(ffPos, 3));
    refs.ffMat = new THREE.PointsMaterial({ color: F.C(0xffe08a), size: 0.11, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    refs.fireflies = new THREE.Points(ffGeo, refs.ffMat);
    group.add(refs.fireflies);

    // mysterious streak / UFO group (hidden by default)
    var ufo = new THREE.Group();
    var ufoMetal = new THREE.MeshStandardMaterial({ color: F.C(0xcfd8e6), metalness: 0.65, roughness: 0.25, emissive: F.C(0x223355), emissiveIntensity: 0.4 });
    var ufoBody = new THREE.Mesh(new THREE.SphereGeometry(1.6, 24, 12), ufoMetal);
    ufoBody.scale.set(1.6, 0.32, 1.0);
    ufo.add(ufoBody);
    var ufoDome = new THREE.Mesh(new THREE.SphereGeometry(0.7, 18, 12), new THREE.MeshStandardMaterial({ color: F.C(0x7ff4ff), emissive: F.C(0x35d6ff), emissiveIntensity: 1.6, roughness: 0.2, metalness: 0.2 }));
    ufoDome.position.y = 0.32;
    ufoDome.scale.set(1, 0.8, 1);
    ufo.add(ufoDome);
    var ufoLights = [];
    for (var ul = 0; ul < 6; ul++) {
      var ua = ul * Math.PI / 3;
      var ulm = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), new THREE.MeshStandardMaterial({ color: F.C(0xffe08a), emissive: F.C(0xffb347), emissiveIntensity: 1.8, roughness: 0.3 }));
      ulm.position.set(Math.cos(ua) * 1.7, -0.15, Math.sin(ua) * 1.05);
      ufo.add(ulm);
      ufoLights.push(ulm);
    }
    ufo.add(new THREE.PointLight(F.C(0x7fe9ff), 0.8, 14, 2));
    ufo.visible = false;
    group.add(ufo);
    refs.ufo = ufo;

    // falling crystal signal beacon (s02)
    var streak = new THREE.Group();
    var stMat = new THREE.MeshStandardMaterial({ color: F.C(0xaef6ff), emissive: F.C(0x35d6ff), emissiveIntensity: 1.8, roughness: 0.3 });
    var st = new THREE.Mesh(new THREE.ConeGeometry(0.18, 2.6, 8), stMat);
    st.rotation.z = Math.PI * 0.72;
    streak.add(st);
    var stGlow = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), stMat);
    streak.add(stGlow);
    streak.visible = false;
    group.add(streak);
    refs.streak = streak;

    refs.bulbMat = bulbMat;
    refs.windowMat = windowMat;
    return refs;
  };

  // =====================================================================
  // VOID (alam gelap: padang hitam + pokok gelap)
  // =====================================================================
  F.buildVoid = function () {
    var group = new THREE.Group();
    var refs = { group: group, trees: [], orbs: [] };

    // tanah gelap + padang pusat
    var ground = F.mesh(group, new THREE.PlaneGeometry(80, 80, 1, 1), F.mat(0x14101e, { roughness: 1 }), 0, 0, 0, false, true);
    ground.rotation.x = -Math.PI / 2;
    var disc = F.mesh(group, new THREE.CircleGeometry(5.5, 28), F.mat(0x1d1730, { roughness: 1 }), 0, 0.015, 0, false, true);
    disc.rotation.x = -Math.PI / 2;

    // bukit horizon hitam (flat shading, low-poly)
    var hillGeo = new THREE.SphereGeometry(1, 12, 8);
    var hillA = F.mat(0x0c0916, { roughness: 1, flatShading: true });
    var hillB = F.mat(0x110d20, { roughness: 1, flatShading: true });
    var hills = [
      [-20, -1.5, -30, 14, 7, 8, hillA], [0, -2.0, -34, 17, 8.5, 9, hillB],
      [18, -1.5, -28, 13, 6, 8, hillA], [-8, -2.5, -24, 10, 4.2, 6, hillB],
      [30, -1.5, -32, 12, 5.5, 7, hillB], [-30, -1.5, -32, 12, 5.5, 7, hillA]
    ];
    for (var hi = 0; hi < hills.length; hi++) {
      var hd = hills[hi];
      var hm = new THREE.Mesh(hillGeo, hd[6]);
      hm.position.set(hd[0], hd[1], hd[2]);
      hm.scale.set(hd[3], hd[4], hd[5]);
      hm.castShadow = false; hm.receiveShadow = false;
      group.add(hm);
    }

    // matahari suria gelap (cahaya malap purple)
    var sun = new THREE.Mesh(new THREE.SphereGeometry(2.4, 20, 12), new THREE.MeshBasicMaterial({ color: F.C(0x3a2455), fog: false }));
    sun.position.set(-17, 7.0, -40);
    group.add(sun);
    refs.sun = sun;
    // lingkaran cahaya malap di sekeliling matahari
    var haloMat = new THREE.MeshBasicMaterial({ color: F.C(0x6a3fa8), transparent: true, opacity: 0.25, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    var halo = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.3, 8, 26), haloMat);
    halo.position.copy(sun.position);
    halo.rotation.x = Math.PI / 2;
    group.add(halo);
    refs.halo = halo;

    // pokok gelap (cerobong tinggi + kanopi berduri)
    var trunkMat = F.mat(0x171221, { roughness: 0.95 });
    var leafMat = F.mat(0x221a38, { roughness: 0.95, flatShading: true });
    var tipMat = new THREE.MeshStandardMaterial({ color: F.C(0x8ff4ff), emissive: F.C(0x27c8f5), emissiveIntensity: 1.2, roughness: 0.3 });
    var treeDefs = [
      [-3.8, -4.2, 1.5], [3.4, -5.0, 1.6], [-6.2, -1.4, 1.3], [5.8, -2.0, 1.4],
      [-4.6, 3.6, 1.2], [5.2, 3.8, 1.25], [0.2, -7.6, 1.8], [-8.4, -7.0, 1.5], [8.0, -7.2, 1.55]
    ];
    refs.tips = [];
    for (var ti = 0; ti < treeDefs.length; ti++) {
      var td = treeDefs[ti];
      var tg = new THREE.Group();
      tg.position.set(td[0], 0, td[1]);
      var s = td[2];
      var trunk = F.mesh(tg, new THREE.CylinderGeometry(0.09 * s, 0.2 * s, 3.4 * s, 7), trunkMat, 0, 1.7 * s, 0);
      trunk.rotation.z = 0.03;
      var f1 = F.mesh(tg, new THREE.IcosahedronGeometry(0.75 * s, 0), leafMat, 0, 3.1 * s, 0);
      f1.scale.set(1.0, 1.5, 1.0);
      var f2 = F.mesh(tg, new THREE.IcosahedronGeometry(0.42 * s, 0), leafMat, 0.5 * s, 2.4 * s, 0.15 * s);
      f2.scale.set(1.0, 1.6, 1.0);
      var tip = F.mesh(tg, new THREE.ConeGeometry(0.07 * s, 0.6 * s, 6), tipMat, 0, 4.15 * s, 0, false, false);
      refs.tips.push(tip);
      tg.userData = { phase: ti * 0.9 };
      group.add(tg);
      refs.trees.push(tg);
    }

    // batu tajam (obelisk) di padang
    var obeliskMat = F.mat(0x2a2140, { roughness: 0.9, flatShading: true });
    var obDefs = [[-2.6, 1.8, 0.5], [2.8, 1.2, 0.42], [-1.8, 3.4, 0.38], [3.6, -1.6, 0.55]];
    for (var oi = 0; oi < obDefs.length; oi++) {
      var od = obDefs[oi];
      var ob = F.mesh(group, new THREE.ConeGeometry(od[2], 1.7 + od[2] * 2, 5), obeliskMat, od[0], (1.7 + od[2] * 2) / 2, od[1]);
      ob.rotation.y = oi * 0.8;
    }

    // zarah ungu terapung
    var orbPos = new Float32Array(26 * 3);
    var orbRnd = F.rng(31337);
    for (var op = 0; op < 26; op++) {
      orbPos[op * 3] = orbRnd() * 14 - 7;
      orbPos[op * 3 + 1] = 0.4 + orbRnd() * 3.2;
      orbPos[op * 3 + 2] = orbRnd() * 10 - 6;
    }
    var orbGeo = new THREE.BufferGeometry();
    orbGeo.setAttribute("position", new THREE.BufferAttribute(orbPos, 3));
    refs.orbMat = new THREE.PointsMaterial({ color: F.C(0xb579ff), size: 0.12, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    refs.orbs = new THREE.Points(orbGeo, refs.orbMat);
    group.add(refs.orbs);

    // lampu ungu malap
    var voidLight = new THREE.PointLight(F.C(0x9a6ad8), 0.5, 14, 2);
    voidLight.position.set(0, 3.2, 1.0);
    group.add(voidLight);
    refs.voidLight = voidLight;

    return refs;
  };

  // =====================================================================
  // WORKSHOP
  // =====================================================================
  F.buildWorkshop = function () {
    var group = new THREE.Group();
    var refs = { group: group };
    var ground = F.mesh(group, new THREE.PlaneGeometry(70, 70, 1, 1), F.mat(0x47653a, { roughness: 1 }), 0, 0, 0, false, true);
    ground.rotation.x = -Math.PI / 2;
    var yard = F.mesh(group, new THREE.PlaneGeometry(19, 15, 1, 1), F.mat(0x8b8072, { roughness: 1 }), 0, 0.013, 1.5, false, true);
    yard.rotation.x = -Math.PI / 2;

    // shed
    var woodWall = F.mat(0x8a5a36, { roughness: 0.9 });
    var woodDark = F.mat(0x5e3a1e, { roughness: 0.9 });
    var woodMid = F.mat(0x7f4f2b, { roughness: 0.88 });
    var roofSlate = F.mat(0x4f4a52, { roughness: 0.85 });
    var stone = F.mat(0x777b84, { roughness: 0.95 });
    F.mesh(group, new THREE.BoxGeometry(9.0, 3.6, 5.0), woodWall, 0, 1.8, -3.2);
    // wood plank trims
    for (var pl = 0; pl < 5; pl++) F.mesh(group, new THREE.BoxGeometry(9.04, 0.06, 0.06), woodMid, 0, 0.55 + pl * 0.65, -0.68, false, false);
    var roof = F.mesh(group, F.gableGeo(5.15, 2.25, 3.0), roofSlate, 0, 3.6, -3.2);
    roof.castShadow = true;
    var ridge = F.mesh(group, new THREE.CylinderGeometry(0.08, 0.08, 6.2, 8), woodDark, 0, 5.85, -3.2);
    ridge.rotation.x = Math.PI / 2;
    // stone base
    F.mesh(group, new THREE.BoxGeometry(9.3, 0.45, 5.3), stone, 0, 0.22, -3.2);
    // doorway + warm interior
    F.mesh(group, new THREE.BoxGeometry(2.7, 2.9, 0.14), woodDark, -1.0, 1.75, -0.68, false, false);
    var doorGlow = new THREE.MeshStandardMaterial({ color: F.C(0xffcf7a), emissive: F.C(0xff9f3d), emissiveIntensity: 0.95, roughness: 0.6 });
    F.mesh(group, new THREE.PlaneGeometry(2.35, 2.6), doorGlow, -1.0, 1.7, -0.6, false, false);
    // door frame posts
    F.mesh(group, new THREE.BoxGeometry(0.16, 3.0, 0.2), woodMid, -2.4, 1.75, -0.62);
    F.mesh(group, new THREE.BoxGeometry(0.16, 3.0, 0.2), woodMid, 0.4, 1.75, -0.62);
    F.mesh(group, new THREE.BoxGeometry(3.05, 0.2, 0.22), woodMid, -1.0, 3.18, -0.62);
    // side windows (glow)
    var winGlow = new THREE.MeshStandardMaterial({ color: F.C(0x9fe9ff), emissive: F.C(0x3fc8f0), emissiveIntensity: 0.85, roughness: 0.5 });
    var wpos = [[2.3, 2.1], [3.5, 2.1]];
    for (var wI = 0; wI < wpos.length; wI++) {
      F.mesh(group, new THREE.BoxGeometry(0.92, 1.05, 0.12), woodDark, wpos[wI][0], wpos[wI][1], -0.67, false, false);
      F.mesh(group, new THREE.PlaneGeometry(0.76, 0.88), winGlow, wpos[wI][0], wpos[wI][1], -0.6, false, false);
      F.mesh(group, new THREE.BoxGeometry(0.06, 0.88, 0.04), woodDark, wpos[wI][0], wpos[wI][1], -0.58, false, false);
    }
    // sign
    var signMat = new THREE.MeshBasicMaterial({ map: F.makeSign(["BENGKEL TOK RAHIM", "JURUTERA & PENCIpta"], "#241a12", "#e7b355", "#ffd77a") });
    F.mesh(group, new THREE.PlaneGeometry(3.3, 0.8), signMat, 0, 5.0, -0.17, false, false);
    // chimney + smoke puffs
    F.mesh(group, new THREE.CylinderGeometry(0.22, 0.26, 3.2, 10), F.mat(0x7a4a3a, { roughness: 0.8 }), 3.7, 4.6, -4.6);
    var smoke = [];
    for (var sp = 0; sp < 3; sp++) {
      var sm = F.mesh(group, new THREE.SphereGeometry(0.3 + sp * 0.1, 10, 8), F.mat(0xdedede, { roughness: 1, emissive: 0x555555, emissiveIntensity: 0.2 }), 3.7 + sp * 0.25, 6.4 + sp * 0.55, -4.6, false, false);
      smoke.push(sm);
    }
    refs.smoke = smoke;
    // porch lamp
    var bulbMat = new THREE.MeshStandardMaterial({ color: F.C(0xffc46b), emissive: F.C(0xffa63a), emissiveIntensity: 1.5, roughness: 0.4 });
    F.makeBulb(group, bulbMat, -2.4, 2.9, 0.1);
    F.makeBulb(group, bulbMat, 0.4, 2.9, 0.1);
    var shedLight = new THREE.PointLight(F.C(0xffb45e), 1.0, 10, 2);
    shedLight.position.set(-1.0, 2.5, 0.3);
    group.add(shedLight);
    refs.shedLight = shedLight;
    refs.bulbMat = bulbMat;

    // machine
    var machine = new THREE.Group();
    machine.position.set(2.4, 0, 0.4);
    group.add(machine);
    var metal = F.mat(0x5b6574, { metalness: 0.6, roughness: 0.35 });
    var metalDark = F.mat(0x353d4a, { metalness: 0.6, roughness: 0.4 });
    F.mesh(machine, new THREE.CylinderGeometry(1.05, 1.2, 0.5, 18), metalDark, 0, 0.25, 0);
    F.mesh(machine, new THREE.CylinderGeometry(0.58, 0.66, 1.5, 16), metal, 0, 1.25, 0);
    // core
    var coreMat = new THREE.MeshStandardMaterial({ color: F.C(0x8ff4ff), emissive: F.C(0x27c8f5), emissiveIntensity: 1.6, roughness: 0.25, metalness: 0.1 });
    var core = F.mesh(machine, new THREE.SphereGeometry(0.42, 22, 16), coreMat, 0, 2.05, 0, false, false);
    refs.core = core;
    refs.coreMat = coreMat;
    // rings
    var ringMat = F.mat(0xaab6c6, { metalness: 0.65, roughness: 0.3 });
    var ring1 = new THREE.Group();
    ring1.position.set(0, 2.05, 0);
    machine.add(ring1);
    var tor1 = F.mesh(ring1, new THREE.TorusGeometry(0.95, 0.075, 10, 28), ringMat, 0, 0, 0, true, false);
    tor1.rotation.x = Math.PI / 2;
    var glowRingMat = new THREE.MeshStandardMaterial({ color: F.C(0x9ff6ff), emissive: F.C(0x22c4f5), emissiveIntensity: 1.5, roughness: 0.3 });
    var tor1b = F.mesh(ring1, new THREE.TorusGeometry(0.95, 0.025, 8, 28), glowRingMat, 0, -0.09, 0, false, false);
    tor1b.rotation.x = Math.PI / 2;
    for (var m1 = 0; m1 < 3; m1++) {
      var ma = m1 * Math.PI * 2 / 3;
      F.mesh(ring1, new THREE.SphereGeometry(0.1, 10, 8), F.mat(0xff9f43, { roughness: 0.45 }), Math.cos(ma) * 0.95, 0, Math.sin(ma) * 0.95, false, false);
    }
    var ring2 = new THREE.Group();
    ring2.position.set(0, 2.05, 0);
    machine.add(ring2);
    var tor2 = F.mesh(ring2, new THREE.TorusGeometry(1.22, 0.045, 8, 30), glowRingMat, 0, 0, 0, false, false);
    tor2.rotation.x = Math.PI / 2;
    tor2.rotation.z = 0.3;
    refs.ring1 = ring1;
    refs.ring2 = ring2;
    refs.glowRingMat = glowRingMat;
    // gears
    function makeGear(px, py, pz, r, thick) {
      var gg = new THREE.Group();
      gg.position.set(px, py, pz);
      var disc = new THREE.Mesh(new THREE.CylinderGeometry(r, r, thick, 16), metalDark);
      disc.rotation.x = Math.PI / 2;
      disc.castShadow = true;
      gg.add(disc);
      for (var k = 0; k < 10; k++) {
        var a = k * Math.PI / 5;
        var tooth = new THREE.Mesh(new THREE.BoxGeometry(r * 0.3, r * 0.28, thick * 0.9), metal);
        tooth.position.set(Math.cos(a) * r * 1.08, Math.sin(a) * r * 1.08, 0);
        tooth.rotation.z = a;
        gg.add(tooth);
      }
      var hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.32, r * 0.32, thick * 1.3, 10), F.mat(0xff9f43, { roughness: 0.5 }));
      hub.rotation.x = Math.PI / 2;
      gg.add(hub);
      machine.add(gg);
      return gg;
    }
    refs.gearA = makeGear(-1.15, 1.55, 0.35, 0.42, 0.16);
    refs.gearB = makeGear(-1.15, 0.72, 0.35, 0.3, 0.14);
    // pipes
    F.mesh(machine, new THREE.CylinderGeometry(0.08, 0.08, 1.6, 8), metalDark, 0.5, 1.5, -0.45).rotation.x = 0.5;
    F.mesh(machine, new THREE.CylinderGeometry(0.06, 0.06, 2.4, 8), metalDark, -0.6, 0.8, -0.5).rotation.z = 0.8;
    // core light
    var machineLight = new THREE.PointLight(F.C(0x6fe8ff), 1.15, 11, 2);
    machineLight.position.set(0, 2.1, 0.8);
    group.add(machineLight);
    refs.machineLight = machineLight;

    // workbench
    var bench = new THREE.Group();
    bench.position.set(-3.4, 0, 1.1);
    bench.rotation.y = 0.18;
    group.add(bench);
    F.mesh(bench, new THREE.BoxGeometry(2.5, 0.13, 1.0), woodMid, 0, 1.02, 0);
    var legPos = [[-1.1, -0.38], [1.1, -0.38], [-1.1, 0.38], [1.1, 0.38]];
    for (var bl = 0; bl < legPos.length; bl++) F.mesh(bench, new THREE.BoxGeometry(0.12, 1.0, 0.12), woodDark, legPos[bl][0], 0.5, legPos[bl][1]);
    var blueMat = new THREE.MeshStandardMaterial({ color: F.C(0x3f7fd0), emissive: F.C(0x1f5fd0), emissiveIntensity: 0.7, roughness: 0.6 });
    F.mesh(bench, new THREE.PlaneGeometry(0.95, 0.65), blueMat, -0.55, 1.092, 0.0, false, false).rotation.x = -Math.PI / 2;
    F.mesh(bench, new THREE.BoxGeometry(0.5, 0.26, 0.32), F.mat(0xc0392b, { roughness: 0.6 }), 0.55, 1.22, 0.05);
    F.mesh(bench, new THREE.BoxGeometry(0.07, 0.22, 0.07), F.mat(0x9aa4b2, { metalness: 0.6, roughness: 0.4 }), 0.92, 1.2, -0.15);
    F.mesh(bench, new THREE.SphereGeometry(0.09, 10, 8), F.mat(0x2ecc71, { roughness: 0.4 }), 0.95, 1.1, 0.16);
    F.mesh(bench, new THREE.CylinderGeometry(0.26, 0.24, 0.07, 12), woodDark, -1.35, 0.52, 0.75);
    F.mesh(bench, new THREE.CylinderGeometry(0.06, 0.07, 0.48, 8), woodDark, -1.35, 0.26, 0.75);

    // console + lever
    var consoleG = new THREE.Group();
    consoleG.position.set(4.5, 0, 1.7);
    group.add(consoleG);
    F.mesh(consoleG, new THREE.BoxGeometry(0.9, 0.95, 0.55), metalDark, 0, 0.475, 0);
    var screenMat = new THREE.MeshStandardMaterial({ color: F.C(0x8ff4ff), emissive: F.C(0x2fd4ff), emissiveIntensity: 1.3, roughness: 0.3 });
    var scr = F.mesh(consoleG, new THREE.BoxGeometry(0.78, 0.56, 0.06), screenMat, 0, 1.12, 0.05, false, false);
    scr.rotation.x = -0.5;
    F.mesh(consoleG, new THREE.BoxGeometry(0.78, 0.08, 0.16), F.mat(0xff9f43, { roughness: 0.5 }), 0, 0.94, 0.26, false, false);
    refs.screenMat = screenMat;
    var leverG = new THREE.Group();
    leverG.position.set(1.25, 0, 0.1);
    consoleG.add(leverG);
    F.mesh(leverG, new THREE.CylinderGeometry(0.2, 0.24, 0.36, 12), metalDark, 0, 0.18, 0);
    var leverArm = new THREE.Group();
    leverArm.position.set(0, 0.36, 0);
    leverG.add(leverArm);
    F.mesh(leverArm, new THREE.CylinderGeometry(0.05, 0.055, 0.8, 8), metal, 0, 0.4, 0);
    F.mesh(leverArm, new THREE.SphereGeometry(0.11, 12, 10), F.mat(0xe74c3c, { roughness: 0.4 }), 0, 0.82, 0);
    refs.leverArm = leverArm;
    F.makeBulb(consoleG, bulbMat, -0.5, 1.0, 0.1);

    // barrels & crates
    var barrelMat = F.mat(0x8a5a34, { roughness: 0.85 });
    var barrelPos = [[-5.5, 0.4, -0.6], [-4.7, 0.4, -0.2], [6.0, 0.4, -1.2]];
    for (var bp = 0; bp < barrelPos.length; bp++) F.mesh(group, new THREE.CylinderGeometry(0.36, 0.36, 0.85, 12), barrelMat, barrelPos[bp][0], barrelPos[bp][1], barrelPos[bp][2]);
    F.mesh(group, new THREE.BoxGeometry(0.9, 0.9, 0.9), woodMid, 7.6, 0.45, -1.6).rotation.y = 0.3;
    F.mesh(group, new THREE.BoxGeometry(0.7, 0.7, 0.7), woodMid, 8.2, 0.35, -0.7).rotation.y = -0.2;

    // trees around edges
    var trunkMat = F.mat(0x5d3a20, { roughness: 0.95 });
    var leafMat = F.mat(0x245a30, { roughness: 0.95, flatShading: true });
    var edgeTrees = [[-8.5, -5.5, 1.4], [9.2, -5.0, 1.5], [-9.5, 2.5, 1.2], [9.8, 3.2, 1.25], [0, -9.5, 1.6]];
    refs.trees = [];
    for (var et = 0; et < edgeTrees.length; et++) {
      var tg = F.makeTree(group, edgeTrees[et][0], edgeTrees[et][1], edgeTrees[et][2], leafMat, trunkMat);
      tg.userData = { phase: et };
      refs.trees.push(tg);
    }

    // alarm light (red) for s17
    var alarmLight = new THREE.PointLight(F.C(0xff3b30), 0.0, 16, 2);
    alarmLight.position.set(2.4, 3.2, 1.2);
    group.add(alarmLight);
    refs.alarmLight = alarmLight;
    return refs;
  };

  // =====================================================================
  // FOREST
  // =====================================================================
  F.buildForest = function () {
    var group = new THREE.Group();
    var refs = { group: group };
    var ground = F.mesh(group, new THREE.PlaneGeometry(80, 80, 1, 1), F.mat(0x2c552a, { roughness: 1 }), 0, 0, 0, false, true);
    ground.rotation.x = -Math.PI / 2;
    var trail = F.mesh(group, new THREE.PlaneGeometry(3.6, 46, 1, 1), F.mat(0xa87c4a, { roughness: 1 }), 0, 0.012, 0, false, true);
    trail.rotation.x = -Math.PI / 2;
    // clearing patch for durian orchard
    var clearing = F.mesh(group, new THREE.CircleGeometry(6.5, 24), F.mat(0x3a6b31, { roughness: 1 }), 0, 0.016, 2, false, true);
    clearing.rotation.x = -Math.PI / 2;

    var trunkMat = F.mat(0x52351d, { roughness: 0.95 });
    var leafMats = [
      F.mat(0x1f5230, { roughness: 0.95, flatShading: true }),
      F.mat(0x2a6538, { roughness: 0.95, flatShading: true }),
      F.mat(0x18472a, { roughness: 0.95, flatShading: true })
    ];
    var durianMat = F.mat(0x6f7d2e, { roughness: 0.95, flatShading: true });
    refs.trees = [];
    var treeDefs = [
      [-4.6, -7.5, 1.7, 0], [4.2, -8.5, 1.8, 1], [-6.0, -3.2, 1.5, 2], [5.4, -4.0, 1.6, 0],
      [-5.6, 1.8, 1.35, 1], [5.8, 0.6, 1.45, 2], [-4.8, 5.2, 1.4, 0], [5.0, 4.8, 1.5, 1],
      [-7.2, 8.4, 1.6, 2], [7.4, 8.0, 1.55, 0], [-8.5, -8.5, 1.7, 1], [8.8, -8.8, 1.7, 2],
      [-3.9, -13.0, 1.9, 0], [3.8, -13.4, 1.85, 1], [0, -17.0, 2.0, 2]
    ];
    for (var ti = 0; ti < treeDefs.length; ti++) {
      var td = treeDefs[ti];
      var tg = F.makeTree(group, td[0], td[1], td[2], leafMats[td[3]], trunkMat, td[1] > -5 && td[1] < 7 ? durianMat : null);
      tg.userData = { phase: ti * 0.7 };
      refs.trees.push(tg);
    }
    // bushes, ferns, rocks, flowers
    var bushMat = F.mat(0x1f4d2b, { roughness: 1, flatShading: true });
    var bushGeo = new THREE.IcosahedronGeometry(1, 1);
    var rnd = F.rng(4411);
    for (var b = 0; b < 26; b++) {
      var bx = (rnd() < 0.5 ? -1 : 1) * (2.4 + rnd() * 7);
      var bz = rnd() * 26 - 10;
      var bs = 0.45 + rnd() * 0.55;
      var bm = F.mesh(group, bushGeo, bushMat, bx, bs * 0.45, bz, true, true);
      bm.scale.set(bs * 1.3, bs * 0.75, bs);
    }
    var rockMat = F.mat(0x787f88, { roughness: 1, flatShading: true });
    var rockGeo = new THREE.DodecahedronGeometry(0.4, 0);
    for (var r = 0; r < 9; r++) {
      var rx = (rnd() < 0.5 ? -1 : 1) * (2.6 + rnd() * 4);
      var rz = rnd() * 20 - 8;
      var rs = 0.4 + rnd() * 0.5;
      var rm = F.mesh(group, rockGeo, rockMat, rx, rs * 0.35, rz, true, true);
      rm.scale.set(rs * 1.3, rs * 0.75, rs);
      rm.rotation.set(r * 0.4, r * 0.7, 0.2);
    }
    var flowerGeo = new THREE.SphereGeometry(0.06, 8, 6);
    var flowerMats = [F.mat(0xffd166), F.mat(0xff7aa2), F.mat(0xfff4e0), F.mat(0xc792ff)];
    for (var f = 0; f < 40; f++) {
      var fx = rnd() * 16 - 8, fz = rnd() * 22 - 9;
      if (Math.abs(fx) < 1.8) continue;
      F.mesh(group, flowerGeo, flowerMats[f % 4], fx, 0.08, fz, false, false);
    }
    // fireflies
    var ffPos = new Float32Array(40 * 3);
    for (var ffi = 0; ffi < 40; ffi++) {
      ffPos[ffi * 3] = rnd() * 12 - 6;
      ffPos[ffi * 3 + 1] = 0.8 + rnd() * 3.2;
      ffPos[ffi * 3 + 2] = rnd() * 10 - 6;
    }
    var ffGeo = new THREE.BufferGeometry();
    ffGeo.setAttribute("position", new THREE.BufferAttribute(ffPos, 3));
    refs.ffMat = new THREE.PointsMaterial({ color: F.C(0xd6ff9a), size: 0.1, transparent: true, opacity: 0.8, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    refs.fireflies = new THREE.Points(ffGeo, refs.ffMat);
    group.add(refs.fireflies);

    // flying durians
    refs.flyDurians = [];
    for (var fd = 0; fd < 3; fd++) {
      var dur = F.makeDurian(1.05);
      dur.visible = false;
      group.add(dur);
      refs.flyDurians.push(dur);
    }
    // monkey banana/held props built with monkey in main

    // bridge group (hidden by default)
    var bridge = new THREE.Group();
    group.add(bridge);
    // river
    var riverMat = new THREE.MeshStandardMaterial({ color: F.C(0x2f7fae), emissive: F.C(0x0f3550), emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.1 });
    var river = F.mesh(bridge, new THREE.PlaneGeometry(40, 5.2, 1, 1), riverMat, -8, 0.05, 0, false, true);
    river.rotation.x = -Math.PI / 2;
    // banks
    var bankMat = F.mat(0x3a2c22, { roughness: 1, flatShading: true });
    F.mesh(bridge, new THREE.BoxGeometry(40, 0.55, 0.5), bankMat, -8, 0.12, -2.85, false, true);
    F.mesh(bridge, new THREE.BoxGeometry(40, 0.55, 0.5), bankMat, -8, 0.12, 2.85, false, true);
    // planks bridge spanning z from -3.2 to 3.2 at x=-8
    var plankMat = F.mat(0x8e5c33, { roughness: 0.88 });
    for (var pk = 0; pk < 12; pk++) {
      var pz = -3.15 + pk * 0.57;
      var plank = F.mesh(bridge, new THREE.BoxGeometry(1.8, 0.1, 0.5), plankMat, -8, 0.34, pz, true, true);
      plank.rotation.y = (pk % 3 - 1) * 0.035;
    }
    // support beams
    F.mesh(bridge, new THREE.BoxGeometry(0.14, 0.2, 7.0), F.mat(0x5e3a1e), -8.72, 0.24, 0, true, true);
    F.mesh(bridge, new THREE.BoxGeometry(0.14, 0.2, 7.0), F.mat(0x5e3a1e), -7.28, 0.24, 0, true, true);
    // posts and ropes
    var postMat = F.mat(0x6b4226, { roughness: 0.9 });
    var postPosB = [[-8.8, -3.25], [-7.2, -3.25], [-8.8, 3.25], [-7.2, 3.25]];
    for (var pb = 0; pb < postPosB.length; pb++) F.mesh(bridge, new THREE.CylinderGeometry(0.075, 0.09, 1.25, 8), postMat, postPosB[pb][0], 0.95, postPosB[pb][1]);
    var ropeMat = F.mat(0xc9a26b, { roughness: 0.95 });
    for (var side = 0; side < 2; side++) {
      var rx2 = side === 0 ? -8.8 : -7.2;
      var rope = F.mesh(bridge, new THREE.CylinderGeometry(0.03, 0.03, 6.5, 6), ropeMat, rx2, 1.35, 0, false, false);
      rope.rotation.x = Math.PI / 2;
      var rope2 = F.mesh(bridge, new THREE.CylinderGeometry(0.025, 0.025, 6.5, 6), ropeMat, rx2, 0.95, 0, false, false);
      rope2.rotation.x = Math.PI / 2;
    }
    bridge.visible = false;
    refs.bridge = bridge;

    // portal/exit arch at far end (s09 goal) hidden by default
    var arch = new THREE.Group();
    var archMat = new THREE.MeshStandardMaterial({ color: F.C(0x8ff4ff), emissive: F.C(0x27c8f5), emissiveIntensity: 1.4, roughness: 0.3 });
    var archT = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.16, 10, 30, Math.PI), archMat);
    archT.position.set(0, 0.2, 0);
    arch.add(archT);
    F.mesh(arch, new THREE.CylinderGeometry(0.14, 0.16, 1.6, 8), F.mat(0x4a5566, { metalness: 0.5, roughness: 0.4 }), -1.6, 0.8, 0);
    F.mesh(arch, new THREE.CylinderGeometry(0.14, 0.16, 1.6, 8), F.mat(0x4a5566, { metalness: 0.5, roughness: 0.4 }), 1.6, 0.8, 0);
    arch.position.set(0, 0.6, -6.8);
    arch.visible = false;
    group.add(arch);
    refs.arch = arch;
    refs.trail = trail;
    return refs;
  };

  // =====================================================================
  // CAVE
  // =====================================================================
  F.buildCave = function () {
    var group = new THREE.Group();
    var refs = { group: group };
    var floor = F.mesh(group, new THREE.PlaneGeometry(48, 48, 1, 1), F.mat(0x323850, { roughness: 1, flatShading: true }), 0, 0, 0, false, true);
    floor.rotation.x = -Math.PI / 2;
    // central platform
    F.mesh(group, new THREE.CylinderGeometry(4.6, 5.0, 0.2, 24), F.mat(0x474d66, { roughness: 0.95 }), 0, 0.1, 0, false, true);
    F.mesh(group, new THREE.CylinderGeometry(0.55, 0.8, 0.9, 12), F.mat(0x5a6078, { roughness: 0.9 }), 0, 0.45, 0);

    var rockMat = F.mat(0x242a3d, { roughness: 1, flatShading: true });
    var rockMat2 = F.mat(0x30374f, { roughness: 1, flatShading: true });
    var rnd = F.rng(9871);
    // surrounding rock walls
    for (var w = 0; w < 18; w++) {
      var wa = w * Math.PI * 2 / 18 + 0.1;
      var wr = 15 + rnd() * 4;
      var wx = Math.cos(wa) * wr, wz = Math.sin(wa) * wr;
      var wh = 5 + rnd() * 5;
      var wall = F.mesh(group, new THREE.DodecahedronGeometry(1, 0), w % 2 ? rockMat : rockMat2, wx, wh * 0.42, wz, false, false);
      wall.scale.set(3.2 + rnd() * 1.6, wh * 0.7, 2.6 + rnd() * 1.2);
      wall.rotation.set(rnd() * 3, wa, rnd() * 3);
    }
    // ceiling rocks
    for (var c = 0; c < 10; c++) {
      var ca = c * Math.PI * 2 / 10;
      var cr = 6 + rnd() * 6;
      var ceil = F.mesh(group, new THREE.DodecahedronGeometry(1, 0), rockMat, Math.cos(ca) * cr, 8.6 + rnd() * 1.6, Math.sin(ca) * cr - 1, false, false);
      ceil.scale.set(3.0 + rnd() * 1.5, 1.8, 2.6);
      ceil.rotation.y = rnd() * 3;
    }
    // stalagmites + stalactites
    var stalGeo = new THREE.ConeGeometry(0.6, 2.4, 7);
    for (var s = 0; s < 16; s++) {
      var sa = rnd() * Math.PI * 2;
      var sr = 5.6 + rnd() * 7;
      var sc = 0.6 + rnd() * 1.1;
      var sg = F.mesh(group, stalGeo, rockMat2, Math.cos(sa) * sr, 0.8 * sc, Math.sin(sa) * sr, true, true);
      sg.scale.set(sc * 0.8, sc, sc * 0.8);
      if (s % 3 === 0) {
        var st = F.mesh(group, stalGeo, rockMat2, Math.cos(sa + 0.4) * (sr + 1), 7.2, Math.sin(sa + 0.4) * (sr + 1), false, false);
        st.rotation.x = Math.PI;
        st.scale.set(sc * 0.7, sc * 0.85, sc * 0.7);
      }
    }

    // crystals
    refs.crystalMats = [];
    function crystalMat(hex) {
      var m = new THREE.MeshStandardMaterial({ color: F.C(hex), emissive: F.C(hex), emissiveIntensity: 1.25, roughness: 0.22, metalness: 0.1, flatShading: true });
      refs.crystalMats.push(m);
      return m;
    }
    var cyanM = crystalMat(0x5fe9ff);
    var purpleM = crystalMat(0xb579ff);
    var magentaM = crystalMat(0xff6fd0);
    var octaGeo = new THREE.OctahedronGeometry(0.3, 0);
    function cluster(cx, cy, cz, matC, count, sc, seed) {
      var cg = new THREE.Group();
      cg.position.set(cx, cy, cz);
      var cr2 = F.rng(seed);
      for (var k = 0; k < count; k++) {
        var crs = new THREE.Mesh(octaGeo, matC);
        var a = cr2() * Math.PI * 2;
        var rr = cr2() * 0.55;
        crs.position.set(Math.cos(a) * rr, 0.3 + cr2() * 0.5, Math.sin(a) * rr);
        var h = (0.8 + cr2() * 1.5) * sc;
        crs.scale.set(0.55 * sc + cr2() * 0.4, h, 0.55 * sc + cr2() * 0.4);
        crs.rotation.set((cr2() - 0.5) * 0.7, a, (cr2() - 0.5) * 0.7);
        crs.castShadow = false;
        cg.add(crs);
      }
      group.add(cg);
      return cg;
    }
    cluster(-4.6, 0, -3.0, cyanM, 6, 1.35, 11);
    cluster(4.4, 0, -2.4, purpleM, 6, 1.3, 22);
    cluster(-3.8, 0, 2.9, magentaM, 5, 1.1, 33);
    cluster(4.7, 0, 2.2, cyanM, 5, 1.05, 44);
    cluster(0.4, 0, -6.2, purpleM, 8, 1.8, 55);
    cluster(-7.2, 0, 0.2, cyanM, 6, 1.6, 66);
    cluster(7.3, 0, -0.2, magentaM, 6, 1.5, 77);

    // pedestal crystal
    var ped = new THREE.Group();
    ped.position.set(0, 1.55, 0);
    group.add(ped);
    var pedCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), cyanM);
    pedCrystal.scale.set(0.8, 1.55, 0.8);
    pedCrystal.castShadow = true;
    ped.add(pedCrystal);
    var pedRing = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.03, 8, 28), cyanM);
    pedRing.rotation.x = Math.PI / 2;
    ped.add(pedRing);
    refs.ped = ped;
    refs.pedCrystal = pedCrystal;
    refs.pedRing = pedRing;
    // beam under crystal
    var beamMat = new THREE.MeshBasicMaterial({ color: F.C(0x7fe9ff), transparent: true, opacity: 0.22, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
    var beam = F.mesh(group, new THREE.CylinderGeometry(0.1, 0.42, 1.1, 12, 1, true), beamMat, 0, 0.95, 0, false, false);
    refs.beam = beam;

    var pedLight = new THREE.PointLight(F.C(0x5fe9ff), 1.25, 14, 2);
    pedLight.position.set(0, 2.3, 1.2);
    group.add(pedLight);
    refs.pedLight = pedLight;
    var purpleLight = new THREE.PointLight(F.C(0xb579ff), 0.8, 12, 2);
    purpleLight.position.set(-4.2, 2.2, -2.2);
    group.add(purpleLight);
    refs.purpleLight = purpleLight;
    return refs;
  };

  // =====================================================================
  // CHARACTERS
  // =====================================================================
  F.makeKid = function (o) {
    var g = new THREE.Group();
    var skinM = F.mat(o.skin || 0xe8b48c, { roughness: 0.72 });
    var shirtM = F.mat(o.shirt, { roughness: 0.85 });
    var pantsM = F.mat(o.pants || 0x39445c, { roughness: 0.9 });
    var hairM = F.mat(o.hair || 0x241a14, { roughness: 0.92 });
    var shoeM = F.mat(0x2c211a, { roughness: 0.9 });
    var darkM = F.mat(0x1c1512, { roughness: 0.5 });

    function makeLeg(side) {
      var leg = new THREE.Group();
      leg.position.set(0.115 * side, 0.48, 0);
      F.mesh(leg, new THREE.CylinderGeometry(0.085, 0.075, 0.44, 10), pantsM, 0, -0.22, 0);
      F.mesh(leg, new THREE.BoxGeometry(0.16, 0.1, 0.26), shoeM, 0, -0.43, 0.055);
      g.add(leg);
      return leg;
    }
    var legL = makeLeg(-1), legR = makeLeg(1);

    var torso = F.mesh(g, new THREE.CylinderGeometry(0.2, 0.25, 0.54, 18), shirtM, 0, 0.77, 0);
    torso.scale.z = 0.84;
    if (o.girl) {
      var skirt = F.mesh(g, new THREE.CylinderGeometry(0.23, 0.3, 0.34, 18), shirtM, 0, 0.46, 0);
      skirt.scale.z = 0.86;
    }
    if (o.old) {
      var vest = F.mesh(g, new THREE.CylinderGeometry(0.215, 0.255, 0.5, 18, 1, true), F.mat(0x7a4a2a, { roughness: 0.88 }), 0, 0.77, 0.0);
      vest.scale.z = 0.88;
      vest.scale.x = 1.04;
    }
    function makeArm(side) {
      var arm = new THREE.Group();
      arm.position.set(0.245 * side, 0.98, 0);
      F.mesh(arm, new THREE.CylinderGeometry(0.062, 0.056, 0.4, 10), shirtM, 0, -0.18, 0);
      var hand = F.mesh(arm, new THREE.SphereGeometry(0.07, 10, 8), skinM, 0, -0.41, 0);
      g.add(arm);
      return arm;
    }
    var armL = makeArm(-1), armR = makeArm(1);

    F.mesh(g, new THREE.CylinderGeometry(0.07, 0.08, 0.1, 8), skinM, 0, 1.06, 0);
    var head = new THREE.Group();
    head.position.set(0, 1.28, 0);
    g.add(head);

    var eyeZ = 0.228, eyeY = 0.02, mouthZ = 0.228;
    if (o.girl) {
      var hijabM = F.mat(o.hijab || 0xb53d74, { roughness: 0.85 });
      var hj = F.mesh(head, new THREE.SphereGeometry(0.285, 22, 16), hijabM, 0, 0.01, -0.03);
      hj.scale.set(1.0, 1.05, 1.0);
      var drape = F.mesh(head, new THREE.SphereGeometry(0.3, 18, 12), hijabM, 0, -0.2, -0.02);
      drape.scale.set(1.06, 0.56, 0.86);
      var face = F.mesh(head, new THREE.SphereGeometry(0.185, 20, 14), skinM, 0, -0.02, 0.16);
      face.scale.set(0.86, 0.95, 0.72);
      eyeZ = 0.292; eyeY = 0.015; mouthZ = 0.288;
    } else if (o.old) {
      F.mesh(head, new THREE.SphereGeometry(0.245, 22, 16), skinM, 0, 0, 0).scale.z = 0.96;
      var cap = F.mesh(head, new THREE.SphereGeometry(0.262, 20, 14), hairM, 0, 0.06, -0.035);
      cap.scale.set(1.02, 0.72, 1.02);
      // grey sideburns
      F.mesh(head, new THREE.SphereGeometry(0.09, 10, 8), hairM, -0.19, 0.03, 0.05, false, false).scale.set(0.6, 1.2, 0.9);
      F.mesh(head, new THREE.SphereGeometry(0.09, 10, 8), hairM, 0.19, 0.03, 0.05, false, false).scale.set(0.6, 1.2, 0.9);
      // mustache
      F.mesh(head, new THREE.SphereGeometry(0.075, 10, 8), F.mat(0xf2f2f2, { roughness: 0.9 }), -0.06, -0.075, 0.222, false, false).scale.set(1.1, 0.42, 0.45);
      F.mesh(head, new THREE.SphereGeometry(0.075, 10, 8), F.mat(0xf2f2f2, { roughness: 0.9 }), 0.06, -0.075, 0.222, false, false).scale.set(1.1, 0.42, 0.45);
      // kopiah
      F.mesh(head, new THREE.CylinderGeometry(0.2, 0.215, 0.15, 16), F.mat(0x161616, { roughness: 0.85 }), 0, 0.235, 0);
      F.mesh(head, new THREE.CylinderGeometry(0.2, 0.2, 0.02, 16), F.mat(0x2e2e2e, { roughness: 0.8 }), 0, 0.315, 0);
    } else {
      F.mesh(head, new THREE.SphereGeometry(0.245, 22, 16), skinM, 0, 0, 0).scale.z = 0.96;
      var hairCap = F.mesh(head, new THREE.SphereGeometry(0.262, 20, 14), hairM, 0, 0.075, -0.03);
      hairCap.scale.set(1.02, 0.8, 1.02);
      var fringe = [[-0.1, 0.125, 0.17, 0.1], [0.01, 0.155, 0.19, 0.115], [0.12, 0.12, 0.165, 0.095]];
      for (var fr = 0; fr < fringe.length; fr++) {
        var fm = F.mesh(head, new THREE.SphereGeometry(fringe[fr][3], 10, 8), hairM, fringe[fr][0], fringe[fr][1], fringe[fr][2], false, false);
        fm.scale.z = 0.7;
      }
    }

    F.mesh(head, new THREE.SphereGeometry(0.031, 10, 8), darkM, -0.078, eyeY, eyeZ, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.031, 10, 8), darkM, 0.078, eyeY, eyeZ, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.011, 8, 6), F.mat(0xffffff, { roughness: 0.3 }), -0.068, eyeY + 0.014, eyeZ + 0.026, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.011, 8, 6), F.mat(0xffffff, { roughness: 0.3 }), 0.088, eyeY + 0.014, eyeZ + 0.026, false, false);
    var mouth = F.mesh(head, new THREE.SphereGeometry(0.05, 12, 8), F.mat(0x8a3f3f, { roughness: 0.7 }), 0, -0.085, mouthZ - 0.006, false, false);
    mouth.scale.set(1.15, 0.34, 0.4);

    if (o.glasses) {
      var frameM = F.mat(0x191919, { metalness: 0.4, roughness: 0.4 });
      var lensGeo = new THREE.TorusGeometry(0.078, 0.013, 8, 20);
      F.mesh(head, lensGeo, frameM, -0.088, 0.02, 0.25, false, false);
      F.mesh(head, lensGeo, frameM, 0.088, 0.02, 0.25, false, false);
      F.mesh(head, new THREE.BoxGeometry(0.07, 0.016, 0.016), frameM, 0, 0.025, 0.25, false, false);
      F.mesh(head, new THREE.BoxGeometry(0.016, 0.016, 0.2), frameM, -0.17, 0.025, 0.17, false, false);
      F.mesh(head, new THREE.BoxGeometry(0.016, 0.016, 0.2), frameM, 0.17, 0.025, 0.17, false, false);
    }

    if (o.scale) g.scale.setScalar(o.scale);
    g.userData = { legL: legL, legR: legR, armL: armL, armR: armR, head: head, torso: torso, mouth: mouth, mouthBaseY: mouth.scale.y };
    return g;
  };

  F.makeKiko = function () {
    var kiko = new THREE.Group();
    var kikoBody = new THREE.Group();
    kiko.add(kikoBody);
    var kikoWhite = new THREE.MeshStandardMaterial({ color: F.C(0xe9eff6), metalness: 0.5, roughness: 0.28 });
    var kikoDark = new THREE.MeshStandardMaterial({ color: F.C(0x1f2b3a), metalness: 0.55, roughness: 0.32 });
    var kikoOrange = F.mat(0xff9f43, { roughness: 0.45, metalness: 0.1 });
    var kikoGlow = new THREE.MeshStandardMaterial({ color: F.C(0x7fe9ff), emissive: F.C(0x22c4f5), emissiveIntensity: 1.5, roughness: 0.3 });

    var kb = F.mesh(kikoBody, new THREE.SphereGeometry(0.44, 24, 18), kikoWhite, 0, 0.95, 0);
    kb.scale.set(1.0, 1.12, 0.86);
    F.mesh(kikoBody, new THREE.TorusGeometry(0.16, 0.04, 10, 22), kikoDark, 0, 0.94, 0.365, false, false);
    var core = F.mesh(kikoBody, new THREE.SphereGeometry(0.1, 14, 10), kikoGlow, 0, 0.94, 0.37, false, false);
    core.scale.z = 0.4;
    F.mesh(kikoBody, new THREE.SphereGeometry(0.1, 10, 8), kikoOrange, -0.39, 0.95, 0.08, false, false).scale.set(0.55, 1.3, 1.0);
    F.mesh(kikoBody, new THREE.SphereGeometry(0.1, 10, 8), kikoOrange, 0.39, 0.95, 0.08, false, false).scale.set(0.55, 1.3, 1.0);
    F.mesh(kikoBody, new THREE.CylinderGeometry(0.15, 0.19, 0.16, 12), kikoDark, 0, 1.42, 0, false, false);
    var kh = F.mesh(kikoBody, new THREE.SphereGeometry(0.31, 24, 18), kikoWhite, 0, 1.66, 0);
    kh.scale.set(1.1, 0.88, 0.96);
    var visor = F.mesh(kikoBody, new THREE.SphereGeometry(0.24, 20, 12), kikoDark, 0, 1.67, 0.13, false, false);
    visor.scale.set(1.16, 0.56, 0.72);
    var eyeL = F.mesh(kikoBody, new THREE.SphereGeometry(0.055, 12, 8), kikoGlow, -0.105, 1.675, 0.295, false, false);
    eyeL.scale.set(1.25, 0.95, 0.55);
    var eyeR = F.mesh(kikoBody, new THREE.SphereGeometry(0.055, 12, 8), kikoGlow, 0.105, 1.675, 0.295, false, false);
    eyeR.scale.set(1.25, 0.95, 0.55);
    var earGeo = new THREE.CylinderGeometry(0.115, 0.115, 0.09, 14);
    var earL = F.mesh(kikoBody, earGeo, kikoDark, -0.36, 1.66, 0, false, false); earL.rotation.z = Math.PI / 2;
    var earR = F.mesh(kikoBody, earGeo, kikoDark, 0.36, 1.66, 0, false, false); earR.rotation.z = Math.PI / 2;
    F.mesh(kikoBody, new THREE.SphereGeometry(0.055, 10, 8), kikoOrange, -0.415, 1.66, 0, false, false);
    F.mesh(kikoBody, new THREE.SphereGeometry(0.055, 10, 8), kikoOrange, 0.415, 1.66, 0, false, false);
    F.mesh(kikoBody, new THREE.CylinderGeometry(0.018, 0.026, 0.26, 8), kikoDark, 0, 2.0, 0, false, false);
    var antennaBall = F.mesh(kikoBody, new THREE.SphereGeometry(0.06, 12, 8), kikoGlow, 0, 2.15, 0, false, false);
    var kArmGeo = new THREE.CylinderGeometry(0.07, 0.075, 0.34, 10);
    var kArmL = F.mesh(kikoBody, kArmGeo, kikoWhite, -0.5, 0.86, 0.02); kArmL.rotation.z = -0.55;
    var kArmR = F.mesh(kikoBody, kArmGeo, kikoWhite, 0.5, 0.86, 0.02); kArmR.rotation.z = 0.55;
    F.mesh(kikoBody, new THREE.SphereGeometry(0.085, 10, 8), kikoOrange, -0.585, 0.72, 0.02, false, false);
    F.mesh(kikoBody, new THREE.SphereGeometry(0.085, 10, 8), kikoOrange, 0.585, 0.72, 0.02, false, false);
    var thr = F.mesh(kikoBody, new THREE.ConeGeometry(0.21, 0.28, 14), kikoDark, 0, 0.2, 0, false, false);
    thr.rotation.x = Math.PI;
    var thrust = F.mesh(kikoBody, new THREE.SphereGeometry(0.14, 12, 8), kikoGlow, 0, 0.065, 0, false, false);
    thrust.scale.set(1, 0.55, 1);
    var ringGroup = new THREE.Group();
    ringGroup.position.set(0, 0.3, 0);
    kikoBody.add(ringGroup);
    var ring = F.mesh(ringGroup, new THREE.TorusGeometry(0.4, 0.075, 10, 24), kikoDark, 0, 0, 0, true, false);
    ring.rotation.x = Math.PI / 2;
    var ringGlow = F.mesh(ringGroup, new THREE.TorusGeometry(0.4, 0.022, 8, 24), kikoGlow, 0, -0.055, 0, false, false);
    ringGlow.rotation.x = Math.PI / 2;
    for (var rk = 0; rk < 3; rk++) {
      var ra = rk * Math.PI * 2 / 3;
      F.mesh(ringGroup, new THREE.SphereGeometry(0.07, 10, 8), kikoOrange, Math.cos(ra) * 0.4, 0, Math.sin(ra) * 0.4, false, false);
    }
    var kikoLight = new THREE.PointLight(F.C(0x6fe8ff), 0.8, 6, 2);
    kikoLight.position.set(0, 1.0, 0.35);
    kikoBody.add(kikoLight);

    kiko.userData = {
      body: kikoBody, ringGroup: ringGroup, antennaBall: antennaBall, thrust: thrust,
      glowMat: kikoGlow, light: kikoLight, kArmL: kArmL, kArmR: kArmR, eyeL: eyeL, eyeR: eyeR
    };
    return kiko;
  };

  F.makeGuardian = function () {
    var g = new THREE.Group();
    var stone = F.mat(0x6b7288, { roughness: 0.95, metalness: 0.1, flatShading: true });
    var stoneDark = F.mat(0x3d4358, { roughness: 0.9, flatShading: true });
    var glowMat = new THREE.MeshStandardMaterial({ color: F.C(0xffb347), emissive: F.C(0xff7a1a), emissiveIntensity: 1.8, roughness: 0.3 });
    var coreMat = new THREE.MeshStandardMaterial({ color: F.C(0x7fe9ff), emissive: F.C(0x22c4f5), emissiveIntensity: 1.4, roughness: 0.3 });
    F.mesh(g, new THREE.BoxGeometry(0.62, 0.34, 0.86), stoneDark, -0.5, 0.17, 0.05);
    F.mesh(g, new THREE.BoxGeometry(0.62, 0.34, 0.86), stoneDark, 0.5, 0.17, 0.05);
    F.mesh(g, new THREE.BoxGeometry(0.46, 0.95, 0.52), stone, -0.5, 0.82, 0);
    F.mesh(g, new THREE.BoxGeometry(0.46, 0.95, 0.52), stone, 0.5, 0.82, 0);
    F.mesh(g, new THREE.BoxGeometry(1.55, 1.2, 0.9), stone, 0, 1.9, 0);
    F.mesh(g, new THREE.BoxGeometry(1.2, 0.3, 0.96), stoneDark, 0, 1.25, 0);
    F.mesh(g, new THREE.SphereGeometry(0.4, 12, 8), stone, -0.92, 2.25, 0);
    F.mesh(g, new THREE.SphereGeometry(0.4, 12, 8), stone, 0.92, 2.25, 0);
    var chest = F.mesh(g, new THREE.SphereGeometry(0.17, 12, 8), coreMat, 0, 1.95, 0.46, false, false);
    chest.scale.z = 0.5;
    F.mesh(g, new THREE.TorusGeometry(0.2, 0.045, 8, 18), stoneDark, 0, 1.95, 0.47, false, false);
    function arm(side) {
      var a = new THREE.Group();
      a.position.set(0.98 * side, 2.2, 0);
      F.mesh(a, new THREE.BoxGeometry(0.42, 1.05, 0.46), stone, 0, -0.52, 0);
      F.mesh(a, new THREE.SphereGeometry(0.29, 12, 8), stoneDark, 0, -1.12, 0);
      F.mesh(a, new THREE.BoxGeometry(0.46, 0.16, 0.5), stoneDark, 0, -0.42, 0);
      g.add(a);
      return a;
    }
    var armL = arm(-1), armR = arm(1);
    var head = new THREE.Group();
    head.position.set(0, 2.68, 0.05);
    g.add(head);
    F.mesh(head, new THREE.BoxGeometry(0.88, 0.56, 0.7), stone, 0, 0.12, 0);
    F.mesh(head, new THREE.BoxGeometry(0.72, 0.2, 0.12), stoneDark, 0, 0.14, 0.36, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.075, 10, 8), glowMat, -0.2, 0.14, 0.42, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.075, 10, 8), glowMat, 0.2, 0.14, 0.42, false, false);
    F.mesh(head, new THREE.BoxGeometry(0.3, 0.12, 0.3), stoneDark, 0, 0.46, 0);
    F.mesh(head, new THREE.CylinderGeometry(0.05, 0.05, 0.5, 6), stoneDark, -0.3, 0.56, 0);
    F.mesh(head, new THREE.SphereGeometry(0.07, 8, 6), glowMat, -0.3, 0.82, 0, false, false);
    g.userData = { armL: armL, armR: armR, head: head, glowMat: glowMat, coreMat: coreMat };
    return g;
  };

  F.makeMonkey = function () {
    var g = new THREE.Group();
    var fur = F.mat(0x7a4f2e, { roughness: 0.95 });
    var furLight = F.mat(0xc89a6b, { roughness: 0.95 });
    var dark = F.mat(0x1c1512, { roughness: 0.5 });
    var body = F.mesh(g, new THREE.SphereGeometry(0.28, 14, 10), fur, 0, 0.45, 0);
    body.scale.set(1.0, 1.1, 0.9);
    F.mesh(g, new THREE.SphereGeometry(0.2, 12, 8), furLight, 0, 0.43, 0.14).scale.set(0.85, 0.95, 0.55);
    var head = new THREE.Group();
    head.position.set(0, 0.84, 0.04);
    g.add(head);
    F.mesh(head, new THREE.SphereGeometry(0.22, 14, 10), fur, 0, 0, 0);
    F.mesh(head, new THREE.SphereGeometry(0.155, 12, 8), furLight, 0, -0.04, 0.13).scale.set(1.0, 0.9, 0.6);
    F.mesh(head, new THREE.SphereGeometry(0.085, 10, 8), fur, -0.22, 0.04, 0, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.085, 10, 8), fur, 0.22, 0.04, 0, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.032, 8, 6), dark, -0.07, 0.03, 0.2, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.032, 8, 6), dark, 0.07, 0.03, 0.2, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.026, 8, 6), dark, 0, -0.06, 0.23, false, false);
    function limb(side) {
      var a = new THREE.Group();
      a.position.set(0.28 * side, 0.56, 0.02);
      F.mesh(a, new THREE.CylinderGeometry(0.05, 0.045, 0.34, 8), fur, 0, -0.17, 0);
      F.mesh(a, new THREE.SphereGeometry(0.06, 8, 6), furLight, 0, -0.35, 0);
      g.add(a);
      return a;
    }
    var armL = limb(-1), armR = limb(1);
    F.mesh(g, new THREE.CylinderGeometry(0.06, 0.05, 0.24, 8), fur, -0.15, 0.14, 0);
    F.mesh(g, new THREE.CylinderGeometry(0.06, 0.05, 0.24, 8), fur, 0.15, 0.14, 0);
    var tail = new THREE.Group();
    tail.position.set(0, 0.36, -0.24);
    g.add(tail);
    for (var t = 0; t < 4; t++) {
      F.mesh(tail, new THREE.SphereGeometry(0.06 - t * 0.008, 8, 6), fur, Math.sin(t * 0.7) * 0.16, t * 0.16, -t * 0.12, false, false);
    }
    // banana
    var banana = new THREE.Group();
    var bMat = F.mat(0xffd23f, { roughness: 0.55 });
    var b1 = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.035, 6, 12, Math.PI * 1.1), bMat);
    b1.rotation.z = 0.5;
    banana.add(b1);
    banana.position.set(0, -0.4, 0.06);
    armR.add(banana);
    banana.visible = false;
    g.userData = { head: head, armL: armL, armR: armR, tail: tail, banana: banana, body: body };
    return g;
  };
})();
