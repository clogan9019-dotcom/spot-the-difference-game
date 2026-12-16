// Reusable Canvas 2D drawing primitives shared by the illustrated scenes.
(function () {
  'use strict';

  const DT = window.DT;
  const A = (DT.Art = {});

  // Convenient rounded-rectangle shorthands shared with the UI renderer.
  A.fillRoundRect = DT.fillRoundRect;
  A.strokeRoundRect = DT.strokeRoundRect;
  A.roundRectPath = DT.roundRectPath;

  A.circle = function (ctx, x, y, r, fill, stroke, lw) {
    ctx.beginPath();
    ctx.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 1;
      ctx.stroke();
    }
  };

  A.ellipse = function (ctx, x, y, rx, ry, rot, fill, stroke, lw) {
    ctx.beginPath();
    ctx.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot || 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 1;
      ctx.stroke();
    }
  };

  A.poly = function (ctx, pts, fill, stroke, lw, close) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      const px = Array.isArray(p) ? p[0] : p.x;
      const py = Array.isArray(p) ? p[1] : p.y;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    if (close !== false) ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 1;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  };

  A.line = function (ctx, x1, y1, x2, y2, color, lw, cap) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw || 1;
    ctx.lineCap = cap || 'round';
    ctx.stroke();
  };

  A.quad = function (ctx, x1, y1, cx, cy, x2, y2, color, lw, cap) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw || 1;
    ctx.lineCap = cap || 'round';
    ctx.stroke();
  };

  A.cubic = function (ctx, x1, y1, c1x, c1y, c2x, c2y, x2, y2, color, lw, cap) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(c1x, c1y, c2x, c2y, x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = lw || 1;
    ctx.lineCap = cap || 'round';
    ctx.stroke();
  };

  A.linear = function (ctx, x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  };

  A.radial = function (ctx, x0, y0, r0, x1, y1, r1, stops) {
    const g = ctx.createRadialGradient(x0, y0, Math.max(0, r0), x1, y1, Math.max(r0 + 0.01, r1));
    for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    return g;
  };

  // Soft radial halo from a hex colour, fading to fully transparent.
  A.glow = function (ctx, x, y, r, color, alpha) {
    if (!(r > 0)) return;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, DT.rgba(color, alpha));
    g.addColorStop(0.45, DT.rgba(color, alpha * 0.45));
    g.addColorStop(1, DT.rgba(color, 0));
    ctx.save();
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Four-point sparkle.
  A.star4 = function (ctx, x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha *= alpha === undefined ? 1 : alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.quadraticCurveTo(x + r * 0.16, y - r * 0.16, x + r, y);
    ctx.quadraticCurveTo(x + r * 0.16, y + r * 0.16, x, y + r);
    ctx.quadraticCurveTo(x - r * 0.16, y + r * 0.16, x - r, y);
    ctx.quadraticCurveTo(x - r * 0.16, y - r * 0.16, x, y - r);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  A.starPath = function (ctx, x, y, outer, inner, points, rot) {
    const n = points || 5;
    const off = (rot || 0) - Math.PI / 2;
    ctx.beginPath();
    for (let i = 0; i < n * 2; i++) {
      const r = i % 2 === 0 ? outer : inner;
      const a = off + (i * Math.PI) / n;
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
  };

  A.star = function (ctx, x, y, outer, inner, points, rot, fill, stroke, lw) {
    A.starPath(ctx, x, y, outer, inner, points || 5, rot || 0);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lw || 1;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
  };

  // A single-path cumulus cloud so translucent clouds never show overlap seams.
  A.cloud = function (ctx, x, y, scale, fill, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha *= alpha === undefined ? 1 : alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(-44, 7, 30, 18, 0, 0, Math.PI * 2);
    ctx.ellipse(-18, -5, 30, 26, 0, 0, Math.PI * 2);
    ctx.ellipse(14, -12, 33, 30, 0, 0, Math.PI * 2);
    ctx.ellipse(44, 3, 27, 21, 0, 0, Math.PI * 2);
    ctx.ellipse(0, 12, 64, 17, 0, 0, Math.PI * 2);
    ctx.moveTo(-60, 12);
    ctx.lineTo(60, 12);
    ctx.arc(0, 12, 60, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  // Pointed leaf drawn from a base point along an angle (radians).
  A.leaf = function (ctx, x, y, len, width, angle, fill, vein) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.2, -width, len * 0.72, -width * 0.82, len, 0);
    ctx.bezierCurveTo(len * 0.72, width * 0.82, len * 0.2, width, 0, 0);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (vein) {
      ctx.beginPath();
      ctx.moveTo(2, 0);
      ctx.quadraticCurveTo(len * 0.5, -width * 0.08, len * 0.92, 0);
      ctx.strokeStyle = vein;
      ctx.lineWidth = Math.max(0.8, width * 0.09);
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.restore();
  };

  // An arch-shaped window / door with a soft inner gradient.
  A.archPath = function (ctx, x, y, w, h) {
    const r = w / 2;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x, y + r);
    ctx.arc(x + r, y + r, r, Math.PI, 0, false);
    ctx.lineTo(x + w, y + h);
    ctx.closePath();
  };

  // Scatter random stars/dots inside a rectangle using a seeded generator.
  A.stars = function (ctx, rng, x, y, w, h, count, colors, minR, maxR) {
    for (let i = 0; i < count; i++) {
      const px = x + rng() * w;
      const py = y + rng() * h;
      const r = minR + rng() * (maxR - minR);
      ctx.globalAlpha = 0.35 + rng() * 0.65;
      ctx.fillStyle = colors[Math.floor(rng() * colors.length)];
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  };

  // A hanging paper lantern with warm glow, ribs, caps and a tassel.
  // (x, y) is the top of the hanging cord; options.customise lets a scene vary colours.
  A.lantern = function (ctx, x, y, opts) {
    const o = opts || {};
    const cord = o.cord === undefined ? 18 : o.cord;
    const rx = o.rx || 16;
    const ry = o.ry || 20;
    const top = y + cord;
    const cy = top + ry;
    const body = o.color || '#ff8a4c';
    const light = o.light || '#ffd58a';
    const dark = o.dark || '#c94a2e';

    ctx.save();
    ctx.strokeStyle = o.cordColor || '#33253b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x, top);
    ctx.stroke();

    // Ribbed oval body.
    const g = ctx.createLinearGradient(x - rx, top, x + rx, top + ry * 2);
    g.addColorStop(0, dark);
    g.addColorStop(0.45, body);
    g.addColorStop(0.72, light);
    g.addColorStop(1, dark);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = 'rgba(40,18,30,0.28)';
    ctx.lineWidth = 1.2;
    for (let i = -2; i <= 2; i++) {
      const f = i / 2.6;
      ctx.beginPath();
      ctx.ellipse(x + f * rx * 0.45, cy, Math.abs(f) * rx * 0.9 + 1.5, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Top and bottom caps.
    DT.fillRoundRect(ctx, x - rx * 0.42, top - 3.5, rx * 0.84, 5, 2, o.cap || '#f5c15a');
    DT.fillRoundRect(ctx, x - rx * 0.34, top + ry * 2 - 2, rx * 0.68, 4.5, 2, o.cap || '#f5c15a');
    // Tassel.
    if (o.tassel !== false) {
      const ty = top + ry * 2 + 2.5;
      A.line(ctx, x, ty, x, ty + 13, o.tasselColor || '#e7ad4a', 2);
      A.circle(ctx, x, ty + 15, 2.6, o.tasselColor || '#e7ad4a');
    }
    ctx.restore();
  };
})();
