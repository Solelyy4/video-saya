/* Enjin utama filem 3D: renderer, langit, kamera, watak, sari kata dan UI. */
(function () {
  "use strict";
  var F = window.F3D, S = window.STORY3D, C = window.CHOREO3D;
  var W = 1280, H = 720;

  // ---------- renderer ----------
  var canvas = document.getElementById("gl");
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  var scene = new THREE.Scene();
  scene.fog = new THREE.Fog(F.C(0xf3a173), 30, 92);
  var camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 170);
  camera.position.set(0, 6, 12);

  // ---------- langit ----------
  var skyTex = {};
  for (var sk in S.SKIES) skyTex[sk] = F.makeSky(S.SKIES[sk].stops, S.SKIES[sk].stars);
  scene.background = skyTex.morning;

  // ---------- zon ----------
  var zones = {
    village: { refs: F.buildVillage(), x: 0 },
    workshop: { refs: F.buildWorkshop(), x: 100 },
    forest: { refs: F.buildForest(), x: 200 },
    cave: { refs: F.buildCave(), x: 300 }
  };
  for (var zk in zones) {
    zones[zk].refs.group.position.set(zones[zk].x, 0, 0);
    scene.add(zones[zk].refs.group);
  }

  // ---------- lampu ----------
  var hemi = new THREE.HemisphereLight(F.C(0xffe0c4), F.C(0x33402f), 0.62);
  scene.add(hemi);
  var sun = new THREE.DirectionalLight(F.C(0xffc287), 1.85);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 1024;
  sun.shadow.mapSize.height = 1024;
  sun.shadow.camera.left = -15;
  sun.shadow.camera.right = 15;
  sun.shadow.camera.top = 15;
  sun.shadow.camera.bottom = -15;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 46;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);
  scene.add(sun.target);
  var fill = new THREE.DirectionalLight(F.C(0x7fb2ff), 0.42);
  fill.position.set(-8, 6, -5);
  scene.add(fill);

  var LIGHT = {
    morning: { fog: 0xf3a173, fn: 30, ff: 92, hc: 0xffe0c4, hg: 0x33402f, hi: 0.62, sc: 0xffc287, si: 1.85, sx: 7.5, sy: 10.5, sz: 6.5, fi: 0.42, exp: 1.08 },
    sunset: { fog: 0xf08a5a, fn: 30, ff: 94, hc: 0xffd6b4, hg: 0x3a2a30, hi: 0.6, sc: 0xff9a5a, si: 1.72, sx: -8.0, sy: 7.8, sz: 5.5, fi: 0.4, exp: 1.05 },
    night: { fog: 0x1a2440, fn: 26, ff: 90, hc: 0x9fb4ff, hg: 0x141a2c, hi: 0.48, sc: 0xa8bcff, si: 0.72, sx: -5.0, sy: 11.0, sz: 6.0, fi: 0.36, exp: 1.14 },
    forest: { fog: 0xa9c17a, fn: 28, ff: 86, hc: 0xfff2cf, hg: 0x2a3a24, hi: 0.6, sc: 0xfff0b8, si: 1.7, sx: 8.0, sy: 12.0, sz: 4.0, fi: 0.36, exp: 1.05 },
    workshop: { fog: 0xe8a070, fn: 30, ff: 95, hc: 0xffe2c8, hg: 0x32302a, hi: 0.58, sc: 0xffb37a, si: 1.72, sx: -7.5, sy: 9.5, sz: 6.5, fi: 0.36, exp: 1.06 },
    dusk: { fog: 0x9a5a5a, fn: 28, ff: 92, hc: 0xffc8b0, hg: 0x2c2430, hi: 0.56, sc: 0xff8a5a, si: 1.55, sx: -8.0, sy: 7.2, sz: 5.0, fi: 0.4, exp: 1.06 },
    cave: { fog: 0x1c1838, fn: 12, ff: 46, hc: 0x9f92d6, hg: 0x181426, hi: 0.52, sc: 0x8fa8ff, si: 0.5, sx: 2.0, sy: 10.0, sz: 4.0, fi: 0.25, exp: 1.14 }
  };
  var sunOff = new THREE.Vector3(7.5, 10.5, 6.5);
  var curSky = "";
  function setSky(key) {
    if (key === curSky) return;
    curSky = key;
    var cfg = LIGHT[key] || LIGHT.morning;
    scene.background = skyTex[key] || skyTex.morning;
    scene.fog.color.copy(F.C(cfg.fog));
    scene.fog.near = cfg.fn;
    scene.fog.far = cfg.ff;
    hemi.color.copy(F.C(cfg.hc));
    hemi.groundColor.copy(F.C(cfg.hg));
    hemi.intensity = cfg.hi;
    sun.color.copy(F.C(cfg.sc));
    sun.intensity = cfg.si;
    sunOff.set(cfg.sx, cfg.sy, cfg.sz);
    fill.intensity = cfg.fi;
    renderer.toneMappingExposure = cfg.exp;
  }

  // ---------- pelakon ----------
  var amir = F.makeKid({ shirt: 0x2f78c8, pants: 0x3a3f55, hair: 0x1a1410 });
  var sara = F.makeKid({ girl: true, shirt: 0xd94f8a, hijab: 0xc23f7a, pants: 0x8a3a5a, skin: 0xf0c4a0 });
  var danial = F.makeKid({ shirt: 0xe2a33a, pants: 0x44506a, hair: 0x1a1410, glasses: true });
  var rahim = F.makeKid({ old: true, shirt: 0x6f8f6a, pants: 0x4a3b2c, hair: 0xb9b9b9, skin: 0xdcab84, scale: 1.14 });
  var kiko = F.makeKiko();
  var guardian = F.makeGuardian();
  var monkey = F.makeMonkey();
  var cast = { amir: amir, sara: sara, danial: danial, rahim: rahim, kiko: kiko, guardian: guardian, monkey: monkey };
  for (var ck in cast) scene.add(cast[ck]);

  // tablet Danial (dilekat pada tangan kiri)
  var tablet = new THREE.Group();
  var padMat = F.mat(0x1b2430, { roughness: 0.55 });
  var scrMat = new THREE.MeshStandardMaterial({ color: F.C(0x7fe9ff), emissive: F.C(0x22c4f5), emissiveIntensity: 1.3, roughness: 0.3 });
  F.mesh(tablet, new THREE.BoxGeometry(0.34, 0.05, 0.26), padMat, 0, 0, 0, false, false);
  F.mesh(tablet, new THREE.BoxGeometry(0.29, 0.016, 0.21), scrMat, 0, 0.034, 0, false, false);
  tablet.position.set(0, -0.5, 0.08);
  tablet.rotation.x = -0.95;
  danial.userData.armL.add(tablet);

  // ---------- kamera (kunci per babak) ----------
  var cams = [];
  for (var si0 = 0; si0 < S.CHAPTERS.length; si0++) {
    var ch0 = S.CHAPTERS[si0];
    var zx0 = zones[ch0.zone].x;
    var ct = [], cv = [], tt = [], tv = [];
    var i0;
    for (i0 = 0; i0 < ch0.cam.length; i0++) {
      ct.push(ch0.cam[i0][0]);
      cv.push([ch0.cam[i0][1] + zx0, ch0.cam[i0][2], ch0.cam[i0][3]]);
    }
    for (i0 = 0; i0 < ch0.tgt.length; i0++) {
      tt.push(ch0.tgt[i0][0]);
      tv.push([ch0.tgt[i0][1] + zx0, ch0.tgt[i0][2], ch0.tgt[i0][3]]);
    }
    cams.push({ ts: ct, cam: cv, tts: tt, tgt: tv });
  }

  // ---------- DOM ----------
  var openEl = document.getElementById("opening");
  var openInner = document.getElementById("openInner");
  var endEl = document.getElementById("endcard");
  var endInner = document.getElementById("endInner");
  var chapterEl = document.getElementById("chapter");
  var chapterInner = document.getElementById("chapterInner");
  var chapterText = document.getElementById("chapterText");
  var capWrap = document.getElementById("capWrap");
  var capWho = document.getElementById("capWho");
  var capText = document.getElementById("capText");

  var SPEAKER = {
    amir: ["Amir", "#8fd0ff"], sara: ["Sara", "#ffb0d0"], danial: ["Danial", "#ffd98f"],
    kiko: ["KIKO", "#8ff4ff"], rahim: ["Tok Rahim", "#c9f0b0"], penjaga: ["Penjaga", "#ffb37a"],
    duo: ["Amir & Sara", "#ffffff"]
  };

  var ctx = {
    scene: scene, zones: zones, cast: cast, tablet: tablet, scrMat: scrMat,
    lights: { hemi: hemi, sun: sun, fill: fill }, renderer: renderer, camera: camera
  };
  if (C && C.init) C.init(ctx);

  function findLine(t) {
    for (var i = 0; i < S.LINES.length; i++) {
      var L = S.LINES[i];
      if (t >= L[0] - 0.18 && t <= L[1] + 0.3) return L;
    }
    return null;
  }

  function frame(t) {
    t = Math.max(0, Math.min(599.99, t));
    var si = Math.min(S.CHAPTERS.length - 1, Math.floor(t / 30));
    var lt = t - si * 30;
    var ch = S.CHAPTERS[si];
    setSky(ch.sky || "morning");
    var z = zones[ch.zone];
    for (var k in zones) zones[k].refs.group.visible = (k === ch.zone);
    sun.position.set(z.x + sunOff.x, sunOff.y, sunOff.z);
    sun.target.position.set(z.x, 0, 0);
    sun.target.updateMatrixWorld();

    var cm = cams[si];
    var p = F.hermite(cm.ts, cm.cam, lt);
    var q = F.hermite(cm.tts, cm.tgt, lt);
    camera.position.set(p[0], p[1], p[2]);
    camera.lookAt(q[0], q[1], q[2]);
    camera.updateMatrixWorld();

    if (C && C.apply) C.apply(si, lt, t, ctx);

    // pembuka
    var oIn = F.smooth(0.25, 0.85, t);
    var oOut = F.smooth(4.15, 4.55, t);
    openEl.style.display = (t > 0.1 && t < 4.62) ? "block" : "none";
    openInner.style.opacity = String(oIn * (1 - oOut));
    openInner.style.transform = "translateY(" + ((1 - oIn) * 24 - oOut * 16) + "px)";

    // cip babak
    if (si >= 1 && lt > 0.5 && lt < 4.56) {
      chapterEl.style.display = "block";
      chapterText.textContent = "BABAK " + (si + 1) + "/20  \u00b7  " + ch.title;
      var cIn = F.smooth(0.55, 0.95, lt), cOut = F.smooth(4.1, 4.45, lt);
      chapterInner.style.opacity = String(cIn * (1 - cOut));
      chapterInner.style.transform = "translateY(" + ((1 - cIn) * 12 - cOut * 10) + "px)";
    } else {
      chapterEl.style.display = "none";
    }

    // sari kata
    var L = findLine(t);
    if (L) {
      var sp = SPEAKER[L[2]] || ["", "#ffffff"];
      capWrap.style.display = "flex";
      if (capWho.textContent !== sp[0] + ":") capWho.textContent = sp[0] + ":";
      capWho.style.color = sp[1];
      if (capText.textContent !== L[3]) capText.textContent = L[3];
      var lIn = F.smooth(L[0] - 0.18, L[0] + 0.06, t);
      var lOut = F.smooth(L[1] - 0.02, L[1] + 0.3, t);
      var capInner = document.getElementById("capInner");
      capInner.style.opacity = String(lIn * (1 - lOut));
      capInner.style.transform = "translateY(" + ((1 - lIn) * 10 + lOut * 6) + "px)";
    } else {
      capWrap.style.display = "none";
    }

    // penutup
    if (t > 593.25) {
      endEl.style.display = "block";
      var eIn = F.smooth(593.4, 594.1, t);
      endInner.style.opacity = String(eIn);
      endInner.style.transform = "translateY(" + ((1 - eIn) * 22) + "px)";
    } else {
      endEl.style.display = "none";
    }

    renderer.render(scene, camera);
  }

  window.__timelines = {};
  window.addEventListener("hf-seek", function (e) {
    var t = 0;
    if (e && e.detail && typeof e.detail.time === "number") t = e.detail.time;
    frame(t);
  });
  frame(0);
})();
