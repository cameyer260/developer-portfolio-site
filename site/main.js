(function () {
  var PROMPT = "~/christopher-meyer";
  var EYE_W = 18;
  var GAP = 6;
  var COLS = EYE_W * 2 + GAP;
  var ROWS = 34;

  var frames = {
    left: [
      "..................",
      ".......OOOO.......",
      ".....OORRRROO.....",
      "....ORRWWWWRRO....",
      "....ORWWWWWWRO....",
      "...ORWWWWWWWWRO...",
      "...ORWWWWWWWWRO...",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "..ORWDDDWWWWWWRO..",
      ".ORWDBBBDWWWWWWRO.",
      ".ORWDBBBBDWWWWWRO.",
      ".ORDBBPPBDWWWWWRO.",
      ".ORDBPPHBDWWWWWRO.",
      ".ORDBPPHPBDWWWWRO.",
      ".ORDBPPPPBDWWWWRO.",
      ".ORDPPPPPBDWWWWRO.",
      ".ORDPPPPPBDWWWWRO.",
      ".ORDBPPPPBDWWWWRO.",
      ".ORDBPPPBDWWWWWRO.",
      ".ORDBPPPBDWWWWWRO.",
      ".ORWDBBBBDWWWWWRO.",
      "..ORDDBBDWWWWWRO..",
      "..ORWWDDWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "...ORWWWWWWWWRO...",
      "...ORWWWWWWWWRO...",
      "....ORWWWWWWRO....",
      "....ORRWWWWRRO....",
      ".....OORRRROO.....",
      ".......OOOO.......",
      ".................."
    ],
    right: [
      "..................",
      ".......OOOO.......",
      ".....OORRRROO.....",
      "....ORRWWWWRRO....",
      "....ORWWWWWWRO....",
      "...ORWWWWWWWWRO...",
      "...ORWWWWWWWWRO...",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWDDDWRO..",
      ".ORWWWWWWDBBBDWRO.",
      ".ORWWWWWDBBBBDWRO.",
      ".ORWWWWWDBPPBBDRO.",
      ".ORWWWWWDBPPHBDRO.",
      ".ORWWWWDBPPPHBDRO.",
      ".ORWWWWDBPPPPBDRO.",
      ".ORWWWWDBPPPPPDRO.",
      ".ORWWWWDBPPPPPDRO.",
      ".ORWWWWDBPPPPBDRO.",
      ".ORWWWWWDBPPPBDRO.",
      ".ORWWWWWDBPPPBDRO.",
      ".ORWWWWWDBBBBDWRO.",
      "..ORWWWWWDBBDDRO..",
      "..ORWWWWWWDDWWRO..",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "...ORWWWWWWWWRO...",
      "...ORWWWWWWWWRO...",
      "....ORWWWWWWRO....",
      "....ORRWWWWRRO....",
      ".....OORRRROO.....",
      ".......OOOO.......",
      ".................."
    ],
    center: [
      "..................",
      ".......OOOO.......",
      ".....OORRRROO.....",
      "....ORRWWWWRRO....",
      "....ORWWWWWWRO....",
      "...ORWWWWWWWWRO...",
      "...ORWWWWWWWWRO...",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWDDWWWWRO..",
      ".ORWWWWDBBDWWWWRO.",
      ".ORWWWDBBBBDWWWRO.",
      ".ORWWWDBPPBDWWWRO.",
      ".ORWWDBPPHPBDWWRO.",
      ".ORWWDBPPHPBDWWRO.",
      ".ORWWDBPPPPBDWWRO.",
      ".ORWWDBPPPPBDWWRO.",
      ".ORWWDBPPPPBDWWRO.",
      ".ORWWDBPPPPBDWWRO.",
      ".ORWWDBPPPPBDWWRO.",
      ".ORWWWDBPPBDWWWRO.",
      ".ORWWWDBBBBDWWWRO.",
      "..ORWWWDBBDWWWRO..",
      "..ORWWWWDDWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "..ORWWWWWWWWWWRO..",
      "...ORWWWWWWWWRO...",
      "...ORWWWWWWWWRO...",
      "....ORWWWWWWRO....",
      "....ORRWWWWRRO....",
      ".....OORRRROO.....",
      ".......OOOO.......",
      ".................."
    ],
    halfLeft: [
      "..................",
      ".......OOOO.......",
      ".....OOLLLLOO.....",
      "....OLLLLLLLLO....",
      "....OLLLLLLLLO....",
      "...OLLLLLLLLLLO...",
      "...OLLLLLLLLLLO...",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      ".OLLLLLLLLLLLLLLO.",
      ".OLLLLLLLLLLLLLLO.",
      ".OLLLLLLLLLLLLLLO.",
      ".OLLLLLLLLLLLLLLO.",
      ".OOOOOOOOOOOOOOOO.",
      ".ORDBPPPPBDWWWWRO.",
      ".ORDPPPPPBDWWWWRO.",
      ".ORDPPPPPBDWWWWRO.",
      ".ORDBPPPPBDWWWWRO.",
      ".ORDBPPPBDWWWWWRO.",
      ".OOOOOOOOOOOOOOOO.",
      ".OLLLLLLLLLLLLLLO.",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "...OLLLLLLLLLLO...",
      "...OLLLLLLLLLLO...",
      "....OLLLLLLLLO....",
      "....OLLLLLLLLO....",
      ".....OOLLLLOO.....",
      ".......OOOO.......",
      ".................."
    ],
    halfRight: [
      "..................",
      ".......OOOO.......",
      ".....OOLLLLOO.....",
      "....OLLLLLLLLO....",
      "....OLLLLLLLLO....",
      "...OLLLLLLLLLLO...",
      "...OLLLLLLLLLLO...",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      ".OLLLLLLLLLLLLLLO.",
      ".OLLLLLLLLLLLLLLO.",
      ".OLLLLLLLLLLLLLLO.",
      ".OLLLLLLLLLLLLLLO.",
      ".OOOOOOOOOOOOOOOO.",
      ".ORWWWWDBPPPPBDRO.",
      ".ORWWWWDBPPPPPDRO.",
      ".ORWWWWDBPPPPPDRO.",
      ".ORWWWWDBPPPPBDRO.",
      ".ORWWWWWDBPPPBDRO.",
      ".OOOOOOOOOOOOOOOO.",
      ".OLLLLLLLLLLLLLLO.",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "...OLLLLLLLLLLO...",
      "...OLLLLLLLLLLO...",
      "....OLLLLLLLLO....",
      "....OLLLLLLLLO....",
      ".....OOLLLLOO.....",
      ".......OOOO.......",
      ".................."
    ],
    half: [
      "..................",
      ".......OOOO.......",
      ".....OOLLLLOO.....",
      "....OLLLLLLLLO....",
      "....OLLLLLLLLO....",
      "...OLLLLLLLLLLO...",
      "...OLLLLLLLLLLO...",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      ".OLLLLLLLLLLLLLLO.",
      ".OLLLLLLLLLLLLLLO.",
      ".OLLLLLLLLLLLLLLO.",
      ".OLLLLLLLLLLLLLLO.",
      ".OOOOOOOOOOOOOOOO.",
      ".ORWWDBPPPPBDWWRO.",
      ".ORWWDBPPPPBDWWRO.",
      ".ORWWDBPPPPBDWWRO.",
      ".ORWWDBPPPPBDWWRO.",
      ".ORWWDBPPPPBDWWRO.",
      ".OOOOOOOOOOOOOOOO.",
      ".OLLLLLLLLLLLLLLO.",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "..OLLLLLLLLLLLLO..",
      "...OLLLLLLLLLLO...",
      "...OLLLLLLLLLLO...",
      "....OLLLLLLLLO....",
      "....OLLLLLLLLO....",
      ".....OOLLLLOO.....",
      ".......OOOO.......",
      ".................."
    ],
    closed: [
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "...OOOOOOOOOOOO...",
      "..OOOOOOOOOOOOOO..",
      "..OLLLLLLLLLLLLO..",
      "...OOOOOOOOOOOO...",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      "..................",
      ".................."
    ]
  };

  var typed = document.getElementById("typed");
  var brandText = document.querySelector(".brand-text");
  var canvas = document.getElementById("eyes");
  var eyesEl = canvas.parentElement;
  var toggle = document.getElementById("theme-toggle");
  var form = document.getElementById("email-form");
  var ctx = canvas.getContext("2d", { alpha: true });
  var heroCanvas = document.getElementById("hero-eyes");
  var heroCtx = heroCanvas ? heroCanvas.getContext("2d", { alpha: true }) : null;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // Set by the <head> script. site-seen: an earlier page in this tab already typed the name.
  // page-seen: this page already played its entrance in this tab.
  var siteSeen = document.documentElement.classList.contains("site-seen");
  var pageSeen = document.documentElement.classList.contains("page-seen");
  // Wall-clock ms, so looping animations can carry their timing from one page load to the next.
  var EPOCH = performance.timeOrigin || Date.now() - performance.now();
  var currentFrame = "center";
  var raf = 0;
  var eyesIn = false;
  // Hero dot matrix: `lit` is how many rows have scanned in; unlit cells show as faint dots.
  var hero = { pitch: 6, lit: reduce || pageSeen ? ROWS : 0, painted: "" };
  // Both pairs hold still briefly once they're fully drawn, then start moving together.
  var GAZE_HOLD_MS = 700;
  var GAZE_KEY = "eyes-gaze";
  var eyesSettled = false;
  var heroDone = !heroCtx || reduce || pageSeen;
  var gazeQueued = false;
  var gazeReady = false;
  var gazeStart = 0;
  var gazeFrom = 0;
  var THEME_BG = { light: "#f8f6f4", dark: "#141210" };

  function sessionGet(key) {
    try {
      return JSON.parse(sessionStorage.getItem(key));
    } catch (e) {
      return null;
    }
  }

  function sessionSet(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (e) {}
  }

  function themeName() {
    return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  // Header eyes: coral iris, berry ring, warm whites.
  function palette() {
    return {
      O: themeName() === "dark" ? "#0c0a09" : "#1a1214",
      R: "#efc2c6",
      W: "#fffaf8",
      L: "#f8bcc1",
      D: "#983453",
      B: "#e57981",
      P: "#1d0b10",
      H: "#ffffff",
    };
  }

  // Hero eyes as a dot-matrix display: "." is an unlit cell.
  function dotPalette() {
    if (themeName() === "dark") {
      return {
        ".": "rgba(243, 239, 234, 0.07)",
        O: "#e57981",
        R: "#9f4f58",
        W: "#3b2e2c",
        L: "#c4646d",
        D: "#f3a2a9",
        B: "#e57981",
        P: "#6b2238",
        H: "#fbe9ea",
      };
    }
    return {
      ".": "rgba(0, 0, 0, 0.06)",
      O: "#d35f68",
      R: "#f2b3b8",
      W: "#f3e1df",
      L: "#f5b1b7",
      D: "#b8475a",
      B: "#e57981",
      P: "#6b1d38",
      H: "#fdf4f2",
    };
  }

  function resizeEyes() {
    var px = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--px")) || 2;
    var dpr = Math.max(1, Math.round(window.devicePixelRatio || 1));
    var cssW = COLS * px;
    var cssH = ROWS * px;
    canvas.style.width = cssW + "px";
    canvas.style.height = cssH + "px";
    eyesEl.style.setProperty("--eyes-slot", cssW + "px");
    canvas.width = Math.round(cssW * dpr);
    canvas.height = Math.round(cssH * dpr);
    ctx.setTransform(dpr * px, 0, 0, dpr * px, 0, 0);
    ctx.imageSmoothingEnabled = false;
  }

  function resizeHero() {
    if (!heroCtx) return;
    var pitch = parseFloat(getComputedStyle(heroCanvas.parentElement).getPropertyValue("--pitch")) || 6;
    var dpr = window.devicePixelRatio || 1;
    var cssW = COLS * pitch;
    var cssH = ROWS * pitch;
    hero.pitch = pitch;
    hero.painted = "";
    heroCanvas.style.width = cssW + "px";
    heroCanvas.style.height = cssH + "px";
    heroCanvas.width = Math.round(cssW * dpr);
    heroCanvas.height = Math.round(cssH * dpr);
    heroCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function blit(rows, originX, colors) {
    for (var y = 0; y < rows.length; y++) {
      var row = rows[y];
      for (var x = 0; x < row.length; x++) {
        var ch = row.charAt(x);
        if (ch === "." || !colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(originX + x, y, 1, 1);
      }
    }
  }

  var pose = { shift: -2.4, lid: 0 };
  var CX = (EYE_W - 1) / 2;
  var CY = (ROWS - 1) / 2;

  function maskEllipse(cx, cy, rx, ry) {
    var m = [];
    for (var y = 0; y < ROWS; y++) {
      var row = new Array(EYE_W);
      for (var x = 0; x < EYE_W; x++) {
        row[x] = rx > 0 && ry > 0 &&
          ((x - cx) / rx) * ((x - cx) / rx) + ((y - cy) / ry) * ((y - cy) / ry) <= 1;
      }
      m.push(row);
    }
    return m;
  }

  function maskEdge(m) {
    var e = [];
    for (var y = 0; y < ROWS; y++) {
      var row = new Array(EYE_W);
      for (var x = 0; x < EYE_W; x++) {
        row[x] = m[y][x] && (
          x === 0 || y === 0 || x === EYE_W - 1 || y === ROWS - 1 ||
          !m[y][x - 1] || !m[y][x + 1] || !m[y - 1][x] || !m[y + 1][x]
        );
      }
      e.push(row);
    }
    return e;
  }

  function eyeGrid(shift, lid) {
    var eye = maskEllipse(CX, CY, 8.15, 16.2);
    var iris = maskEllipse(CX + shift, CY + 0.4, 4.1, 7.3);
    var pupil = maskEllipse(CX + shift, CY + 0.6, 2.15, 4.6);
    var y, x;
    for (y = 0; y < ROWS; y++) {
      for (x = 0; x < EYE_W; x++) {
        if (!eye[y][x]) {
          iris[y][x] = false;
          pupil[y][x] = false;
        } else if (!iris[y][x]) {
          pupil[y][x] = false;
        }
      }
    }
    var eyeEdge = maskEdge(eye);
    var irisEdge = maskEdge(iris);
    var grid = [];
    for (y = 0; y < ROWS; y++) {
      var row = new Array(EYE_W);
      for (x = 0; x < EYE_W; x++) {
        row[x] = ".";
        if (!eye[y][x]) continue;
        if (eyeEdge[y][x]) row[x] = "O";
        else {
          var rim = (x > 0 && eyeEdge[y][x - 1]) || (x < EYE_W - 1 && eyeEdge[y][x + 1]) ||
            (y > 0 && eyeEdge[y - 1][x]) || (y < ROWS - 1 && eyeEdge[y + 1][x]);
          row[x] = rim ? "R" : "W";
        }
        if (iris[y][x]) row[x] = irisEdge[y][x] ? "D" : "B";
        if (pupil[y][x]) row[x] = "P";
      }
      grid.push(row);
    }
    var miny = ROWS;
    var maxy = -1;
    var maxx = -1;
    for (y = 0; y < ROWS; y++) {
      for (x = 0; x < EYE_W; x++) {
        if (!pupil[y][x]) continue;
        if (y < miny) miny = y;
        if (y > maxy) maxy = y;
        if (x > maxx) maxx = x;
      }
    }
    if (maxx >= 0) {
      var hy = miny + Math.max(1, Math.floor((maxy - miny) / 5));
      var hx = maxx - 1;
      for (var dy = 0; dy < 2; dy++) {
        var yy = hy + dy;
        if (yy >= 0 && yy < ROWS && hx >= 0 && hx < EYE_W && pupil[yy][hx]) grid[yy][hx] = "H";
      }
    }
    if (lid === 1) {
      var lidY = Math.floor(CY - 1);
      var lowY = Math.floor(CY + 5);
      for (y = 0; y < ROWS; y++) {
        for (x = 0; x < EYE_W; x++) {
          if (!eye[y][x]) continue;
          if (y <= lidY || y >= lowY) grid[y][x] = (y === lidY || y === lowY || eyeEdge[y][x]) ? "O" : "L";
        }
      }
    } else if (lid === 2) {
      var shut = maskEllipse(CX, CY, 7.2, 2.4);
      var shutEdge = maskEdge(shut);
      for (y = 0; y < ROWS; y++) {
        for (x = 0; x < EYE_W; x++) grid[y][x] = shut[y][x] ? (shutEdge[y][x] ? "O" : "L") : ".";
      }
      var mid = Math.floor(CY);
      for (x = 0; x < EYE_W; x++) if (shut[mid][x]) grid[mid][x] = "O";
    }
    return grid;
  }

  function drawPixels(grid, originX, colors) {
    for (var y = 0; y < ROWS; y++) {
      for (var x = 0; x < EYE_W; x++) {
        var ch = grid[y][x];
        if (ch === "." || !colors[ch]) continue;
        ctx.fillStyle = colors[ch];
        ctx.fillRect(originX + x, y, 1, 1);
      }
    }
  }

  // One dot per cell across both eyes and the gap; one Path2D per color keeps it cheap.
  function paintHero(grid) {
    if (!heroCtx) return;
    var key = themeName() + hero.lit + grid.map(function (row) { return row.join(""); }).join("");
    if (key === hero.painted) return;
    hero.painted = key;
    var colors = dotPalette();
    var p = hero.pitch;
    var r = p * 0.36;
    var paths = {};
    for (var y = 0; y < ROWS; y++) {
      for (var x = 0; x < COLS; x++) {
        var ch = ".";
        if (y < hero.lit) {
          if (x < EYE_W) ch = grid[y][x];
          else if (x >= EYE_W + GAP) ch = grid[y][x - EYE_W - GAP];
        }
        if (!colors[ch]) ch = ".";
        var path = paths[ch] || (paths[ch] = new Path2D());
        var cx = x * p + p / 2;
        var cy = y * p + p / 2;
        path.moveTo(cx + r, cy);
        path.arc(cx, cy, r, 0, Math.PI * 2);
      }
    }
    heroCtx.clearRect(0, 0, COLS * p, ROWS * p);
    for (var k in paths) {
      heroCtx.fillStyle = colors[k];
      heroCtx.fill(paths[k]);
    }
  }

  function paintPose(shift, lid) {
    pose.shift = shift;
    pose.lid = lid;
    var grid = eyeGrid(shift, lid);
    var colors = palette();
    ctx.clearRect(0, 0, COLS, ROWS);
    drawPixels(grid, 0, colors);
    drawPixels(grid, EYE_W + GAP, colors);
    // The hero pair mirrors the header pair: when the top eyes look left, these look right.
    paintHero(eyeGrid(-shift, lid));
  }

  // Rows of the hero matrix light up top to bottom, like a display powering on.
  function scanHero() {
    if (!heroCtx || reduce) return;
    var start = 0;
    function step(now) {
      if (!start) start = now;
      var t = Math.min(1, (now - start) / 900);
      hero.lit = Math.round((1 - Math.pow(1 - t, 3)) * ROWS);
      if (!raf) paintPose(pose.shift, pose.lid);
      if (t < 1) {
        window.requestAnimationFrame(step);
      } else {
        heroDone = true;
        queueGaze();
      }
    }
    window.setTimeout(function () {
      window.requestAnimationFrame(step);
    }, 420);
  }

  // Full-bleed band of halftone dots sized by drifting value noise.
  function initHalftone() {
    var el = document.getElementById("halftone");
    if (!el) return null;
    var g = el.getContext("2d", { alpha: true });
    var PITCH = 5;
    var w = 0;
    var h = 0;
    var color = "";
    var visible = true;
    var frame = 0;
    var lastDraw = 0;
    // The drift is timed from the first time this tab showed the band, so the pattern carries on
    // across page loads. t0 is that moment on this page's clock (negative if before this load).
    var started = sessionGet("halftone-start");
    if (typeof started !== "number") {
      started = EPOCH + performance.now();
      sessionSet("halftone-start", started);
    }
    var t0 = started - EPOCH;
    var perm = new Uint8Array(512);
    var values = new Float32Array(256);
    var seed = 20261125;
    function rand() {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    }
    for (var i = 0; i < 256; i++) {
      values[i] = rand();
      perm[i] = i;
    }
    for (i = 255; i > 0; i--) {
      var j = Math.floor(rand() * (i + 1));
      var tmp = perm[i];
      perm[i] = perm[j];
      perm[j] = tmp;
    }
    for (i = 0; i < 256; i++) perm[i + 256] = perm[i];

    function lattice(x, y) {
      return values[perm[(perm[x & 255] + y) & 255]];
    }

    function noise(x, y) {
      var xi = Math.floor(x);
      var yi = Math.floor(y);
      var u = x - xi;
      var v = y - yi;
      u = u * u * (3 - 2 * u);
      v = v * v * (3 - 2 * v);
      var a = lattice(xi, yi);
      var b = lattice(xi + 1, yi);
      var c = lattice(xi, yi + 1);
      var d = lattice(xi + 1, yi + 1);
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    }

    function readColor() {
      color = getComputedStyle(document.documentElement).getPropertyValue("--halftone").trim() || "#000";
    }

    function resize() {
      var dpr = window.devicePixelRatio || 1;
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.round(w * dpr);
      el.height = Math.round(h * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw(now) {
      var cols = Math.ceil(w / PITCH);
      var rows = Math.floor(h / PITCH);
      var drift = (now - t0) * 0.00035;
      g.clearRect(0, 0, w, h);
      g.fillStyle = color;
      g.beginPath();
      for (var y = 0; y < rows; y++) {
        var fade = Math.sin((Math.PI * (y + 0.5)) / rows);
        for (var x = 0; x < cols; x++) {
          var n = noise(x * 0.055 + drift, y * 0.18) * 0.65 + noise(x * 0.14 - drift * 1.6, y * 0.42 + 7.3) * 0.35;
          var v = ((n - 0.32) / 0.42) * fade;
          if (v < 0.14) continue;
          if (v > 1) v = 1;
          var r = v * PITCH * 0.46;
          var cx = x * PITCH + PITCH / 2;
          var cy = y * PITCH + PITCH / 2;
          g.moveTo(cx + r, cy);
          g.arc(cx, cy, r, 0, Math.PI * 2);
        }
      }
      g.fill();
    }

    function loop(now) {
      frame = 0;
      if (!visible) return;
      if (now - lastDraw >= 33) {
        lastDraw = now;
        draw(now);
      }
      frame = window.requestAnimationFrame(loop);
    }

    function start() {
      if (reduce || frame || !visible) return;
      frame = window.requestAnimationFrame(loop);
    }

    readColor();
    resize();
    draw(performance.now());

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) start();
      }).observe(el);
    }
    start();

    return {
      refresh: function () {
        readColor();
        draw(lastDraw || performance.now());
      },
      resize: function () {
        resize();
        draw(lastDraw || performance.now());
      },
    };
  }

  function tick(now) {
    renderGaze(now);
    raf = window.requestAnimationFrame(tick);
  }

  // Draws the gaze as of `now` (a performance.now() time), counted from gazeStart (wall clock).
  function renderGaze(now) {
    var elapsed = Math.max(0, EPOCH + now - gazeStart);
    var bobMs = 800;
    var pauseMs = 467;
    var side = bobMs + pauseMs;
    var cycle = elapsed % (side * 2);
    var toRight = cycle < side;
    var t = cycle % side;
    var from = toRight ? -2.4 : 2.4;
    // First leg glides out from wherever the eyes are resting instead of jumping to the far side.
    if (elapsed < side) from = gazeFrom;
    var to = toRight ? 2.4 : -2.4;
    var shift = to;
    var y = 0;
    var lid = 0;
    if (t < bobMs) {
      var p = t / bobMs;
      var eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      shift = from + (to - from) * eased;
      y = Math.round(Math.sin(p * Math.PI) * 3);
      if (p >= 0.34 && p < 0.46) lid = 1;
      else if (p >= 0.46 && p < 0.62) lid = 2;
      else if (p >= 0.62 && p < 0.74) lid = 1;
    }
    canvas.parentElement.style.transform = "translate3d(0," + y + "px,0)";
    paintPose(shift, lid);
  }

  function setChars(count) {
    brandText.style.setProperty("--chars", String(count));
  }

  // Starts a fresh cycle from the current pose, and saves its timing for the next page load.
  function beginGaze() {
    if (reduce || raf || !gazeReady) return;
    gazeStart = EPOCH + performance.now();
    gazeFrom = pose.shift;
    sessionSet(GAZE_KEY, { start: gazeStart, from: gazeFrom });
    raf = window.requestAnimationFrame(tick);
  }

  // Continues the cycle an earlier page in this tab started, so the eyes keep moving across
  // page loads instead of resetting to center and holding. Returns false if there is none.
  function resumeGaze() {
    var saved = sessionGet(GAZE_KEY);
    if (reduce || !saved || typeof saved.start !== "number") return false;
    gazeStart = saved.start;
    gazeFrom = typeof saved.from === "number" ? saved.from : 0;
    gazeQueued = true;
    gazeReady = true;
    renderGaze(performance.now());
    if (!document.hidden) raf = window.requestAnimationFrame(tick);
    return true;
  }

  // Called when either pair finishes drawing; the hold starts once both are done.
  function queueGaze() {
    if (gazeQueued || !eyesSettled || !heroDone) return;
    gazeQueued = true;
    window.setTimeout(function () {
      gazeReady = true;
      if (!document.hidden) beginGaze();
    }, GAZE_HOLD_MS);
  }

  // `instant` skips the pop-in and leaves the eyes already settled.
  function revealEyes(instant) {
    if (eyesIn) return;
    eyesIn = true;
    if (!gazeReady) paintPose(0, 0);
    eyesEl.classList.add("is-in");
    if (reduce || instant) {
      eyesEl.classList.add("is-settled");
      eyesSettled = true;
      queueGaze();
      return;
    }
    var settled = false;
    function settle(event) {
      if (settled) return;
      if (event && event.animationName !== "eyes-pop") return;
      settled = true;
      canvas.removeEventListener("animationend", settle);
      eyesEl.classList.add("is-settled");
      eyesSettled = true;
      queueGaze();
    }
    canvas.addEventListener("animationend", settle);
    window.setTimeout(settle, 700);
  }

  function typePrompt(index) {
    typed.textContent = PROMPT.slice(0, index);
    setChars(index);
    if (index >= PROMPT.length) {
      window.setTimeout(revealEyes, 140);
      return;
    }
    var delay = 42 + Math.floor(Math.random() * 38);
    window.setTimeout(function () {
      typePrompt(index + 1);
    }, delay);
  }

  // Sections fade up as they enter the viewport. Skipped entirely for reduced motion.
  function initReveal() {
    if (reduce || pageSeen || !("IntersectionObserver" in window)) return;
    var items = document.querySelectorAll(".reveal");
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-revealed");
          io.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    document.documentElement.classList.add("can-reveal");
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  function applyTheme(theme) {
    var root = document.documentElement;
    root.setAttribute("data-theme", theme);
    root.style.colorScheme = theme;
    root.style.background = "";
    root.style.color = "";
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", THEME_BG[theme]);
    toggle.setAttribute("aria-checked", theme === "dark" ? "true" : "false");
    toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    paintPose(pose.shift, pose.lid);
    if (halftone) halftone.refresh();
  }

  function fieldError(input, message) {
    var error = document.getElementById(input.id + "-error");
    if (!error) return;
    error.textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }

  resizeEyes();
  resizeHero();
  var halftone = initHalftone();
  initReveal();
  toggle.setAttribute("aria-checked", themeName() === "dark" ? "true" : "false");
  toggle.setAttribute(
    "aria-label",
    themeName() === "dark" ? "Switch to light theme" : "Switch to dark theme"
  );

  if (!reduce) {
    paintPose(0, 0);
    if (!pageSeen) scanHero();
  }

  if (reduce || siteSeen) {
    typed.textContent = PROMPT;
    setChars(PROMPT.length);
    // Resume first so the eyes appear mid-glance, already where the last page left them.
    resumeGaze();
    revealEyes(true);
  } else {
    window.setTimeout(function () {
      typePrompt(0);
    }, 280);
  }

  document.addEventListener("visibilitychange", function () {
    if (reduce || !gazeReady) return;
    if (document.hidden) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    } else {
      beginGaze();
    }
  });

  window.addEventListener("resize", function () {
    resizeEyes();
    resizeHero();
    paintPose(pose.shift, pose.lid);
    if (halftone) halftone.resize();
  });

  toggle.addEventListener("click", function () {
    applyTheme(themeName() === "dark" ? "light" : "dark");
  });

  // Below 760px the header links and theme switch sit in a panel the menu button opens.
  var nav = document.querySelector(".nav");
  var menuButton = document.getElementById("menu-toggle");
  var menu = document.getElementById("nav-menu");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
  }

  if (nav && menuButton && menu) {
    menuButton.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });
    // Choosing a link closes the panel, so a jump to a section on this page isn't left covered.
    menu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    // pointerdown rather than click: iOS Safari fires no click for a tap on plain text.
    document.addEventListener("pointerdown", function (event) {
      if (nav.classList.contains("is-open") && !nav.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !nav.classList.contains("is-open")) return;
      setMenu(false);
      menuButton.focus();
    });
    window.matchMedia("(min-width: 760px)").addEventListener("change", function () {
      setMenu(false);
    });
  }

  // Only the home page has the contact form; blog pages share this script. The form posts to
  // Web3Forms: with fetch here, and natively (with the browser's own validation) without JS.
  if (form) {
    form.noValidate = true;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var email = document.getElementById("email");
      var message = document.getElementById("message");
      var status = document.getElementById("form-status");
      var button = form.querySelector("[type=submit]");
      var valid = true;

      function report(text, failed) {
        status.textContent = text;
        status.classList.toggle("is-error", !!failed);
      }

      fieldError(email, "");
      fieldError(message, "");
      report("");

      if (!email.value.trim() || !email.checkValidity()) {
        fieldError(email, "Enter a valid email address.");
        valid = false;
      }
      if (!message.value.trim()) {
        fieldError(message, "Add a message.");
        valid = false;
      }
      if (!valid) {
        (email.getAttribute("aria-invalid") ? email : message).focus();
        return;
      }

      button.disabled = true;
      button.textContent = "Sending…";
      fetch(form.action, { method: "POST", headers: { Accept: "application/json" }, body: new FormData(form) })
        .then(function (response) {
          return response.json();
        })
        .then(function (data) {
          if (!data.success) throw new Error(data.message || "Submission failed");
          form.reset();
          report("Message sent. Thanks for reaching out, I'll get back to you soon.");
        })
        .catch(function () {
          report("Something went wrong and nothing was sent. Try again, or email me directly.", true);
        })
        .then(function () {
          button.disabled = false;
          button.textContent = "Send";
        });
    });
  }
})();
