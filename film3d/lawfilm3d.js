// Sistem Perundangan Malaysia — filem 3D (bloodmotion, 1280x720, 600 s / 20 babak x 30 s)
// Babak dari lawscenes.js: window.LAWSCENES[name] = { build, update, cam, overlay }
// Audio: window.LAWFILMAUDIO { seek(t), isSpeaking(t), duck(t) }
(function () {
  "use strict";

  var V = { w: 1280, h: 720 };
  var T = window.THREE;
  function SC(name) { return (window.LAWSCENES || {})[name]; }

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

  function $(id) {
    if (typeof document !== "undefined") return document.getElementById(id);
    return { textContent: "", innerHTML: "",
      classList: { toggle: function () {}, add: function () {}, remove: function () {} },
      style: {} };
  }

  // ---------- model store ----------
  var MODELS = {};
  var manifest = [
    "judge", "lawyer", "lawyer-f", "magistrate", "sheriff", "law-student",
    "court-clerk", "bailiff", "juri1", "juri2", "defendant", "witness",
    "judge-bench", "gavel", "law-book", "court-table", "court-chair",
    "court-podium", "prison-cell", "dossier", "scale", "scales", "cuffs",
    "law-plant", "law-banner", "law-poster", "law-screen", "court-rug",
    "court-floor", "court-desk", "court-lamp", "potted-plant", "office-chair",
    "court-sign", "law-gavel", "courthouse", "courthouse-small"
  ];

  // ---------- renderer / scene ----------
  var renderer, scene, camera, sun, hemi, ambient;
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
    scene.fog = new T.Fog(0xd8e6ef, 40, 130);
    scene.background = new T.Color(0xd8e6ef);
    camera = new T.PerspectiveCamera(50, V.w / V.h, 0.1, 500);

    sun = new T.DirectionalLight(0xfff3d6, 2.4);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -40; sun.shadow.camera.right = 40;
    sun.shadow.camera.top = 40; sun.shadow.camera.bottom = -40;
    sun.shadow.camera.far = 180;
    sun.shadow.bias = -0.0004;
    scene.add(sun);
    scene.add(sun.target);

    hemi = new T.HemisphereLight(0xcfe6ff, 0x8a9a7e, 0.9);
    scene.add(hemi);
    ambient = new T.AmbientLight(0xffffff, 0.3);
    scene.add(ambient);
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

  function floorTile(g, x, z, sx, sz, color, y) {
    var m = new T.Mesh(
      new T.BoxGeometry(sx, 0.08, sz),
      new T.MeshStandardMaterial({ color: color, roughness: 0.9 })
    );
    m.position.set(x, (y || 0) + 0.04, z);
    m.receiveShadow = true;
    g.add(m);
    return m;
  }

  function box(g, w, h, d, color, x, y, z, opts) {
    opts = opts || {};
    var m = new T.Mesh(
      new T.BoxGeometry(w, h, d),
      new T.MeshStandardMaterial({
        color: color, roughness: opts.rough != null ? opts.rough : 0.85,
        metalness: opts.metal || 0,
        transparent: !!opts.transparent, opacity: opts.opacity != null ? opts.opacity : 1,
        emissive: opts.emissive || 0x000000, emissiveIntensity: opts.emissiveInt || 0
      })
    );
    m.position.set(x, y, z);
    m.castShadow = !!opts.cast;
    m.receiveShadow = true;
    if (opts.rotY) m.rotation.y = opts.rotY;
    g.add(m);
    return m;
  }

  function wall(g, w, h, d, color, x, y, z) {
    var m = new T.Mesh(
      new T.BoxGeometry(w, h, d),
      new T.MeshStandardMaterial({ color: color, roughness: 0.95 })
    );
    m.position.set(x, y, z);
    m.receiveShadow = true;
    m.castShadow = true;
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

  function light(g, color, intensity, x, y, z, dist) {
    var l = new T.PointLight(color, intensity, dist || 20);
    l.position.set(x, y, z);
    g.add(l);
    return l;
  }

  function actor(g, name, x, y, z, s, rotY) {
    var o = inst(name, x, y, z, s, rotY);
    if (o) o.userData.base = { x: x, y: y, z: z, rotY: rotY || 0 };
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

  // ---------- overlay canvas ----------
  var overlay = $("overlay");
  var ctx = (overlay && overlay.getContext) ? overlay.getContext("2d") : null;

  function drawOverlay(fn) {
    if (!ctx) return;
    ctx.clearRect(0, 0, V.w, V.h);
    if (fn) fn(ctx, t);
  }

  // ---------- HUD ----------
  var titleEl = $("hud-title"), bigEl = $("hud-big"), recEl = $("hud-recap"),
      finEl = $("hud-finale"), capEl = $("hud-caption"),
      badgeEl = $("hud-badge"), cardEl = $("hud-card");

  function show(el, on) { if (el) el.classList.toggle("show", !!on); }

  function setBadge(kind, html) {
    if (!badgeEl) return;
    if (html != null) badgeEl.innerHTML = html;
    if (kind) { badgeEl.className = "badge " + kind + " show"; }
    else badgeEl.classList.remove("show");
  }

  function setCard(html, on) {
    if (!cardEl) return;
    if (html != null) cardEl.innerHTML = html;
    cardEl.classList.toggle("show", !!on);
  }

  function updateCaption() {
    var A = window.LAWFILMAUDIO;
    if (A && A.lines && A.lines.length) {
      var ln = A.lineAt ? A.lineAt(t) : null;
      if (capEl) {
        if (ln && ln.speaker) {
          capEl.innerHTML = '<span class="spk spk-' + ln.speaker + '">' + ln.speaker + '</span> ' + ln.text;
          capEl.classList.add("show");
        } else if (ln) {
          capEl.innerHTML = ln.text;
          capEl.classList.add("show");
        } else capEl.classList.remove("show");
      }
    }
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
    inst: inst, actor: actor, ground: ground, floorTile: floorTile, box: box, wall: wall,
    scatter: scatter, pathStrip: pathStrip, light: light,
    bob: bob, moveAlong: moveAlong,
    clamp: clamp, lerp: lerp, smooth: smooth, easeOut: easeOut,
    mulberry32: mulberry32,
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
    lights: function (hInt, ambInt, hCol, hGnd) {
      if (hInt != null) hemi.intensity = hInt;
      if (ambInt != null) ambient.intensity = ambInt;
      if (hCol) hemi.color.set(hCol);
      if (hGnd) hemi.groundColor.set(hGnd);
    },
    camera: function () { return camera; },
    scene: function () { return scene; },
    T: T,
    model: function (n) { return MODELS[n]; },
    badge: setBadge, card: setCard,
    caption: function (text) { if (capEl) { if (text != null) capEl.innerHTML = text; capEl.classList.toggle("show", !!text); } },
    hudTitle: function (on) { show(titleEl, on); },
    hudBig: function (on) { show(bigEl, on); },
    hudRecap: function (on) { show(recEl, on); },
    hudFinale: function (on) { show(finEl, on); }
  };

  // ---------- film init ----------
  var TL = null;

  window.filmInit = function (timeline) {
    TL = timeline;
    makeRenderer();
    makeScene();

    var done = 0, total = manifest.length;
    var loaded = 0;
    manifest.forEach(function (n) {
      gltfLoad(n);
    });
    function gltfLoad(n) {
      new T.GLTFLoader().load("models/" + n + ".glb", function (gltf) {
        MODELS[n] = gltf.scene;
        loaded++;
      }, undefined, function () { loaded++; });
    }

    // audio
    var au = new Audio("audio/score.mp3");
    au.preload = "auto";
    window.LAWFILMAUDIO = au;
    var started = false;
    function startAudio() {
      if (started) return;
      started = true;
      au.currentTime = 0;
      var p = au.play();
      if (p && p.catch) p.catch(function () { started = false; });
    }
    document.addEventListener("pointerdown", startAudio, { once: true });
    document.addEventListener("keydown", startAudio, { once: true });

    enterScene(TL[0].scene);

    var last = performance.now();
    function frame(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (started && !au.paused) t = au.currentTime;
      else t += dt;
      if (t > TL[TL.length - 1].at + TL[TL.length - 1].dur + 0.5) t = TL[TL.length - 1].at + TL[TL.length - 1].dur + 0.5;

      var s = TL[0];
      for (var i = 0; i < TL.length; i++) if (t >= TL[i].at) s = TL[i];

      if (s.scene !== activeName) enterScene(s.scene);
      var sc = SC(activeName);

      if (sc && sc.update) sc.update(t, activeGroup, api);
      if (sc && sc.cam) sc.cam(camera, t, api, activeGroup);

      var still = !!(sc && sc.still);
      if (!still) frameCount++;
      if (needsRender || !still || frameCount < 2) {
        renderer.render(scene, camera);
        needsRender = false;
      }
      drawOverlay(sc && sc.overlay ? sc.overlay : null);
      updateCaption();
      updateHud(s, sc);

      requestAnimationFrame(frame);
    }

    // Render statik: bab tanpa aksianimasi boleh diguna semula (cache)
    // supaya snapshot & render 60 bab jauh lebih cepat.
    var frameCount = 0, lastKey = "", needsRender = true;

    requestAnimationFrame(frame);
  };

  function updateHud(s, sc) {
    var local = t - s.at;
    var scene = s.scene;
    api.hudTitle(local < 5.5 && scene === "courthouse");
    api.hudBig(local < 4.2 && scene === "courthouse");
    // badge jenis
    if (sc && sc.badgeAt) {
      var b = sc.badgeAt(local);
      if (b) setBadge(b[0], b[1]); else setBadge(null);
    } else if (!sc || !sc.badge) setBadge(null);
    if (sc && sc.badge) setBadge(sc.badge[0], sc.badge[1]);
    // kad fakta
    if (sc && sc.cardAt) {
      var cd = sc.cardAt(local);
      if (cd) setCard(cd, true); else setCard(null, false);
    } else if (!sc || !sc.card) setCard(null, false);
    if (sc && sc.card && !sc.cardAt) setCard(sc.card, true);
    api.hudRecap(local > 24 && scene === "sunset");
    api.hudFinale(local > 24 && scene === "finale");
  }

  window.__lawfilm = api;
})();