// molecule3d.js: small ball-and-stick 3D renderer shared by index.html (Explorer) and daily.html.
// Plain JavaScript, no dependencies. Data comes from molecules3d.js (window.MOLECULES_3D).
//
//   const view = Molecule3D.mount(canvas, MOLECULES_3D['bisphenol a'], { interactive: true });
//   view.setData(otherMolecule);   // swap molecules
//   view.destroy();                // stop animating and remove listeners
//
// Options: interactive (drag to rotate, default true), autoRotate (default true),
// speed (radians per second, default 0.22), fit (fraction of the canvas to fill, default 0.46),
// maxScale (cap in px per angstrom so tiny molecules don't balloon, default canvas/8),
// dark (function returning true for dark backgrounds; by default it reads the nearest background colour).
(function () {
  'use strict';
  // [light-background colour, dark-background colour, radius in angstroms]
  var EL = {
    C: ['#4a5258', '#a7b0b5', 0.42], H: ['#c9d0d4', '#e9eef0', 0.27], O: ['#e0443a', '#ff6b5e', 0.38],
    N: ['#2f6fe0', '#6a9dff', 0.38], F: ['#5fb85f', '#93e493', 0.34], Cl: ['#2ea84a', '#4fd16c', 0.44],
    Br: ['#9a3f2a', '#d0694f', 0.48], I: ['#7b3fb0', '#a974dd', 0.52], S: ['#d4a417', '#f5cd4f', 0.46],
    P: ['#e07a1f', '#ffa24d', 0.46], Si: ['#c08a5a', '#e0b48c', 0.5], Sn: ['#6f7f8f', '#a3b3c3', 0.55],
    Cr: ['#5f7fa0', '#8fb0d0', 0.5], Na: ['#8a5fd0', '#b08fe8', 0.5], Hg: ['#9aa0a8', '#c9ced4', 0.5]
  };
  var FALLBACK = ['#888888', '#bbbbbb', 0.42];

  function shade(hex, k) {
    var n = parseInt(hex.slice(1), 16);
    var f = function (v) { return Math.max(0, Math.min(255, Math.round(v * k))); };
    return 'rgb(' + f(n >> 16) + ',' + f((n >> 8) & 255) + ',' + f(n & 255) + ')';
  }

  function backgroundIsDark(el) {
    for (var node = el; node && node.nodeType === 1; node = node.parentElement) {
      var m = getComputedStyle(node).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > 0.5)) {
        return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255 < 0.45;
      }
    }
    return window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
  }

  function prepare(data) {
    if (!data || !data.atoms || !data.atoms.length) return null;
    var cx = 0, cy = 0, cz = 0, a = data.atoms, i;
    for (i = 0; i < a.length; i++) { cx += a[i][1]; cy += a[i][2]; cz += a[i][3]; }
    cx /= a.length; cy /= a.length; cz /= a.length;
    var R = 0, atoms = [];
    for (i = 0; i < a.length; i++) {
      var v = [a[i][1] - cx, a[i][2] - cy, a[i][3] - cz];
      R = Math.max(R, Math.hypot(v[0], v[1], v[2]));
      atoms.push({ el: a[i][0], v: v });
    }
    return { atoms: atoms, bonds: data.bonds || [], R: Math.max(R, 1.2) };
  }

  function mount(canvas, data, opts) {
    opts = opts || {};
    var interactive = opts.interactive !== false;
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var autoRotate = opts.autoRotate !== false && !reduce;
    var speed = opts.speed || 0.22, fit = opts.fit || 0.46;
    var isDark = opts.dark || function () { return backgroundIsDark(canvas); };
    var ctx = canvas.getContext('2d');
    var mol = prepare(data), W = 0, H = 0, yaw = 0.6, pitch = 0.35, raf = 0, last = 0;
    var dragging = false, px = 0, py = 0, resumeAt = 0, visible = true, dead = false, darkCache = false, darkAt = 0;

    function size() {
      var r = canvas.getBoundingClientRect(), d = window.devicePixelRatio || 1;
      W = r.width; H = r.height;
      canvas.width = Math.max(1, Math.round(W * d)); canvas.height = Math.max(1, Math.round(H * d));
      ctx.setTransform(d, 0, 0, d, 0, 0);
      draw(performance.now());
    }

    function draw(now) {
      ctx.clearRect(0, 0, W, H);
      if (!mol || W < 10 || H < 10) return;
      if (now - darkAt > 1000) { darkCache = isDark(); darkAt = now; }
      var dk = darkCache;
      var tilt = pitch + (autoRotate && !dragging ? Math.sin(now / 7000) * 0.1 : 0);
      var cA = Math.cos(yaw), sA = Math.sin(yaw), cT = Math.cos(tilt), sT = Math.sin(tilt);
      var maxScale = opts.maxScale || Math.min(W, H) / 8;
      var sc = Math.min(Math.min(W * 0.9, H - 20) * fit / mol.R, maxScale);
      var ox = W / 2, oy = H / 2, cam = mol.R * 4;
      var P = mol.atoms.map(function (a) {
        var x = a.v[0], y = a.v[1], z = a.v[2];
        var x1 = x * cA + z * sA, z1 = -x * sA + z * cA;
        var y1 = y * cT - z1 * sT, z2 = y * sT + z1 * cT;
        var s = cam / (cam - z2);
        return { x: ox + x1 * sc * s, y: oy - y1 * sc * s, z: z2, s: s, el: a.el };
      });
      var items = [], i;
      for (i = 0; i < mol.bonds.length; i++) {
        var b = mol.bonds[i], p = P[b[0]], q = P[b[1]];
        if (p && q) items.push({ z: (p.z + q.z) / 2 - 0.01, b: true, p: p, q: q, o: b[2] });
      }
      for (i = 0; i < P.length; i++) items.push({ z: P[i].z, p: P[i] });
      items.sort(function (u, v) { return u.z - v.z; });
      var bondCol = dk ? '#7d898f' : '#8a959b';
      ctx.lineCap = 'round';
      for (i = 0; i < items.length; i++) {
        var it = items[i], depth = 0.6 + 0.4 * ((it.z / mol.R) + 1) / 2;
        if (it.b) {
          var dx = it.q.x - it.p.x, dy = it.q.y - it.p.y, L = Math.hypot(dx, dy) || 1;
          var nx = -dy / L, ny = dx / L, w = Math.max(1.5, sc * 0.11);
          ctx.strokeStyle = shade(bondCol, depth * 1.1);
          var line = function (off, lw, dash) {
            ctx.setLineDash(dash || []); ctx.lineWidth = lw; ctx.beginPath();
            ctx.moveTo(it.p.x + nx * off, it.p.y + ny * off); ctx.lineTo(it.q.x + nx * off, it.q.y + ny * off); ctx.stroke();
          };
          if (it.o === 2) { line(-w * 0.75, w * 0.7); line(w * 0.75, w * 0.7); }
          else if (it.o === 3) { line(0, w * 0.55); line(-w * 1.1, w * 0.55); line(w * 1.1, w * 0.55); }
          else if (it.o === 1.5) { line(0, w); line(w * 1.3, w * 0.45, [w, w * 1.2]); }
          else line(0, w);
          ctx.setLineDash([]);
        } else {
          var e = EL[it.p.el] || FALLBACK, col = dk ? e[1] : e[0], r = Math.max(2, e[2] * sc * it.p.s);
          var g = ctx.createRadialGradient(it.p.x - r * 0.35, it.p.y - r * 0.35, r * 0.1, it.p.x, it.p.y, r);
          g.addColorStop(0, shade(col, 1.35 * depth)); g.addColorStop(0.7, shade(col, depth)); g.addColorStop(1, shade(col, 0.55 * depth));
          ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.p.x, it.p.y, r, 0, 6.2832); ctx.fill();
          if (it.p.el === 'H' && !dk) { ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 1; ctx.stroke(); }
        }
      }
    }

    function frame(now) {
      if (dead) return;
      var dt = last ? Math.min(0.1, (now - last) / 1000) : 0; last = now;
      if (autoRotate && !dragging && now > resumeAt) yaw += dt * speed;
      if (visible && !document.hidden) draw(now);
      raf = requestAnimationFrame(frame);
    }

    function down(e) { dragging = true; px = e.clientX; py = e.clientY; try { canvas.setPointerCapture(e.pointerId); } catch (_) {} }
    function move(e) {
      if (!dragging) return;
      yaw += (e.clientX - px) * 0.01;
      pitch = Math.max(-1.4, Math.min(1.4, pitch + (e.clientY - py) * 0.01));
      px = e.clientX; py = e.clientY;
      if (!autoRotate) draw(performance.now());
    }
    function up() { dragging = false; resumeAt = performance.now() + 2500; }
    function key(e) {
      var k = { ArrowLeft: [-0.2, 0], ArrowRight: [0.2, 0], ArrowUp: [0, -0.2], ArrowDown: [0, 0.2] }[e.key];
      if (!k) return;
      e.preventDefault(); yaw += k[0]; pitch = Math.max(-1.4, Math.min(1.4, pitch + k[1]));
      resumeAt = performance.now() + 2500; draw(performance.now());
    }

    if (interactive) {
      canvas.style.touchAction = 'none';
      if (!canvas.hasAttribute('tabindex')) canvas.tabIndex = 0;
      canvas.addEventListener('pointerdown', down);
      canvas.addEventListener('pointermove', move);
      canvas.addEventListener('pointerup', up);
      canvas.addEventListener('pointercancel', up);
      canvas.addEventListener('keydown', key);
    }
    var ro = new ResizeObserver(size); ro.observe(canvas);
    var io = window.IntersectionObserver ? new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }) : null;
    if (io) io.observe(canvas);
    size();
    raf = requestAnimationFrame(frame);

    return {
      setData: function (d) { mol = prepare(d); yaw = 0.6; pitch = 0.35; draw(performance.now()); },
      destroy: function () {
        dead = true; cancelAnimationFrame(raf); ro.disconnect(); if (io) io.disconnect();
        canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('pointermove', move);
        canvas.removeEventListener('pointerup', up); canvas.removeEventListener('pointercancel', up);
        canvas.removeEventListener('keydown', key);
      }
    };
  }

  window.Molecule3D = { mount: mount };
})();
