// Scene 5 - Coral Cove. A sunlit reef with a gliding sea turtle, a treasure chest,
// a giant clam, a seahorse and nine Master-level differences.
(function () {
  'use strict';

  const DT = window.DT;
  const A = DT.Art;

  // ---- water, light and distant life -----------------------------------------

  function drawOceanBackdrop(ctx, alt) {
    const water = A.linear(ctx, 0, 0, 0, 480, [
      [0, '#0a5688'],
      [0.24, '#1287ad'],
      [0.52, '#2bbcc2'],
      [0.76, '#1a92ae'],
      [1, '#0c5379'],
    ]);
    ctx.fillStyle = water;
    ctx.fillRect(0, 0, 640, 480);

    // Bright surface glow filtering down from the top.
    A.glow(ctx, 200, -20, 300, '#a9fff1', 0.42);
    A.glow(ctx, 540, 80, 220, '#8cecf2', 0.22);

    // Sun shafts.
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const rays = [
      [[40, 0], [118, 0], [238, 400], [96, 400], 'rgba(196,255,244,0.085)'],
      [[130, 0], [206, 0], [360, 400], [228, 400], 'rgba(196,255,244,0.075)'],
      [[236, 0], [288, 0], [470, 390], [396, 390], 'rgba(196,255,244,0.06)'],
      [[352, 0], [404, 0], [604, 360], [520, 360], 'rgba(196,255,244,0.05)'],
    ];
    for (const r of rays) {
      A.poly(ctx, [r[0], r[1], r[2], r[3]], r[4]);
    }
    ctx.restore();

    // Rippling surface texture near the top edge.
    ctx.save();
    ctx.lineCap = 'round';
    const waveRows = [16, 30, 46, 64];
    for (let i = 0; i < waveRows.length; i++) {
      const y = waveRows[i];
      ctx.strokeStyle = 'rgba(216,255,250,' + (0.26 - i * 0.045) + ')';
      ctx.lineWidth = 3.2 - i * 0.45;
      ctx.beginPath();
      for (let x = -10; x <= 650; x += 36) {
        const yy = y + Math.sin((x + i * 23) * 0.045) * 5;
        if (x === -10) ctx.moveTo(x, yy);
        else ctx.quadraticCurveTo(x - 18, yy - 5, x, yy);
      }
      ctx.stroke();
    }
    ctx.restore();

    // Soft deep-water reef silhouettes behind everything.
    const reefShades = ['rgba(18,103,138,0.55)', 'rgba(20,118,148,0.5)', 'rgba(15,92,128,0.62)'];
    A.ellipse(ctx, 62, 326, 74, 58, 0, reefShades[0]);
    A.ellipse(ctx, 566, 326, 88, 64, 0, reefShades[1]);
    A.ellipse(ctx, 390, 350, 82, 40, 0, reefShades[2]);
    A.ellipse(ctx, 208, 352, 64, 32, 0, reefShades[0]);
    // Distant fan corals.
    for (const f of [[596, 318, 42, 52, '#146c90'], [36, 320, 34, 44, '#146c90'], [424, 346, 28, 30, '#197d9e']]) {
      ctx.save();
      ctx.translate(f[0], f[1]);
      ctx.fillStyle = f[4];
      for (let k = -3; k <= 3; k++) {
        const a = -Math.PI / 2 + k * 0.24;
        A.line(ctx, 0, 8, Math.cos(a) * f[2], Math.sin(a) * f[3], f[4], 6);
        A.circle(ctx, Math.cos(a) * f[2], Math.sin(a) * f[3], 5, f[4]);
      }
      ctx.restore();
    }
    // Far kelp ribbons.
    for (const k of [[608, 352, 186, 26, 'rgba(18,110,132,0.6)'], [588, 356, 150, -18, 'rgba(22,124,140,0.5)'], [28, 356, 142, 20, 'rgba(18,110,132,0.55)']]) {
      ctx.strokeStyle = k[4];
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(k[0], k[1]);
      ctx.bezierCurveTo(k[0] + k[3], k[1] - k[2] * 0.35, k[0] - k[3] * 1.2, k[1] - k[2] * 0.7, k[0] + k[3] * 0.4, k[1] - k[2]);
      ctx.stroke();
    }

    // Distant school of tiny silver fish.
    const rng = DT.mulberry32(515);
    for (let i = 0; i < 12; i++) {
      const fx = 196 + rng() * 118;
      const fy = 112 + rng() * 50;
      const s = 3.2 + rng() * 2;
      const dir = rng() > 0.3 ? 1 : -1;
      A.ellipse(ctx, fx, fy, s * 1.9, s * 0.85, 0, 'rgba(9,82,116,0.58)');
      A.poly(ctx, [[fx - dir * s * 1.6, fy], [fx - dir * s * 2.7, fy - s], [fx - dir * s * 2.7, fy + s]], 'rgba(9,82,116,0.58)');
    }

    // The manta ray (difference: glides left on the left, right on the right).
    drawMantaRay(ctx, 518, 108, alt.has('manta-direction') ? -1 : 1, 0.94);

    // Jellyfish pair (difference: the small companion jellyfish is missing on the right).
    drawJellyfish(ctx, 86, 84, 1.0, '#ffc3ea', '#b895ff', 1);
    if (!alt.has('jellyfish-pair')) drawJellyfish(ctx, 130, 106, 0.55, '#ffd3ef', '#c6a6ff', 0.95);

    // Drifting bubbles behind the subjects.
    drawBubble(ctx, 176, 160, 4.2, 0.55);
    drawBubble(ctx, 184, 142, 2.6, 0.45);
    drawBubble(ctx, 404, 128, 3.6, 0.5);
    drawBubble(ctx, 432, 112, 2.4, 0.4);
    drawBubble(ctx, 466, 244, 4.6, 0.45);
    drawBubble(ctx, 480, 228, 2.6, 0.4);
    drawBubble(ctx, 296, 120, 3.2, 0.4);
    drawBubble(ctx, 278, 100, 2.2, 0.35);
    drawBubble(ctx, 566, 170, 3.8, 0.45);
    drawBubble(ctx, 578, 152, 2.4, 0.4);
  }

  function drawBubble(ctx, x, y, r, alpha) {
    ctx.save();
    ctx.globalAlpha *= alpha === undefined ? 1 : alpha;
    A.circle(ctx, x, y, r, 'rgba(210,252,255,0.13)', 'rgba(226,255,255,0.7)', 1.3);
    A.circle(ctx, x - r * 0.32, y - r * 0.32, Math.max(0.8, r * 0.28), 'rgba(255,255,255,0.8)');
    ctx.restore();
  }

  function drawJellyfish(ctx, x, y, scale, lightColor, deepColor, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.globalAlpha *= alpha;
    A.glow(ctx, 0, 0, 46, '#ffbfe9', 0.24);
    // Flowing tentacles.
    const waves = [
      [-13, 2, -18, 22, -10, 40, -15, 58],
      [-6, 4, -2, 24, -10, 42, -4, 62],
      [1, 4, 6, 24, -1, 44, 4, 60],
      [8, 4, 14, 22, 6, 38, 12, 56],
      [14, 2, 21, 20, 14, 36, 20, 50],
    ];
    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      A.cubic(ctx, w[0], w[1], w[2], w[3], w[4], w[5], w[6], w[7], i % 2 === 0 ? 'rgba(255,214,242,0.6)' : 'rgba(208,186,255,0.55)', 2.2);
    }
    // Bell.
    const bell = ctx.createLinearGradient(0, -28, 0, 8);
    bell.addColorStop(0, 'rgba(255,238,252,0.92)');
    bell.addColorStop(0.45, lightColor);
    bell.addColorStop(1, deepColor);
    ctx.beginPath();
    ctx.moveTo(-22, 2);
    ctx.bezierCurveTo(-23, -22, -12, -29, 0, -29);
    ctx.bezierCurveTo(12, -29, 23, -22, 22, 2);
    ctx.quadraticCurveTo(16, 9, 11, 3);
    ctx.quadraticCurveTo(6, 10, 0, 4);
    ctx.quadraticCurveTo(-6, 10, -11, 3);
    ctx.quadraticCurveTo(-16, 9, -22, 2);
    ctx.closePath();
    ctx.fillStyle = bell;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,244,255,0.7)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Ribs and highlight.
    ctx.strokeStyle = 'rgba(139,86,188,0.3)';
    ctx.lineWidth = 1.3;
    for (const rx of [-11, -4, 4, 11]) {
      ctx.beginPath();
      ctx.moveTo(rx * 0.4, -26);
      ctx.quadraticCurveTo(rx * 1.5, -12, rx, 3);
      ctx.stroke();
    }
    A.ellipse(ctx, -8, -16, 8, 4.5, -0.5, 'rgba(255,255,255,0.55)');
    A.circle(ctx, 0, -4, 6, 'rgba(255,232,170,0.45)');
    ctx.restore();
  }

  function drawMantaRay(ctx, x, y, dir, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(dir * scale, scale);
    A.glow(ctx, 0, 2, 52, '#8de9f2', 0.2);
    // Long whip tail.
    A.cubic(ctx, 22, 0, 38, -2, 56, -8, 68, -22, '#143e64', 2.8);
    A.cubic(ctx, 22, 0, 38, -2, 56, -8, 68, -22, 'rgba(108,194,224,0.45)', 1.1);
    // Kite-shaped body and wings.
    const g = A.linear(ctx, -36, -24, 24, 24, [
      [0, '#2f7fa8'],
      [0.45, '#1e537f'],
      [1, '#123356'],
    ]);
    ctx.beginPath();
    ctx.moveTo(-36, 0);
    ctx.bezierCurveTo(-24, -8, -12, -24, -2, -26);
    ctx.bezierCurveTo(7, -16, 16, -6, 25, 0);
    ctx.bezierCurveTo(16, 6, 7, 16, -2, 26);
    ctx.bezierCurveTo(-12, 24, -24, 8, -36, 0);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = 'rgba(8,35,64,0.75)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    // Wing highlights and shoulder markings.
    A.cubic(ctx, -25, -4, -18, -15, -9, -21, -4, -22, 'rgba(143,224,240,0.34)', 2);
    A.cubic(ctx, -25, 4, -18, 15, -9, 21, -4, 22, 'rgba(143,224,240,0.24)', 2);
    A.ellipse(ctx, 1, -12, 8, 3.4, -0.55, 'rgba(148,224,240,0.24)');
    A.ellipse(ctx, 1, 12, 8, 3.4, 0.55, 'rgba(148,224,240,0.2)');
    // Cephalic fins beside the mouth.
    A.ellipse(ctx, -39, -5, 5.2, 2.8, -0.2, '#1b4b76', '#0d2c4f', 1.1);
    A.ellipse(ctx, -39, 5, 5.2, 2.8, 0.2, '#1b4b76', '#0d2c4f', 1.1);
    // Eyes.
    A.circle(ctx, -28, -5.5, 1.7, '#d8f5ff');
    A.circle(ctx, -28, 5.5, 1.7, '#d8f5ff');
    ctx.restore();
  }

  // ---- coral, kelp and seabed -------------------------------------------------

  function drawCoralBranch(ctx, x, y, angle, length, width, depth, rng, palette) {
    const bend = (rng() - 0.5) * 0.5;
    const ex = x + Math.cos(angle + bend) * length;
    const ey = y + Math.sin(angle + bend) * length;
    const cx = x + Math.cos(angle) * length * 0.55;
    const cy = y + Math.sin(angle) * length * 0.55;
    // Dark outline, body, highlight.
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(cx, cy, ex, ey);
    ctx.strokeStyle = palette.dark;
    ctx.lineWidth = width + 3;
    ctx.stroke();
    ctx.strokeStyle = palette.main;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - width * 0.18, y - width * 0.12);
    ctx.quadraticCurveTo(cx - width * 0.2, cy - width * 0.2, ex - width * 0.1, ey - width * 0.15);
    ctx.strokeStyle = palette.light;
    ctx.lineWidth = Math.max(1.4, width * 0.26);
    ctx.stroke();
    if (depth <= 0) {
      A.circle(ctx, ex, ey, width * 0.62, palette.main, palette.dark, 1.6);
      A.circle(ctx, ex - width * 0.2, ey - width * 0.2, width * 0.22, palette.light);
      return;
    }
    const spread = 0.36 + rng() * 0.24;
    drawCoralBranch(ctx, ex, ey, angle - spread, length * (0.7 + rng() * 0.1), width * 0.68, depth - 1, rng, palette);
    drawCoralBranch(ctx, ex, ey, angle + spread, length * (0.68 + rng() * 0.1), width * 0.66, depth - 1, rng, palette);
    if (depth >= 2 && rng() > 0.35) {
      drawCoralBranch(ctx, cx + (ex - cx) * 0.15, cy + (ey - cy) * 0.15, angle + (rng() - 0.5) * 0.2, length * 0.55, width * 0.48, depth - 2, rng, palette);
    }
  }

  function drawBranchingCoral(ctx, x, y, scale, palette, seed, depth) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const rng = DT.mulberry32(seed);
    drawCoralBranch(ctx, 0, 0, -Math.PI / 2 - 0.16, 46, 16, depth, rng, palette);
    ctx.restore();
  }

  function drawTubeSponges(ctx) {
    A.ellipse(ctx, 148, 414, 26, 7, 0, 'rgba(10,52,74,0.28)');
    const tubes = [
      { x: 134, base: 412, h: 50, w: 15, fill: '#8b66d8', light: '#c8adff', dark: '#53358f' },
      { x: 149, base: 414, h: 68, w: 16, fill: '#a37ae8', light: '#e0ccff', dark: '#5f3ea0' },
      { x: 163, base: 412, h: 44, w: 14, fill: '#7b58c8', light: '#bfa4f8', dark: '#4a2f86' },
    ];
    for (const t of tubes) {
      const g = A.linear(ctx, t.x - t.w / 2, 0, t.x + t.w / 2, 0, [[0, t.dark], [0.45, t.fill], [0.75, t.light], [1, t.dark]]);
      ctx.beginPath();
      ctx.moveTo(t.x - t.w * 0.52, t.base);
      ctx.quadraticCurveTo(t.x - t.w * 0.62, t.base - t.h * 0.6, t.x - t.w * 0.5, t.base - t.h);
      ctx.lineTo(t.x + t.w * 0.5, t.base - t.h);
      ctx.quadraticCurveTo(t.x + t.w * 0.64, t.base - t.h * 0.6, t.x + t.w * 0.52, t.base);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = t.dark;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      A.ellipse(ctx, t.x, t.base - t.h, t.w * 0.5, t.w * 0.24, 0, t.dark, t.light, 1.3);
      A.ellipse(ctx, t.x, t.base - t.h + 1.5, t.w * 0.3, t.w * 0.12, 0, '#1a1d4c');
      A.line(ctx, t.x - t.w * 0.22, t.base - 8, t.x - t.w * 0.25, t.base - t.h + 12, 'rgba(255,255,255,0.22)', 2);
    }
  }

  function drawKelp(ctx) {
    // Foreground kelp ribbons at the right edge.
    const stalks = [
      { x: 612, y: 392, h: 156, sway: 16, color: '#1d8f7c', light: '#56c8a4' },
      { x: 630, y: 402, h: 178, sway: -14, color: '#17796e', light: '#48b696' },
      { x: 592, y: 386, h: 118, sway: 10, color: '#259f84', light: '#69d4ad' },
    ];
    for (let i = 0; i < stalks.length; i++) {
      const k = stalks[i];
      ctx.strokeStyle = k.color;
      ctx.lineWidth = 7;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(k.x, k.y);
      ctx.bezierCurveTo(k.x + k.sway, k.y - k.h * 0.3, k.x - k.sway, k.y - k.h * 0.65, k.x + k.sway * 0.5, k.y - k.h);
      ctx.stroke();
      ctx.strokeStyle = k.light;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(k.x - 1.5, k.y - 8);
      ctx.bezierCurveTo(k.x + k.sway - 2, k.y - k.h * 0.3, k.x - k.sway - 2, k.y - k.h * 0.65, k.x + k.sway * 0.5 - 1, k.y - k.h + 8);
      ctx.stroke();
      // Leaves along the stem.
      for (let j = 1; j <= 5; j++) {
        const t = j / 5.5;
        const lx = k.x + Math.sin(t * 5 + i) * (k.sway + 4);
        const ly = k.y - k.h * t;
        A.ellipse(ctx, lx + (j % 2 === 0 ? 9 : -9), ly, 11, 4, j % 2 === 0 ? 0.45 : -0.4, j % 2 === 0 ? k.color : k.light);
      }
    }
  }

  function drawSeabed(ctx) {
    // A hazy second dune behind the main sand bank.
    ctx.beginPath();
    ctx.moveTo(0, 366);
    ctx.bezierCurveTo(96, 342, 176, 344, 258, 358);
    ctx.bezierCurveTo(350, 372, 430, 352, 512, 356);
    ctx.bezierCurveTo(572, 358, 612, 352, 640, 358);
    ctx.lineTo(640, 410);
    ctx.lineTo(0, 410);
    ctx.closePath();
    ctx.fillStyle = '#b8cfa8';
    ctx.globalAlpha = 0.35;
    ctx.fill();
    ctx.globalAlpha = 1;

    // Main sandy floor.
    const sand = A.linear(ctx, 0, 352, 0, 480, [
      [0, '#f2d9a5'],
      [0.45, '#e7c48e'],
      [1, '#bf986f'],
    ]);
    ctx.beginPath();
    ctx.moveTo(0, 378);
    ctx.bezierCurveTo(82, 348, 152, 352, 222, 364);
    ctx.bezierCurveTo(308, 376, 380, 356, 460, 360);
    ctx.bezierCurveTo(522, 362, 590, 352, 640, 362);
    ctx.lineTo(640, 480);
    ctx.lineTo(0, 480);
    ctx.closePath();
    ctx.fillStyle = sand;
    ctx.fill();
    // Lit crest line.
    ctx.strokeStyle = 'rgba(255,246,208,0.55)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(6, 378);
    ctx.bezierCurveTo(86, 350, 152, 353, 222, 365);
    ctx.stroke();

    // Sand ripples.
    ctx.save();
    ctx.lineCap = 'round';
    for (let i = 0; i < 9; i++) {
      const y = 388 + i * 10;
      ctx.strokeStyle = 'rgba(148,108,76,' + (0.13 + (i % 3) * 0.03) + ')';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(18 + (i % 4) * 32, y);
      ctx.bezierCurveTo(140, y - 7, 260, y + 8, 388, y - 1);
      ctx.bezierCurveTo(466, y - 6, 544, y + 5, 624, y - 2);
      ctx.stroke();
    }
    ctx.restore();

    // Shaded troughs and pebbles.
    const rng = DT.mulberry32(521);
    for (let i = 0; i < 44; i++) {
      const x = 16 + rng() * 608;
      const y = 374 + rng() * 98;
      const r = 1.2 + rng() * 3;
      const c = rng();
      A.ellipse(ctx, x, y, r * 1.7, r, rng() * 3, c < 0.4 ? 'rgba(150,112,84,0.4)' : c < 0.75 ? 'rgba(255,239,196,0.55)' : 'rgba(196,124,112,0.35)');
    }
    // Caustic light patches dancing on the sand.
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    for (const c of [[118, 392, 40, 10], [276, 402, 50, 9], [438, 396, 42, 8], [560, 430, 44, 10], [366, 452, 58, 9]]) {
      A.ellipse(ctx, c[0], c[1], c[2], c[3], -0.15, 'rgba(255,244,200,0.16)');
    }
    ctx.restore();

    // Round rocks under the main set pieces.
    const rock = function (x, y, rx, ry, light, dark) {
      const g = A.linear(ctx, x - rx, y - ry, x + rx, y + ry, [[0, light], [1, dark]]);
      A.ellipse(ctx, x, y, rx, ry, 0, g);
      A.ellipse(ctx, x - rx * 0.25, y - ry * 0.35, rx * 0.5, ry * 0.35, -0.2, 'rgba(255,255,255,0.12)');
    };
    rock(92, 402, 58, 22, '#4b7a8d', '#2a4f68');
    rock(144, 408, 30, 15, '#3d6b82', '#25455f');
    rock(336, 442, 58, 16, '#7f6a78', '#4b4560');
    rock(548, 450, 54, 17, '#81708c', '#4d4668');
    A.ellipse(ctx, 330, 370, 60, 9, 0, 'rgba(14,64,86,0.2)');
    A.ellipse(ctx, 528, 384, 46, 8, 0, 'rgba(14,64,86,0.18)');

    // Small sea-grass tufts between the objects.
    for (const tuft of [[236, 440, 1], [262, 430, 0.8], [420, 452, 1], [590, 460, 0.85], [196, 458, 0.7]]) {
      const x = tuft[0];
      const y = tuft[1];
      const s = tuft[2];
      for (let i = -2; i <= 2; i++) {
        A.cubic(ctx, x + i * 4, y, x + i * 7 + 3, y - 14 * s, x + i * 9 - 2, y - 24 * s, x + i * 11, y - 34 * s - (i === 0 ? 6 : 0), i % 2 === 0 ? '#2f9b7c' : '#4ab993', 3.4 * s);
      }
    }
  }

  // ---- creatures and set pieces ----------------------------------------------

  function drawSeaTurtle(ctx, alt) {
    ctx.save();
    // Back flipper.
    ctx.beginPath();
    ctx.moveTo(292, 220);
    ctx.bezierCurveTo(274, 228, 258, 240, 250, 256);
    ctx.bezierCurveTo(264, 262, 282, 252, 294, 238);
    ctx.closePath();
    ctx.fillStyle = '#3f8f6b';
    ctx.fill();
    ctx.strokeStyle = '#24614f';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    A.cubic(ctx, 286, 232, 274, 240, 264, 250, 258, 254, 'rgba(190,235,178,0.35)', 2);

    // Body / belly.
    const body = A.linear(ctx, 280, 190, 386, 240, [[0, '#7bc98d'], [0.55, '#4f9f75'], [1, '#33765f']]);
    A.ellipse(ctx, 326, 212, 43, 24, -0.04, body, '#2b6a55', 1.6);

    // Head and neck.
    const head = A.radial(ctx, 374, 182, 3, 382, 191, 24, [[0, '#a2dfaa'], [0.55, '#69b884'], [1, '#3e8c68']]);
    A.ellipse(ctx, 382, 191, 20, 15, -0.1, head, '#2b6a55', 1.6);
    A.ellipse(ctx, 366, 197, 15, 13, 0.2, '#5bab7a');
    // Smile and eye.
    A.cubic(ctx, 386, 197, 392, 198, 397, 195, 399, 192, '#2a5a4d', 1.8);
    A.circle(ctx, 389, 186, 3.5, '#1e2f38');
    A.circle(ctx, 390, 184.8, 1.2, '#ffffff');
    A.ellipse(ctx, 379, 196, 4.2, 2.4, -0.2, 'rgba(255,178,160,0.5)');
    A.circle(ctx, 374, 182, 2.2, 'rgba(230,250,214,0.55)');
    A.circle(ctx, 385, 177, 1.8, 'rgba(230,250,214,0.45)');

    // Shell rim.
    const outer = A.linear(ctx, 274, 172, 370, 236, [[0, '#efbf82'], [0.55, '#c98b55'], [1, '#9a603f']]);
    A.ellipse(ctx, 322, 202, 50, 37, -0.07, outer, '#75462f', 2.3);
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(ctx, 321, 200, 45, 32, -0.07, 0, Math.PI * 2);
    ctx.clip();
    const shell = A.radial(ctx, 306, 186, 4, 322, 202, 54, [[0, '#dca066'], [0.55, '#bc7f4e'], [1, '#8e593e']]);
    ctx.fillStyle = shell;
    ctx.fillRect(270, 162, 104, 78);
    // Alternate ring shading.
    ctx.fillStyle = 'rgba(255,220,164,0.15)';
    for (let i = 0; i < 8; i++) {
      const a0 = (i / 8) * Math.PI * 2 + 0.15;
      const a1 = a0 + Math.PI / 8;
      ctx.beginPath();
      ctx.moveTo(321, 200);
      ctx.arc(321, 200, 60, a0, a1);
      ctx.closePath();
      ctx.fill();
    }
    // Inner plate.
    A.ellipse(ctx, 321, 199, 22, 15, -0.07, '#dba166', '#71432f', 2.2);
    // Scute rings and radial seams.
    ctx.strokeStyle = '#71432f';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(ctx, 321, 200, 32, 22.5, -0.07, 0, Math.PI * 2);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + 0.12;
      A.line(ctx, 321 + Math.cos(a) * 19, 200 + Math.sin(a) * 13, 321 + Math.cos(a) * 50, 200 + Math.sin(a) * 37, '#71432f', 2);
    }
    // Soft highlight sweep.
    A.cubic(ctx, 282, 186, 300, 172, 324, 168, 346, 175, 'rgba(255,236,200,0.4)', 3);
    ctx.restore();
    // Outer rim highlight.
    ctx.save();
    ctx.strokeStyle = 'rgba(255,238,204,0.42)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.ellipse(ctx, 322, 202, 47.5, 34.5, -0.07, Math.PI * 1.08, Math.PI * 1.62);
    ctx.stroke();
    ctx.restore();

    // Golden shell spots: four on the left, five (one extra) in the variant.
    const spots = [[304, 193], [320, 186], [338, 197], [324, 215]];
    if (alt.has('turtle-scutes')) spots.push([309, 215]);
    for (const s of spots) {
      A.glow(ctx, s[0], s[1], 8, '#ffe08a', 0.35);
      A.circle(ctx, s[0], s[1], 4.3, '#ffe08a', '#88562d', 1.25);
      A.circle(ctx, s[0] - 1.2, s[1] - 1.3, 1.3, 'rgba(255,250,220,0.9)');
    }

    // Front flipper sweeping forward.
    ctx.beginPath();
    ctx.moveTo(346, 214);
    ctx.bezierCurveTo(364, 222, 378, 238, 400, 248);
    ctx.bezierCurveTo(402, 254, 392, 258, 378, 254);
    ctx.bezierCurveTo(360, 246, 344, 234, 338, 222);
    ctx.closePath();
    const flip = A.linear(ctx, 340, 214, 398, 256, [[0, '#7ecb8f'], [0.6, '#53a379'], [1, '#35796a']]);
    ctx.fillStyle = flip;
    ctx.fill();
    ctx.strokeStyle = '#2a6954';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    for (const sc of [[358, 229], [370, 240], [384, 248]]) {
      A.ellipse(ctx, sc[0], sc[1], 5.5, 2.8, 0.7, 'rgba(214,247,200,0.35)');
    }
    ctx.restore();
  }

  function drawSeahorse(ctx, alt) {
    const pink = alt.has('seahorse-colour');
    const main = pink ? '#ff8a9c' : '#ffd166';
    const light = pink ? '#ffc6cf' : '#fff0b0';
    const dark = pink ? '#c55272' : '#c88a2e';
    const x = 170;
    const y = 254;
    A.glow(ctx, x, y, 44, main, 0.28);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1.18, 1.18);
    // Curled tail.
    ctx.lineCap = 'round';
    ctx.strokeStyle = dark;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(1, 12);
    ctx.bezierCurveTo(-15, 21, -19, 34, -7, 38);
    ctx.bezierCurveTo(4, 41, 12, 33, 7, 26);
    ctx.stroke();
    ctx.strokeStyle = main;
    ctx.lineWidth = 5.6;
    ctx.beginPath();
    ctx.moveTo(1, 12);
    ctx.bezierCurveTo(-15, 21, -19, 34, -7, 38);
    ctx.bezierCurveTo(4, 41, 12, 33, 7, 26);
    ctx.stroke();
    ctx.strokeStyle = light;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-3, 17);
    ctx.bezierCurveTo(-12, 23, -14, 31, -7, 34);
    ctx.stroke();

    // Dorsal fin.
    ctx.beginPath();
    ctx.moveTo(-8, -8);
    ctx.quadraticCurveTo(-22, -6, -17, 4);
    ctx.quadraticCurveTo(-18, 11, -7, 11);
    ctx.closePath();
    ctx.fillStyle = light;
    ctx.globalAlpha = 0.85;
    ctx.fill();
    ctx.globalAlpha = 1;
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Snout, head and body.
    const bodyG = A.linear(ctx, -12, 0, 14, 0, [[0, dark], [0.35, main], [0.72, light], [1, main]]);
    ctx.beginPath();
    ctx.moveTo(5, -22);
    ctx.lineTo(18, -20);
    ctx.quadraticCurveTo(20, -16, 17, -13);
    ctx.lineTo(5, -13);
    ctx.bezierCurveTo(9, -7, 8, 4, 11, 11);
    ctx.bezierCurveTo(8, 18, -2, 18, -6, 11);
    ctx.bezierCurveTo(-13, 2, -12, -9, -4, -14);
    ctx.closePath();
    ctx.fillStyle = bodyG;
    ctx.fill();
    ctx.strokeStyle = dark;
    ctx.lineWidth = 1.7;
    ctx.stroke();

    // Head crown and cheek.
    A.circle(ctx, 0, -18, 7.4, bodyG, dark, 1.6);
    for (const c of [[-5, -23, -7, -29], [-1, -25, -1, -32], [3, -24, 5, -30]]) {
      A.poly(ctx, [[c[0] - 2, c[1] + 2], [c[2], c[3]], [c[0] + 3, c[1] + 1]], main, dark, 1.1);
    }
    // Eye.
    A.circle(ctx, 2.6, -19, 2.3, '#23313f');
    A.circle(ctx, 3.3, -19.8, 0.9, '#ffffff');
    // Snout tip and tiny mouth.
    A.circle(ctx, 18, -16.5, 1.8, light);
    A.line(ctx, 17, -14.2, 19.2, -14.6, dark, 1.1);
    // Belly ridges.
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.4;
    for (const ry of [1, 5, 9]) {
      ctx.beginPath();
      ctx.moveTo(-3, ry);
      ctx.quadraticCurveTo(3, ry + 2.4, 8, ry - 1);
      ctx.stroke();
    }
    // Pectoral fin.
    A.ellipse(ctx, 7, -3, 4.6, 2.8, 0.6, light, dark, 1);
    ctx.restore();
    drawBubble(ctx, 192, 226, 2.8, 0.6);
    drawBubble(ctx, 198, 212, 1.9, 0.45);
  }

  function drawAnemone(ctx) {
    A.ellipse(ctx, 452, 284, 34, 8, 0, 'rgba(10,48,72,0.2)');
    A.ellipse(ctx, 452, 278, 30, 15, 0, A.linear(ctx, 424, 264, 480, 290, [[0, '#7a62ad'], [1, '#493a7c']]), '#2e2552', 1.5);
    const tips = [[430, 248], [440, 238], [450, 234], [460, 238], [470, 246], [477, 258], [426, 260], [438, 252], [462, 250], [474, 264], [446, 244], [458, 244]];
    for (let i = 0; i < tips.length; i++) {
      const tx = 436 + (i % 6) * 6;
      const ty = 272;
      const ex = tips[i][0];
      const ey = tips[i][1];
      const mx = (tx + ex) / 2 + (i % 2 === 0 ? -6 : 5);
      const my = (ty + ey) / 2;
      A.quad(ctx, tx, ty, mx, my, ex, ey, i % 3 === 0 ? '#ff9fb4' : i % 3 === 1 ? '#ffc09a' : '#c497ec', 4.2);
      A.circle(ctx, ex, ey, 3.4, i % 3 === 0 ? '#ffc4d2' : i % 3 === 1 ? '#ffe0be' : '#e0c4ff');
    }
    drawBubble(ctx, 446, 226, 2.4, 0.5);
    drawBubble(ctx, 458, 214, 1.8, 0.4);
  }

  function drawClownfish(ctx, x, y, scale, dir) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * dir, scale);
    // Tail fin.
    A.poly(ctx, [[-16, 0], [-28, -9], [-26, 0], [-28, 9]], '#ff8a34', '#4a271b', 1.6);
    A.line(ctx, -21, -4, -25, -6, 'rgba(45,20,14,0.5)', 1.4);
    A.line(ctx, -21, 4, -25, 6, 'rgba(45,20,14,0.5)', 1.4);
    // Dorsal fin.
    ctx.beginPath();
    ctx.moveTo(-10, -8);
    ctx.quadraticCurveTo(-2, -18, 9, -9);
    ctx.closePath();
    ctx.fillStyle = '#ff923d';
    ctx.fill();
    ctx.strokeStyle = '#4a271b';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // Body.
    const g = A.linear(ctx, 0, -10, 0, 10, [[0, '#ffc05c'], [0.45, '#ff963e'], [1, '#ec6b2a']]);
    A.ellipse(ctx, 0, 0, 18, 10.5, 0, g, '#4a271b', 1.6);
    // White bands with dark edges.
    for (const bx of [-9, 1, 11]) {
      A.cubic(ctx, bx, -9.5, bx + 2.6, -3, bx + 2.6, 3, bx, 9.5, '#3d2117', 6.4);
      A.cubic(ctx, bx, -9.5, bx + 2.6, -3, bx + 2.6, 3, bx, 9.5, '#fff6e6', 3.8);
    }
    // Eye and mouth.
    A.circle(ctx, 10.5, -2, 2.7, '#fffaf0', '#3d2117', 1);
    A.circle(ctx, 11.2, -1.8, 1.45, '#22252c');
    A.circle(ctx, 11.7, -2.4, 0.55, '#ffffff');
    A.cubic(ctx, 15, 3.2, 16.6, 3.4, 17.4, 2, 17.8, 1.2, '#5f2b1d', 1.2);
    // Pectoral fin.
    A.ellipse(ctx, 1, 3.5, 5.4, 3, 0.5, 'rgba(255,206,120,0.9)', '#7a4024', 0.9);
    ctx.restore();
  }

  function drawClownfishGroup(ctx, alt) {
    drawAnemone(ctx);
    drawClownfish(ctx, 426, 190, 1.0, 1);
    drawClownfish(ctx, 458, 162, 0.84, -1);
    if (alt.has('clownfish-extra')) {
      drawClownfish(ctx, 482, 202, 0.82, -1);
    }
  }

  function drawSeaFan(ctx, alt) {
    const scale = alt.has('fan-coral-size') ? 1.24 : 1.0;
    const baseX = 562;
    const baseY = 358;
    // Small holdfast rock.
    A.ellipse(ctx, baseX, baseY + 6, 30, 10, 0, 'rgba(12,54,76,0.25)');
    A.ellipse(ctx, baseX, baseY + 4, 24, 9, 0, '#6e5a8c', '#40325f', 1.5);
    ctx.save();
    ctx.translate(baseX, baseY);
    ctx.scale(scale, scale);
    const dir = -Math.PI / 2 - 0.32;
    // Webbing behind the fingers.
    ctx.beginPath();
    for (let k = -3; k <= 3; k++) {
      const a = dir + k * 0.23;
      const len = 44 - Math.abs(k) * 3 + (k === 0 ? 5 : 0);
      const px = Math.cos(a) * len;
      const py = Math.sin(a) * len;
      if (k === -3) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.quadraticCurveTo(18, -8, 0, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(112,72,176,0.72)';
    ctx.fill();
    // Fingers.
    for (let k = -3; k <= 3; k++) {
      const a = dir + k * 0.235 + (k === 0 ? 0.02 : 0);
      const len = 44 - Math.abs(k) * 3 + (k === 0 ? 5 : 0);
      const ex = Math.cos(a) * len;
      const ey = Math.sin(a) * len;
      const mx = Math.cos(a - 0.1) * len * 0.55;
      const my = Math.sin(a - 0.1) * len * 0.55;
      ctx.lineCap = 'round';
      let col = '#9b70e2';
      let lip = '#d2b6ff';
      let rim = '#613e9f';
      if (k === 0) { col = '#b389f2'; lip = '#eadcff'; }
      if (Math.abs(k) === 2) { col = '#8b60d4'; lip = '#c1a1fa'; }
      ctx.strokeStyle = rim;
      ctx.lineWidth = 11;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(mx, my, ex, ey);
      ctx.stroke();
      ctx.strokeStyle = col;
      ctx.lineWidth = 7.6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(mx, my, ex, ey);
      ctx.stroke();
      ctx.strokeStyle = lip;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-1.8, -1);
      ctx.quadraticCurveTo(mx - 1.6, my - 1.4, ex - 1.2, ey - 1.2);
      ctx.stroke();
      A.circle(ctx, ex, ey, 4.3, col, rim, 1.5);
      A.circle(ctx, ex - 1.3, ey - 1.4, 1.5, lip);
    }
    // Ridged fan veins.
    ctx.strokeStyle = 'rgba(233,214,255,0.32)';
    ctx.lineWidth = 1.2;
    for (let r = 15; r <= 33; r += 9) {
      ctx.beginPath();
      ctx.arc(0, 0, r, dir - 0.72, dir + 0.72);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawTreasureChest(ctx, alt) {
    // Soft shadow on the sand.
    A.ellipse(ctx, 336, 448, 68, 9, 0, 'rgba(9,42,62,0.34)');

    // Raised open lid behind the chest.
    const lid = A.linear(ctx, 292, 372, 370, 398, [[0, '#1f556b'], [1, '#12394e']]);
    ctx.beginPath();
    ctx.moveTo(290, 400);
    ctx.lineTo(288, 380);
    ctx.quadraticCurveTo(330, 364, 372, 380);
    ctx.lineTo(372, 400);
    ctx.closePath();
    ctx.fillStyle = lid;
    ctx.fill();
    ctx.strokeStyle = '#d8a44d';
    ctx.lineWidth = 3.4;
    ctx.stroke();
    A.glow(ctx, 330, 394, 36, '#ffd166', 0.42);
    // A hint of treasure inside the lid.
    A.ellipse(ctx, 330, 393, 25, 5, 0, 'rgba(255,214,110,0.6)');
    A.circle(ctx, 314, 390, 3.2, '#ffe08a');
    A.circle(ctx, 345, 389, 3.6, '#ffe08a');

    // Coins piled at the right side.
    const coins = [[380, 442, 8, 3.5], [390, 446, 8, 3.5], [400, 441, 7.5, 3.2], [408, 447, 7, 3], [384, 434, 7, 3], [396, 435, 7.4, 3.1], [372, 449, 7, 3]];
    for (const c of coins) {
      A.ellipse(ctx, c[0], c[1], c[2], c[3], 0, '#ffd166', '#a26b2a', 1.4);
      A.ellipse(ctx, c[0] - 1, c[1] - 0.8, c[2] * 0.55, c[3] * 0.5, 0, 'rgba(255,248,206,0.6)');
    }

    // Chest base.
    const base = A.linear(ctx, 286, 398, 376, 446, [
      [0, '#b06b49'],
      [0.4, '#93553d'],
      [1, '#683a33'],
    ]);
    DT.fillRoundRect(ctx, 286, 396, 90, 50, 6, base);
    DT.strokeRoundRect(ctx, 286, 396, 90, 50, 6, '#4f2c2b', 1.8);
    // Plank lines.
    A.line(ctx, 288, 412, 374, 412, 'rgba(70,36,34,0.35)', 1.6);
    A.line(ctx, 288, 430, 374, 430, 'rgba(70,36,34,0.35)', 1.6);
    // Brass bands.
    for (const bx of [293, 360]) {
      const bandG = A.linear(ctx, bx, 0, bx + 9, 0, [[0, '#b77b34'], [0.45, '#ffe39a'], [1, '#a46b2e']]);
      DT.fillRoundRect(ctx, bx, 396, 9, 50, 2, bandG);
      for (const ry of [404, 420, 438]) A.circle(ctx, bx + 4.5, ry, 1.4, '#6f4528');
    }
    // Top lip and lock.
    DT.fillRoundRect(ctx, 283, 394, 96, 7, 3, A.linear(ctx, 0, 394, 0, 401, [[0, '#ffe3a0'], [1, '#bd803a']]));
    DT.fillRoundRect(ctx, 322, 406, 18, 19, 4, A.linear(ctx, 322, 0, 340, 0, [[0, '#b77b34'], [0.45, '#ffe08a'], [1, '#9d652c']]));
    DT.strokeRoundRect(ctx, 322, 406, 18, 19, 4, '#6c442a', 1.4);
    A.circle(ctx, 331, 414, 2.6, '#4b2e26');
    A.poly(ctx, [[329.5, 416], [332.5, 416], [333.4, 421], [328.6, 421]], '#4b2e26');
    A.circle(ctx, 327, 409, 1.1, '#fff0c0');
    A.circle(ctx, 335, 409, 1.1, '#fff0c0');
    // Soft lid shadow along the top of the base.
    DT.fillRoundRect(ctx, 288, 401, 86, 4, 2, 'rgba(48,24,30,0.24)');

    // String of pearls spilling over the front edge.
    for (let i = 0; i < 5; i++) {
      A.circle(ctx, 348 + i * 5.5, 392 + Math.sin(i * 0.9) * 2 + i * 1.2, 2.1, '#fff3ef', '#b48d98', 0.8);
    }

    // Glowing treasure gem (difference: present on the left, gone on the right).
    if (!alt.has('chest-gem')) {
      const gx = 356;
      const gy = 414;
      A.glow(ctx, gx, gy, 28, '#6ff0ff', 0.55);
      ctx.save();
      ctx.translate(gx, gy);
      // Faceted cyan gem.
      A.poly(ctx, [[-10, -3], [-5, -10], [5, -10], [10, -3], [0, 11]], '#3bcbe0', '#0f5a78', 1.7);
      A.poly(ctx, [[-10, -3], [-5, -10], [0, -3], [0, 11]], '#8ef4ff');
      A.poly(ctx, [[0, -3], [5, -10], [10, -3], [0, 11]], '#4bd6ea');
      A.poly(ctx, [[-5, -10], [5, -10], [0, -3]], '#ddffff');
      A.poly(ctx, [[0, -3], [0, 11], [10, -3]], 'rgba(15,90,120,0.28)');
      A.line(ctx, -9.2, -3, 0, 10.4, '#0f5a78', 1.3);
      A.line(ctx, 0, -3, 0, 10.4, '#0f5a78', 1.1);
      A.line(ctx, 9.2, -3, 0, 10.4, '#0f5a78', 1.3);
      ctx.restore();
      A.star4(ctx, 364, 403, 5, '#ffffff', 0.95);
      A.star4(ctx, 345, 407, 3, '#c8ffff', 0.75);
    }
  }

  function drawGiantClam(ctx, alt) {
    const aquaPearl = alt.has('clam-pearl-colour');
    const px = 528;
    const py = 438;
    // Shadow.
    A.ellipse(ctx, px, py + 10, 46, 8, 0, 'rgba(9,42,62,0.3)');
    // Outer shell fan.
    ctx.beginPath();
    ctx.moveTo(px - 40, py);
    ctx.bezierCurveTo(px - 42, py - 34, px - 24, py - 54, px, py - 56);
    ctx.bezierCurveTo(px + 24, py - 54, px + 42, py - 34, px + 40, py);
    ctx.quadraticCurveTo(px, py + 14, px - 40, py);
    ctx.closePath();
    const outer = A.linear(ctx, px - 40, py - 52, px + 40, py + 8, [
      [0, '#e2b8f2'],
      [0.42, '#bb85dd'],
      [1, '#774ba8'],
    ]);
    ctx.fillStyle = outer;
    ctx.fill();
    ctx.strokeStyle = '#4e2c7c';
    ctx.lineWidth = 2.2;
    ctx.stroke();
    // Radiating shell ribs.
    ctx.save();
    ctx.lineCap = 'round';
    const ridgeTops = [[-30, -32], [-19, -47], [-6, -54], [8, -54], [21, -46], [32, -31]];
    for (let i = 0; i < ridgeTops.length; i++) {
      const tx = px + ridgeTops[i][0];
      const ty = py + ridgeTops[i][1];
      A.quad(ctx, px, py + 2, (px + tx) / 2 + (i - 2.5) * 1.6, (py + ty) / 2 - 3, tx, ty, i % 2 === 0 ? 'rgba(244,214,255,0.52)' : 'rgba(92,54,144,0.45)', 2.6);
    }
    ctx.restore();
    // Scalloped rim highlight.
    A.cubic(ctx, px - 36, py - 12, px - 32, py - 38, px - 14, py - 52, px, py - 55, 'rgba(255,240,255,0.55)', 2.4);
    // Iridescent inner mantle.
    ctx.beginPath();
    ctx.moveTo(px - 29, py - 6);
    ctx.bezierCurveTo(px - 28, py - 28, px - 14, py - 42, px, py - 44);
    ctx.bezierCurveTo(px + 14, py - 42, px + 28, py - 28, px + 29, py - 6);
    ctx.quadraticCurveTo(px, py + 4, px - 29, py - 6);
    ctx.closePath();
    ctx.fillStyle = A.linear(ctx, px - 28, py - 44, px + 26, py, [[0, '#ffe1ee'], [0.5, '#f4b9dc'], [1, '#a67be1']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(96,54,140,0.45)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    // Pearl glow and the pearl itself (difference: colour of the pearl).
    const glowColor = aquaPearl ? '#8de8f4' : '#ffc2db';
    A.glow(ctx, px, py - 26, 34, glowColor, 0.5);
    const pearl = aquaPearl
      ? A.radial(ctx, px - 5, py - 32, 2, px, py - 26, 17, [[0, '#ffffff'], [0.42, '#c8f6ff'], [0.8, '#7fd8e8'], [1, '#3b9fb9']])
      : A.radial(ctx, px - 5, py - 32, 2, px, py - 26, 17, [[0, '#ffffff'], [0.42, '#fff0f5'], [0.8, '#ffb9d1'], [1, '#df89aa']]);
    A.circle(ctx, px, py - 26, 14.5, pearl, aquaPearl ? '#2d8199' : '#b76486', 1.5);
    A.ellipse(ctx, px - 5, py - 32, 4.4, 2.6, -0.6, 'rgba(255,255,255,0.85)');
    A.circle(ctx, px + 4.5, py - 20, 1.8, 'rgba(255,255,255,0.45)');
    // Little bubble.
    drawBubble(ctx, px + 30, py - 50, 3.4, 0.65);
    drawBubble(ctx, px + 38, py - 62, 2.2, 0.5);
  }

  function drawStarfish(ctx, alt) {
    const rot = alt.has('starfish-tilt') ? -Math.PI / 2 + 0.62 : -Math.PI / 2;
    A.ellipse(ctx, 120, 449, 25, 6.5, 0, 'rgba(9,42,62,0.3)');
    ctx.save();
    ctx.translate(120, 436);
    ctx.rotate(rot);
    const fill = A.linear(ctx, -22, -22, 22, 22, [[0, '#ffc06a'], [0.5, '#ff9654'], [1, '#e46243']]);
    A.star(ctx, 0, 0, 23, 9.8, 5, 0, fill, '#9c4636', 2.2);
    // Dotted arms.
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      A.circle(ctx, Math.cos(a) * 14, Math.sin(a) * 14, 1.8, '#ffe2ae');
      A.circle(ctx, Math.cos(a) * 8.2, Math.sin(a) * 8.2, 1.4, 'rgba(255,235,196,0.8)');
    }
    A.circle(ctx, 0, 0, 4.2, 'rgba(255,232,178,0.85)');
    // Subtle arm highlight.
    A.line(ctx, 0, -4, 0, -19, 'rgba(255,228,174,0.55)', 1.8);
    ctx.restore();
  }

  // ---- foreground water, bubbles and framing ---------------------------------

  function drawUnderwaterAtmosphere(ctx) {
    // Bubbles rising from the chest and the clam.
    drawBubble(ctx, 304, 364, 3.4, 0.6);
    drawBubble(ctx, 312, 342, 2.3, 0.5);
    drawBubble(ctx, 300, 322, 2.9, 0.45);
    drawBubble(ctx, 560, 374, 2.2, 0.55);
    drawBubble(ctx, 576, 310, 3.0, 0.5);
    drawBubble(ctx, 404, 404, 2.4, 0.55);
    drawBubble(ctx, 412, 384, 1.8, 0.45);

    // Warm glow over the treasure chest.
    A.glow(ctx, 332, 412, 76, '#ffd88a', 0.12);

    // A few drifting motes and sparkles.
    const rng = DT.mulberry32(555);
    for (let i = 0; i < 22; i++) {
      const x = 20 + rng() * 600;
      const y = 60 + rng() * 380;
      ctx.globalAlpha = 0.12 + rng() * 0.3;
      A.circle(ctx, x, y, 0.8 + rng() * 1.6, i % 3 === 0 ? '#ffe7b0' : '#d2fbff');
    }
    ctx.globalAlpha = 1;
    A.star4(ctx, 260, 178, 5, '#e4fff8', 0.75);
    A.star4(ctx, 590, 140, 4.4, '#e4fff8', 0.65);
    A.star4(ctx, 206, 286, 3.6, '#d8fff6', 0.55);

    // Depth vignette.
    const v = ctx.createRadialGradient(320, 236, 170, 320, 250, 430);
    v.addColorStop(0, 'rgba(4,24,52,0)');
    v.addColorStop(0.7, 'rgba(4,24,52,0.12)');
    v.addColorStop(1, 'rgba(3,18,44,0.46)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, 640, 480);
    // Soft blue top and bottom framing.
    const top = ctx.createLinearGradient(0, 0, 0, 70);
    top.addColorStop(0, 'rgba(210,255,248,0.16)');
    top.addColorStop(1, 'rgba(210,255,248,0)');
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, 640, 70);
  }

  function draw(ctx, alt) {
    ctx.save();
    drawOceanBackdrop(ctx, alt);
    drawSeabed(ctx);
    drawKelp(ctx);
    drawBranchingCoral(ctx, 58, 412, 1.0, { main: '#ff7f96', light: '#ffc1c8', dark: '#b94369' }, 71, 4);
    drawBranchingCoral(ctx, 118, 416, 0.68, { main: '#ffa25e', light: '#ffd4a6', dark: '#b95f36' }, 112, 3);
    drawTubeSponges(ctx);
    drawSeaFan(ctx, alt);
    drawClownfishGroup(ctx, alt);
    drawSeaTurtle(ctx, alt);
    drawSeahorse(ctx, alt);
    drawTreasureChest(ctx, alt);
    drawGiantClam(ctx, alt);
    drawStarfish(ctx, alt);
    drawUnderwaterAtmosphere(ctx);
    ctx.restore();
  }

  DT.registerScene({
    id: 'coral-cove',
    title: 'Coral Cove',
    difficulty: 'Master',
    pips: 5,
    blurb: 'A sunlit reef of turtles, treasure and tiny hidden changes.',
    time: 72,
    accent: '#63f2e2',
    differences: [
      { id: 'jellyfish-pair', label: 'Jellyfish pair', x: 130, y: 106, r: 34 },
      { id: 'turtle-scutes', label: 'Shell spots', x: 322, y: 202, r: 40 },
      { id: 'seahorse-colour', label: 'Seahorse colour', x: 170, y: 254, r: 38 },
      { id: 'manta-direction', label: 'Manta ray', x: 518, y: 108, r: 40 },
      { id: 'clownfish-extra', label: 'Extra clownfish', x: 482, y: 202, r: 36 },
      { id: 'fan-coral-size', label: 'Fan coral', x: 549, y: 316, r: 42 },
      { id: 'chest-gem', label: 'Treasure gem', x: 356, y: 414, r: 36 },
      { id: 'clam-pearl-colour', label: 'Clam pearl', x: 528, y: 406, r: 36 },
      { id: 'starfish-tilt', label: 'Starfish', x: 120, y: 436, r: 36 },
    ],
    draw: draw,
  });
})();
