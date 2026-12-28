/* Pustaka asas 3D filem Sistem Perundangan Malaysia: utiliti, bahan, papan tanda, bendera & watak. */
(function () {
  "use strict";
  var W = window.LAW_WORLD = {};
  var F = W.F = {};

  F.C = function (hex) { return new THREE.Color(hex).convertSRGBToLinear(); };
  F.mat = function (color, opt) {
    var o = { color: F.C(color), roughness: 0.82, metalness: 0.0 };
    if (opt) {
      for (var k in opt) {
        if (!Object.prototype.hasOwnProperty.call(opt, k)) continue;
        if (k === "emissive" && typeof opt[k] === "number") o.emissive = F.C(opt[k]);
        else o[k] = opt[k];
      }
    }
    return new THREE.MeshStandardMaterial(o);
  };
  F.basic = function (color, opt) {
    var o = { color: F.C(color) };
    if (opt) for (var k in opt) o[k] = opt[k];
    return new THREE.MeshBasicMaterial(o);
  };
  F.mesh = function (parent, geo, material, x, y, z, cast, receive) {
    var m = new THREE.Mesh(geo, material);
    m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = cast !== false;
    m.receiveShadow = receive !== false;
    parent.add(m);
    return m;
  };
  F.box = function (parent, w, h, d, color, x, y, z, opt) {
    return F.mesh(parent, new THREE.BoxGeometry(w, h, d), F.mat(color, opt), x, y, z);
  };
  F.cyl = function (parent, rt, rb, h, color, x, y, z, seg, opt) {
    return F.mesh(parent, new THREE.CylinderGeometry(rt, rb, h, seg || 16), F.mat(color, opt), x, y, z);
  };
  F.sph = function (parent, r, color, x, y, z, sx, sy, sz, opt) {
    var m = F.mesh(parent, new THREE.SphereGeometry(r, 18, 12), F.mat(color, opt), x, y, z);
    m.scale.set(sx || 1, sy || 1, sz || 1);
    return m;
  };
  F.plane = function (parent, w, d, color, x, y, z, opt) {
    var m = F.mesh(parent, new THREE.PlaneGeometry(w, d), F.mat(color, opt), x || 0, y || 0, z || 0, false, true);
    m.rotation.x = -Math.PI / 2;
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
    if (a === b) return x >= b ? 1 : 0;
    var u = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return u * u * (3 - 2 * u);
  };
  F.lerp = function (a, b, u) { return a + (b - a) * u; };
  F.hermite = function (ts, vs, t) {
    var n = ts.length, i = 0;
    if (t <= ts[0]) return vs[0].slice();
    if (t >= ts[n - 1]) return vs[n - 1].slice();
    while (i < n - 2 && t > ts[i + 1]) i++;
    var t0 = ts[i], t1 = ts[i + 1], dt = t1 - t0;
    if (dt <= 0) return vs[i + 1].slice();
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
      var m0 = (p1[k] - prev[k]) / Math.max(0.001, (t1 - tp));
      var m1 = (next[k] - p0[k]) / Math.max(0.001, (tn - t0));
      out.push(h00 * p0[k] + h10 * dt * m0 + h01 * p1[k] + h11 * dt * m1);
    }
    return out;
  };

  // ---------- langit & papan tanda ----------
  F.makeSky = function (stops) {
    var c = document.createElement("canvas");
    c.width = 32; c.height = 512;
    var g = c.getContext("2d");
    var gr = g.createLinearGradient(0, 0, 0, 512);
    for (var i = 0; i < stops.length; i++) gr.addColorStop(stops[i][0], stops[i][1]);
    g.fillStyle = gr;
    g.fillRect(0, 0, 32, 512);
    var tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  };

  F.labelTexture = function (title, sub, bg, fg, accent) {
    var c = document.createElement("canvas");
    c.width = 1024; c.height = 256;
    var g = c.getContext("2d");
    g.fillStyle = bg || "#102033";
    g.fillRect(0, 0, 1024, 256);
    g.strokeStyle = accent || "#d9b45c";
    g.lineWidth = 10;
    g.strokeRect(12, 12, 1000, 232);
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.fillStyle = fg || "#fff4d8";
    var fs = 88;
    g.font = "bold " + fs + "px sans-serif";
    while (g.measureText(title).width > 930 && fs > 40) {
      fs -= 4;
      g.font = "bold " + fs + "px sans-serif";
    }
    if (sub) {
      g.fillText(title, 512, 102);
      g.fillStyle = accent || "#f2c86b";
      var ss = 46;
      g.font = "bold " + ss + "px sans-serif";
      while (g.measureText(sub).width > 900 && ss > 24) {
        ss -= 2;
        g.font = "bold " + ss + "px sans-serif";
      }
      g.fillText(sub, 512, 194);
    } else {
      g.fillText(title, 512, 132);
    }
    var tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.anisotropy = 4;
    return tex;
  };

  F.sign = function (parent, title, sub, w, h, x, y, z, ry, bg, fg, accent) {
    var tex = F.labelTexture(title, sub, bg, fg, accent);
    var mat = new THREE.MeshBasicMaterial({ map: tex });
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    if (ry) m.rotation.y = ry;
    parent.add(m);
    return m;
  };

  F.makeFlagTexture = function (kind) {
    var c = document.createElement("canvas");
    c.width = 600; c.height = 300;
    var g = c.getContext("2d");
    if (kind === "malaysia") {
      for (var i = 0; i < 14; i++) {
        g.fillStyle = (i % 2 === 0) ? "#cc1f2d" : "#ffffff";
        g.fillRect(0, i * 300 / 14, 600, 300 / 14 + 1);
      }
      g.fillStyle = "#1b2f6b";
      g.fillRect(0, 0, 320, 160);
      g.fillStyle = "#ffd23f";
      g.beginPath();
      g.arc(135, 80, 54, 0, Math.PI * 2);
      g.fill();
      g.fillStyle = "#1b2f6b";
      g.beginPath();
      g.arc(158, 80, 46, 0, Math.PI * 2);
      g.fill();
      // stylised 14-point star
      g.fillStyle = "#ffd23f";
      g.beginPath();
      var cx = 242, cy = 80, R = 48, r = 19, n = 14;
      for (var k = 0; k < n * 2; k++) {
        var a = -Math.PI / 2 + k * Math.PI / n;
        var rr = (k % 2 === 0) ? R : r;
        if (k === 0) g.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
        else g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
      }
      g.closePath();
      g.fill();
    } else if (kind === "state") {
      g.fillStyle = "#c8a032";
      g.fillRect(0, 0, 600, 300);
      g.fillStyle = "#1b2f6b";
      g.fillRect(0, 0, 250, 150);
      g.fillStyle = "#b3202a";
      g.fillRect(300, 0, 300, 300);
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(125, 75, 36, 0, Math.PI * 2);
      g.fill();
    } else {
      g.fillStyle = "#1f4d7a";
      g.fillRect(0, 0, 600, 300);
      g.fillStyle = "#d9b45c";
      g.fillRect(0, 120, 600, 60);
      g.fillStyle = "#ffffff";
      g.beginPath();
      g.arc(300, 150, 55, 0, Math.PI * 2);
      g.fill();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    return tex;
  };

  F.flag = function (parent, x, y, z, ry, kind, scale) {
    var g = new THREE.Group();
    var pole = F.mesh(g, new THREE.CylinderGeometry(0.035, 0.045, 2.6, 8), F.mat(0xb9a26b, { metalness: 0.5, roughness: 0.4 }), 0, 1.3, 0);
    pole.castShadow = true;
    var tex = F.makeFlagTexture(kind || "malaysia");
    var flag = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.64), new THREE.MeshBasicMaterial({ map: tex, side: THREE.DoubleSide }));
    flag.position.set(0.66, 2.24, 0);
    flag.rotation.y = 0.08;
    flag.userData.phase = x * 1.7 + z;
    g.add(flag);
    var tip = F.mesh(g, new THREE.SphereGeometry(0.075, 10, 8), F.mat(0xd9b45c, { metalness: 0.65, roughness: 0.3 }), 0, 2.64, 0, false, false);
    g.position.set(x, y || 0, z);
    g.rotation.y = ry || 0;
    if (scale) g.scale.setScalar(scale);
    parent.add(g);
    return flag;
  };

  F.tree = function (parent, x, z, s, variant, seed) {
    var g = new THREE.Group();
    g.position.set(x, 0, z);
    var rnd = F.rng(seed || 17);
    var trunkM = F.mat(0x5b3d25, { roughness: 0.95 });
    if (variant === "palm") {
      var prevY = 0, prevX = 0;
      for (var t = 0; t < 5; t++) {
        var seg = new THREE.Mesh(new THREE.CylinderGeometry(0.12 * s * (1 - t * 0.06), 0.15 * s, 0.58 * s, 8), trunkM);
        var px = Math.sin(t * 0.45) * 0.22 * s;
        seg.position.set(px, (t * 0.52 + 0.26) * s, 0);
        seg.rotation.z = Math.cos(t * 0.45) * 0.12;
        seg.castShadow = true;
        g.add(seg);
        prevY = (t * 0.52 + 0.52) * s; prevX = px;
      }
      for (var f = 0; f < 8; f++) {
        var fr = new THREE.Mesh(new THREE.ConeGeometry(0.16 * s, 1.75 * s, 5), F.mat(f % 2 ? 0x2c7a41 : 0x3a8a47, { roughness: 0.9, flatShading: true }));
        fr.position.set(prevX + Math.cos(f * Math.PI / 4) * 0.65 * s, prevY - 0.12 * s + Math.sin(f * 2.1) * 0.08 * s, Math.sin(f * Math.PI / 4) * 0.65 * s);
        fr.rotation.z = Math.cos(f * Math.PI / 4) * 1.15;
        fr.rotation.x = -Math.sin(f * Math.PI / 4) * 1.15;
        fr.scale.set(1, 1, 0.45);
        fr.castShadow = true;
        g.add(fr);
      }
      F.sph(g, 0.16 * s, 0x4a3218, prevX, prevY - 0.08 * s, 0, 1, 1, 1);
    } else {
      var height = (variant === "big" ? 3.3 : 2.3) * s;
      var trunk = F.mesh(g, new THREE.CylinderGeometry(0.14 * s, 0.24 * s, height, 9), trunkM, 0, height / 2, 0);
      trunk.rotation.z = (rnd() - 0.5) * 0.07;
      var leafCols = variant === "big" ? [0x1e5a3a, 0x2a6c45, 0x23613d] : [0x2f7a3c, 0x3d8c47, 0x286b34];
      for (var i = 0; i < 4; i++) {
        var r = (0.78 + rnd() * 0.35) * s * (variant === "big" ? 1.25 : 1);
        var p = F.mesh(g, new THREE.IcosahedronGeometry(r, 1), F.mat(leafCols[i % 3], { roughness: 0.95, flatShading: true }), (i === 0 ? 0 : (i === 1 ? 0.62 : (i === 2 ? -0.58 : 0.1)) * s), height + (i === 0 ? 0.25 : (i === 3 ? -0.25 : 0.05)) * s, (i === 3 ? 0.42 : (i === 1 ? 0.1 : (i === 2 ? -0.12 : 0))) * s);
        p.scale.set(1.15, 0.82, 1.0);
      }
    }
    parent.add(g);
    return g;
  };

  F.clouds = function (group, y, color, seed) {
    var rnd = F.rng(seed || 91);
    var arr = [];
    var mat = F.mat(color || 0xffffff, { roughness: 1, emissive: color || 0xffffff, emissiveIntensity: 0.12 });
    var geo = new THREE.SphereGeometry(1, 12, 8);
    for (var i = 0; i < 6; i++) {
      var cg = new THREE.Group();
      var x = -16 + i * 6.3 + rnd() * 2.5;
      var z = -25 - rnd() * 8;
      var s = 0.85 + rnd() * 0.6;
      var puffs = [[0, 0, 0, 2.2], [1.7, -0.2, 0, 1.55], [-1.9, -0.22, 0, 1.45], [0.6, 0.55, 0, 1.35]];
      for (var p = 0; p < puffs.length; p++) {
        var m = new THREE.Mesh(geo, mat);
        m.position.set(puffs[p][0], puffs[p][1], puffs[p][2]);
        m.scale.set(puffs[p][3] * 1.55, puffs[p][3] * 0.5, puffs[p][3] * 0.85);
        cg.add(m);
      }
      cg.position.set(x, y + rnd() * 2.2, z);
      cg.scale.setScalar(s);
      cg.userData = { baseX: x, speed: 0.15 + rnd() * 0.2, range: 5 };
      group.add(cg);
      arr.push(cg);
    }
    return arr;
  };

  F.hills = function (group, z, specs) {
    for (var i = 0; i < specs.length; i++) {
      var sp = specs[i];
      var m = F.mesh(group, new THREE.SphereGeometry(1, 20, 12), F.mat(sp[5], { roughness: 1, flatShading: true }), sp[0], sp[1], z + (sp[6] || 0), false, false);
      m.scale.set(sp[2], sp[3], sp[4] || 8);
    }
  };

  // =====================================================================
  // WATAK
  // =====================================================================
  var LOOK = {
    aina: { skin: 0xf0c29c, top: 0x233354, bottom: 0x1b2233, accent: 0xf3e6c8, style: "hijab", hijab: 0x6e1f35, scale: 0.97, shoes: 0x221a18 },
    mei: { skin: 0xf4d0ae, top: 0x1f8f88, bottom: 0x252a3d, accent: 0xf5f1e8, style: "ponytail", hair: 0x221816, scale: 0.96, shoes: 0x1a1615, skirt: true },
    arjun: { skin: 0xc98f62, top: 0xd89a2b, bottom: 0x2e3445, accent: 0x7a4a22, style: "short", hair: 0x15100c, glasses: true, scale: 1.02, shoes: 0x1c1714, notebook: true },
    hafiz: { skin: 0xd7a377, top: 0x2f6b4f, bottom: 0x2b3140, accent: 0xe8e2d0, style: "short", hair: 0x18110d, scale: 1.04, shoes: 0x1f1916 },
    prof: { skin: 0xd9a982, top: 0x8a4d2a, bottom: 0x454b5c, accent: 0xe7c27a, style: "old", hair: 0xd0d0d0, glasses: true, scale: 1.06, batik: true, shoes: 0x1f1712, book: true },
    judge: { skin: 0xd6a27e, top: 0x17191f, bottom: 0x17191f, accent: 0xffffff, style: "judge", hair: 0x4a4a4a, scale: 1.07, robe: true, shoes: 0x0d0d10, gavel: true },
    judge_syariah: { skin: 0xcf9a74, top: 0x16241e, bottom: 0x16241e, accent: 0xd9b45c, style: "qadi", hair: 0x3e3e3e, scale: 1.06, robe: true, shoes: 0x0d0d10, gavel: true },
    lawyer: { skin: 0xe3b48e, top: 0x1a1c24, bottom: 0x1a1c24, accent: 0xf4f1e8, style: "short", hair: 0x1b1310, scale: 1.02, gown: true, shoes: 0x111111, folder: true },
    mp: { skin: 0xcf9c76, top: 0x1c2b4a, bottom: 0x1a1f2f, accent: 0x9b2335, style: "songkok", hair: 0x14100c, scale: 1.04, shoes: 0x111111, folder: true },
    peniaga: { skin: 0xbf8a63, top: 0x2e7b6b, bottom: 0x302b28, accent: 0xe6c15a, style: "cap", hair: 0x1a120d, scale: 1.0, apron: true, shoes: 0x201812 },
    pegawai: { skin: 0xc9946c, top: 0xe9edf3, bottom: 0x1f2638, accent: 0x283c6b, style: "uniform", hair: 0x15100d, scale: 1.03, shoes: 0x111111 },
    remaja: { skin: 0xd9a57e, top: 0xb84a3a, bottom: 0x334866, accent: 0xf0f0f0, style: "short", hair: 0x1a1310, scale: 0.93, backpack: true, shoes: 0xe8e8e8 }
  };
  W.LOOK = LOOK;

  W.makeActor = function (who) {
    var L = LOOK[who] || LOOK.aina;
    var g = new THREE.Group();
    var skinM = F.mat(L.skin, { roughness: 0.72 });
    var topM = F.mat(L.top, { roughness: 0.78 });
    var bottomM = F.mat(L.bottom, { roughness: 0.84 });
    var accentM = F.mat(L.accent, { roughness: 0.72 });
    var shoeM = F.mat(L.shoes, { roughness: 0.65 });
    var darkM = F.mat(0x1b1512, { roughness: 0.4 });
    var whiteM = F.mat(0xffffff, { roughness: 0.35 });

    function makeLeg(side) {
      var lg = new THREE.Group();
      lg.position.set(side * 0.118, 0.74, 0);
      F.mesh(lg, new THREE.CylinderGeometry(0.105, 0.082, 0.62, 10), bottomM, 0, -0.31, 0);
      var shoe = F.mesh(lg, new THREE.SphereGeometry(0.095, 10, 8), shoeM, 0, -0.65, 0.055);
      shoe.scale.set(0.95, 0.62, 1.55);
      g.add(lg);
      return lg;
    }
    var legL = makeLeg(-1), legR = makeLeg(1);

    // torso / pakaian
    var torso;
    if (L.robe) {
      torso = F.mesh(g, new THREE.CylinderGeometry(0.27, 0.43, 1.28, 16), topM, 0, 0.89, 0);
      torso.scale.z = 0.72;
      F.box(g, 0.1, 0.82, 0.05, L.accent === 0xd9b45c ? 0x16241e : 0x17191f, 0, 0.98, 0.305);
      if (L.style === "qadi") {
        F.box(g, 0.08, 0.72, 0.035, 0xd9b45c, -0.095, 1.0, 0.31);
        F.box(g, 0.08, 0.72, 0.035, 0xd9b45c, 0.095, 1.0, 0.31);
      }
    } else {
      torso = F.mesh(g, new THREE.CylinderGeometry(0.28, 0.235, 0.66, 18), topM, 0, 1.08, 0);
      torso.scale.z = 0.76;
      // kolar & butang
      F.box(g, 0.14, 0.25, 0.04, L.accent, 0, 1.22, 0.195);
      if (L.gown) {
        // jubah peguam & bib putih
        var gown = F.mesh(g, new THREE.CylinderGeometry(0.295, 0.36, 0.74, 16, 1, true), F.mat(0x14151b, { roughness: 0.9, side: THREE.DoubleSide }), 0, 0.88, 0);
        gown.scale.z = 0.78;
        F.box(g, 0.065, 0.31, 0.045, 0xffffff, -0.075, 1.24, 0.205);
        F.box(g, 0.065, 0.31, 0.045, 0xffffff, 0.075, 1.24, 0.205);
      }
      if (L.batik) {
        var rnd0 = F.rng(77);
        for (var bp = 0; bp < 12; bp++) {
          F.mesh(g, new THREE.BoxGeometry(0.08, 0.07, 0.02), F.mat(bp % 2 ? 0xe7c27a : 0x5d2f1c, { roughness: 0.7 }), (rnd0() - 0.5) * 0.36, 0.84 + rnd0() * 0.5, 0.208, false, false);
        }
      }
      if (L.apron) {
        F.box(g, 0.36, 0.58, 0.035, 0x5b3a26, 0, 0.93, 0.215);
        F.box(g, 0.28, 0.18, 0.045, 0xb88b56, 0, 0.98, 0.235);
      }
      if (L.style === "uniform") {
        F.box(g, 0.07, 0.28, 0.03, 0x1b2c57, -0.075, 1.24, 0.205);
        F.box(g, 0.07, 0.28, 0.03, 0x1b2c57, 0.075, 1.24, 0.205);
        F.mesh(g, new THREE.BoxGeometry(0.13, 0.08, 0.025), F.mat(0xd9b45c, { metalness: 0.4, roughness: 0.4 }), 0.16, 1.25, 0.21, false, false);
        F.box(g, 0.24, 0.06, 0.04, 0x1b2c57, 0, 0.77, 0.19);
      }
      if (L.style === "hijab") {
        // blazer terbuka: tunik krim di tengah
        F.box(g, 0.17, 0.57, 0.035, 0xf2ead8, 0, 1.06, 0.205);
        F.box(g, 0.065, 0.58, 0.035, 0x16233c, -0.135, 1.06, 0.212);
        F.box(g, 0.065, 0.58, 0.035, 0x16233c, 0.135, 1.06, 0.212);
      }
      if (L.notebook) {
        F.box(g, 0.22, 0.04, 0.32, 0x1f2a3a, 0.02, 1.07, 0.28);
        F.box(g, 0.18, 0.02, 0.26, 0xe9e3d2, 0.02, 1.095, 0.28);
      }
      if (L.skirt) {
        var skirt = F.mesh(g, new THREE.CylinderGeometry(0.245, 0.34, 0.44, 18), bottomM, 0, 0.55, 0);
        skirt.scale.z = 0.8;
      }
    }
    if (L.backpack) {
      F.box(g, 0.34, 0.42, 0.18, 0x2a3d5c, 0, 1.1, -0.25);
      F.box(g, 0.22, 0.16, 0.08, 0x1f2f49, 0, 1.02, -0.365);
    }

    // tangan
    function makeArm(side) {
      var arm = new THREE.Group();
      arm.position.set(side * (L.robe ? 0.3 : 0.3), 1.34, 0);
      F.mesh(arm, new THREE.CylinderGeometry(L.robe ? 0.095 : 0.082, L.robe ? 0.13 : 0.068, 0.45, 10), topM, 0, -0.21, 0);
      F.mesh(arm, new THREE.SphereGeometry(0.073, 10, 8), skinM, 0, -0.46, 0);
      if (!L.robe) F.mesh(arm, new THREE.CylinderGeometry(0.086, 0.086, 0.055, 10), accentM, 0, -0.425, 0, false, false);
      g.add(arm);
      return arm;
    }
    var armL = makeArm(-1), armR = makeArm(1);
    armL.rotation.z = -0.13;
    armR.rotation.z = 0.13;

    // kepala
    F.mesh(g, new THREE.CylinderGeometry(0.082, 0.095, 0.13, 10), skinM, 0, 1.45, 0);
    var head = new THREE.Group();
    head.position.set(0, 1.68, 0);
    g.add(head);
    var faceZ = 0.208;

    if (L.style === "hijab") {
      var hijabM = F.mat(L.hijab, { roughness: 0.86 });
      var hj = F.mesh(head, new THREE.SphereGeometry(0.262, 22, 16), hijabM, 0, 0.015, -0.032);
      hj.scale.set(1.08, 1.12, 1.03);
      var drape = F.mesh(head, new THREE.CylinderGeometry(0.255, 0.42, 0.58, 18), hijabM, 0, -0.31, -0.02);
      drape.scale.z = 0.86;
      var drape2 = F.mesh(head, new THREE.SphereGeometry(0.3, 16, 10), hijabM, 0, -0.1, -0.06);
      drape2.scale.set(1.07, 0.62, 0.86);
      var face = F.mesh(head, new THREE.SphereGeometry(0.238, 20, 14), skinM, 0, -0.01, 0.072);
      face.scale.set(0.8, 0.94, 0.68);
      faceZ = 0.058 + 0.238 * 0.68;
    } else {
      F.mesh(head, new THREE.SphereGeometry(0.245, 22, 16), skinM, 0, 0, 0).scale.set(0.96, 1.03, 0.94);
      F.mesh(head, new THREE.SphereGeometry(0.06, 10, 8), skinM, -0.235, 0.0, 0, false, false).scale.set(0.5, 1, 0.8);
      F.mesh(head, new THREE.SphereGeometry(0.06, 10, 8), skinM, 0.235, 0.0, 0, false, false).scale.set(0.5, 1, 0.8);
      var hairM = F.mat(L.hair || 0x1a120e, { roughness: 0.9 });
      var cap = F.mesh(head, new THREE.SphereGeometry(0.258, 20, 14), hairM, 0, 0.06, -0.035);
      cap.scale.set(0.99, 0.82, 1.0);
      if (L.style === "old") {
        // misai & rambut kelabu
        F.mesh(head, new THREE.SphereGeometry(0.075, 10, 8), hairM, -0.06, -0.075, 0.222, false, false).scale.set(1.15, 0.4, 0.42);
        F.mesh(head, new THREE.SphereGeometry(0.075, 10, 8), hairM, 0.06, -0.075, 0.222, false, false).scale.set(1.15, 0.4, 0.42);
      }
      if (L.style === "ponytail") {
        F.mesh(head, new THREE.SphereGeometry(0.135, 12, 10), hairM, 0.03, 0.17, -0.22);
        var tail = F.mesh(head, new THREE.CylinderGeometry(0.085, 0.045, 0.55, 10), hairM, 0.02, -0.1, -0.3);
        tail.rotation.x = 0.28;
        tail.rotation.z = -0.15;
        F.mesh(head, new THREE.SphereGeometry(0.07, 8, 6), F.mat(L.accent, { roughness: 0.5 }), 0.015, 0.06, -0.275, false, false);
        // fringe
        F.mesh(head, new THREE.SphereGeometry(0.11, 10, 8), hairM, -0.1, 0.15, 0.145, false, false).scale.set(0.8, 0.6, 0.62);
        F.mesh(head, new THREE.SphereGeometry(0.11, 10, 8), hairM, 0.11, 0.15, 0.145, false, false).scale.set(0.8, 0.62, 0.62);
      }
      if (L.style === "songkok") {
        F.mesh(head, new THREE.CylinderGeometry(0.205, 0.225, 0.19, 18), F.mat(0x101216, { roughness: 0.85 }), 0, 0.26, 0);
        F.mesh(head, new THREE.CylinderGeometry(0.205, 0.205, 0.025, 18), F.mat(0x282b30, { roughness: 0.8 }), 0, 0.362, 0, false, false);
        F.mesh(head, new THREE.CylinderGeometry(0.221, 0.225, 0.055, 18), F.mat(0xd9b45c, { roughness: 0.6 }), 0, 0.185, 0, false, false);
      }
      if (L.style === "qadi") {
        F.mesh(head, new THREE.CylinderGeometry(0.2, 0.222, 0.17, 18), F.mat(0x14231d, { roughness: 0.85 }), 0, 0.258, 0);
        F.mesh(head, new THREE.CylinderGeometry(0.201, 0.221, 0.045, 18), F.mat(0xd9b45c, { roughness: 0.5, metalness: 0.25 }), 0, 0.195, 0, false, false);
        var beard = F.mesh(head, new THREE.SphereGeometry(0.11, 12, 8), F.mat(0x77736b, { roughness: 0.9 }), 0, -0.16, 0.155);
        beard.scale.set(1.15, 0.75, 0.6);
      }
      if (L.style === "cap") {
        F.mesh(head, new THREE.CylinderGeometry(0.215, 0.24, 0.12, 18), F.mat(0x1f4d3a, { roughness: 0.85 }), 0, 0.22, 0);
        F.box(head, 0.32, 0.035, 0.25, 0x1f4d3a, 0, 0.18, 0.17, { roughness: 0.85 });
      }
      if (L.style === "uniform") {
        F.mesh(head, new THREE.CylinderGeometry(0.2, 0.222, 0.16, 18), F.mat(0x16233f, { roughness: 0.82 }), 0, 0.255, 0);
        F.box(head, 0.3, 0.03, 0.22, 0x16233f, 0, 0.21, 0.16, { roughness: 0.82 });
        F.mesh(head, new THREE.BoxGeometry(0.09, 0.08, 0.025), F.mat(0xd9b45c, { metalness: 0.4, roughness: 0.4 }), 0, 0.275, 0.22, false, false);
      }
    }

    // mata, kening, mulut
    F.mesh(head, new THREE.SphereGeometry(0.062, 12, 8), whiteM, -0.078, 0.018, faceZ - 0.012, false, false).scale.set(0.72, 0.85, 0.42);
    F.mesh(head, new THREE.SphereGeometry(0.062, 12, 8), whiteM, 0.078, 0.018, faceZ - 0.012, false, false).scale.set(0.72, 0.85, 0.42);
    var pupilL = F.mesh(head, new THREE.SphereGeometry(0.036, 10, 8), darkM, -0.074, 0.018, faceZ + 0.014, false, false);
    var pupilR = F.mesh(head, new THREE.SphereGeometry(0.036, 10, 8), darkM, 0.074, 0.018, faceZ + 0.014, false, false);
    pupilL.scale.z = 0.6; pupilR.scale.z = 0.6;
    F.mesh(head, new THREE.SphereGeometry(0.012, 8, 6), whiteM, -0.062, 0.03, faceZ + 0.034, false, false);
    F.mesh(head, new THREE.SphereGeometry(0.012, 8, 6), whiteM, 0.086, 0.03, faceZ + 0.034, false, false);
    var browM = F.mat(L.style === "old" ? 0xbdbdbd : 0x2a1c14, { roughness: 0.85 });
    var browL = F.mesh(head, new THREE.BoxGeometry(0.105, 0.022, 0.03), browM, -0.08, 0.105, faceZ + 0.012, false, false);
    var browR = F.mesh(head, new THREE.BoxGeometry(0.105, 0.022, 0.03), browM, 0.08, 0.105, faceZ + 0.012, false, false);
    browL.rotation.z = -0.08; browR.rotation.z = 0.08;
    // hidung
    F.mesh(head, new THREE.SphereGeometry(0.032, 8, 6), F.mat(L.skin, { roughness: 0.72 }), 0, -0.025, faceZ + 0.022, false, false).scale.set(0.8, 1.0, 0.8);
    var mouth = F.mesh(head, new THREE.SphereGeometry(0.055, 12, 8), F.mat(0x8c3c3c, { roughness: 0.6 }), 0, -0.102, faceZ + 0.006, false, false);
    mouth.scale.set(1.05, 0.3, 0.28);

    if (L.glasses) {
      var frameM = F.mat(0x1b1a19, { metalness: 0.4, roughness: 0.4 });
      var lensGeo = new THREE.TorusGeometry(0.075, 0.012, 8, 20);
      F.mesh(head, lensGeo, frameM, -0.082, 0.02, faceZ + 0.036, false, false);
      F.mesh(head, lensGeo, frameM, 0.082, 0.02, faceZ + 0.036, false, false);
      F.mesh(head, new THREE.BoxGeometry(0.055, 0.014, 0.014), frameM, 0, 0.024, faceZ + 0.036, false, false);
      F.mesh(head, new THREE.BoxGeometry(0.014, 0.014, 0.2), frameM, -0.15, 0.024, faceZ - 0.068, false, false);
      F.mesh(head, new THREE.BoxGeometry(0.014, 0.014, 0.2), frameM, 0.15, 0.024, faceZ - 0.068, false, false);
    }

    // prop dalam tangan
    if (L.gavel) {
      var gav = new THREE.Group();
      F.mesh(gav, new THREE.CylinderGeometry(0.022, 0.026, 0.34, 8), F.mat(0x6b4325, { roughness: 0.6 }), 0, 0, 0.06).rotation.x = Math.PI / 2;
      F.mesh(gav, new THREE.BoxGeometry(0.17, 0.085, 0.085), F.mat(0x4d2e18, { roughness: 0.6 }), 0, 0, -0.11);
      F.mesh(gav, new THREE.BoxGeometry(0.185, 0.02, 0.02), F.mat(0xd9b45c, { metalness: 0.5, roughness: 0.4 }), 0, 0.0, -0.11);
      gav.position.set(0, -0.47, 0.05);
      gav.rotation.x = 0.35;
      armR.add(gav);
    }
    if (L.book) {
      var bk = new THREE.Group();
      F.box(bk, 0.28, 0.38, 0.07, 0x812c2c, 0, 0, 0);
      F.box(bk, 0.24, 0.34, 0.075, 0xf2e8cf, 0.0, 0.0, 0.006);
      F.box(bk, 0.03, 0.38, 0.09, 0x5e1e1e, -0.13, 0, 0);
      bk.position.set(0, -0.5, 0.12);
      bk.rotation.x = 0.5;
      armL.add(bk);
    }
    if (L.folder) {
      var fd = new THREE.Group();
      F.box(fd, 0.32, 0.025, 0.42, 0x1f3b66, 0, 0, 0);
      F.box(fd, 0.27, 0.018, 0.36, 0xf1ecdd, 0, 0.022, 0.02);
      fd.position.set(0, -0.48, 0.12);
      fd.rotation.x = 0.5;
      armL.add(fd);
    }

    g.scale.setScalar(L.scale);
    g.userData = {
      who: who, armL: armL, armR: armR, legL: legL, legR: legR, head: head,
      torso: torso, mouth: mouth, mouthBase: 0.3, browL: browL, browR: browR,
      baseScale: L.scale, hasGavel: !!L.gavel, hasBook: !!L.book, hasFolder: !!L.folder
    };
    return g;
  };
})();
