/* Enjin utama filem 3D "Sistem Perundangan Malaysia" - 60 babak x 60 saat = 3600 saat.
   Renderer WebGL deterministik: setiap saat boleh di-seek (hf-seek) tanpa keadaan terkumpul. */
(function () {
  "use strict";
  var FILM = window.LAW_FILM, W = window.LAW_WORLD, F = W.F;
  var TIMING = window.LAW_TIMING || {};
  var SMOOTH = F.smooth, LERP = F.lerp;
  var WIDTH = 1280, HEIGHT = 720, CH_DUR = 60;
  var CHAPTERS = FILM.chapters;
  var NCH = CHAPTERS.length;
  var TOTAL = NCH * CH_DUR;
  var HALF_PI = Math.PI / 2;

  // =====================================================================
  // RENDERER / ADEGAN / KAMERA
  // =====================================================================
  var canvas = document.getElementById("gl");
  var renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(WIDTH, HEIGHT, false);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;

  var scene = new THREE.Scene();
  scene.fog = new THREE.Fog(F.C(0xf0a678), 34, 100);
  var camera = new THREE.PerspectiveCamera(40, WIDTH / HEIGHT, 0.1, 240);
  camera.position.set(-1.6, 2.55, 8.5);

  // ---------- langit & pencahayaan ----------
  var SKY = {
    morning: {
      stops: [[0, "#243a6b"], [0.42, "#d9735f"], [0.7, "#f6b47c"], [1, "#ffe3b5"]],
      fog: 0xf0a678, fn: 34, ff: 100, hc: 0xffe2c8, hg: 0x3a3a34, hi: 0.66,
      sc: 0xffc48a, si: 1.8, off: [7.5, 10.5, 6.5], fi: 0.42, exp: 1.08
    },
    day: {
      stops: [[0, "#2f6cc0"], [0.55, "#7cb7ee"], [1, "#d9ecfb"]],
      fog: 0xcfe4f4, fn: 40, ff: 120, hc: 0xffffff, hg: 0x5a6a58, hi: 0.78,
      sc: 0xfff3dc, si: 1.55, off: [6.0, 13.0, 7.0], fi: 0.36, exp: 1.02
    },
    sunset: {
      stops: [[0, "#272c60"], [0.38, "#a04d7a"], [0.68, "#ef8458"], [1, "#ffd08c"]],
      fog: 0xee9566, fn: 36, ff: 108, hc: 0xffd9be, hg: 0x3d2e34, hi: 0.62,
      sc: 0xffa463, si: 1.78, off: [-8.0, 7.8, 5.5], fi: 0.40, exp: 1.06
    },
    interior: {
      stops: [[0, "#0b1322"], [1, "#1d2a3d"]],
      fog: 0x1d2635, fn: 30, ff: 88, hc: 0xfff0dc, hg: 0x3b3844, hi: 0.62,
      sc: 0xfff0d2, si: 1.28, off: [5.2, 11.0, 7.2], fi: 0.40, exp: 1.06
    }
  };
  var skyTex = {};
  for (var sk in SKY) skyTex[sk] = F.makeSky(SKY[sk].stops);
  scene.background = skyTex.morning;
  var curSky = "";

  var hemi = new THREE.HemisphereLight(F.C(0xffe2c8), F.C(0x3a3a34), 0.66);
  scene.add(hemi);
  var sun = new THREE.DirectionalLight(F.C(0xffc48a), 1.8);
  sun.castShadow = true;
  sun.shadow.mapSize.width = 1024;
  sun.shadow.mapSize.height = 1024;
  sun.shadow.camera.left = -15;
  sun.shadow.camera.right = 15;
  sun.shadow.camera.top = 15;
  sun.shadow.camera.bottom = -15;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 48;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.035;
  scene.add(sun);
  scene.add(sun.target);
  var fill = new THREE.DirectionalLight(F.C(0x8fb8ff), 0.40);
  fill.position.set(-8, 6, -5);
  scene.add(fill);
  var sunOff = new THREE.Vector3(7.5, 10.5, 6.5);

  function setSky(key) {
    var k = SKY[key] ? key : "morning";
    if (k === curSky) return;
    curSky = k;
    var cfg = SKY[k];
    scene.background = skyTex[k];
    scene.fog.color.copy(F.C(cfg.fog));
    scene.fog.near = cfg.fn;
    scene.fog.far = cfg.ff;
    hemi.color.copy(F.C(cfg.hc));
    hemi.groundColor.copy(F.C(cfg.hg));
    hemi.intensity = cfg.hi;
    sun.color.copy(F.C(cfg.sc));
    sun.intensity = cfg.si;
    sunOff.set(cfg.off[0], cfg.off[1], cfg.off[2]);
    fill.intensity = cfg.fi;
    renderer.toneMappingExposure = cfg.exp;
  }

  // =====================================================================
  // ZON 3D
  // =====================================================================
  var ZONE_ORDER = ["campus", "library", "court", "parliament", "city", "kampung", "borneo", "syariah", "port"];
  var zones = {};
  for (var zi = 0; zi < ZONE_ORDER.length; zi++) {
    var zn = ZONE_ORDER[zi];
    var refs = W.ZONES[zn].build();
    var zx = zi * 100;
    refs.group.position.set(zx, 0, 0);
    scene.add(refs.group);
    if (refs.waves) {
      for (var wi = 0; wi < refs.waves.length; wi++) refs.waves[wi].y0 = refs.waves[wi].m.position.y;
    }
    zones[zn] = { name: zn, x: zx, refs: refs, idx: zi };
  }

  // =====================================================================
  // PELAKON
  // =====================================================================
  var cast = {};
  var castNames = Object.keys(W.LOOK);
  for (var ci = 0; ci < castNames.length; ci++) {
    var who = castNames[ci];
    var obj = W.makeActor(who);
    obj.visible = false;
    scene.add(obj);
    cast[who] = {
      who: who, obj: obj, phase: ci * 1.31 + 0.45,
      browY: obj.userData.browL.position.y, dz: 0, x: 0, z: 0
    };
  }
  // label peranan untuk sari kata
  var ROLE = {
    aina: "Aina", mei: "Mei", arjun: "Arjun", hafiz: "Hafiz", prof: "Prof. Dr. Farid",
    judge: "Hakim", judge_syariah: "Hakim Syarie", lawyer: "Peguam", mp: "Ahli Parlimen",
    peniaga: "Peniaga", pegawai: "Pegawai", remaja: "Remaja"
  };

  // =====================================================================
  // SUSUN ATUR PELAKON, PENUTUR & KAMERA BAGI SETIAP BABAK
  // =====================================================================
  var OPEN_X = [-2.7, -0.9, 0.9, 2.7];
  var END_X = [-3.2, -1.7, -0.2, 1.3, 2.75];

  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }

  function speakerIndex(ch, li, n) {
    if (typeof ch.presenter === "number") {
      var p = ((ch.presenter % n) + n) % n;
      var seq = [p, (p + 1) % n, p, (p + 2) % n, p, (p + 3) % n];
      return seq[li % seq.length];
    }
    return li % n;
  }

  var layouts = [], cams = [];

  for (var si = 0; si < NCH; si++) {
    var ch = CHAPTERS[si];
    var zone = zones[ch.zone];
    var actors = ch.actors || [];
    var entries = [];
    var judgeSlot = zone.refs.judgeSlot;
    var judgeUsed = false;
    var others = [];
    var modeOpen = (si === 0);
    var modeEnd = (ch.cam === "ending" || si === NCH - 1);

    for (var ai = 0; ai < actors.length; ai++) {
      var it = actors[ai];
      if ((it.who === "judge" || it.who === "judge_syariah") && judgeSlot && !judgeUsed) {
        entries.push({ who: it.who, x: judgeSlot.x, y: judgeSlot.y, z: judgeSlot.z, rot: 0, anim: it.anim || "", judge: true, pending: false });
        judgeUsed = true;
      } else {
        // simpan tempat mengikut tertib asal actors supaya indeks penutur (presenter) kekal sepadan
        entries.push({ who: it.who, x: 0, y: 0, z: 0, rot: 0, anim: it.anim || "", judge: false, pending: true });
        others.push({ who: it.who, anim: it.anim || "" });
      }
    }

    var m = others.length;
    var centerX = (modeOpen || modeEnd) ? -0.2 : (judgeUsed ? -1.7 : -1.65);
    var slots = [];
    var zFront = modeOpen ? 1.15 : (modeEnd ? 1.05 : 1.0);
    if (modeOpen) {
      if (m === OPEN_X.length) slots = OPEN_X.slice();
      else if (m === 1) slots = [-0.2];
      else for (var oi = 0; oi < m; oi++) slots.push(-2.7 + oi * (5.4 / (m - 1)));
    } else if (modeEnd) {
      if (m === END_X.length) slots = END_X.slice();
      else if (m === 1) slots = [-0.2];
      else for (var ei = 0; ei < m; ei++) slots.push(-3.2 + ei * (5.95 / (m - 1)));
    } else if (judgeUsed) {
      if (m === 1) slots = [-2.6];
      else if (m === 2) slots = [-3.4, -1.35];
      else if (m === 3) slots = [-3.8, -2.55, -0.95];
      else if (m === 4) slots = [-4.0, -2.85, -1.7, -0.55];
      else for (var ji = 0; ji < m; ji++) slots.push(-4.2 + ji * 1.08);
    } else {
      if (m === 1) slots = [-2.9];
      else if (m === 2) slots = [-3.1, -1.65];
      else if (m === 3) slots = [-3.75, -2.5, -1.25];
      else if (m === 4) slots = [-4.15, -2.95, -1.75, -0.55];
      else for (var gi = 0; gi < m; gi++) slots.push(-4.2 + gi * 1.15);
    }
    var pend = 0;
    for (var oi2 = 0; oi2 < m; oi2++) {
      while (pend < entries.length && !entries[pend].pending) pend++;
      if (pend >= entries.length) break;
      var ox = slots[oi2];
      var rot = clamp((centerX - ox) * 0.05, -0.16, 0.16);
      entries[pend] = { who: others[oi2].who, x: ox, y: 0, z: zFront, rot: rot, anim: others[oi2].anim, judge: false, pending: false };
    }

    // indeks penutur bagi setiap baris
    var n = entries.length;
    var spk = [];
    var lines = ch.lines || [];
    for (var li = 0; li < lines.length; li++) spk.push(n > 0 ? speakerIndex(ch, li, n) : 0);
    layouts.push({ entries: entries, spk: spk });

    // kamera
    var pos, tgt;
    if (modeOpen) {
      pos = [-0.2, 2.3, 9.7]; tgt = [-0.2, 1.95, 0.0];
    } else if (modeEnd) {
      pos = [-0.3, 2.45, 9.2]; tgt = [-0.3, 1.75, -0.05];
    } else if (ch.zone === "court") {
      if (ch.cam === "close") { pos = [-1.55, 2.35, 7.6]; tgt = [-1.55, 1.85, -0.8]; }
      else { pos = [-1.45, 2.75, 8.9]; tgt = [-1.55, 1.75, -1.1]; }
    } else if (ch.zone === "syariah") {
      if (ch.cam === "close") { pos = [-1.6, 2.3, 7.7]; tgt = [-1.62, 2.0, -0.9]; }
      else { pos = [-1.65, 2.55, 9.0]; tgt = [-1.65, 2.25, -1.2]; }
    } else if (ch.zone === "parliament") {
      if (ch.cam === "close") { pos = [-1.3, 2.2, 7.5]; tgt = [-1.3, 1.55, 0.0]; }
      else { pos = [-1.6, 2.8, 8.8]; tgt = [-1.6, 1.6, -0.5]; }
    } else if (ch.cam === "close") {
      pos = [-1.25, 2.15, 7.45]; tgt = [-1.3, 1.55, 0.0];
    } else {
      pos = [-1.6, 2.55, 8.5]; tgt = [-1.6, 1.45, -0.2];
    }
    var jx = (((si * 13) % 7) - 3) * 0.05;
    var jz = (((si * 7) % 5) - 2) * 0.07;
    pos = [pos[0] + jx, pos[1], pos[2] + jz];
    tgt = [tgt[0] + jx * 0.5, tgt[1], tgt[2]];
    cams.push({ pos: pos, tgt: tgt });
  }

  // =====================================================================
  // MASA & TEMPOH BARIS
  // =====================================================================
  var lineTimes = [];
  for (var st = 0; st < NCH; st++) {
    var chT = CHAPTERS[st];
    var arrT = [];
    for (var lj = 0; lj < chT.lines.length; lj++) {
      var L = chT.lines[lj];
      var tm = TIMING[L.id];
      if (tm && typeof tm.s === "number" && typeof tm.e === "number") {
        arrT.push({ s: tm.s, e: Math.max(tm.s + 0.6, tm.e) });
      } else {
        arrT.push({ s: L.s, e: L.s + L.d });
      }
    }
    lineTimes.push(arrT);
  }

  // =====================================================================
  // CINCIN PENUTUR
  // =====================================================================
  var ringMat = new THREE.MeshBasicMaterial({
    color: F.C(0xffdf9a), transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false
  });
  var ring = new THREE.Mesh(new THREE.RingGeometry(0.44, 0.58, 44), ringMat);
  ring.rotation.x = -HALF_PI;
  ring.visible = false;
  ring.renderOrder = 2;
  scene.add(ring);

  // =====================================================================
  // DOM & KAD
  // =====================================================================
  var $ = function (id) { return document.getElementById(id); };
  var openEl = $("opening"), openInner = $("openInner");
  var endEl = $("endCard"), endInner = $("endInner");
  var chipEl = $("chip"), chipKicker = $("chipKicker"), chipTitle = $("chipTitle");
  var miniChip = $("miniChip"), miniText = $("miniText");
  var cardEl = $("card"), cardTitle = $("cardTitle"), cardBody = $("cardBody");
  var cardMark = cardEl.querySelector(".cardMark");
  var subWrap = $("subWrap"), subPanel = subWrap.querySelector(".subPanel");
  var subWho = $("subWho"), subLang = $("subLang"), subText = $("subText");
  var veilEl = $("veil"), progressEl = $("progress");

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function buildCard(c) {
    var body = "", mark = "&#9670;";
    if (c.kind === "compare") {
      mark = "&#8644;";
      var left = c.left || [], right = c.right || [];
      function col(title, items, alt) {
        var s = '<div class="cmpCol' + (alt ? " alt" : "") + '"><div class="cmpHead">' + esc(title || "") + "</div>";
        for (var i = 0; i < items.length; i++) {
          s += '<div class="cmpItem"><span class="bullet">&#8226;</span><span>' + esc(items[i]) + "</span></div>";
        }
        return s + "</div>";
      }
      body = '<div class="cmp">' + col(c.leftTitle, left, false) + col(c.rightTitle, right, true) + "</div>";
    } else if (c.kind === "flow") {
      mark = "&#9656;";
      var fitems = c.items || [];
      for (var fi = 0; fi < fitems.length; fi++) {
        body += '<div class="flowRow"><div class="flowNum">' + (fi + 1) + '</div><div class="flowText">' + esc(fitems[fi]) + "</div></div>";
      }
    } else if (c.kind === "table") {
      mark = "&#9638;";
      var cols = c.cols || [], rows = c.rows || [];
      body = '<table class="tbl"><thead><tr>';
      for (var ti = 0; ti < cols.length; ti++) body += "<th>" + esc(cols[ti]) + "</th>";
      body += "</tr></thead><tbody>";
      for (var ri = 0; ri < rows.length; ri++) {
        body += "<tr>";
        for (var rj = 0; rj < rows[ri].length; rj++) body += "<td>" + esc(rows[ri][rj]) + "</td>";
        body += "</tr>";
      }
      body += "</tbody></table>";
    } else {
      var items = c.items || [];
      var total = 0;
      for (var ii = 0; ii < items.length; ii++) total += items[ii].length;
      var dense = (items.length >= 5 || total > 210);
      body = '<div' + (dense ? ' class="dense"' : "") + ">";
      for (var ki = 0; ki < items.length; ki++) {
        body += '<div class="cardItem"><span class="num">' + (ki + 1) + "</span><span>" + esc(items[ki]) + "</span></div>";
      }
      body += "</div>";
    }
    return { title: c.title || "", mark: mark, html: body };
  }

  var chapterCards = [];
  for (var cs = 0; cs < NCH; cs++) {
    var cds = CHAPTERS[cs].cards || [];
    var arrC = [];
    for (var ck = 0; ck < cds.length; ck++) {
      var bc = buildCard(cds[ck]);
      arrC.push({ t: cds[ck].t, dur: cds[ck].dur, title: bc.title, mark: bc.mark, html: bc.html });
    }
    chapterCards.push(arrC);
  }

  // =====================================================================
  // ANIMASI PROP DINAMIK
  // =====================================================================
  function animateZone(z, t) {
    var r = z.refs;
    var i, n;
    if (r.clouds) {
      for (i = 0, n = r.clouds.length; i < n; i++) {
        var c = r.clouds[i], ud = c.userData;
        c.position.x = ud.baseX + Math.sin(t * 0.02 * ud.speed + i * 1.7 + z.idx) * ud.range;
      }
    }
    if (r.flags) {
      for (i = 0, n = r.flags.length; i < n; i++) {
        var fl = r.flags[i], fp = fl.userData.phase || i * 1.4;
        fl.rotation.y = 0.08 + 0.24 * Math.sin(t * 2.4 + fp) + 0.08 * Math.sin(t * 5.1 + fp * 1.7);
      }
    }
    if (r.cars) {
      for (i = 0, n = r.cars.length; i < n; i++) {
        var car = r.cars[i];
        var raw = car.x0 + car.dir * car.speed * t + 22;
        car.obj.position.x = ((raw % 44) + 44) % 44 - 22;
        car.obj.rotation.y = car.dir > 0 ? 0 : Math.PI;
      }
    }
    if (r.waves) {
      for (i = 0, n = r.waves.length; i < n; i++) {
        var wv = r.waves[i];
        wv.m.position.y = wv.y0 + 0.045 * Math.sin(t * wv.speed + i * 1.3);
        wv.m.position.x = wv.x0 + 0.22 * Math.sin(t * 0.7 * wv.speed + i);
      }
    }
    if (r.boat) {
      r.boat.position.y = 0.02 + 0.055 * Math.sin(t * 1.6);
      r.boat.rotation.z = 0.035 * Math.sin(t * 1.25 + 0.4);
      r.boat.rotation.x = 0.02 * Math.sin(t * 1.8 + 1.0);
    }
    if (r.ship) {
      r.ship.position.y = 0.04 * Math.sin(t * 0.8);
      r.ship.rotation.z = 0.008 * Math.sin(t * 0.72);
    }
    if (r.fountainJet) {
      r.fountainJet.scale.y = 1 + 0.16 * Math.sin(t * 4.4);
    }
    if (r.globe) {
      r.globe.rotation.y = t * 0.25;
    }
    if (r.bulbs) {
      for (i = 0, n = r.bulbs.length; i < n; i++) {
        r.bulbs[i].emissiveIntensity = 1.6 + 0.14 * Math.sin(t * 2.0 + i * 1.3);
      }
    }
  }

  // =====================================================================
  // POSE PELAKON
  // =====================================================================
  function poseActor(e, a, lt, speaking, env, spkX, ringOut) {
    var u = a.obj.userData;
    var ph = a.phase;
    var walkFade = e.anim === "walk" ? (1 - SMOOTH(3.0, 3.9, lt)) : 0;
    var dz = e.anim === "walk" ? 0.5 * (1 - SMOOTH(0, 3.7, lt)) : 0;
    a.dz = dz;
    var cheerFade = e.anim === "cheer" ? (1 - SMOOTH(4.3, 6.3, lt)) : 0;
    var bob = 0.016 * Math.sin(lt * 1.5 + ph);
    if (cheerFade > 0) bob += 0.035 * cheerFade * Math.abs(Math.sin(lt * 3.3 + ph));
    if (walkFade > 0) bob += 0.028 * walkFade * Math.abs(Math.sin(lt * 6.0 + ph));
    if (speaking) bob += 0.012 * env;
    a.obj.position.set(a.wx + e.x, e.y + bob, e.z + dz);
    a.obj.rotation.set(0, e.rot, 0);

    // kaki
    var lsw = Math.sin(lt * 6.0 + ph) * 0.52 * walkFade;
    u.legL.rotation.x = lsw;
    u.legR.rotation.x = -lsw;

    // tangan
    var axL = 0.035 * Math.sin(lt * 1.2 + ph);
    var axR = 0.035 * Math.sin(lt * 1.2 + ph + 0.9);
    var azL = -0.13, azR = 0.13;
    if (speaking) {
      var beat = 0.35 + 0.65 * env;
      axR -= (0.32 + 0.62 * beat);
      axL -= (0.10 + 0.36 * beat * (0.5 + 0.5 * Math.sin(lt * 2.2 + ph)));
      azR += 0.20 * beat;
      azL -= 0.10 * beat;
    }
    if (walkFade > 0) {
      axL = LERP(axL, lsw, walkFade);
      axR = LERP(axR, -lsw, walkFade);
    }
    if (cheerFade > 0) {
      axR = LERP(axR, -2.45 + 0.24 * Math.sin(lt * 5.2 + ph), cheerFade);
      axL = LERP(axL, -2.32 + 0.24 * Math.sin(lt * 5.2 + ph + 1.3), cheerFade);
      azR = LERP(azR, 0.42, cheerFade);
      azL = LERP(azL, -0.42, cheerFade);
    }
    if (e.anim === "explain") {
      if (!speaking) {
        axR = -0.52 + 0.17 * Math.sin(lt * 1.9 + ph);
        axL = -0.40 + 0.17 * Math.sin(lt * 1.9 + ph + 0.9);
      } else {
        axR -= 0.12;
        axL -= 0.10;
      }
      azR = LERP(azR, 0.30 + 0.08 * Math.sin(lt * 1.5 + ph), 0.75);
      azL = LERP(azL, -0.30 - 0.08 * Math.sin(lt * 1.5 + ph), 0.75);
    } else if (e.anim === "point") {
      axL = LERP(axL, -1.02 + 0.06 * Math.sin(lt * 1.6 + ph) - (speaking ? 0.16 * env : 0), 0.85);
      azL = LERP(azL, 0.30, 0.85);
      if (!speaking) axR = -0.28 + 0.08 * Math.sin(lt * 1.4 + ph);
    } else if (e.anim === "argue") {
      var w = speaking ? 0.62 : 1.0;
      axR = LERP(axR, -0.72 + 0.32 * Math.sin(lt * 3.4 + ph) - (speaking ? 0.28 * env : 0), w);
      axL = LERP(axL, -0.62 - 0.32 * Math.sin(lt * 3.4 + ph) - (speaking ? 0.24 * env : 0), w);
      azR = LERP(azR, 0.24, w);
      azL = LERP(azL, -0.24, w);
    } else if (e.anim === "judge") {
      var cyc = ((lt * 0.36 + ph * 0.21) % 1 + 1) % 1;
      var raise = SMOOTH(0.08, 0.56, cyc) * (1 - SMOOTH(0.62, 0.72, cyc));
      axR = -0.42 - 1.05 * raise + 0.05 * Math.sin(lt * 1.2 + ph);
      azR = 0.27 + 0.12 * raise;
      axL = -0.22 + 0.05 * Math.sin(lt * 1.1 + ph + 0.5);
      azL = -0.20;
    }
    u.armL.rotation.x = axL;
    u.armL.rotation.z = azL;
    u.armR.rotation.x = axR;
    u.armR.rotation.z = azR;

    // kepala
    var lookY = 0;
    if (!speaking && spkX !== null && e.anim !== "judge") {
      lookY = clamp((spkX - e.x) * 0.09, -0.3, 0.3);
    }
    var nod = speaking ? 0.045 * Math.sin(lt * 3.1 + ph) * (0.4 + 0.6 * env) : 0.02 * Math.sin(lt * 1.1 + ph);
    var hx = 0.03 * Math.sin(lt * 0.9 + ph * 1.3) + nod;
    var hy = 0.09 * Math.sin(lt * 0.62 + ph) * (speaking ? 0.4 : 1) + lookY;
    if (e.anim === "judge") {
      hx = 0.09 + 0.03 * Math.sin(lt * 0.9 + ph);
      hy = 0.07 * Math.sin(lt * 0.45 + ph);
    }
    u.head.rotation.set(hx, hy, 0.025 * Math.sin(lt * 0.8 + ph * 0.7));

    // kening & mulut
    var talk = speaking ? env : 0;
    u.browL.rotation.z = -0.08 - 0.10 * talk;
    u.browR.rotation.z = 0.08 + 0.10 * talk;
    u.browL.position.y = a.browY + 0.018 * talk;
    u.browR.position.y = a.browY + 0.018 * talk;
    if (speaking) u.mouth.scale.set(1.05, 0.28 + 0.92 * env, 0.28 + 0.22 * env);
    else u.mouth.scale.set(1.05, 0.28 + 0.03 * Math.sin(lt * 1.7 + ph), 0.28);

    if (ringOut) {
      ringOut.x = e.x; ringOut.y = e.y; ringOut.z = e.z + dz;
    }
  }

  // =====================================================================
  // TEKS & KEADAAN UI (cache untuk elak tulisan DOM berulang)
  // =====================================================================
  var cur = {};
  function setText(el, key, val) {
    if (cur[key] !== val) { cur[key] = val; el.textContent = val; }
  }

  // =====================================================================
  // GELUNG FRAME
  // =====================================================================
  function frame(time) {
    var t = Math.max(0, Math.min(TOTAL - 0.02, time));
    var si = Math.min(NCH - 1, Math.floor(t / CH_DUR));
    var lt = t - si * CH_DUR;
    var ch = CHAPTERS[si];
    var z = zones[ch.zone];
    var lay = layouts[si];
    var ltArr = lineTimes[si];
    var endingPhase = (si === NCH - 1 && lt >= 56.45);
    var endOn = endingPhase && lt < 59.45;

    // langit, lampu, zon
    setSky(ch.sky || "morning");
    for (var zk in zones) zones[zk].refs.group.visible = (zk === ch.zone);
    sun.position.set(z.x + sunOff.x, sunOff.y, sunOff.z);
    sun.target.position.set(z.x, 0, -0.8);
    sun.target.updateMatrixWorld();
    fill.position.set(z.x - 8, 6, -5);

    // prop dinamik zon aktif
    animateZone(z, t);

    // kamera (push-in perlahan + drift lembut)
    var cm = cams[si];
    var k = 1 - 0.045 * SMOOTH(3, 57, lt);
    var cxp = cm.tgt[0] + (cm.pos[0] - cm.tgt[0]) * k;
    var cyp = cm.tgt[1] + (cm.pos[1] - cm.tgt[1]) * k;
    var czp = cm.tgt[2] + (cm.pos[2] - cm.tgt[2]) * k;
    camera.position.set(z.x + cxp + Math.sin(t * 0.13 + si) * 0.06, cyp + Math.sin(t * 0.09 + si * 1.7) * 0.025, czp);
    camera.lookAt(z.x + cm.tgt[0], cm.tgt[1], cm.tgt[2]);
    camera.updateMatrixWorld();

    // baris aktif
    var lines = ch.lines || [];
    var lineIdx = -1;
    for (var li = 0; li < lines.length; li++) {
      if (lt >= ltArr[li].s - 0.08 && lt <= ltArr[li].e + 0.14) { lineIdx = li; break; }
    }
    var envFade = 0, env = 0;
    var spkEntryIdx = -1;
    if (lineIdx >= 0) {
      var ts = ltArr[lineIdx];
      envFade = SMOOTH(ts.s - 0.05, ts.s + 0.08, lt) * (1 - SMOOTH(ts.e - 0.05, ts.e + 0.06, lt));
      if (envFade < 0) envFade = 0;
      var osc = 0.5 + 0.5 * Math.sin(t * 10.9 + 1.7 * Math.sin(t * 3.3));
      env = envFade * (0.18 + 0.82 * Math.pow(osc, 1.35));
      spkEntryIdx = lay.spk[lineIdx] || 0;
    }

    // pelakon
    for (var cn in cast) {
      if (cast[cn].obj.visible) cast[cn].obj.visible = false;
    }
    var spkE = spkEntryIdx >= 0 ? lay.entries[spkEntryIdx] : null;
    var spkX = spkE ? spkE.x : null;
    var ringOut = { x: 0, y: 0, z: 0 };
    var ringHas = false;
    for (var ei = 0; ei < lay.entries.length; ei++) {
      var e = lay.entries[ei];
      var a = cast[e.who];
      if (!a) continue;
      a.wx = z.x;
      a.x = e.x;
      a.z = e.z;
      a.obj.visible = true;
      var speaking = (ei === spkEntryIdx) && envFade > 0.01;
      poseActor(e, a, lt, speaking, env, spkX, (ei === spkEntryIdx && envFade > 0.01) ? ringOut : null);
      if (ei === spkEntryIdx && envFade > 0.01) ringHas = true;
    }
    if (ringHas) {
      ring.visible = true;
      ring.position.set(z.x + ringOut.x, ringOut.y + 0.035, ringOut.z);
      ring.scale.setScalar(1 + 0.05 * Math.sin(t * 3.1));
      ringMat.opacity = 0.72 * envFade * (0.75 + 0.25 * Math.sin(t * 4.2));
    } else {
      ring.visible = false;
      ringMat.opacity = 0;
    }

    renderer.render(scene, camera);

    // ---------- UI: veil & progress ----------
    var veil = Math.max(1 - SMOOTH(0, 0.45, lt), SMOOTH(59.5, 60, lt));
    veilEl.style.opacity = veil.toFixed(3);
    progressEl.style.width = (t / TOTAL * 100).toFixed(3) + "%";

    // ---------- pembuka ----------
    var openOn = (t > 0.2 && t < 4.92);
    openEl.style.display = openOn ? "flex" : "none";
    if (openOn) {
      var oIn = SMOOTH(0.25, 0.85, t);
      var oOut = SMOOTH(4.3, 4.9, t);
      openInner.style.opacity = (oIn * (1 - oOut)).toFixed(3);
      openInner.style.transform = "translateY(" + ((1 - oIn) * 26 - oOut * 20).toFixed(1) + "px)";
    }

    // ---------- penutup ----------
    endEl.style.display = endOn ? "flex" : "none";
    if (endOn) {
      var eIn = SMOOTH(56.6, 57.35, lt);
      endInner.style.opacity = eIn.toFixed(3);
      endInner.style.transform = "translateY(" + ((1 - eIn) * 24).toFixed(1) + "px)";
    }

    // ---------- cip babak (intro) ----------
    var chipOn = (si >= 1 && lt > 0.5 && lt < 4.6 && !endingPhase);
    chipEl.style.display = chipOn ? "block" : "none";
    if (chipOn) {
      setText(chipKicker, "chipKicker", "BAB " + (si + 1) + "/" + NCH + "  \u00b7  " + ch.topic);
      setText(chipTitle, "chipTitle", ch.title);
      var cIn = SMOOTH(0.55, 0.95, lt), cOut = SMOOTH(4.15, 4.55, lt);
      chipEl.style.opacity = (cIn * (1 - cOut)).toFixed(3);
      chipEl.style.transform = "translateY(" + ((1 - cIn) * 12 - cOut * 10).toFixed(1) + "px)";
    }

    // ---------- mini cip berterusan ----------
    // (disembunyikan sewaktu cip intro / dedahan veil supaya tiada teks bertindih atau terhalang)
    var miniOn = ((si > 0 && lt > 4.7) || (si === 0 && lt > 5.0)) && !endingPhase;
    miniChip.style.display = miniOn ? "block" : "none";
    if (miniOn) {
      setText(miniText, "miniText", ch.topic + "  \u00b7  " + ch.title);
    }

    // ---------- kad maklumat ----------
    var actCard = -1, actKey = "";
    var cArr = chapterCards[si];
    for (var c2 = 0; c2 < cArr.length; c2++) {
      var cc = cArr[c2];
      if (lt >= cc.t - 0.25 && lt <= cc.t + cc.dur + 0.15) {
        if (!endingPhase) actCard = c2;
        break;
      }
    }
    if (actCard >= 0) {
      var cd = cArr[actCard];
      actKey = si + ":" + actCard;
      cardEl.style.display = "block";
      if (cur.cardKey !== actKey) {
        cur.cardKey = actKey;
        cardTitle.textContent = cd.title;
        cardBody.innerHTML = cd.html;
        cardMark.innerHTML = cd.mark;
      }
      var kIn = SMOOTH(cd.t - 0.25, cd.t + 0.06, lt);
      var kOut = SMOOTH(cd.t + cd.dur - 0.05, cd.t + cd.dur + 0.15, lt);
      var kOp = kIn * (1 - kOut);
      cardEl.style.opacity = kOp.toFixed(3);
      cardEl.style.transform = "translateX(" + ((1 - kIn) * 26 - kOut * 20).toFixed(1) + "px)";
    } else {
      cardEl.style.display = "none";
      cur.cardKey = "";
    }

    // ---------- sari kata ----------
    var subOn = (lineIdx >= 0 && !endingPhase);
    subWrap.style.display = subOn ? "flex" : "none";
    if (subOn) {
      var L2 = lines[lineIdx], t2 = ltArr[lineIdx];
      var whoTxt = ROLE[lay.entries[lay.spk[lineIdx]].who] || "";
      var isEn = L2.v === "en";
      setText(subWho, "subWho", whoTxt);
      setText(subLang, "subLang", "DBG spk" + lay.spk[lineIdx] + " ringx" + ringOut.x.toFixed(1) + " [" + lay.entries.map(function (q) { return q.who.slice(0, 3) + "=" + q.x.toFixed(1); }).join(" ") + "]");
      setText(subText, "subText", L2.sub || L2.text || "");
      var subStr = L2.sub || L2.text || "";
      var cls = (subStr.length > 215 ? "xlong" : (subStr.length > 150 ? "long" : ""));
      if (cur.subCls !== cls) {
        cur.subCls = cls;
        subWrap.className = cls;
      }
      var sIn = SMOOTH(t2.s - 0.08, t2.s + 0.06, lt);
      var sOut = SMOOTH(t2.e - 0.02, t2.e + 0.14, lt);
      var sFade = sIn * (1 - sOut);
      subPanel.style.opacity = sFade.toFixed(3);
      subPanel.style.transform = "translateY(" + ((1 - sIn) * 12 + sOut * 7).toFixed(1) + "px)";
    }
  }

  window.__timelines = {};
  window.addEventListener("hf-seek", function (e) {
    var tt = 0;
    if (e && e.detail && typeof e.detail.time === "number") tt = e.detail.time;
    frame(tt);
  });
  frame(0);
})();
