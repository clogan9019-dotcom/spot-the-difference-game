// Scene 2 - Night Market. A lantern-lit street of dumpling and tea stalls under a
// violet sky. Six differences, a little subtler than the greenhouse.
(function () {
  'use strict';

  const DT = window.DT;
  const A = DT.Art;

  const STRING = [
    [40, 22],
    [180, 150],
    [460, 150],
    [600, 22],
  ];

  function bezPoint(t) {
    const u = 1 - t;
    const x = u * u * u * STRING[0][0] + 3 * u * u * t * STRING[1][0] + 3 * u * t * t * STRING[2][0] + t * t * t * STRING[3][0];
    const y = u * u * u * STRING[0][1] + 3 * u * u * t * STRING[1][1] + 3 * u * t * t * STRING[2][1] + t * t * t * STRING[3][1];
    return [x, y];
  }

  function skyGradient(ctx) {
    return A.linear(ctx, 0, 0, 0, 320, [
      [0, '#080f31'],
      [0.35, '#151f54'],
      [0.68, '#33286a'],
      [0.9, '#653a76'],
      [1, '#934a7d'],
    ]);
  }

  function drawSky(ctx, alt, sky) {
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 640, 480);
    // Horizon glow.
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, 640, 300);
    ctx.clip();
    A.glow(ctx, 320, 292, 300, '#ff7a86', 0.34);
    A.glow(ctx, 120, 286, 160, '#ffad6b', 0.16);
    A.glow(ctx, 540, 286, 170, '#ff6ea6', 0.18);
    ctx.restore();

    // Stars.
    const rng = DT.mulberry32(52);
    for (let i = 0; i < 90; i++) {
      const x = rng() * 640;
      const y = 6 + rng() * 205;
      const r = 0.6 + rng() * 1.6;
      const fade = 1 - y / 260;
      ctx.globalAlpha = 0.25 + rng() * 0.6 * fade;
      A.circle(ctx, x, y, r, i % 7 === 0 ? '#ffe7b8' : '#e5efff');
    }
    ctx.globalAlpha = 1;
    A.star4(ctx, 178, 46, 5.5, '#fff0c8', 0.9);
    A.star4(ctx, 548, 58, 4.5, '#d9e6ff', 0.85);
    A.star4(ctx, 438, 38, 3.6, '#fff0c8', 0.65);

    // Thin violet cloud bands.
    A.ellipse(ctx, 230, 196, 130, 9, 0, 'rgba(164,96,164,0.22)');
    A.ellipse(ctx, 460, 176, 110, 7, 0, 'rgba(190,110,160,0.18)');
    A.ellipse(ctx, 140, 160, 80, 6, 0, 'rgba(140,110,190,0.16)');

    // Crescent moon (difference: mirrored on the right).
    A.glow(ctx, 96, 68, 64, '#ffe9ad', 0.34);
    const cutDx = alt.has('moon-mirror') ? -9 : 9;
    ctx.save();
    ctx.beginPath();
    ctx.arc(96, 68, 22, 0, Math.PI * 2);
    ctx.clip();
    A.circle(ctx, 96, 68, 22, '#ffe8aa');
    A.circle(ctx, 96 + cutDx, 61, 19, sky);
    ctx.restore();
    A.circle(ctx, 96, 68, 22, null, 'rgba(255,246,210,0.22)', 1.2);
    A.star4(ctx, 118, 46, 4.5, '#fff2c8', 0.85);
  }

  function drawSkyline(ctx) {
    const far = '#171a45';
    const near = '#10143a';
    // Distant block skyline, left.
    A.poly(ctx, [[0, 294], [0, 262], [18, 262], [18, 250], [42, 250], [42, 270], [58, 270], [58, 242], [82, 242], [82, 264], [104, 264], [104, 252], [126, 252], [126, 276], [148, 276], [148, 258], [172, 258], [172, 282], [196, 282], [196, 296], [0, 296]], far);
    // Right blocks.
    A.poly(ctx, [[452, 296], [452, 266], [474, 266], [474, 244], [498, 244], [498, 258], [520, 258], [520, 236], [546, 232], [546, 248], [566, 248], [566, 262], [590, 262], [590, 246], [614, 246], [614, 270], [640, 270], [640, 296]], far);
    // Tiny lit windows.
    const rng = DT.mulberry32(62);
    for (let i = 0; i < 34; i++) {
      const x = rng() < 0.5 ? 8 + rng() * 178 : 462 + rng() * 170;
      const y = 250 + rng() * 36;
      ctx.globalAlpha = 0.35 + rng() * 0.55;
      ctx.fillStyle = rng() > 0.3 ? '#ffd27a' : '#ff8a9a';
      ctx.fillRect(Math.round(x), Math.round(y), 2.6, 3.4);
    }
    ctx.globalAlpha = 1;

    // Central tiered pagoda rising above the end of the street.
    A.poly(ctx, [[298, 294], [298, 282], [308, 282], [308, 272], [302, 272], [320, 256], [338, 272], [332, 272], [332, 280], [345, 280], [345, 294]], near);
    // tiers
    A.poly(ctx, [[310, 272], [306, 260], [312, 260], [320, 242], [328, 260], [334, 260], [330, 272]], near);
    A.poly(ctx, [[314, 254], [312, 244], [316, 244], [320, 230], [324, 244], [328, 244], [326, 254]], near);
    A.line(ctx, 320, 230, 320, 212, near, 2.4);
    A.circle(ctx, 320, 212, 2.6, '#ffcf7d');
    // Roof edge highlights.
    ctx.strokeStyle = 'rgba(255,183,120,0.55)';
    ctx.lineWidth = 1.5;
    A.line(ctx, 300, 282, 308, 280, 'rgba(255,183,120,0.6)', 1.5);
    A.line(ctx, 302, 272, 338, 272, 'rgba(255,183,120,0.65)', 1.5);
    A.line(ctx, 307, 260, 333, 260, 'rgba(255,183,120,0.65)', 1.5);
    // Lit pagoda windows.
    for (const w of [[313, 274], [322, 274], [317, 282], [326, 282], [318, 264], [323, 264]]) {
      ctx.fillStyle = w[0] === 322 && w[1] === 274 ? '#ff9a7a' : '#ffd27a';
      ctx.fillRect(w[0], w[1], 3, 4);
    }
    A.glow(ctx, 320, 276, 26, '#ffbe6a', 0.35);

    // Low misty haze along the horizon.
    ctx.fillStyle = A.linear(ctx, 0, 274, 0, 300, [[0, 'rgba(120,74,130,0)'], [1, 'rgba(150,90,140,0.36)']]);
    ctx.fillRect(0, 274, 640, 26);
  }

  function drawStreet(ctx) {
    const st = A.linear(ctx, 0, 294, 0, 480, [
      [0, '#34305e'],
      [0.3, '#26264f'],
      [0.72, '#191b3b'],
      [1, '#101328'],
    ]);
    ctx.fillStyle = st;
    ctx.fillRect(0, 294, 640, 186);

    // Perspective cobblestone lines.
    const rows = [300, 310, 324, 342, 366, 396, 432, 474];
    ctx.save();
    for (let r = 0; r < rows.length; r++) {
      const y = rows[r];
      const t = (y - 294) / 186;
      ctx.strokeStyle = 'rgba(190,200,255,' + (0.05 + t * 0.06) + ')';
      ctx.lineWidth = 1 + t * 0.8;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.quadraticCurveTo(320, y + 3 + t * 4, 640, y);
      ctx.stroke();
      if (r < rows.length - 1) {
        const y2 = rows[r + 1];
        const t2 = (y2 - 294) / 186;
        const step = 52 + r * 10;
        const count = Math.ceil(640 / step) + 1;
        for (let i = 0; i < count; i++) {
          const bx = ((i + (r % 2 ? 0.5 : 0)) * step - 120) / 640;
          const xt = bx + (0.5 - bx) * (1 - t) * 0.18;
          const xb = bx + (0.5 - bx) * (1 - t2) * 0.18;
          ctx.beginPath();
          ctx.moveTo(xt * 640, y);
          ctx.lineTo(xb * 640, y2);
          ctx.stroke();
        }
      }
    }
    ctx.restore();

    // Glowing wet reflections from the stalls and lanterns.
    const reflect = function (x, color, width, len, alpha) {
      const g = ctx.createLinearGradient(0, 336, 0, 336 + len);
      g.addColorStop(0, DT.rgba(color, alpha));
      g.addColorStop(0.55, DT.rgba(color, alpha * 0.45));
      g.addColorStop(1, DT.rgba(color, 0));
      ctx.save();
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x - width * 0.35, 336);
      ctx.quadraticCurveTo(x - width, 336 + len * 0.45, x - width * 0.5, 336 + len);
      ctx.lineTo(x + width * 0.5, 336 + len);
      ctx.quadraticCurveTo(x + width, 336 + len * 0.45, x + width * 0.35, 336);
      ctx.closePath();
      ctx.fill();
      // Broken horizontal glints.
      ctx.fillStyle = DT.rgba(color, alpha * 0.8);
      for (let i = 0; i < 5; i++) {
        const yy = 346 + i * (len / 6.5);
        const ww = width * (0.9 - i * 0.12);
        DT.fillRoundRect(ctx, x - ww / 2 + (i % 2 ? 4 : -3), yy, ww, 2.2, 1.1, DT.rgba(color, alpha * (0.75 - i * 0.11)));
      }
      ctx.restore();
    };
    reflect(76, '#ff9a55', 30, 128, 0.34);
    reflect(156, '#ffd27a', 20, 100, 0.22);
    reflect(250, '#ff6ea2', 18, 90, 0.15);
    reflect(320, '#ff8a6a', 34, 150, 0.24);
    reflect(392, '#5fe0d0', 18, 90, 0.14);
    reflect(484, '#58dfd2', 28, 118, 0.3);
    reflect(566, '#ff6b9a', 26, 122, 0.26);
    reflect(606, '#ffd27a', 16, 80, 0.18);
    // Cool sky reflection down the middle.
    const skyRef = ctx.createLinearGradient(0, 300, 0, 440);
    skyRef.addColorStop(0, 'rgba(150,170,255,0.14)');
    skyRef.addColorStop(1, 'rgba(150,170,255,0)');
    ctx.fillStyle = skyRef;
    ctx.beginPath();
    ctx.moveTo(290, 300);
    ctx.lineTo(350, 300);
    ctx.lineTo(420, 440);
    ctx.lineTo(220, 440);
    ctx.closePath();
    ctx.fill();
  }

  function lanternTones(kind) {
    if (kind === 'coral') return { color: '#ff7b55', light: '#ffc08a', dark: '#b83f3d', glow: '#ff8355' };
    if (kind === 'pink') return { color: '#f35c8e', light: '#ffb0c8', dark: '#9c2f65', glow: '#ff6b9d' };
    if (kind === 'teal') return { color: '#2bbfa6', light: '#9bf5dd', dark: '#146f72', glow: '#4fe0c8' };
    if (kind === 'jade') return { color: '#2cc7a0', light: '#a9ffe2', dark: '#12766b', glow: '#4fe6c0' };
    if (kind === 'tangerine') return { color: '#ff8b3d', light: '#ffd887', dark: '#c54822', glow: '#ff9b4a' };
    return { color: '#ffc552', light: '#fff0b0', dark: '#c27a27', glow: '#ffd166' };
  }

  function drawStringLanterns(ctx, alt) {
    // Main sagging cord.
    ctx.strokeStyle = '#2b2a55';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(STRING[0][0], STRING[0][1]);
    ctx.bezierCurveTo(STRING[1][0], STRING[1][1], STRING[2][0], STRING[2][1], STRING[3][0], STRING[3][1]);
    ctx.stroke();
    // A second, shorter cord up high for depth.
    ctx.strokeStyle = 'rgba(43,42,85,0.8)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.quadraticCurveTo(70, 54, 140, 20);
    ctx.stroke();

    // Fairy bulbs along both cords.
    for (let i = 0; i < 15; i++) {
      const t = 0.055 + i * 0.063;
      if (Math.abs(t - 0.5) < 0.05 || Math.abs(t - 0.375) < 0.03 || Math.abs(t - 0.625) < 0.03 || Math.abs(t - 0.25) < 0.03 || Math.abs(t - 0.75) < 0.03 || Math.abs(t - 0.14) < 0.025 || Math.abs(t - 0.86) < 0.025) continue;
      const p = bezPoint(t);
      A.glow(ctx, p[0], p[1] + 5, 9, '#ffd790', 0.35);
      A.circle(ctx, p[0], p[1] + 4, 2.1, '#ffe9ae');
    }
    for (let i = 0; i < 7; i++) {
      const t = (i + 0.6) / 7.4;
      const u = t;
      const x = (1 - u) * (1 - u) * 0 + 2 * (1 - u) * u * 70 + u * u * 140;
      const y = (1 - u) * (1 - u) * 14 + 2 * (1 - u) * u * 54 + u * u * 20;
      A.circle(ctx, x, y + 4, 1.9, '#ffe5a0');
    }

    const list = [
      { t: 0.14, kind: 'coral', rx: 11, ry: 14, cord: 6 },
      { t: 0.25, kind: 'gold', rx: 12, ry: 15, cord: 6 },
      { t: 0.375, kind: 'pink', rx: 13, ry: 16, cord: 5 },
      { t: 0.5, kind: alt.has('lantern-color') ? 'jade' : 'tangerine', rx: 21, ry: 22, cord: 5, big: true },
      { t: 0.625, kind: 'gold', rx: 13, ry: 16, cord: 5 },
      { t: 0.75, kind: 'teal', rx: 12, ry: 15, cord: 6 },
      { t: 0.86, kind: 'coral', rx: 11, ry: 14, cord: 6 },
    ];
    // Halos first so every lantern glows.
    for (const l of list) {
      const p = bezPoint(l.t);
      const tone = lanternTones(l.kind);
      const cy = p[1] + l.cord + l.ry;
      A.glow(ctx, p[0], cy, l.big ? 100 : 58, tone.glow, l.big ? 0.5 : 0.38);
    }
    for (const l of list) {
      const p = bezPoint(l.t);
      const tone = lanternTones(l.kind);
      A.lantern(ctx, p[0], p[1], {
        cord: l.cord,
        rx: l.rx,
        ry: l.ry,
        color: tone.color,
        light: tone.light,
        dark: tone.dark,
        cap: l.big ? '#ffd77a' : '#eeb95b',
        tasselColor: tone.light,
      });
      if (l.big) {
        // Decorative band on the big lantern.
        const cy = p[1] + l.cord + l.ry;
        A.circle(ctx, p[0], cy, 2.4, 'rgba(255,248,220,0.75)');
        ctx.strokeStyle = 'rgba(255,248,220,0.35)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.ellipse(p[0], cy, 21, 5, 0, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  function drawSteamer(ctx, cx, topY, w, h) {
    const g = A.linear(ctx, cx - w / 2, 0, cx + w / 2, 0, [
      [0, '#a9753f'],
      [0.28, '#ecca8f'],
      [0.6, '#dcb173'],
      [1, '#956235'],
    ]);
    DT.fillRoundRect(ctx, cx - w / 2, topY, w, h, 4, g);
    A.fillRoundRect(ctx, cx - w / 2, topY, w, 3, 1.5, 'rgba(255,236,198,0.6)');
    A.fillRoundRect(ctx, cx - w / 2, topY + h - 3, w, 3, 1.5, 'rgba(92,55,28,0.38)');
    // Weave bands.
    ctx.strokeStyle = 'rgba(110,68,34,0.32)';
    ctx.lineWidth = 1.2;
    for (const f of [0.3, 0.68]) {
      ctx.beginPath();
      ctx.moveTo(cx - w / 2 + 2, topY + h * f);
      ctx.quadraticCurveTo(cx, topY + h * f + 2.5, cx + w / 2 - 2, topY + h * f);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,244,214,0.28)';
    ctx.lineWidth = 1;
    for (let i = -2; i <= 2; i++) {
      A.line(ctx, cx + i * 9, topY + 4, cx + i * 9, topY + h - 4, 'rgba(255,244,214,0.18)', 1);
    }
  }

  function drawSteamerLid(ctx, cx, baseY, w) {
    const g = A.linear(ctx, cx - w / 2, baseY - 12, cx + w / 2, baseY, [[0, '#b17c45'], [0.35, '#edcc92'], [0.7, '#d6aa6c'], [1, '#936034']]);
    ctx.beginPath();
    ctx.moveTo(cx - w / 2 - 1, baseY);
    ctx.quadraticCurveTo(cx - w / 2 + 5, baseY - 11, cx, baseY - 13);
    ctx.quadraticCurveTo(cx + w / 2 - 5, baseY - 11, cx + w / 2 + 1, baseY);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    A.line(ctx, cx - w / 2 + 2, baseY - 2, cx + w / 2 - 2, baseY - 2, 'rgba(92,55,28,0.35)', 1.5);
    A.circle(ctx, cx, baseY - 14.5, 3.4, '#e8bd7e', '#8e5a30', 1.2);
  }

  function drawSteam(ctx, x, topY) {
    ctx.save();
    const puffs = [
      [0, -6, 7, 0.28], [-5, -18, 9, 0.22], [4, -30, 11, 0.17], [-2, -44, 13, 0.12], [7, -58, 15, 0.075],
    ];
    for (const p of puffs) {
      A.circle(ctx, x + p[0], topY + p[1], p[2], 'rgba(255,246,232,' + p[3] + ')');
    }
    ctx.restore();
  }

  function drawLeftStall(ctx, alt) {
    // Interior back wall.
    const wall = A.linear(ctx, 0, 224, 0, 344, [[0, '#3c2547'], [0.55, '#2a1d40'], [1, '#201a38']]);
    DT.fillRoundRect(ctx, 8, 222, 192, 194, 6, wall);
    A.glow(ctx, 106, 310, 104, '#ffae5a', 0.24);

    // Back shelves and crockery silhouettes.
    for (const sy of [268, 304]) {
      A.fillRoundRect(ctx, 24, sy, 160, 5, 2, '#7c4b4e');
      A.fillRoundRect(ctx, 24, sy, 160, 2, 1, 'rgba(255,206,150,0.38)');
    }
    // Top shelf jars.
    const jars = [
      [40, 250, 16, 18, '#c98443', '#ffd68b'],
      [62, 246, 15, 22, '#7b4c8f', '#dba7e0'],
      [86, 252, 20, 16, '#3d7a8c', '#96d9de'],
      [114, 248, 14, 20, '#b7574f', '#ffb38c'],
      [138, 254, 18, 14, '#d1a053', '#ffe0a1'],
      [160, 250, 15, 18, '#4f8a78', '#a8ead2'],
    ];
    for (const j of jars) {
      DT.fillRoundRect(ctx, j[0], j[1], j[2], j[3], 4, j[4]);
      DT.fillRoundRect(ctx, j[0] + 2, j[1] + 2, 4, j[3] - 4, 2, DT.rgba(j[5], 0.5));
      DT.fillRoundRect(ctx, j[0] - 1, j[1] - 3, j[2] + 2, 4, 2, '#e9b35f');
    }
    // Lower shelf shapes (mostly hidden by the counter).
    DT.fillRoundRect(ctx, 34, 285, 24, 19, 4, '#7c5460');
    DT.fillRoundRect(ctx, 68, 288, 30, 16, 4, '#455a7e');
    DT.fillRoundRect(ctx, 110, 286, 22, 18, 4, '#8e5157');
    DT.fillRoundRect(ctx, 142, 290, 26, 14, 4, '#576c8f');

    // Back posts.
    for (const x of [8, 186]) {
      const pg = A.linear(ctx, x, 0, x + 12, 0, [[0, '#5e3540'], [0.5, '#a26057'], [1, '#4b2b37']]);
      DT.fillRoundRect(ctx, x, 218, 12, 198, 3, pg);
    }

    // Striped awning with scalloped edge.
    const topL = [0, 160];
    const topR = [210, 224];
    const n = 7;
    const topYAt = function (x) { return topL[1] + (x / topR[0]) * (topR[1] - topL[1]); };
    const botYAt = function (x) { return 196 + (x / 206) * 54; };
    for (let i = 0; i < n; i++) {
      const xa = (i / n) * 208;
      const xb = ((i + 1) / n) * 208;
      ctx.beginPath();
      ctx.moveTo(xa, topYAt(xa));
      ctx.lineTo(xb, topYAt(xb));
      ctx.lineTo(xb, botYAt(xb));
      ctx.quadraticCurveTo((xa + xb) / 2, botYAt((xa + xb) / 2) + 18, xa, botYAt(xa));
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? '#e8574f' : '#ffe7c2';
      ctx.fill();
      // soft fold shading
      ctx.fillStyle = 'rgba(60,24,44,0.10)';
      ctx.fillRect(xa, topYAt(xa), (xb - xa) * 0.35, botYAt(xb) - topYAt(xb) + 4);
    }
    // Awning front trim line and shadow.
    A.line(ctx, 0, topYAt(0), 210, topYAt(210), 'rgba(255,228,188,0.6)', 2.2);
    A.line(ctx, 0, 203, 206, 257, 'rgba(40,20,44,0.28)', 2);

    // Hanging sign.
    ctx.strokeStyle = '#5a3d36';
    ctx.lineWidth = 1.6;
    A.line(ctx, 40, topYAt(40) + 6, 42, 210, '#5a3d36', 1.6);
    A.line(ctx, 132, topYAt(132) + 4, 134, 228, '#5a3d36', 1.6);
    A.poly(ctx, [[26, 207], [154, 228], [151, 255], [24, 234]], '#2b2038', '#eeb25f', 2);
    A.poly(ctx, [[30, 212], [150, 231], [148, 250], [29, 231]], null, 'rgba(255,220,160,0.24)', 1);
    ctx.save();
    ctx.translate(39, 231);
    ctx.rotate(0.157);
    DT.setFont(ctx, 15.5, 700, DT.FONT_DISPLAY);
    ctx.fillStyle = '#ffe8b5';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('DUMPLINGS', 0, 0);
    ctx.restore();

    // A little lantern hanging off the right post.
    A.glow(ctx, 188, 258, 36, '#ff9a66', 0.36);
    A.lantern(ctx, 188, 232, { cord: 6, rx: 9, ry: 11, color: '#ff7b55', light: '#ffc08a', dark: '#b83f3d', tasselColor: '#ffd38a' });

    // Counter top and front.
    A.poly(ctx, [[0, 334], [212, 326], [218, 342], [0, 350]], '#c07c58');
    A.line(ctx, 0, 335, 212, 327, 'rgba(255,220,176,0.5)', 2);
    const front = A.linear(ctx, 0, 344, 0, 418, [[0, '#7e4a48'], [0.5, '#6b3c42'], [1, '#442738']]);
    ctx.beginPath();
    ctx.moveTo(0, 346);
    ctx.lineTo(208, 340);
    ctx.lineTo(208, 414);
    ctx.quadraticCurveTo(208, 420, 200, 420);
    ctx.lineTo(0, 420);
    ctx.closePath();
    ctx.fillStyle = front;
    ctx.fill();
    // Plank lines.
    for (const x of [34, 70, 106, 142, 176]) {
      A.line(ctx, x, 346 - (x / 208) * 6 + 2, x, 419, 'rgba(40,18,32,0.25)', 1.5);
    }
    A.line(ctx, 0, 351, 208, 345, 'rgba(255,206,160,0.28)', 2);
    A.line(ctx, 0, 414, 208, 409, 'rgba(28,14,32,0.28)', 4);
    // Paper emblem on the counter front.
    ctx.save();
    ctx.translate(102, 382);
    ctx.rotate(0.12);
    ctx.rotate(Math.PI / 4);
    DT.fillRoundRect(ctx, -19, -19, 38, 38, 4, '#b53b44');
    A.strokeRoundRect(ctx, -19, -19, 38, 38, 4, '#f3c169', 2);
    ctx.rotate(-Math.PI / 4);
    // Stylised dumpling icon.
    ctx.beginPath();
    ctx.arc(0, -1, 11, Math.PI * 0.05, Math.PI * 0.95, false);
    ctx.quadraticCurveTo(0, 13, -11, 4);
    ctx.fillStyle = '#ffe3ae';
    ctx.fill();
    ctx.strokeStyle = '#9b2f38';
    ctx.lineWidth = 1.4;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 3.6, -8.5 + Math.abs(i));
      ctx.lineTo(i * 2.5, -3.5);
      ctx.stroke();
    }
    ctx.restore();

    // Bamboo steamer stack (difference: top steamer missing in the variant).
    const showTop = !alt.has('steamer-stack');
    const layers = showTop ? 3 : 2;
    const baseY = 333;
    const sh = 16;
    const sw = 56;
    for (let i = 0; i < layers; i++) {
      drawSteamer(ctx, 86, baseY - (i + 1) * sh, sw, sh);
    }
    drawSteamerLid(ctx, 86, baseY - layers * sh, sw);
    drawSteam(ctx, 86, baseY - layers * sh - 16);

    // Stack of bowls.
    for (let i = 0; i < 3; i++) {
      const by = 332 - i * 5.4;
      A.ellipse(ctx, 148, by, 19, 5.4, 0, '#f7ecd8', '#c9b599', 1.1);
      A.ellipse(ctx, 148, by - 3.5, 16, 3.2, 0, '#fff7e7');
      ctx.strokeStyle = '#3c9a9a';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.ellipse(148, by - 0.5, 18, 4.8, 0, 0.15, Math.PI - 0.15);
      ctx.stroke();
    }
    // Chopstick jar.
    DT.fillRoundRect(ctx, 174, 310, 20, 23, 4, '#40536b');
    DT.fillRoundRect(ctx, 172, 307, 24, 6, 3, '#5d7590');
    A.line(ctx, 180, 308, 176, 288, '#e9c58d', 2);
    A.line(ctx, 185, 308, 186, 283, '#d8af75', 2);
    A.line(ctx, 190, 308, 194, 290, '#e9c58d', 2);
    DT.fillRoundRect(ctx, 174, 318, 20, 4, 1.5, '#c4474e');

    // Warm bokeh in the stall.
    const rng = DT.mulberry32(74);
    for (let i = 0; i < 9; i++) {
      A.circle(ctx, 26 + rng() * 160, 240 + rng() * 72, 1.4 + rng() * 1.8, rng() > 0.4 ? 'rgba(255,218,150,0.5)' : 'rgba(255,150,130,0.4)');
    }
  }

  function drawRightStall(ctx, alt) {
    // Interior back wall.
    const wall = A.linear(ctx, 0, 222, 0, 348, [[0, '#2a2750'], [0.55, '#212046'], [1, '#1c1a3a']]);
    DT.fillRoundRect(ctx, 440, 222, 196, 196, 6, wall);
    A.glow(ctx, 536, 304, 104, '#ffb05e', 0.22);
    A.glow(ctx, 522, 262, 80, '#5ee0d2', 0.10);

    // Shelves with tea canisters.
    for (const sy of [272, 308]) {
      A.fillRoundRect(ctx, 458, sy, 156, 5, 2, '#6e4a5e');
      A.fillRoundRect(ctx, 458, sy, 156, 2, 1, 'rgba(255,206,160,0.34)');
    }
    const cans = [
      [470, 248, 17, 24, '#2f8b8c', '#8fe3d8'],
      [494, 252, 16, 20, '#7a4a8f', '#d6a9e6'],
      [516, 244, 18, 28, '#c27a3f', '#ffd18d'],
      [542, 250, 20, 22, '#3c7890', '#a8e3ee'],
      [570, 246, 17, 26, '#a34f58', '#ffb5a6'],
      [592, 250, 16, 22, '#d5aa5f', '#ffe5ae'],
    ];
    for (const c of cans) {
      DT.fillRoundRect(ctx, c[0], c[1], c[2], c[3], 4, c[4]);
      DT.fillRoundRect(ctx, c[0] + 3, c[1] + 3, 4, c[3] - 6, 2, DT.rgba(c[5], 0.5));
      DT.fillRoundRect(ctx, c[0] - 1, c[1] - 4, c[2] + 2, 5, 2, '#f0bd66');
      A.fillRoundRect(ctx, c[0] + 4, c[1] + c[3] * 0.4, c[2] - 8, c[3] * 0.34, 2, 'rgba(255,244,220,0.72)');
    }
    DT.fillRoundRect(ctx, 472, 290, 26, 18, 4, '#58708f');
    DT.fillRoundRect(ctx, 508, 292, 30, 16, 4, '#7c4e6e');
    DT.fillRoundRect(ctx, 550, 288, 22, 20, 4, '#3e847f');

    // Posts.
    for (const x of [440, 618]) {
      const pg = A.linear(ctx, x, 0, x + 12, 0, [[0, '#3d3e63'], [0.5, '#7a607c'], [1, '#2e2f52']]);
      DT.fillRoundRect(ctx, x, 218, 12, 198, 3, pg);
    }

    // Teal striped awning.
    const n = 7;
    const topYAt = function (x) { return 148 + ((640 - x) / 208) * 58; };
    const botYAt = function (x) { return 188 + ((640 - x) / 206) * 52; };
    for (let i = 0; i < n; i++) {
      const xb = 640 - (i / n) * 208;
      const xa = 640 - ((i + 1) / n) * 208;
      ctx.beginPath();
      ctx.moveTo(xa, topYAt(xa));
      ctx.lineTo(xb, topYAt(xb));
      ctx.lineTo(xb, botYAt(xb));
      ctx.quadraticCurveTo((xa + xb) / 2, botYAt((xa + xb) / 2) + 18, xa, botYAt(xa));
      ctx.closePath();
      ctx.fillStyle = i % 2 === 0 ? '#2c9d99' : '#ffe8c4';
      ctx.fill();
      ctx.fillStyle = 'rgba(22,24,58,0.10)';
      ctx.fillRect(xa + (xb - xa) * 0.6, topYAt(xb), (xb - xa) * 0.4, botYAt(xb) - topYAt(xb) + 4);
    }
    A.line(ctx, 640, topYAt(640), 432, topYAt(432), 'rgba(255,236,204,0.55)', 2.2);
    A.line(ctx, 640, 196, 434, 248, 'rgba(20,20,50,0.28)', 2);

    // Neon sign board (difference: tiny star on the right is missing in the variant).
    DT.fillRoundRect(ctx, 456, 214, 166, 36, 8, '#16173a');
    DT.strokeRoundRect(ctx, 456, 214, 166, 36, 8, 'rgba(110,120,200,0.55)', 1.8);
    DT.strokeRoundRect(ctx, 460, 218, 158, 28, 5, 'rgba(110,240,235,0.16)', 1);
    // Crescent icon.
    A.glow(ctx, 475, 232, 20, '#ff7fb2', 0.45);
    A.circle(ctx, 475, 232, 8, '#ff8fc0');
    A.circle(ctx, 478.5, 230, 6.6, '#16173a');
    // Neon lettering.
    ctx.save();
    ctx.shadowColor = '#5cf2ed';
    ctx.shadowBlur = 11;
    DT.setFont(ctx, 17, 700, DT.FONT_DISPLAY);
    ctx.fillStyle = '#a8fff7';
    ctx.textAlign = 'left';
    ctx.fillText('MOON TEA', 491, 238);
    ctx.shadowBlur = 0;
    ctx.fillStyle = 'rgba(255,255,255,0.62)';
    ctx.fillText('MOON TEA', 491, 238);
    ctx.restore();
    // Neon underline.
    A.glow(ctx, 532, 243, 36, '#5cf2ed', 0.25);
    A.quad(ctx, 492, 243, 532, 247, 574, 243, 'rgba(130,250,242,0.7)', 1.6);
    // The star (difference).
    if (!alt.has('neon-star')) {
      A.glow(ctx, 602, 226, 22, '#ffd45e', 0.6);
      A.star(ctx, 602, 226, 7.6, 3.4, 5, 0, '#fff2a6', 'rgba(255,214,94,0.9)', 1.2);
      A.star4(ctx, 608, 218, 3.2, '#fff6c8', 0.9);
    } else {
      // Faint mounting clip remains where the star used to glow.
      A.circle(ctx, 602, 226, 1.6, 'rgba(190,200,235,0.35)');
    }

    // Shop lanterns.
    A.glow(ctx, 454, 262, 36, '#ff9a66', 0.34);
    A.lantern(ctx, 454, 236, { cord: 6, rx: 9, ry: 11, color: '#ff7b55', light: '#ffc08a', dark: '#b83f3d', tasselColor: '#ffd38a' });
    A.glow(ctx, 628, 248, 38, '#ffd27a', 0.34);
    A.lantern(ctx, 628, 218, { cord: 7, rx: 10, ry: 12, color: '#ffc552', light: '#fff0b0', dark: '#c27a27', tasselColor: '#ffe8a0' });

    // Counter.
    A.poly(ctx, [[426, 340], [640, 332], [640, 350], [432, 354]], '#5c6d8a');
    A.line(ctx, 432, 340, 640, 332, 'rgba(208,240,238,0.45)', 2);
    const front = A.linear(ctx, 0, 348, 0, 418, [[0, '#384762'], [0.5, '#2a3554'], [1, '#1c2440']]);
    ctx.beginPath();
    ctx.moveTo(438, 350);
    ctx.lineTo(640, 344);
    ctx.lineTo(640, 420);
    ctx.lineTo(446, 420);
    ctx.quadraticCurveTo(438, 420, 438, 412);
    ctx.closePath();
    ctx.fillStyle = front;
    ctx.fill();
    for (const x of [474, 512, 552, 592, 630]) {
      A.line(ctx, x, 348, x, 419, 'rgba(14,20,46,0.3)', 1.5);
    }
    A.line(ctx, 438, 355, 640, 349, 'rgba(155,230,224,0.25)', 2);
    A.line(ctx, 440, 414, 640, 409, 'rgba(10,14,36,0.3)', 4);
    // Crescent emblem.
    ctx.save();
    ctx.translate(552, 384);
    ctx.rotate(-0.06);
    ctx.rotate(Math.PI / 4);
    DT.fillRoundRect(ctx, -18, -18, 36, 36, 4, '#276f7c');
    A.strokeRoundRect(ctx, -18, -18, 36, 36, 4, '#ffd27a', 2);
    ctx.rotate(-Math.PI / 4);
    A.circle(ctx, -1, 0, 10, '#ffe3a0');
    A.circle(ctx, 4, -2, 8, '#276f7c');
    A.star4(ctx, 6, 4, 3, '#ffe3a0', 0.9);
    ctx.restore();

    // Teapot.
    A.ellipse(ctx, 478, 336, 24, 4, 0, 'rgba(12,16,38,0.3)');
    // Spout.
    ctx.save();
    ctx.strokeStyle = '#2f9fa0';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(461, 321);
    ctx.quadraticCurveTo(447, 320, 446, 307);
    ctx.stroke();
    ctx.strokeStyle = '#7cd9d2';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(461, 319);
    ctx.quadraticCurveTo(450, 317, 448, 308);
    ctx.stroke();
    ctx.restore();
    // Handle.
    ctx.strokeStyle = '#1c7079';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(494, 317, 11, 12, 0, -1.2, 1.45);
    ctx.stroke();
    ctx.strokeStyle = '#46b8b0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(494, 317, 11, 12, 0, -1.2, 1.45);
    ctx.stroke();
    // Body.
    const tea = A.radial(ctx, 468, 310, 3, 476, 320, 22, [[0, '#7fe0d6'], [0.5, '#36ada8'], [1, '#1b6a78']]);
    A.ellipse(ctx, 476, 319, 19, 17, 0, tea);
    A.ellipse(ctx, 476, 319, 19, 17, 0, null, '#165866', 1.5);
    // Lid.
    A.ellipse(ctx, 476, 304, 11, 4.2, 0, '#2c8d92', '#165866', 1.2);
    A.circle(ctx, 476, 299, 3.4, '#ffd166', '#b27c22', 1.1);
    // Painted wave.
    ctx.strokeStyle = 'rgba(240,255,250,0.72)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(462, 322);
    ctx.quadraticCurveTo(468, 316, 475, 321);
    ctx.quadraticCurveTo(482, 326, 489, 319);
    ctx.stroke();
    A.circle(ctx, 467, 311, 2, 'rgba(255,255,255,0.4)');

    // Tea cups (difference: third cup appears on the right).
    const drawCup = function (x, baseY) {
      A.ellipse(ctx, x, baseY, 8.5, 2.7, 0, '#f2e2c6', '#bca98c', 0.9);
      ctx.beginPath();
      ctx.moveTo(x - 6, baseY - 11);
      ctx.lineTo(x + 6, baseY - 11);
      ctx.quadraticCurveTo(x + 5.5, baseY - 1, x + 3.4, baseY - 1);
      ctx.lineTo(x - 3.4, baseY - 1);
      ctx.quadraticCurveTo(x - 5.5, baseY - 1, x - 6, baseY - 11);
      ctx.closePath();
      const g = A.linear(ctx, x - 6, 0, x + 6, 0, [[0, '#d8c3a2'], [0.45, '#fff3dc'], [1, '#e1cbaa']]);
      ctx.fillStyle = g;
      ctx.fill();
      A.line(ctx, x - 5.5, baseY - 9.5, x + 5.5, baseY - 9.5, '#3aa4a2', 1.7);
      // Handle.
      ctx.strokeStyle = '#f2e2c6';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(x + 6.5, baseY - 6.5, 3.2, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();
      // Steam wisp.
      ctx.strokeStyle = 'rgba(255,245,230,0.34)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(x - 1, baseY - 15);
      ctx.quadraticCurveTo(x - 4, baseY - 19, x, baseY - 23);
      ctx.stroke();
    };
    drawCup(505, 336);
    drawCup(519, 338);
    if (alt.has('tea-cups')) drawCup(534, 335);

    // Glass tea jar.
    A.ellipse(ctx, 566, 337, 16, 3.5, 0, 'rgba(12,16,38,0.25)');
    const jar = A.linear(ctx, 554, 0, 580, 0, [[0, 'rgba(38,116,124,0.86)'], [0.4, 'rgba(110,206,196,0.82)'], [1, 'rgba(28,90,110,0.86)']]);
    DT.fillRoundRect(ctx, 554, 300, 26, 37, 7, jar);
    DT.strokeRoundRect(ctx, 554, 300, 26, 37, 7, 'rgba(188,246,235,0.45)', 1.2);
    // Tea leaves inside.
    for (let i = 0; i < 9; i++) {
      const px = 558 + (i * 7) % 18;
      const py = 316 + (i * 11) % 17;
      A.ellipse(ctx, px, py, 3.2, 1.6, i * 0.7, 'rgba(36,80,55,0.65)');
    }
    DT.fillRoundRect(ctx, 552, 294, 30, 7, 3, '#e8b657');
    DT.fillRoundRect(ctx, 559, 320, 16, 9, 2, '#fbefd4');
    A.circle(ctx, 567, 324.5, 2.2, '#e46c6c');

    // Small stacked tea boxes.
    DT.fillRoundRect(ctx, 588, 323, 26, 14, 3, '#b55a5e');
    DT.fillRoundRect(ctx, 592, 313, 20, 11, 3, '#d8a758');
    A.line(ctx, 592, 318, 612, 318, 'rgba(90,52,28,0.35)', 1.4);
    A.circle(ctx, 601, 330, 2.4, '#ffe5b0');

    // Bokeh.
    const rng = DT.mulberry32(88);
    for (let i = 0; i < 9; i++) {
      A.circle(ctx, 462 + rng() * 160, 238 + rng() * 74, 1.3 + rng() * 1.8, rng() > 0.4 ? 'rgba(255,218,150,0.48)' : 'rgba(130,240,232,0.34)');
    }
  }

  function drawCrateCat(ctx, alt) {
    // Crate shadow.
    A.ellipse(ctx, 550, 475, 68, 8, 0, 'rgba(6,8,24,0.4)');
    // Crate front.
    const wood = A.linear(ctx, 494, 0, 608, 0, [[0, '#6d453a'], [0.35, '#a06a4e'], [0.72, '#845442'], [1, '#56352f']]);
    DT.fillRoundRect(ctx, 494, 426, 114, 49, 5, wood);
    for (const y of [441, 459]) A.line(ctx, 496, y, 606, y, 'rgba(44,24,22,0.4)', 2);
    A.line(ctx, 496, 429, 606, 429, 'rgba(255,206,160,0.35)', 2);
    // Metal corner straps.
    DT.fillRoundRect(ctx, 494, 426, 8, 49, 2, 'rgba(44,34,44,0.55)');
    DT.fillRoundRect(ctx, 600, 426, 8, 49, 2, 'rgba(44,34,44,0.55)');
    // Top ledge.
    const ledge = A.linear(ctx, 0, 418, 0, 431, [[0, '#c48d62'], [0.5, '#a26c4b'], [1, '#754735']]);
    DT.fillRoundRect(ctx, 490, 419, 122, 12, 4, ledge);
    A.line(ctx, 494, 421, 608, 421, 'rgba(255,226,188,0.4)', 1.5);

    // Oranges peeking out of the crate.
    const oranges = [[512, 418, 9.5], [530, 414, 10], [566, 415, 9.5], [585, 419, 9], [599, 421, 7.5]];
    for (const o of oranges) {
      const g = A.radial(ctx, o[0] - 3, o[1] - 4, 1, o[0], o[1], o[2] + 1, [[0, '#ffc36b'], [0.55, '#f7963f'], [1, '#c85e27']]);
      A.circle(ctx, o[0], o[1], o[2], g, '#9a471e', 1.2);
      A.circle(ctx, o[0] - 3, o[1] - 3.5, 1.6, 'rgba(255,244,204,0.6)');
      A.leaf(ctx, o[0] + 2, o[1] - o[2] + 2, 9, 3, -0.8, '#4e9a65', null);
    }

    // Calico cat sitting on the crate.
    // Tail curling to the right.
    ctx.save();
    ctx.strokeStyle = '#fbf0dc';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(556, 408);
    ctx.quadraticCurveTo(584, 414, 584, 398);
    ctx.stroke();
    ctx.strokeStyle = '#e89347';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(584, 404);
    ctx.quadraticCurveTo(584, 397, 584, 396);
    ctx.stroke();
    ctx.restore();
    // Body (cream with clipped calico patches).
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(542, 399, 19, 18, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#fbf2e0';
    ctx.fill();
    ctx.clip();
    A.circle(ctx, 528, 396, 11, '#e89347');
    A.circle(ctx, 554, 406, 9, '#3e383b');
    A.ellipse(ctx, 544, 412, 10, 8, 0, '#fbf2e0');
    ctx.restore();
    ctx.strokeStyle = 'rgba(114,86,62,0.35)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(542, 399, 19, 18, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Front paws.
    A.ellipse(ctx, 534, 416, 6.5, 4.2, 0, '#fff5e4', '#cbb79c', 0.8);
    A.ellipse(ctx, 549, 416, 6.5, 4.2, 0, '#fff5e4', '#cbb79c', 0.8);
    // Ears.
    A.poly(ctx, [[528, 370], [529, 356], [540, 366]], '#e89347', '#b36a2c', 1.2);
    A.poly(ctx, [[532, 367], [532, 360], [537, 366]], '#f5b3a8');
    A.poly(ctx, [[544, 366], [555, 356], [557, 371]], '#443c40', '#2a2428', 1.2);
    A.poly(ctx, [[549, 366], [553, 361], [554, 369]], '#dba0a2');
    // Head.
    ctx.save();
    ctx.beginPath();
    ctx.arc(542, 377, 15.5, 0, Math.PI * 2);
    ctx.fillStyle = '#fdf4e4';
    ctx.fill();
    ctx.clip();
    A.circle(ctx, 532, 371, 8, '#e89347');
    A.circle(ctx, 553, 372, 7.5, '#443c40');
    A.circle(ctx, 542, 390, 7, '#fff9ee');
    ctx.restore();
    A.circle(ctx, 542, 377, 15.5, null, 'rgba(116,88,64,0.35)', 1.2);
    // Face.
    for (const ex of [536, 548]) {
      A.circle(ctx, ex, 378, 2.3, '#2b2528');
      A.circle(ctx, ex - 0.7, 377.2, 0.8, '#fffaf0');
    }
    A.poly(ctx, [[540, 381.5], [544, 381.5], [542, 384]], '#ec8a80');
    ctx.strokeStyle = '#7c5a42';
    ctx.lineWidth = 1.1;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(542, 384);
    ctx.quadraticCurveTo(539.5, 387, 537.5, 385.5);
    ctx.moveTo(542, 384);
    ctx.quadraticCurveTo(544.5, 387, 546.5, 385.5);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,252,242,0.9)';
    ctx.lineWidth = 1;
    for (const dir of [-1, 1]) {
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(542 + dir * 6, 381 + i * 1.3);
        ctx.lineTo(542 + dir * 18, 378 + i * 4);
        ctx.stroke();
      }
    }
    // Red collar.
    ctx.strokeStyle = '#db564f';
    ctx.lineWidth = 3.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(542, 386, 16.6, 0.3 * Math.PI, 0.7 * Math.PI);
    ctx.stroke();
    // Golden bell (difference: present on the left, absent on the right).
    if (!alt.has('cat-bell')) {
      A.glow(ctx, 542, 398, 14, '#ffd166', 0.35);
      A.circle(ctx, 542, 397.5, 4.6, '#ffd166', '#a17125', 1.2);
      A.circle(ctx, 540.7, 396.2, 1.3, '#fff5cf');
      A.line(ctx, 540.5, 399.8, 543.5, 399.8, '#9a6a22', 1.1);
    }
  }

  function drawForegroundPlant(ctx) {
    // Glazed pot of lucky bamboo in the lower-left corner.
    A.ellipse(ctx, 46, 474, 34, 7, 0, 'rgba(5,7,22,0.42)');
    const pot = A.linear(ctx, 20, 0, 70, 0, [[0, '#5d3440'], [0.4, '#b05f55'], [0.72, '#8f4a4c'], [1, '#522d3b']]);
    A.poly(ctx, [[24, 436], [68, 436], [62, 472], [31, 472]], pot);
    DT.fillRoundRect(ctx, 20, 428, 52, 11, 4, '#c06a5b');
    A.fillRoundRect(ctx, 25, 431, 42, 3, 1.5, 'rgba(255,220,190,0.42)');
    A.fillRoundRect(ctx, 29, 444, 34, 3, 1.5, 'rgba(50,24,40,0.22)');
    // Stalks.
    const stalks = [[36, 432, 28, 382], [45, 432, 47, 370], [54, 432, 60, 388], [41, 432, 58, 398]];
    for (const s of stalks) {
      A.cubic(ctx, s[0], s[1], s[0] + 1, s[1] - 20, s[2] - 2, s[3] + 14, s[2], s[3], '#3f7f5e', 4);
      for (let k = 1; k <= 3; k++) {
        const yy = s[1] + (s[3] - s[1]) * (k / 4);
        A.line(ctx, s[2] - (s[2] - s[0]) * (k / 4) - 2, yy, s[2] - (s[2] - s[0]) * (k / 4) + 2, yy, 'rgba(200,236,186,0.45)', 1.4);
      }
      A.leaf(ctx, s[2], s[3], 26, 6.5, -2.45, '#4f9e74', 'rgba(190,232,192,0.35)');
      A.leaf(ctx, s[2], s[3], 24, 6, -0.6, '#3d8a63', 'rgba(190,232,192,0.3)');
    }
  }

  function drawAtmosphere(ctx) {
    // Warm floating bokeh and fireflies.
    const rng = DT.mulberry32(131);
    for (let i = 0; i < 22; i++) {
      const x = 30 + rng() * 580;
      const y = 130 + rng() * 250;
      const r = 1.2 + rng() * 3.4;
      const colors = ['#ffd88f', '#ff9e70', '#ffe9c0', '#ffb6cc'];
      ctx.globalAlpha = 0.10 + rng() * 0.22;
      A.circle(ctx, x, y, r, colors[Math.floor(rng() * colors.length)]);
    }
    ctx.globalAlpha = 1;
    A.star4(ctx, 252, 168, 4, '#ffe9b5', 0.7);
    A.star4(ctx, 408, 190, 3.4, '#ffd7ea', 0.6);
    A.star4(ctx, 604, 144, 4, '#ffe9b5', 0.65);

    // Vignette.
    const g = ctx.createRadialGradient(320, 250, 170, 320, 250, 420);
    g.addColorStop(0, 'rgba(6,8,28,0)');
    g.addColorStop(0.7, 'rgba(6,8,28,0.12)');
    g.addColorStop(1, 'rgba(4,6,22,0.44)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 640, 480);
    const bottom = ctx.createLinearGradient(0, 430, 0, 480);
    bottom.addColorStop(0, 'rgba(4,6,20,0)');
    bottom.addColorStop(1, 'rgba(4,6,20,0.32)');
    ctx.fillStyle = bottom;
    ctx.fillRect(0, 430, 640, 50);
  }

  function draw(ctx, alt) {
    ctx.save();
    const sky = skyGradient(ctx);
    drawSky(ctx, alt, sky);
    drawSkyline(ctx);
    drawStreet(ctx);
    drawStringLanterns(ctx, alt);
    drawLeftStall(ctx, alt);
    drawRightStall(ctx, alt);
    drawCrateCat(ctx, alt);
    drawForegroundPlant(ctx);
    drawAtmosphere(ctx);
    ctx.restore();
  }

  DT.registerScene({
    id: 'night-market',
    title: 'Night Market',
    difficulty: 'Medium',
    pips: 2,
    blurb: 'Steam, spice and neon under a lantern-strung sky.',
    time: 78,
    accent: '#ff9a7a',
    differences: [
      { id: 'moon-mirror', label: 'Crescent moon', x: 96, y: 68, r: 40 },
      { id: 'lantern-color', label: 'Big lantern', x: 320, y: 142, r: 42 },
      { id: 'neon-star', label: 'Neon star', x: 602, y: 226, r: 36 },
      { id: 'steamer-stack', label: 'Steamer stack', x: 86, y: 290, r: 40 },
      { id: 'tea-cups', label: 'Extra teacup', x: 534, y: 327, r: 36 },
      { id: 'cat-bell', label: "Cat's bell", x: 542, y: 397, r: 36 },
    ],
    draw: draw,
  });
})();
