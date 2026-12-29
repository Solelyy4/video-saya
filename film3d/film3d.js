// Bobo & Piko: Pensyen Ajaib — filem 3D (bloodmotion, 1280x720)
// Babak dari scenes.js: window.SCENES[name] = { build, update, cam, overlay }
(function () {
  "use strict";

  var V = { w: 1280, h: 720 };
  var T = window.THREE;
  function SC(name) { return (window.SCENES || {})[name]; }

  // ---------- utils ----------
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, u) { return a + (b - a) * u; }
  function smooth(u) { u = clamp(u, 0, 1); return u * u * (3 - 2 * u); }
  function easeOut(u) { return 1 - Math.pow(1 - clamp(u, 0, 1), 3); }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var $ = function (id) {
    if (typeof document !== "undefined") return document.getElementById(id);
    return { textContent: "", innerHTML: "",
      classList: { toggle: function () {}, add: function () {}, remove: function () {} },
      style: {} };
  };

  // ---------- model store ----------
  var MODELS = {};
  var loaderEl = $("loader"), loaderCount = $("loader-count");
  var manifest = [
    "astronaut", "go-kart", "dog", "fox2", "silo", "checkered-flag",
    "grandstand", "cow", "bird", "torch", "compass", "tent", "dino2",
    "race-car", "raft", "bell-tower", "king", "geodesic-dome",
    "smokestack", "backpack", "flashlight", "space-craft", "space-craft2",
    "steam-train", "steam-train2", "boat", "cargo-craft", "mining-craft",
    "pine", "pine-tall", "acacia", "oak", "palm", "nat_pine_tree",
    "nat_broadleaf_tree", "nat_rock", "nat_grass_tuft_green", "windmill",
    "barn", "castle", "gazebo", "slime", "trex", "stego", "sheep",
    "dragon", "ghost", "knight", "treasure-chest", "bat", "blaster"
  ];

  var loadedCount = 0;
  function onModelDone() {
    loadedCount++;
    if (loaderCount) loaderCount.textContent = loadedCount + " / " + manifest.length;
    if (loadedCount >= manifest.length && loaderEl) {
      loaderEl.classList.add("done");
      if (!window.__filmStarted && window.filmInit) {
        window.__filmStarted = true;
        window.filmInit();
      }
      // fully hide after fade so layout checks never see the opaque screen
      setTimeout(function () { loaderEl.classList.add("gone"); }, 700);
    }
  }

  var manager = new T.LoadingManager(onModelDone);
  var gltfLoader = new T.GLTFLoader(manager);

  // instantiate glb scene -> Group (clone shares geometry/materials)
  function inst(name, x, y, z, s, rotY) {
    var src = MODELS[name];
    if (!src) return null;
    var g = src.clone(true);
    g.position.set(x, y, z);
    if (s) g.scale.setScalar(s);
    if (rotY) g.rotation.y = rotY;
    g.traverse(function (o) {
      if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
    });
    return g;
  }

  // ---------- renderer / scene ----------
  var renderer, scene, camera, sun;
  var stage = $("stage");
  var t = 0;

  function makeRenderer() {
    renderer = new T.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(1);
    renderer.setSize(V.w, V.h);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    stage.appendChild(renderer.domElement);
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
  }

  function makeScene() {
    scene = new T.Scene();
    scene.fog = new T.Fog(0xcfe8f5, 45, 130);
    scene.background = new T.Color(0xcfe8f5);
    camera = new T.PerspectiveCamera(50, V.w / V.h, 0.1, 500);

    sun = new T.DirectionalLight(0xfff3d6, 2.4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -35; sun.shadow.camera.right = 35;
    sun.shadow.camera.top = 35; sun.shadow.camera.bottom = -35;
    sun.shadow.camera.far = 160;
    sun.shadow.bias = -0.0004;
    scene.add(sun);
    scene.add(sun.target);

    scene.add(new T.HemisphereLight(0xbfe3ff, 0x7a9c5e, 0.9));
    var fill = new T.DirectionalLight(0x88aaff, 0.4);
    fill.position.set(-10, 8, -8);
    scene.add(fill);
    scene.add(new T.AmbientLight(0xffffff, 0.28));
  }

  // ---------- environment helpers ----------
  function ground(g, size, color, x, z, y) {
    var m = new T.Mesh(
      new T.PlaneGeometry(size, size),
      new T.MeshStandardMaterial({ color: color, roughness: 1 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(x || 0, y || 0, z || 0);
    m.receiveShadow = true;
    g.add(m);
    return m;
  }

  function scatter(g, names, count, area, seed, opts) {
    var rng = mulberry32(seed || 7);
    opts = opts || {};
    for (var i = 0; i < count; i++) {
      var nm = names[Math.floor(rng() * names.length)];
      var x = (rng() - 0.5) * area;
      var z = (rng() - 0.5) * area;
      if (opts.keepOut) {
        var d = Math.hypot(x - opts.keepOut[0], z - opts.keepOut[1]);
        if (d < opts.keepOut[2]) continue;
      }
      var s = (0.8 + rng() * 0.6) * (opts.scale || 1);
      var o = inst(nm, x, 0, z, s, rng() * Math.PI * 2);
      if (o) g.add(o);
    }
  }

  function pathStrip(g, x, z, len, w, color) {
    var p = new T.Mesh(
      new T.PlaneGeometry(w, len),
      new T.MeshStandardMaterial({ color: color || 0xd9b98c, roughness: 1 })
    );
    p.rotation.x = -Math.PI / 2;
    p.position.set(x, 0.02, z);
    p.receiveShadow = true;
    g.add(p);
    return p;
  }

  function fence(g, x1, z1, x2, z2, n) {
    var mat = new T.MeshStandardMaterial({ color: 0xa87b4f, roughness: 0.9 });
    for (var i = 0; i <= n; i++) {
      var u = i / n;
      var post = new T.Mesh(new T.BoxGeometry(0.14, 0.95, 0.14), mat);
      post.position.set(lerp(x1, x2, u), 0.48, lerp(z1, z2, u));
      post.castShadow = true;
      g.add(post);
    }
  }

  // ---------- actor helpers ----------
  function actor(g, name, x, y, z, s, rotY) {
    var o = inst(name, x, y, z, s, rotY);
    if (o) {
      o.userData.base = { x: x, y: y, z: z, rotY: rotY || 0 };
      g.add(o);
    }
    return o;
  }

  function bob(o, phase, amp, speed, baseY) {
    if (!o) return;
    var b = o.userData.base;
    o.position.y = (baseY != null ? baseY : b.y) +
      Math.sin(t * (speed || 2) + (phase || 0)) * (amp || 0.05);
  }

  function moveAlong(o, t0, t1, p0, p1, ease) {
    if (!o) return;
    var u = clamp((t - t0) / Math.max(0.001, t1 - t0), 0, 1);
    var e = (ease || smooth)(u);
    o.position.x = lerp(p0[0], p1[0], e);
    o.position.z = lerp(p0[2], p1[2], e);
    var dx = p1[0] - p0[0], dz = p1[2] - p0[2];
    if (Math.hypot(dx, dz) > 0.01 && u > 0.001 && u < 0.999) {
      o.rotation.y = Math.atan2(dx, dz);
    }
  }

  // ---------- overlay canvas ----------
  var overlay = $("overlay");
  var ctx = (overlay && overlay.getContext) ? overlay.getContext("2d") : null;

  function drawOverlay(fn) {
    if (!ctx) return;
    ctx.clearRect(0, 0, V.w, V.h);
    if (fn) fn(ctx, t);
  }

  function stars(c, n, seed, alpha) {
    var rng = mulberry32(seed || 3);
    c.save();
    c.globalAlpha = alpha != null ? alpha : 1;
    for (var i = 0; i < n; i++) {
      var x = rng() * V.w, y = rng() * V.h * 0.85, r = rng() * 1.7 + 0.4;
      c.fillStyle = i % 7 === 0 ? "#ffe9a8" : "#ffffff";
      c.beginPath(); c.arc(x, y, r, 0, 6.283); c.fill();
    }
    c.restore();
  }

  function sparkles(c, n, seed, color) {
    var rng = mulberry32(seed || 9);
    for (var i = 0; i < n; i++) {
      var ph = rng() * 6.283;
      var x = (rng() * V.w + Math.sin(t * 1.3 + ph) * 30) % V.w;
      var y = (rng() * V.h + Math.cos(t * 1.7 + ph) * 18) % V.h;
      var a = 0.3 + 0.7 * Math.abs(Math.sin(t * 2.2 + ph));
      c.save();
      c.globalAlpha = a;
      c.fillStyle = color || "#ffe9a8";
      c.translate(x, y);
      c.rotate(t * 0.8 + ph);
      var s = 2.2 + Math.sin(t * 3 + ph) * 1.2;
      c.fillRect(-s, -0.8, s * 2, 1.6);
      c.fillRect(-0.8, -s, 1.6, s * 2);
      c.restore();
    }
  }

  // ---------- HUD ----------
  function setHud(id, html, show) {
    var el = $(id);
    if (!el) return;
    if (html != null) el.innerHTML = html;
    el.classList.toggle("show", !!show);
  }

  function caption(text) { setHud("hud-caption", text, !!text); }

  // ---------- timeline ----------
  var TL = [
    { at: 0, dur: 8, scene: "village", cam: "village" },
    { at: 8, dur: 7, scene: "village", cam: "piko" },
    { at: 15, dur: 7, scene: "village", cam: "piko2" },
    { at: 22, dur: 8, scene: "forest", cam: "forest" },
    { at: 30, dur: 7, scene: "forest", cam: "fox" },
    { at: 37, dur: 8, scene: "river", cam: "river" },
    { at: 45, dur: 7, scene: "river", cam: "raft" },
    { at: 52, dur: 8, scene: "farm", cam: "farm" },
    { at: 60, dur: 7, scene: "farm", cam: "cow" },
    { at: 67, dur: 8, scene: "station", cam: "train" },
    { at: 75, dur: 7, scene: "station", cam: "ticket" },
    { at: 82, dur: 8, scene: "race", cam: "race" },
    { at: 90, dur: 7, scene: "race", cam: "checkered" },
    { at: 97, dur: 8, scene: "cave", cam: "cave" },
    { at: 105, dur: 7, scene: "cave", cam: "dragon" },
    { at: 112, dur: 8, scene: "space", cam: "space" },
    { at: 120, dur: 7, scene: "space", cam: "moon" },
    { at: 127, dur: 8, scene: "castle", cam: "castle" },
    { at: 135, dur: 7, scene: "castle", cam: "chest" },
    { at: 142, dur: 8, scene: "village", cam: "home" },
    { at: 150, dur: 10, scene: "village", cam: "sunset" },
    { at: 160, dur: 20, scene: "village", cam: "credits" }
  ];

  var CAPTIONS = [
    [0.5, 4, "Hutan hijau. Kampung Bobo &amp; Piko."],
    [4.5, 7.5, "Mereka jumpa <b>pensyen ajaib</b> di jalan!"],
    [8.5, 11.5, "Bobo: “Kalau kita tulis apa-apa… jadi ke?”"],
    [12, 14.8, "Piko: “Cuba! Tulis… <b>EPAN!</b>”"],
    [15.5, 18.5, "Wassup! Pensyen itu membuka portal…"],
    [19, 21.5, "…ke dunia yang paling pelik!"],
    [22.5, 26, "Dunia 1: <b>Hutan Purba</b>. Pokok gergasi!"],
    [27, 29.5, "Ada fox kecil yang hilang…"],
    [30.5, 33.5, "Bobo tulis: “Rumah fox — di bukit!”"],
    [34, 36.5, "Wassup! Fox bawa mereka ke sungai."],
    [37.5, 41, "Dunia 2: <b>Sungai Ajaib</b>. Air biru jernih!"],
    [41.5, 44.5, "Piko: “Naik rakit! Tulis <b>ANGIN KENCANG</b>!”"],
    [45.5, 48.5, "Wassup! Angin menolak rakit laju…"],
    [49, 51.5, "Sampai! Airnya jadi gulai ikan? Hehe."],
    [52.5, 56, "Dunia 3: <b>Kemajuan Petani</b>. Lumba gergasi!"],
    [56.5, 59.5, "Lembu, domba, kayuh gergasi…"],
    [60, 63, "Bobo tulis: “Lembu tanya soalan!”"],
    [63.5, 66.5, "Wassup! Lembu: “Mooooo?” Piko ketawa."],
    [67.5, 71, "Dunia 4: <b>Stesen Wap</b>. Kereta gergasi!"],
    [71.5, 74.5, "Masuk kelas. Tulis: “SABAR — menaip.”"],
    [75, 78, "Wassup! Lokomotif pun sabar menunggu."],
    [78.5, 81.5, "Kereta wap mula bergerak… choo-choo!"],
    [82.5, 86, "Dunia 5: <b>Lumba Ajaib</b>. Pita checkered!"],
    [86.5, 89.5, "Bobo tulis: “Kart — laju!”"],
    [90, 93, "Wassup! Semua kart berpacu… 3, 2, 1!"],
    [93.5, 96.5, "Sesiapa menang? Semua menang!"],
    [97.5, 101, "Dunia 6: <b>Gua Kristal</b>. Berkilauan!"],
    [101.5, 104.5, "Ada ghaib… ada naga kecil…"],
    [105, 108, "Bobo tulis: “Naga — kawan!”"],
    [108.5, 111.5, "Wassup! Naga bawa mereka ke langit."],
    [112.5, 116, "Dunia 7: <b>Angkasa</b>. Bumi kelihatan bulat!"],
    [116.5, 119.5, "Bulan? Tulis: “LEmbut. Boleh tidur.”"],
    [120, 123, "Wassup! Bulan jadi tilam gergasi… nyam!"],
    [123.5, 126.5, "Bintang pun ketawa. Sesiapa pun gembira."],
    [127.5, 131, "Dunia 8: <b>Kastil Ajaib</b>. Ada harta!"],
    [131.5, 134.5, "Piko tulis: “Peti — untuk semua!”"],
    [135, 138, "Wassup! Peti penuh… gula-gula!"],
    [138.5, 141.5, "Raja pun makan bersama. Adil!"],
    [142.5, 146, "Kembali ke kampung. Pensyen bersinar…"],
    [146.5, 149.5, "“Kalau kita tulis… jadi ke?” — “Jadi!”"],
    [150.5, 154, "Bobo: setiap dunia ada rahsianya sendiri."],
    [154.5, 158.5, "Piko: penemuan itu bermaksud berani bertanya."],
    [160, 168, "Terima kasih kerana menemani Bobo &amp; Piko."],
    [168.5, 176, "Bobo &amp; Piko: Pensyen Ajaib — 3D"],
    [176.5, 179.5, "TAMAT."]
  ];

  function updateCaption() {
    var found = null;
    for (var i = 0; i < CAPTIONS.length; i++) {
      var c = CAPTIONS[i];
      if (t >= c[0] && t <= c[1]) { found = c; break; }
    }
    if (found) caption(found[2]);
    else caption(null);
  }

  // ---------- scene switching ----------
  var activeName = null, activeGroup = null;

  function enterScene(name) {
    if (activeGroup) {
      scene.remove(activeGroup);
      activeGroup.traverse(function (o) {
        if (o.isMesh && o.geometry) o.geometry.dispose();
      });
    }
    var sc = SC(name);
    if (!sc) return;
    var g = new T.Group();
    scene.add(g);
    sc.build(g, api);
    activeGroup = g;
    activeName = name;
    if (sc.pre) sc.pre(api);
  }

  // ---------- api for scenes ----------
  var api = {
    inst: inst, actor: actor, ground: ground, scatter: scatter,
    pathStrip: pathStrip, fence: fence, bob: bob, moveAlong: moveAlong,
    clamp: clamp, lerp: lerp, smooth: smooth, easeOut: easeOut,
    mulberry32: mulberry32, stars: stars, sparkles: sparkles,
    setFog: function (col, near, far) {
      scene.fog.color.set(col);
      scene.background.set(col);
      if (near != null) { scene.fog.near = near; scene.fog.far = far; }
    },
    sun: function (x, y, z, tx, ty, tz, col, inten) {
      sun.position.set(x, y, z);
      sun.target.position.set(tx, ty, tz);
      if (col) sun.color.set(col);
      if (inten != null) sun.intensity = inten;
    },
    camera: function () { return camera; },
    scene: function () { return scene; },
    T: T,
    setHud: setHud, caption: caption,
    model: function (n) { return MODELS[n]; }
  };

  // ---------- film init ----------
  window.filmInit = function () {
    makeRenderer();
    makeScene();

    manifest.forEach(function (n) {
      gltfLoader.load("models/" + n + ".glb", function (gltf) {
        MODELS[n] = gltf.scene;
      });
    });

    enterScene(TL[0].scene);
    window.__filmAudio = new (window.FILMAUDIO || function () {
      this.play = function () {};
    })();
    window.__filmAudio.play();

    var last = performance.now();
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      t += dt;

      var s = TL[0];
      for (var i = 0; i < TL.length; i++) if (t >= TL[i].at) s = TL[i];

      if (s.scene !== activeName) enterScene(s.scene);
      var sc = SC(activeName);

      if (sc && sc.update) sc.update(t, activeGroup, api);
      if (sc && sc.cam) sc.cam(camera, t, api, activeGroup);

      renderer.render(scene, camera);
      drawOverlay(sc && sc.overlay ? sc.overlay : null);
      updateCaption();
      updateHud(s);

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  };

  function updateHud(s) {
    var local = t - s.at;
    setHud("hud-title", null, t < 5.5 && s.scene === "village");
    setHud("hud-big", null, t < 4.2);
    setHud("hud-recap", null, (s.cam === "sunset" || s.cam === "credits") && local > 0.5);
    setHud("hud-finale", null, t >= 176.5);

    if (s.cam === "sunset" || s.cam === "credits") {
      var lines = [
        "Bobo belajar: setiap dunia ada rahsianya sendiri.",
        "Piko belajar: penemuan itu bermaksud berani bertanya.",
        "Terima kasih kerana menemani mereka!"
      ];
      var i = Math.floor((local - 0.5) / 6);
      if (i >= 0 && i < lines.length) {
        setHud("hud-recap", lines[i], true);
      } else if (s.cam === "credits") {
        setHud("hud-recap", null, false);
      }
    }
  }

  window.__film = api;
})();