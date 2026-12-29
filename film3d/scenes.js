// Bobo & Piko: Pensyen Ajaib — babak 3D (scenes)
// Setiap babak: { build(g, api), cam(camera, t, api), overlay?(ctx, t) }
(function () {
  "use strict";
  var S = {};
  window.SCENES = S;

  // lazy accessor: film3d.js sets window.__film after this file loads
  var G = {
    sparkles: function () { return window.__film.sparkles.apply(window.__film, arguments); },
    stars: function () { return window.__film.stars.apply(window.__film, arguments); }
  };

  // ============ VILLAGE (kampung Bobo & Piko) ============
  function buildVillage(g, a) {
    a.setFog(0xcfe8f5, 45, 140);
    a.sun(20, 30, 12, 0, 0, 0, 0xfff3d6, 2.4);
    a.ground(g, 220, 0x7fae5c);
    a.pathStrip(g, 0, 6, 40, 5, 0xd9b98c);
    a.pathStrip(g, 0, 24, 26, 4, 0xd9b98c);

    // rumah
    var houses = [
      [-9, -6, 0xe8d9b0, 1.4], [8, -7, 0xd9c3a0, 1.5],
      [-14, 10, 0xc9b48f, 1.2], [13, 12, 0xe0cfa5, 1.3]
    ];
    houses.forEach(function (h) {
      var m = a.inst("barn", h[0], 0, h[1], h[3], 0);
      if (m) g.add(m);
      var roof = new a.T.Mesh(
        new a.T.ConeGeometry(2.6, 2.2, 4),
        new a.T.MeshStandardMaterial({ color: 0x9c4a2f, roughness: 0.9 }));
      roof.position.set(h[0], h[3] * 2.4, h[1]);
      roof.rotation.y = Math.PI / 4;
      roof.castShadow = true;
      g.add(roof);
    });

    // trees & props
    a.scatter(g, ["nat_pine_tree", "pine", "oak", "nat_broadleaf_tree"],
      26, 120, 11, { keepOut: [0, 0, 14], scale: 1.6 });
    a.scatter(g, ["nat_rock", "nat_grass_tuft_green"], 18, 90, 23,
      { keepOut: [0, 4, 8], scale: 1.4 });
    a.fence(g, -20, -14, 20, -14, 12);

    // windmill
    var wm = a.inst("windmill", 16, 0, -10, 2.2, 0.6);
    if (wm) g.add(wm);

    // Bobo & Piko actors (astronaut = Bobo, king = Piko)
    var bobo = a.actor(g, "astronaut", -1.2, 0, 2, 1.15, 0.4);
    var piko = a.actor(g, "king", 1.4, 0, 3, 1.1, -0.5);
    g.userData.bobo = bobo; g.userData.piko = piko;

    // pen ajaib — glowing pencil (compass as pen stand-in)
    var pen = a.actor(g, "compass", 0, 0.9, 5.5, 1.1, 0);
    if (pen) g.add(pen);
    g.userData.pen = pen;
    var glow = new a.T.PointLight(0x7fe7ff, 2, 12);
    glow.position.set(0, 2, 5.5);
    g.add(glow);
    g.userData.glow = glow;
  }

  S.village = {
    build: buildVillage,
    cam: function (camera, t, a) {
      // wide establishing, slow dolly
      var ang = 0.3 + Math.sin(t * 0.08) * 0.15;
      var r = 26 - Math.min(6, t * 0.6);
      camera.position.set(Math.sin(ang) * r, 9 + Math.sin(t * 0.2) * 1.2, Math.cos(ang) * r);
      camera.lookAt(0, 2, 2);
    },
    overlay: function (c, t) {
      if (t < 8) a_sparkle(c, t, "#ffe9a8", 10);
    }
  };

  function a_sparkle(c, t, col, n) { G.sparkles(c, n || 12, 5, col); }

  // ============ FOREST (Dunia 1: Hutan Purba) ============
  S.forest = {
    build: function (g, a) {
      a.setFog(0xbfe0c8, 35, 110);
      a.sun(14, 26, 8, 0, 0, 0, 0xffe9c0, 2.2);
      a.ground(g, 240, 0x5d8f4a);
      a.scatter(g, ["nat_pine_tree", "pine", "pine-tall", "oak"], 60, 160, 31,
        { keepOut: [0, 0, 10], scale: 2.2 });
      a.scatter(g, ["nat_rock", "nat_grass_tuft_green"], 30, 120, 41,
        { keepOut: [0, 0, 8], scale: 1.5 });
      var fox = a.actor(g, "fox2", 0, 0, 0, 1.1, 0.8);
      g.userData.fox = fox;
      // bobo & piko
      g.userData.bobo = a.actor(g, "astronaut", -3, 0, 4, 1.1, 0.9);
      g.userData.piko = a.actor(g, "king", 3, 0, 4, 1.05, -0.8);
      var glow = new a.T.PointLight(0xffe0a0, 1.6, 14);
      glow.position.set(0, 3, 0); g.add(glow);
    },
    cam: function (camera, t, a) {
      var p = Math.sin(t * 0.15) * 4;
      camera.position.set(10 + p, 6, 14);
      camera.lookAt(0, 1.5, 0);
    },
    overlay: function (c, t) { G.sparkles(c, 14, 8, "#cfe8a0"); }
  };

  // ============ RIVER (Dunia 2: Sungai Ajaib) ============
  S.river = {
    build: function (g, a) {
      a.setFog(0xa8d8ef, 40, 120);
      a.sun(16, 28, 10, 0, 0, 0, 0xfff0d0, 2.4);
      a.ground(g, 240, 0x86b06a);
      // river: long plane of blue
      var river = new a.T.Mesh(
        new a.T.PlaneGeometry(14, 240),
        new a.T.MeshStandardMaterial({ color: 0x3f9fd4, roughness: 0.3, metalness: 0.1 }));
      river.rotation.x = -Math.PI / 2;
      river.position.set(0, 0.05, 0);
      river.receiveShadow = true;
      g.add(river);
      g.userData.river = river;
      a.scatter(g, ["palm", "oak", "nat_broadleaf_tree"], 34, 170, 51,
        { keepOut: [0, 0, 9], scale: 1.8 });
      a.scatter(g, ["nat_rock"], 22, 120, 61, { keepOut: [-9, 0, 3], scale: 1.6 });
      // raft + actors
      var raft = a.actor(g, "raft", 0, 0.2, 0, 1.4, 0);
      g.userData.raft = raft;
      g.userData.bobo = a.actor(g, "astronaut", -1, 0.5, 0, 1, 0);
      g.userData.piko = a.actor(g, "king", 1, 0.5, 0, 0.95, 0);
      if (raft) { raft.add(g.userData.bobo); raft.add(g.userData.piko); }
    },
    cam: function (camera, t, a) {
      var raft = a.scene().getObjectByName ? null : null;
      camera.position.set(14, 8, 16 + Math.sin(t * 0.2) * 3);
      camera.lookAt(0, 1, 0);
    },
    overlay: function (c, t) { G.sparkles(c, 10, 12, "#bfe8ff"); }
  };

  // ============ FARM (Dunia 3) ============
  S.farm = {
    build: function (g, a) {
      a.setFog(0xf5e9c8, 40, 130);
      a.sun(18, 30, 6, 0, 0, 0, 0xfff3d6, 2.4);
      a.ground(g, 240, 0xc9a86a);
      a.scatter(g, ["silo", "windmill", "barn"], 8, 90, 71, { scale: 2 });
      a.scatter(g, ["cow", "sheep"], 16, 120, 81, { scale: 1.4 });
      a.fence(g, -16, -10, 16, -10, 10);
      a.fence(g, -16, 10, 16, 10, 10);
      a.pathStrip(g, 0, 0, 60, 6, 0xb08d5a);
      g.userData.bobo = a.actor(g, "astronaut", -2, 0, 0, 1.1, 0.6);
      g.userData.piko = a.actor(g, "king", 2, 0, 1, 1.05, -0.6);
      a.actor(g, "cow", 0, 0, 6, 1.3, 0.3);
    },
    cam: function (camera, t, a) {
      camera.position.set(16 - Math.sin(t * 0.1) * 3, 9, 18);
      camera.lookAt(0, 2, 0);
    },
    overlay: null
  };

  // ============ STATION (Dunia 4: Stesen Wap) ============
  S.station = {
    build: function (g, a) {
      a.setFog(0xd8cfc0, 40, 130);
      a.sun(12, 26, 14, 0, 0, 0, 0xffe8c8, 2.2);
      a.ground(g, 240, 0x9a9a8a);
      // rails
      var railMat = new a.T.MeshStandardMaterial({ color: 0x6a5a4a, roughness: 0.8 });
      [-1.2, 1.2].forEach(function (x) {
        var r = new a.T.Mesh(new a.T.BoxGeometry(0.3, 0.2, 200), railMat);
        r.position.set(x, 0.1, 0); g.add(r);
      });
      // ties
      for (var z = -90; z < 90; z += 2.4) {
        var tie = new a.T.Mesh(new a.T.BoxGeometry(4, 0.16, 0.7), railMat);
        tie.position.set(0, 0.05, z); g.add(tie);
      }
      var tr = a.actor(g, "steam-train", 0, 0, 0, 2.0, 0);
      g.userData.train = tr;
      var tr2 = a.actor(g, "steam-train2", 0, 0, -14, 2.0, 0);
      if (tr2) g.add(tr2);
      a.actor(g, "bell-tower", -14, 0, 6, 1.8, 0);
      a.actor(g, "geodesic-dome", 14, 0, -6, 2.2, 0);
      g.userData.bobo = a.actor(g, "astronaut", 6, 0, 6, 1.1, -0.6);
      g.userData.piko = a.actor(g, "king", 8, 0, 7, 1.05, -0.4);
    },
    cam: function (camera, t, a) {
      camera.position.set(20, 10, 20 + Math.sin(t * 0.15) * 4);
      camera.lookAt(0, 2, 0);
    },
    overlay: function (c, t) { G.sparkles(c, 8, 15, "#e8e0d0"); }
  };

  // ============ RACE (Dunia 5: Lumba Ajaib) ============
  S.race = {
    build: function (g, a) {
      a.setFog(0xf0d8e8, 40, 130);
      a.sun(16, 28, 10, 0, 0, 0, 0xfff0e0, 2.3);
      a.ground(g, 240, 0x8a8a9a);
      // track
      var track = new a.T.Mesh(
        new a.T.PlaneGeometry(60, 240),
        new a.T.MeshStandardMaterial({ color: 0x5a5a6a, roughness: 0.9 }));
      track.rotation.x = -Math.PI / 2; track.position.y = 0.03;
      track.receiveShadow = true; g.add(track);
      a.scatter(g, ["checkered-flag", "grandstand"], 10, 120, 91, { scale: 1.6 });
      var karts = [];
      for (var i = 0; i < 5; i++) {
        var k = a.actor(g, "go-kart", -8 + i * 4, 0, 2 - i * 2, 1.3, 0);
        if (k) { g.add(k); karts.push(k); }
      }
      g.userData.karts = karts;
      var rc = a.actor(g, "race-car", 0, 0, 10, 1.5, Math.PI);
      if (rc) g.add(rc);
      g.userData.bobo = a.actor(g, "astronaut", -3, 0, 6, 1.1, 0.5);
      g.userData.piko = a.actor(g, "king", 3, 0, 6, 1.05, -0.5);
    },
    cam: function (camera, t, a) {
      camera.position.set(18, 8, 24);
      camera.lookAt(0, 1.5, 0);
    },
    overlay: function (c, t) { G.sparkles(c, 10, 18, "#ffd0e8"); }
  };

  // ============ CAVE (Dunia 6: Gua Kristal) ============
  S.cave = {
    build: function (g, a) {
      a.setFog(0x2a2a4a, 20, 70);
      a.sun(6, 20, 10, 0, 0, 0, 0x8080ff, 1.4);
      a.ground(g, 240, 0x3a3a55);
      // cave walls: ring of rocks
      a.scatter(g, ["nat_rock"], 60, 120, 101, { keepOut: [0, 0, 8], scale: 3 });
      a.scatter(g, ["bat"], 14, 80, 111, { scale: 1.4 });
      // crystals: use blaster? use torch for glow
      a.actor(g, "torch", -4, 0, 2, 1.4, 0);
      a.actor(g, "torch", 4, 0, 2, 1.4, 0);
      var gl = new a.T.PointLight(0x80c0ff, 2.4, 20);
      gl.position.set(0, 4, 0); g.add(gl);
      g.userData.bobo = a.actor(g, "astronaut", -2, 0, 4, 1.1, 0.6);
      g.userData.piko = a.actor(g, "king", 2, 0, 4, 1.05, -0.6);
      var dr = a.actor(g, "dragon", 0, 0, -4, 1.8, 0);
      g.userData.dragon = dr;
    },
    cam: function (camera, t, a) {
      camera.position.set(8, 5, 16);
      camera.lookAt(0, 2, 0);
    },
    overlay: function (c, t) { G.sparkles(c, 16, 21, "#80c0ff"); }
  };

  // ============ SPACE (Dunia 7: Angkasa) ============
  S.space = {
    build: function (g, a) {
      a.setFog(0x060614, 60, 220);
      a.sun(20, 30, 10, 0, 0, 0, 0xa0c0ff, 1.6);
      // earth: big sphere below
      var earth = new a.T.Mesh(
        new a.T.SphereGeometry(30, 32, 24),
        new a.T.MeshStandardMaterial({ color: 0x2a6fb0, roughness: 0.8, emissive: 0x0a2040, emissiveIntensity: 0.4 }));
      earth.position.set(0, -34, -10);
      g.add(earth);
      var moon = new a.T.Mesh(
        new a.T.SphereGeometry(8, 24, 18),
        new a.T.MeshStandardMaterial({ color: 0xcfcfcf, roughness: 1 }));
      moon.position.set(14, 2, -20);
      g.add(moon);
      g.userData.moon = moon;
      a.actor(g, "space-craft", 0, 2, 0, 1.4, 0);
      a.actor(g, "space-craft2", 5, 4, -6, 1.2, 0.5);
      a.actor(g, "cargo-craft", -6, 3, -8, 1.3, -0.4);
      g.userData.bobo = a.actor(g, "astronaut", 2, 1, 2, 1, 0.5);
      g.userData.piko = a.actor(g, "king", -2, 1, 2, 0.95, -0.5);
    },
    cam: function (camera, t, a) {
      camera.position.set(10, 6, 18);
      camera.lookAt(0, 1, -4);
    },
    overlay: function (c, t) { G.stars(c, 90, 3, 0.9); }
  };

  // ============ CASTLE (Dunia 8: Kastil Ajaib) ============
  S.castle = {
    build: function (g, a) {
      a.setFog(0xe8d8f0, 40, 130);
      a.sun(14, 30, 8, 0, 0, 0, 0xffeed0, 2.4);
      a.ground(g, 240, 0x7aa05a);
      a.actor(g, "castle", 0, 0, -8, 2.4, 0);
      a.actor(g, "gazebo", 12, 0, 4, 1.8, 0.4);
      a.scatter(g, ["nat_pine_tree", "oak"], 24, 130, 121, { keepOut: [0, 0, 12], scale: 1.8 });
      a.scatter(g, ["torch"], 8, 40, 131, { keepOut: [0, 0, 4], scale: 1.3 });
      var king = a.actor(g, "king", -3, 0, 2, 1.15, 0.4);
      g.userData.king = king;
      g.userData.bobo = a.actor(g, "astronaut", 3, 0, 3, 1.1, -0.4);
      var chest = a.actor(g, "treasure-chest", 0, 0, 6, 1.4, 0);
      g.userData.chest = chest;
      var gl = new a.T.PointLight(0xffd080, 2, 16);
      gl.position.set(0, 3, 6); g.add(gl);
    },
    cam: function (camera, t, a) {
      camera.position.set(16, 9, 22);
      camera.lookAt(0, 3, 0);
    },
    overlay: function (c, t) { G.sparkles(c, 12, 24, "#ffd080"); }
  };

  // ============ SUNSET / CREDITS (pengakhiran) ============
  S.sunset = {
    build: function (g, a) {
      a.setFog(0xf5b98a, 50, 160);
      a.sun(6, 10, -22, 0, 0, 0, 0xffb070, 2.6);
      a.ground(g, 260, 0x8a7a5c);
      a.scatter(g, ["nat_rock", "oak"], 20, 140, 131, { keepOut: [0, 0, 8], scale: 1.8 });
      var bobo = a.actor(g, "astronaut", -1.5, 0, 2, 1.1, 0.5);
      var piko = a.actor(g, "king", 1.5, 0, 3, 1.05, -0.5);
      g.userData.bobo = bobo; g.userData.piko = piko;
    },
    cam: function (camera, t, a) {
      var ang = 0.2 + t * 0.05;
      camera.position.set(Math.sin(ang) * 24, 10, Math.cos(ang) * 24);
      camera.lookAt(0, 3, 0);
    },
    overlay: function (c, t) { G.sparkles(c, 8, 10, "#ffd9a0"); }
  };

  S.credits = {
    build: function (g, a) {
      a.setFog(0x141026, 80, 260);
      a.sun(20, 30, 10, 0, 0, 0, 0xa0c0ff, 1.4);
      G.stars(c, 300, 60, 0.9);
      var earth = new a.T.Mesh(
        new a.T.SphereGeometry(14, 32, 24),
        new a.T.MeshStandardMaterial({ color: 0x3f6fd4, roughness: 0.6, metalness: 0.1 }));
      earth.position.set(0, -12, -10); g.add(earth);
    },
    cam: function (camera, t, a) {
      camera.position.set(0, 4 + Math.sin(t * 0.15) * 1.5, 30);
      camera.lookAt(0, 2, -6);
    },
    overlay: function (c, t) { G.sparkles(c, 10, 14, "#cfe0ff"); }
  };
})();