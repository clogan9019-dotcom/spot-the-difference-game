// Scene 1 - Greenhouse Morning. A sunlit Victorian glasshouse full of potted plants,
// a ginger cat on the potting bench, and five easy-to-miss differences.
(function () {
  'use strict';

  const DT = window.DT;
  const A = DT.Art;

  function drawTileFloor(ctx) {
    const vpx = 320;
    const vpy = 296;
    const rows = [340, 360, 386, 420, 460, 482];
    const bases = [-250, -140, -30, 70, 175, 275, 365, 465, 570, 675, 790, 920];
    const proj = function (bx, y) {
      const t = (y - vpy) / (480 - vpy);
      return vpx + (bx - vpx) * t;
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 340, 640, 140);
    ctx.clip();
    ctx.fillStyle = '#d9c9aa';
    ctx.fillRect(0, 340, 640, 140);
    for (let r = 0; r < rows.length - 1; r++) {
      const y0 = rows[r];
      const y1 = rows[r + 1];
      for (let i = 0; i < bases.length - 1; i++) {
        const even = (r + i) % 2 === 0;
        const pts = [
          [proj(bases[i], y0), y0],
          [proj(bases[i + 1], y0), y0],
          [proj(bases[i + 1], y1), y1],
          [proj(bases[i], y1), y1],
        ];
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (let k = 1; k < 4; k++) ctx.lineTo(pts[k][0], pts[k][1]);
        ctx.closePath();
        ctx.fillStyle = even ? '#e6d7b9' : '#a9c6ad';
        ctx.fill();
        ctx.strokeStyle = 'rgba(76,101,86,0.22)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    // Warm pools of sunlight across the tiles.
    const shade = ctx.createLinearGradient(0, 340, 0, 480);
    shade.addColorStop(0, 'rgba(38,64,52,0.30)');
    shade.addColorStop(0.28, 'rgba(44,66,54,0.06)');
    shade.addColorStop(1, 'rgba(40,52,44,0.14)');
    ctx.fillStyle = shade;
    ctx.fillRect(0, 340, 640, 140);
    ctx.fillStyle = 'rgba(255,238,178,0.18)';
    ctx.beginPath();
    ctx.moveTo(486, 340);
    ctx.lineTo(612, 340);
    ctx.lineTo(546, 480);
    ctx.lineTo(390, 480);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawGlasshouse(ctx, alt) {
    // Dark painted surround outside the arched glass wall.
    const wall = A.linear(ctx, 0, 0, 0, 360, [
      [0, '#2a5f55'],
      [1, '#1b4942'],
    ]);
    ctx.fillStyle = wall;
    ctx.fillRect(0, 0, 640, 360);
    // Faint tropical wallpaper leaves in the corners.
    for (let i = 0; i < 6; i++) {
      const left = i % 2 === 0;
      A.leaf(ctx, left ? 10 : 630, 40 + i * 36, 58, 16, left ? 0.35 : Math.PI - 0.35, 'rgba(255,255,255,0.045)', null);
    }

    // Arch interior.
    const arch = function () {
      ctx.beginPath();
      ctx.moveTo(38, 480);
      ctx.lineTo(38, 184);
      ctx.bezierCurveTo(38, 74, 154, 24, 320, 24);
      ctx.bezierCurveTo(486, 24, 602, 74, 602, 184);
      ctx.lineTo(602, 480);
      ctx.closePath();
    };
    ctx.save();
    arch();
    ctx.clip();

    // Morning sky through the panes.
    const sky = A.linear(ctx, 0, 24, 0, 350, [
      [0, '#ffe8ae'],
      [0.42, '#d4ead0'],
      [0.78, '#8bc6b6'],
      [1, '#62a89b'],
    ]);
    ctx.fillStyle = sky;
    ctx.fillRect(30, 20, 580, 350);

    // Sun and soft clouds.
    A.glow(ctx, 520, 80, 130, '#fff1b8', 0.75);
    A.circle(ctx, 520, 80, 28, '#fff5c8');
    A.circle(ctx, 520, 80, 35, null, 'rgba(255,246,208,0.55)', 2);
    A.cloud(ctx, 146, 82, 0.82, '#fff9ea', 0.62);
    A.cloud(ctx, 372, 58, 0.62, '#fff9ea', 0.55);
    A.cloud(ctx, 572, 136, 0.55, '#fff9ea', 0.4);

    // Garden trees and hedges beyond the glass.
    const bushColors = ['#6ca98e', '#5a9a82', '#84b99c', '#4d8d78'];
    const bushSeeds = [
      [78, 300, 52, 42], [140, 282, 58, 46], [212, 296, 62, 42], [288, 278, 66, 48],
      [362, 294, 60, 44], [432, 280, 62, 48], [502, 296, 56, 42], [566, 286, 60, 46],
    ];
    for (let i = 0; i < bushSeeds.length; i++) {
      const b = bushSeeds[i];
      A.ellipse(ctx, b[0], b[1], b[2], b[3], 0, bushColors[i % bushColors.length]);
    }
    ctx.fillStyle = '#79b195';
    ctx.fillRect(30, 314, 580, 42);
    // Tiny distant blossom dots.
    const rng = DT.mulberry32(41);
    for (let i = 0; i < 26; i++) {
      A.circle(ctx, 60 + rng() * 520, 262 + rng() * 56, 1.8 + rng() * 1.6, i % 3 === 0 ? '#ffe3ea' : '#f7f3d7');
    }

    // Victiorian iron glazing bars.
    ctx.strokeStyle = 'rgba(28,69,63,0.86)';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    for (let x = 164; x <= 480; x += 158) {
      ctx.beginPath();
      ctx.moveTo(x, 20);
      ctx.lineTo(x, 360);
      ctx.stroke();
    }
    ctx.lineWidth = 5;
    for (let y = 126; y <= 330; y += 104) {
      ctx.beginPath();
      ctx.moveTo(30, y);
      ctx.lineTo(610, y);
      ctx.stroke();
    }
    // Slim highlights on the bars.
    ctx.strokeStyle = 'rgba(133,196,178,0.32)';
    ctx.lineWidth = 1.5;
    for (let x = 164; x <= 480; x += 158) {
      ctx.beginPath();
      ctx.moveTo(x - 1.5, 26);
      ctx.lineTo(x - 1.5, 356);
      ctx.stroke();
    }
    // Diagonal reflections across panes.
    ctx.fillStyle = 'rgba(255,255,255,0.10)';
    A.poly(ctx, [[76, 110], [108, 82], [112, 242], [80, 270]], 'rgba(255,255,255,0.10)');
    A.poly(ctx, [[238, 42], [262, 32], [264, 176], [240, 188]], 'rgba(255,255,255,0.08)');
    A.poly(ctx, [[400, 50], [424, 58], [426, 214], [402, 206]], 'rgba(255,255,255,0.07)');
    ctx.restore();

    // Outer arch frame.
    ctx.save();
    arch();
    ctx.strokeStyle = '#173f3b';
    ctx.lineWidth = 15;
    ctx.stroke();
    arch();
    ctx.strokeStyle = '#2f7268';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.restore();

    // Little ridge cap at the top of the arch.
    A.fillRoundRect(ctx, 288, 12, 64, 16, 7, '#1a443f');
    A.fillRoundRect(ctx, 296, 16, 48, 3, 1.5, 'rgba(132,194,175,0.5)');

    // Hanging wooden shop sign.
    A.line(ctx, 294, 28, 290, 56, '#4e3a2c', 1.8);
    A.line(ctx, 346, 28, 350, 56, '#4e3a2c', 1.8);
    DT.fillRoundRect(ctx, 270, 54, 100, 32, 7, '#6f4b33');
    DT.fillRoundRect(ctx, 273, 56, 94, 27, 5, '#f2e3bd');
    A.strokeRoundRect(ctx, 273, 56, 94, 27, 5, '#c9a06b', 1.2);
    A.leaf(ctx, 282, 73, 12, 4, -0.5, '#4d8963', null);
    A.leaf(ctx, 358, 73, 12, 4, Math.PI + 0.5, '#4d8963', null);
    ctx.save();
    DT.setFont(ctx, 11.5, 700, DT.FONT_DISPLAY);
    ctx.fillStyle = '#385748';
    ctx.textAlign = 'center';
    ctx.fillText('SOW & GROW', 320, 73.5);
    ctx.restore();
  }

  function drawRack(ctx) {
    // Shadow under the rack.
    A.ellipse(ctx, 74, 448, 82, 12, 0, 'rgba(22,44,36,0.26)');
    // Back posts.
    for (const x of [10, 126]) {
      const g = A.linear(ctx, x, 0, x + 12, 0, [[0, '#6f4934'], [0.55, '#9a6947'], [1, '#5d3c2b']]);
      DT.fillRoundRect(ctx, x, 246, 12, 202, 4, g);
    }
    // Shelf boards.
    for (const y of [292, 344, 396]) {
      A.poly(ctx, [[4, y], [146, y], [146, y + 10], [4, y + 10]], '#8b5a3c');
      A.poly(ctx, [[2, y - 3], [148, y - 3], [148, y + 4], [2, y + 4]], '#c38d5e');
      A.line(ctx, 4, y - 3, 146, y - 3, 'rgba(255,229,197,0.45)', 1.5);
    }
    // Little wooden braces.
    A.poly(ctx, [[18, 302], [32, 302], [18, 316]], '#6f4934');
    A.poly(ctx, [[130, 302], [116, 302], [130, 316]], '#6f4934');

    // Top shelf plants ---------------------------------------------------------
    // Tall cactus.
    const pot1 = A.linear(ctx, 20, 0, 56, 0, [[0, '#b85e3c'], [0.55, '#e18b60'], [1, '#96482d']]);
    A.poly(ctx, [[23, 292], [53, 292], [49, 268], [27, 268]], pot1);
    A.fillRoundRect(ctx, 21, 263, 34, 8, 3, '#d97a52');
    const cactus = A.linear(ctx, 30, 216, 48, 270, [[0, '#5fb381'], [0.6, '#3f8f64'], [1, '#2f7552']]);
    DT.fillRoundRect(ctx, 31, 222, 14, 46, 7, cactus);
    DT.fillRoundRect(ctx, 21, 234, 12, 7, 3.5, '#4b9b6e');
    DT.fillRoundRect(ctx, 44, 228, 12, 7, 3.5, '#4b9b6e');
    DT.fillRoundRect(ctx, 19, 226, 8, 16, 4, '#57a878');
    DT.fillRoundRect(ctx, 50, 218, 8, 18, 4, '#3d8b61');
    A.line(ctx, 36, 228, 36, 264, 'rgba(210,242,218,0.3)', 1.5);
    A.line(ctx, 41, 230, 41, 263, 'rgba(20,70,45,0.25)', 1.5);
    A.circle(ctx, 38, 219, 4.5, '#ff9b9b');
    A.circle(ctx, 38, 219, 2, '#ffe27a');

    // Round barrel cactus in a cream pot.
    A.poly(ctx, [[62, 292], [90, 292], [87, 274], [65, 274]], '#f0dcb8');
    A.fillRoundRect(ctx, 60, 269, 32, 8, 3, '#f7e8ca');
    A.line(ctx, 65, 280, 87, 280, '#e2795e', 3);
    const ball = A.radial(ctx, 70, 254, 2, 76, 262, 18, [[0, '#81cb9c'], [0.65, '#3f9164'], [1, '#2b704f']]);
    A.circle(ctx, 76, 260, 16, ball, '#2a6c4d', 1.5);
    ctx.strokeStyle = 'rgba(29,91,63,0.45)';
    ctx.lineWidth = 1.2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.ellipse(76 + i * 5, 260, 4.5, 14.5, 0, -Math.PI / 2, Math.PI / 2);
      ctx.stroke();
    }
    for (const s of [[-8, -6], [7, -8], [9, 5], [-6, 7]]) {
      A.circle(ctx, 76 + s[0], 260 + s[1], 1.2, '#f4f0c8');
    }
    A.circle(ctx, 76, 244, 4, '#ffd56e');
    A.circle(ctx, 76, 244, 1.8, '#f08a4b');

    // Small succulent in a teal pot.
    A.poly(ctx, [[100, 292], [126, 292], [123, 278], [103, 278]], '#3f8a84');
    A.fillRoundRect(ctx, 98, 274, 30, 7, 3, '#58a9a0');
    for (let i = 0; i < 6; i++) {
      A.leaf(ctx, 113, 278, 19, 5.5, -2.5 + i * 0.52, i % 2 === 0 ? '#72ba8b' : '#4d9b70', 'rgba(224,247,217,0.4)');
    }

    // Middle shelf: little herb pots -------------------------------------------
    const littlePots = [
      { x: 28, color: '#d97953', plant: '#4a996c', bloom: '#f6e6a6' },
      { x: 70, color: '#f0ddbb', plant: '#3f8a63', bloom: '#f4978e' },
      { x: 110, color: '#4b9991', plant: '#62ac7e', bloom: '#f7d36f' },
    ];
    for (const p of littlePots) {
      A.poly(ctx, [[p.x - 12, 344], [p.x + 12, 344], [p.x + 9, 326], [p.x - 9, 326]], p.color);
      A.fillRoundRect(ctx, p.x - 14, 322, 28, 6, 2.5, DT.mixHex(p.color, '#ffffff', 0.18));
      for (let i = 0; i < 4; i++) {
        A.leaf(ctx, p.x, 324, 20, 5, -1.9 + i * 0.58, i % 2 === 0 ? p.plant : DT.mixHex(p.plant, '#dff3d2', 0.18), null);
      }
      A.circle(ctx, p.x - 4, 310, 3.2, p.bloom);
      A.circle(ctx, p.x + 5, 305, 3.6, p.bloom);
      A.circle(ctx, p.x + 5, 305, 1.4, '#f09a4a');
    }
  }

  // The rack's bottom shelf needs the difference set, so it lives in its own function.
  function drawWateringCan(ctx, alt) {
    const changed = alt.has('watering-can');
    const main = changed ? '#ef7658' : '#2f9d96';
    const light = changed ? '#ffb08c' : '#71d4c7';
    const dark = changed ? '#b64836' : '#1a6f72';
    const mid = changed ? '#dd6147' : '#25877f';

    // Soft shadow on the shelf.
    A.ellipse(ctx, 80, 400, 34, 5, 0, 'rgba(30,30,22,0.25)');

    // Spout (drawn first so the body overlaps its base).
    ctx.save();
    ctx.strokeStyle = mid;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(62, 386);
    ctx.lineTo(34, 358);
    ctx.stroke();
    ctx.strokeStyle = light;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(61, 382);
    ctx.lineTo(36, 356);
    ctx.stroke();
    ctx.restore();
    // Rose head.
    ctx.save();
    ctx.translate(28, 352);
    ctx.rotate(-0.82);
    A.ellipse(ctx, 0, 0, 5.5, 11, 0, main, dark, 1.5);
    for (let i = -1; i <= 1; i++) A.circle(ctx, -2, i * 4.5, 1.2, light);
    ctx.restore();

    // Back handle.
    ctx.save();
    ctx.strokeStyle = dark;
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(104, 374, 16, 18, 0, -1.25, 1.5);
    ctx.stroke();
    ctx.strokeStyle = main;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(104, 374, 16, 18, 0, -1.25, 1.5);
    ctx.stroke();
    ctx.restore();

    // Body.
    const body = A.linear(ctx, 58, 360, 102, 398, [
      [0, light],
      [0.32, main],
      [0.75, mid],
      [1, dark],
    ]);
    DT.fillRoundRect(ctx, 58, 362, 44, 37, 9, body);
    // Top opening and rim.
    A.ellipse(ctx, 76, 362, 20, 5.5, 0, dark);
    A.ellipse(ctx, 76, 362, 15, 3.4, 0, '#16474a');
    DT.fillRoundRect(ctx, 56, 366, 48, 4, 2, 'rgba(255,255,255,0.22)');
    // Top carry handle.
    ctx.save();
    ctx.strokeStyle = dark;
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(80, 362, 14, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    ctx.restore();
    // Painted leaf emblem on the side.
    A.leaf(ctx, 70, 385, 15, 4.5, -0.7, 'rgba(255,248,228,0.86)', null);
    A.leaf(ctx, 73, 389, 12, 4, 0.6, 'rgba(255,248,228,0.6)', null);
    A.circle(ctx, 92, 382, 2.2, 'rgba(255,248,228,0.75)');
    A.circle(ctx, 88, 390, 1.5, 'rgba(255,248,228,0.55)');
  }

  function drawBigPlanter(ctx) {
    // Shadow.
    A.ellipse(ctx, 224, 448, 64, 12, 0, 'rgba(20,42,34,0.28)');

    // Stems and tropical leaves behind the planter rim.
    const stems = [
      [206, 374, 178, 278],
      [220, 374, 222, 232],
      [238, 374, 268, 254],
      [246, 374, 308, 314],
      [198, 374, 164, 334],
      [236, 374, 286, 312],
    ];
    ctx.save();
    for (const s of stems) {
      ctx.beginPath();
      ctx.moveTo(s[0], s[1]);
      ctx.quadraticCurveTo((s[0] + s[2]) / 2 + 8, (s[1] + s[3]) / 2, s[2], s[3]);
      ctx.strokeStyle = '#2d6c4c';
      ctx.lineWidth = 4;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
    ctx.restore();

    const leaves = [
      [172, 284, 76, 20, -2.52, '#2f7c56', '#8ecda2'],
      [186, 304, 68, 18, -0.55, '#3c9163', '#a5dcaf'],
      [220, 246, 84, 21, -1.82, '#337f59', '#8ecda2'],
      [224, 260, 72, 18, -1.08, '#439c6b', '#b2e2b8'],
      [264, 262, 80, 20, -0.48, '#2e7a55', '#8ecda2'],
      [288, 300, 76, 19, 0.12, '#4aa471', '#b9e8bd'],
      [300, 322, 62, 16, 0.6, '#2f7f58', '#93d0a4'],
      [164, 332, 64, 16, 2.72, '#3f9364', '#a5dcaf'],
      [200, 292, 58, 15, -2.86, '#4aa471', '#b9e8bd'],
    ];
    for (const l of leaves) {
      A.leaf(ctx, l[0], l[1], l[2], l[3], l[4], l[5], l[6]);
    }
    // Leaf splits on the biggest leaf for a monstera feel.
    A.line(ctx, 180, 256, 188, 266, 'rgba(24,72,50,0.55)', 2);
    A.line(ctx, 193, 274, 200, 284, 'rgba(24,72,50,0.55)', 2);
    A.line(ctx, 208, 292, 214, 301, 'rgba(24,72,50,0.55)', 2);
    A.line(ctx, 246, 264, 252, 276, 'rgba(24,72,50,0.5)', 2);

    // Terracotta planter.
    const body = A.linear(ctx, 168, 0, 282, 0, [
      [0, '#9a4a2e'],
      [0.35, '#d27a51'],
      [0.68, '#c46641'],
      [1, '#8e4129'],
    ]);
    A.poly(ctx, [[170, 384], [278, 384], [263, 446], [185, 446]], body);
    const rim = A.linear(ctx, 158, 0, 290, 0, [
      [0, '#ad5435'],
      [0.4, '#e18d63'],
      [0.72, '#d0744e'],
      [1, '#94442b'],
    ]);
    DT.fillRoundRect(ctx, 158, 370, 132, 18, 9, rim);
    A.fillRoundRect(ctx, 168, 386, 112, 5, 2.5, 'rgba(92,38,24,0.35)');
    A.fillRoundRect(ctx, 162, 373, 124, 4, 2, 'rgba(255,220,186,0.35)');
    // Embossed leaf stamp on the pot.
    A.leaf(ctx, 212, 417, 22, 7, -0.5, 'rgba(255,214,175,0.33)', null);
    A.ellipse(ctx, 224, 425, 17, 10, 0, 'rgba(255,214,175,0.12)', 'rgba(255,220,186,0.35)', 1.5);
    // Small trailing ivy over the rim.
    A.cubic(ctx, 168, 382, 152, 396, 156, 414, 142, 424, '#3d8f62', 2.5);
    A.leaf(ctx, 148, 404, 15, 5, 2.7, '#56a878', null);
    A.leaf(ctx, 152, 418, 15, 5, 1.9, '#46986c', null);
    A.leaf(ctx, 144, 426, 13, 4.5, 2.9, '#63b282', null);
  }

  function drawButterfly(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    A.glow(ctx, 0, 0, 22, '#bdefff', 0.35);
    // Upper wings.
    for (const dir of [-1, 1]) {
      ctx.save();
      ctx.scale(dir, 1);
      ctx.rotate(-0.25);
      const g = A.linear(ctx, 0, 0, 18, -12, [[0, '#4d8ee8'], [0.6, '#6bd5f2'], [1, '#d3f6ff']]);
      ctx.beginPath();
      ctx.moveTo(1, -1);
      ctx.bezierCurveTo(7, -18, 24, -17, 18, -3);
      ctx.bezierCurveTo(15, 3, 5, 3, 1, -1);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();
      ctx.strokeStyle = '#1f3c7a';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      // Lower wing.
      ctx.beginPath();
      ctx.moveTo(1, 1);
      ctx.bezierCurveTo(13, 2, 18, 12, 9, 14);
      ctx.bezierCurveTo(4, 14, 1, 8, 1, 1);
      ctx.closePath();
      ctx.fillStyle = '#56b4e8';
      ctx.fill();
      ctx.stroke();
      A.circle(ctx, 13, -8, 2.4, 'rgba(235,252,255,0.9)');
      A.circle(ctx, 8, 10, 1.7, 'rgba(235,252,255,0.8)');
      ctx.restore();
    }
    // Body and antennae.
    A.ellipse(ctx, 0, 0, 2.1, 10, 0, '#25305a');
    A.circle(ctx, 0, -9, 3.1, '#2b3766');
    ctx.strokeStyle = '#25305a';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-1, -11);
    ctx.quadraticCurveTo(-7, -19, -9, -17);
    ctx.moveTo(1, -11);
    ctx.quadraticCurveTo(7, -19, 9, -17);
    ctx.stroke();
    ctx.restore();
  }

  function drawMat(ctx) {
    // Woven oval mat in the middle of the tiled path.
    A.ellipse(ctx, 320, 454, 66, 17, 0, 'rgba(34,48,38,0.18)');
    A.ellipse(ctx, 320, 449, 62, 15, 0, '#ead9b9', '#b68d63', 2);
    A.ellipse(ctx, 320, 449, 48, 11, 0, null, '#cf9468', 2.2);
    A.ellipse(ctx, 320, 449, 34, 7.5, 0, null, '#82a98d', 2);
    for (let i = -4; i <= 4; i++) {
      A.line(ctx, 320 + i * 12, 440, 320 + i * 12, 458, 'rgba(160,118,84,0.22)', 1);
    }
    A.leaf(ctx, 297, 451, 22, 5, -0.15, '#7ea88b', null);
    A.leaf(ctx, 343, 451, 22, 5, Math.PI + 0.15, '#7ea88b', null);
  }

  function drawCrate(ctx) {
    // Small seedling crate tucked beside the aisle.
    A.ellipse(ctx, 388, 455, 34, 7, 0, 'rgba(20,40,32,0.24)');
    const wood = A.linear(ctx, 354, 0, 422, 0, [[0, '#9c6a47'], [0.5, '#c58f61'], [1, '#8a5a3c']]);
    DT.fillRoundRect(ctx, 354, 424, 68, 31, 4, wood);
    A.line(ctx, 354, 435, 422, 435, 'rgba(82,48,30,0.35)', 1.5);
    A.line(ctx, 354, 446, 422, 446, 'rgba(82,48,30,0.35)', 1.5);
    A.line(ctx, 366, 424, 366, 455, 'rgba(82,48,30,0.28)', 1.5);
    A.line(ctx, 410, 424, 410, 455, 'rgba(82,48,30,0.28)', 1.5);
    DT.fillRoundRect(ctx, 350, 419, 76, 7, 3, '#d09b6b');
    // Seedlings in three tiny pots peeking over the crate.
    for (let i = 0; i < 3; i++) {
      const px = 367 + i * 21;
      A.poly(ctx, [[px - 6, 421], [px + 6, 421], [px + 4.5, 409], [px - 4.5, 409]], '#d67a52');
      A.leaf(ctx, px, 410, 14, 4.2, -2.1 + i * 0.2, '#4c9b6c', null);
      A.leaf(ctx, px, 410, 14, 4.2, -0.9 + i * 0.1, '#63b380', null);
      A.leaf(ctx, px, 410, 11, 3.5, -1.55, '#78c28f', null);
    }
  }

  function drawBenchAndCat(ctx, alt) {
    A.ellipse(ctx, 540, 450, 98, 13, 0, 'rgba(20,40,32,0.28)');

    // Legs.
    for (const x of [458, 612]) {
      const leg = A.linear(ctx, x, 0, x + 12, 0, [[0, '#6e4a33'], [0.5, '#9c6a47'], [1, '#5a3a29']]);
      DT.fillRoundRect(ctx, x, 344, 12, 106, 3, leg);
    }
    // Lower shelf and spare clay pots.
    A.fillRoundRect(ctx, 462, 414, 160, 9, 3, '#8e5d3e');
    A.fillRoundRect(ctx, 462, 414, 160, 3, 1.5, '#c18a5d');
    for (let i = 0; i < 2; i++) {
      const px = 588 + i * 17;
      A.poly(ctx, [[px - 11, 414], [px + 11, 414], [px + 8, 396], [px - 8, 396]], i === 0 ? '#c96d49' : '#de8b63');
      DT.fillRoundRect(ctx, px - 12, 392, 24, 6, 2.5, i === 0 ? '#b95f3f' : '#e79a72');
    }
    // Apron with drawer.
    const apron = A.linear(ctx, 0, 344, 0, 376, [[0, '#a9704b'], [1, '#845538']]);
    DT.fillRoundRect(ctx, 466, 344, 150, 34, 4, apron);
    DT.strokeRoundRect(ctx, 476, 350, 56, 22, 5, 'rgba(255,222,190,0.28)', 1.5);
    DT.strokeRoundRect(ctx, 550, 350, 56, 22, 5, 'rgba(255,222,190,0.28)', 1.5);
    A.circle(ctx, 504, 361, 3.2, '#f3cd7e');
    A.circle(ctx, 578, 361, 3.2, '#f3cd7e');

    // Tabletop.
    const top = A.linear(ctx, 0, 330, 0, 346, [[0, '#e0b07d'], [0.5, '#c78f5e'], [1, '#96613f']]);
    DT.fillRoundRect(ctx, 444, 330, 192, 15, 4, top);
    A.line(ctx, 448, 333, 632, 333, 'rgba(255,234,204,0.5)', 1.5);

    // ------- Cat (difference: closed asleep eyes on the left, open alert eyes on the right)
    // Tail curling along the tabletop.
    ctx.save();
    ctx.strokeStyle = '#d77c31';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(496, 326);
    ctx.quadraticCurveTo(524, 320, 528, 332);
    ctx.stroke();
    ctx.strokeStyle = '#f0a352';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(498, 324);
    ctx.quadraticCurveTo(520, 318, 525, 328);
    ctx.stroke();
    ctx.restore();
    // Striped tail tip.
    A.line(ctx, 522, 323, 527, 329, '#b86026', 2.2);

    // Body.
    const bodyG = A.radial(ctx, 468, 306, 3, 478, 318, 30, [[0, '#f8b569'], [0.55, '#ec9a48'], [1, '#cf7a31']]);
    A.ellipse(ctx, 478, 315, 25, 22, 0, bodyG);
    // Front paws.
    A.ellipse(ctx, 466, 331, 9, 5.5, 0, '#f7e3c3');
    A.ellipse(ctx, 489, 331, 9, 5.5, 0, '#f7e3c3');
    A.line(ctx, 464, 332, 464, 335.5, 'rgba(120,78,45,0.45)', 1.2);
    A.line(ctx, 469, 332, 469, 335.5, 'rgba(120,78,45,0.45)', 1.2);
    A.line(ctx, 487, 332, 487, 335.5, 'rgba(120,78,45,0.45)', 1.2);
    A.line(ctx, 492, 332, 492, 335.5, 'rgba(120,78,45,0.45)', 1.2);
    // Cream chest bib.
    A.ellipse(ctx, 478, 306, 12, 15, 0, '#fff0d4');
    // Tabby stripes on the flanks.
    ctx.strokeStyle = 'rgba(180,95,38,0.6)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    for (const s of [[496, 306, 501, 311], [499, 314, 505, 318], [498, 322, 503, 325]]) {
      ctx.beginPath();
      ctx.moveTo(s[0], s[1]);
      ctx.lineTo(s[2], s[3]);
      ctx.stroke();
    }

    // Ears.
    A.poly(ctx, [[459, 275], [462, 255], [473, 268]], '#e28e3f', '#b46026', 1.5);
    A.poly(ctx, [[463, 272], [464, 261], [469, 268]], '#f6b0a0');
    A.poly(ctx, [[489, 268], [497, 255], [497, 276]], '#e28e3f', '#b46026', 1.5);
    A.poly(ctx, [[491, 269], [494, 263], [496, 272]], '#f6b0a0');
    // Head.
    const headG = A.radial(ctx, 468, 276, 3, 476, 287, 25, [[0, '#fbc17a'], [0.55, '#efa04e'], [1, '#d68137']]);
    A.circle(ctx, 477, 286, 22, headG);
    // Forehead stripes.
    ctx.strokeStyle = '#c16b2b';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (const dx of [-5, 0, 5]) {
      ctx.beginPath();
      ctx.moveTo(477 + dx, 266 + Math.abs(dx) * 0.25);
      ctx.lineTo(477 + dx, 273 + Math.abs(dx) * 0.2);
      ctx.stroke();
    }
    // Cheeks and muzzle.
    A.ellipse(ctx, 468, 294, 8, 6, 0, '#fff1d8');
    A.ellipse(ctx, 486, 294, 8, 6, 0, '#fff1d8');
    A.ellipse(ctx, 477, 297, 6, 5, 0, '#fff6e6');
    A.poly(ctx, [[474, 290], [480, 290], [477, 294]], '#e88980');
    ctx.strokeStyle = '#8b5637';
    ctx.lineWidth = 1.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(477, 294);
    ctx.quadraticCurveTo(473, 299, 469, 296);
    ctx.moveTo(477, 294);
    ctx.quadraticCurveTo(481, 299, 485, 296);
    ctx.stroke();
    // Whiskers.
    ctx.strokeStyle = 'rgba(255,251,240,0.9)';
    ctx.lineWidth = 1.1;
    for (const dir of [-1, 1]) {
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(477 + dir * 8, 294 + i * 1.5);
        ctx.lineTo(477 + dir * 25, 290 + i * 5);
        ctx.stroke();
      }
    }
    // Eyes decide the mood.
    if (alt.has('cat-eyes')) {
      for (const ex of [467, 487]) {
        A.ellipse(ctx, ex, 284, 4.3, 5, 0, '#3a2a1c');
        A.circle(ctx, ex, 284.5, 3.1, '#f5c14e');
        A.ellipse(ctx, ex, 284.5, 1.3, 3.3, 0, '#23160e');
        A.circle(ctx, ex - 1.2, 282.8, 1.05, '#fff9e8');
      }
    } else {
      ctx.strokeStyle = '#4a2f1d';
      ctx.lineWidth = 2.3;
      ctx.lineCap = 'round';
      for (const ex of [467, 487]) {
        ctx.beginPath();
        ctx.arc(ex, 284, 4.6, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();
      }
      // A few tiny eyelashes.
      for (const ex of [467, 487]) {
        A.line(ctx, ex - 4, 285.8, ex - 6, 287.8, '#4a2f1d', 1.2);
        A.line(ctx, ex + 4, 285.8, ex + 6, 287.8, '#4a2f1d', 1.2);
      }
    }
    // Collar and bell.
    ctx.strokeStyle = '#d44d42';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(477, 296, 19, 0.28 * Math.PI, 0.72 * Math.PI);
    ctx.stroke();
    A.circle(ctx, 477, 311, 4, '#f6cb5b', '#a97623', 1.2);
    A.circle(ctx, 476, 310, 1.2, '#fff2bf');

    // ------- Small lavender pot next to the cat
    A.poly(ctx, [[514, 330], [538, 330], [535, 312], [517, 312]], '#e7cba6');
    DT.fillRoundRect(ctx, 512, 308, 28, 6, 2.5, '#f2ddbd');
    ctx.strokeStyle = '#5d9a6b';
    ctx.lineWidth = 2;
    for (const dx of [-5, 0, 5]) {
      ctx.beginPath();
      ctx.moveTo(526 + dx * 0.5, 310);
      ctx.lineTo(526 + dx, 292);
      ctx.stroke();
      A.ellipse(ctx, 526 + dx, 289, 2.6, 4.4, 0, '#9a86d1');
      A.ellipse(ctx, 526 + dx + 3.5, 298, 2.2, 3.8, 0, '#b19ce0');
    }
    A.leaf(ctx, 526, 310, 11, 3.5, -2.4, '#5fa37b', null);
    A.leaf(ctx, 526, 310, 11, 3.5, -0.8, '#73b58b', null);

    // ------- Big geranium pot on the right
    A.ellipse(ctx, 582, 332, 34, 5, 0, 'rgba(60,35,24,0.22)');
    for (const s of [[574, 304, 566, 264], [584, 304, 592, 252], [594, 304, 608, 274]]) {
      ctx.strokeStyle = '#397a56';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(s[0], s[1]);
      ctx.quadraticCurveTo((s[0] + s[2]) / 2, (s[1] + s[3]) / 2, s[2], s[3]);
      ctx.stroke();
    }
    // Leafy mound.
    for (const l of [[570, 300, 24, 8, -2.5, '#327a55'], [580, 302, 26, 8.5, -1.7, '#40946a'], [592, 302, 26, 8.5, -1.1, '#2f7551'], [600, 302, 24, 8, -0.35, '#4aa574'], [586, 298, 22, 7.5, 0.15, '#3b8c62']]) {
      A.leaf(ctx, l[0], l[1], l[2], l[3], l[4], l[5], 'rgba(188,230,192,0.35)');
    }
    // Five-petal blossoms.
    const blooms = [[566, 266, '#ff8d8f', '#ffe6a0'], [594, 252, '#ffb4a8', '#ffe6a0'], [610, 274, '#ff7f86', '#ffe6a0'], [582, 246, '#ffd0c2', '#ffd45e']];
    for (const b of blooms) {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
        A.circle(ctx, b[0] + Math.cos(a) * 5, b[1] + Math.sin(a) * 5, 4.4, b[2]);
      }
      A.circle(ctx, b[0], b[1], 3.2, b[3]);
      A.circle(ctx, b[0], b[1], 1.2, '#d98348');
    }
    // Terracotta pot.
    const potG = A.linear(ctx, 550, 0, 618, 0, [[0, '#a44e31'], [0.4, '#dc8259'], [0.72, '#c66b45'], [1, '#8e4028']]);
    A.poly(ctx, [[558, 326], [610, 326], [601, 290], [567, 290]], potG);
    DT.fillRoundRect(ctx, 552, 282, 64, 12, 5, '#d57b53');
    A.fillRoundRect(ctx, 557, 285, 54, 3, 1.5, 'rgba(255,225,194,0.4)');
    A.fillRoundRect(ctx, 564, 294, 40, 3, 1.5, 'rgba(101,44,27,0.28)');
  }

  function drawHangingBaskets(ctx, alt) {
    // Left basket: decorative ferns and small yellow buds.
    const lx = 182;
    const ly = 44;
    ctx.strokeStyle = '#6b4c36';
    ctx.lineWidth = 1.8;
    for (const dx of [-22, 0, 22]) A.line(ctx, lx, ly, lx + dx, ly + 48, '#6b4c36', 1.8);
    // Trailing ferns.
    for (let i = 0; i < 6; i++) {
      const dx = -30 + i * 12;
      const len = 46 + (i % 3) * 14;
      A.cubic(ctx, lx + dx * 0.5, ly + 50, lx + dx, ly + 62, lx + dx - 8, ly + 64 + len * 0.5, lx + dx - 3, ly + 56 + len, '#397f5a', 2.4);
      for (let k = 0; k < 5; k++) {
        const t = 0.25 + k * 0.16;
        const px = lx + dx * (0.5 + t * 0.5) - 3 * t;
        const py = ly + 56 + len * t;
        A.ellipse(ctx, px - 4, py, 5.5, 2.4, -0.6, k % 2 === 0 ? '#4c9d70' : '#3d8a61');
        A.ellipse(ctx, px + 4, py + 1, 5.5, 2.4, 0.6, k % 2 === 0 ? '#66b483' : '#4c9d70');
      }
    }
    A.ellipse(ctx, lx, ly + 51, 25, 13, 0, '#9c6a44');
    A.ellipse(ctx, lx, ly + 48, 23, 7, 0, '#7a4f34');
    for (let i = -2; i <= 2; i++) A.quad(ctx, lx + i * 8, ly + 44, lx + i * 6, ly + 54, lx + i * 4, ly + 63, 'rgba(60,35,22,0.4)', 1.2);
    for (const b of [[166, 104], [190, 100], [204, 116], [176, 122]]) {
      A.circle(ctx, b[0], b[1], 3.4, '#ffe27c');
      A.circle(ctx, b[0], b[1], 1.4, '#e79248');
    }

    // Right basket: trailing vines and orange blossoms (difference: middle bloom missing).
    const rx = 506;
    const ry = 42;
    ctx.strokeStyle = '#6b4c36';
    ctx.lineWidth = 1.8;
    for (const dx of [-23, 0, 23]) A.line(ctx, rx, ry, rx + dx, ry + 48, '#6b4c36', 1.8);
    // Vines.
    const vines = [
      [rx - 18, ry + 56, rx - 34, ry + 88, rx - 22, ry + 118, rx - 8, ry + 134],
      [rx - 6, ry + 58, rx + 4, ry + 94, rx - 14, ry + 112, rx + 2, ry + 140],
      [rx + 10, ry + 58, rx + 24, ry + 84, rx + 12, ry + 114, rx + 30, ry + 138],
      [rx + 20, ry + 54, rx + 38, ry + 76, rx + 32, ry + 100, rx + 48, ry + 116],
      [rx, ry + 56, rx - 2, ry + 72, rx + 14, ry + 76, rx + 10, ry + 96],
    ];
    for (let i = 0; i < vines.length; i++) {
      const v = vines[i];
      A.cubic(ctx, v[0], v[1], v[2], v[3], v[4], v[5], v[6], v[7], i % 2 === 0 ? '#3d865e' : '#4a9b6e', 2.4);
      const pts = [[v[0] * 0.4 + v[6] * 0.6, v[1] * 0.4 + v[7] * 0.6], [v[6] - 2, v[7] - 12], [v[6] + 2, v[7] - 2], [v[4], v[5]]];
      for (let k = 0; k < pts.length; k++) {
        A.ellipse(ctx, pts[k][0] + (k % 2 === 0 ? -5 : 5), pts[k][1], 6, 3, k % 2 === 0 ? -0.7 : 0.7, k % 2 === 0 ? '#59aa7a' : '#46946a');
      }
    }
    // Leafy crown around the rim.
    for (const l of [[480, 92, 20, 7, -2.6, '#3c8b61'], [490, 94, 20, 7, -1.9, '#4fa376'], [500, 90, 20, 7, -1.5, '#3c8b61'], [512, 90, 20, 7, -1.1, '#5ab07f'], [524, 94, 20, 7, -0.5, '#3f9065'], [532, 94, 18, 6.5, 0.1, '#4fa376']]) {
      A.leaf(ctx, l[0], l[1], l[2], l[3], l[4], l[5], 'rgba(190,232,196,0.3)');
    }
    // Wicker bowl.
    const bowl = A.linear(ctx, rx - 26, 0, rx + 26, 0, [[0, '#6e452d'], [0.45, '#a97047'], [1, '#5f3b26']]);
    ctx.beginPath();
    ctx.moveTo(rx - 26, ry + 48);
    ctx.quadraticCurveTo(rx - 24, ry + 70, rx, ry + 68);
    ctx.quadraticCurveTo(rx + 24, ry + 70, rx + 26, ry + 48);
    ctx.closePath();
    ctx.fillStyle = bowl;
    ctx.fill();
    ctx.strokeStyle = 'rgba(62,36,22,0.45)';
    ctx.lineWidth = 1.3;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(rx + i * 9, ry + 50);
      ctx.quadraticCurveTo(rx + i * 7, ry + 62, rx + i * 4, ry + 68);
      ctx.stroke();
    }
    A.line(ctx, rx - 25, ry + 55, rx + 25, ry + 55, 'rgba(255,215,170,0.22)', 1.5);
    // Blossoms: three on the original, the middle one removed in the variant.
    const blossoms = [[486, 108], [508, 118], [528, 103]];
    for (let i = 0; i < blossoms.length; i++) {
      if (i === 1 && alt.has('basket-bloom')) continue;
      const b = blossoms[i];
      ctx.save();
      ctx.translate(b[0], b[1]);
      ctx.rotate(i * 0.5);
      for (let p = 0; p < 5; p++) {
        const a = (p / 5) * Math.PI * 2 - Math.PI / 2;
        A.ellipse(ctx, Math.cos(a) * 6.2, Math.sin(a) * 6.2, 6.2, 4.3, a, p % 2 === 0 ? '#ff9a68' : '#ffb57d');
      }
      A.circle(ctx, 0, 0, 3.8, '#ffe17a');
      A.circle(ctx, 0, 0, 1.5, '#d97b3a');
      ctx.restore();
    }
  }

  function drawMushrooms(ctx, alt) {
    // Always present: one big and one tiny mushroom.
    const drawShroom = function (x, y, scale, cap) {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);
      // stem
      DT.fillRoundRect(ctx, -5, -14, 10, 17, 4, '#f5e6cb');
      A.ellipse(ctx, 0, 2, 9, 3, 0, 'rgba(20,38,30,0.2)');
      // cap
      const g = A.linear(ctx, -16, -22, 14, -8, [[0, '#ff7a6b'], [0.6, cap], [1, '#b93c36']]);
      ctx.beginPath();
      ctx.moveTo(-17, -12);
      ctx.bezierCurveTo(-16, -29, 16, -29, 17, -12);
      ctx.quadraticCurveTo(0, -7, -17, -12);
      ctx.closePath();
      ctx.fillStyle = g;
      ctx.fill();
      // spots
      A.circle(ctx, -8, -18, 3.2, '#fff5df');
      A.circle(ctx, 3, -22, 2.7, '#fff5df');
      A.circle(ctx, 10, -14, 2.2, '#fff5df');
      A.circle(ctx, -2, -12, 1.6, '#fff5df');
      ctx.restore();
    };
    drawShroom(552, 452, 1.0, '#ef5f55');
    drawShroom(536, 458, 0.55, '#f26e60');
    if (alt.has('extra-mushroom')) {
      drawShroom(581, 450, 0.86, '#f0695b');
    }
    // A couple of fallen leaves nearby.
    A.leaf(ctx, 598, 462, 15, 4.5, 0.35, '#7cab7e', null);
    A.leaf(ctx, 606, 452, 12, 3.8, -0.4, '#c78f56', null);
  }

  function drawLightAndAir(ctx) {
    // Long golden sunbeams slanting across the glasshouse.
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    A.poly(ctx, [[500, 68], [566, 92], [300, 420], [190, 420]], 'rgba(255,241,186,0.075)');
    A.poly(ctx, [[532, 108], [566, 122], [432, 420], [354, 420]], 'rgba(255,241,186,0.06)');
    ctx.restore();
    // Floating dust motes.
    const rng = DT.mulberry32(907);
    for (let i = 0; i < 24; i++) {
      const x = 70 + rng() * 500;
      const y = 130 + rng() * 230;
      const r = 0.8 + rng() * 1.5;
      ctx.globalAlpha = 0.22 + rng() * 0.36;
      A.circle(ctx, x, y, r, rng() > 0.35 ? '#fff4c8' : '#ffe3a0');
    }
    ctx.globalAlpha = 1;
    A.star4(ctx, 266, 188, 5, '#fff6d8', 0.75);
    A.star4(ctx, 428, 154, 4, '#fff6d8', 0.6);
    A.star4(ctx, 104, 214, 4, '#fff6d8', 0.55);
  }

  function drawVignette(ctx) {
    const g = ctx.createRadialGradient(320, 236, 170, 320, 248, 410);
    g.addColorStop(0, 'rgba(8,28,24,0)');
    g.addColorStop(0.72, 'rgba(8,28,24,0.10)');
    g.addColorStop(1, 'rgba(8,24,22,0.32)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 640, 480);
    // Subtle light leak at the top.
    const top = ctx.createLinearGradient(0, 0, 0, 90);
    top.addColorStop(0, 'rgba(255,244,200,0.14)');
    top.addColorStop(1, 'rgba(255,244,200,0)');
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, 640, 90);
  }

  function draw(ctx, alt) {
    ctx.save();
    drawGlasshouse(ctx, alt);
    drawTileFloor(ctx);
    drawRack(ctx);
    drawWateringCan(ctx, alt);
    drawMat(ctx);
    drawCrate(ctx);
    drawBigPlanter(ctx);
    drawBenchAndCat(ctx, alt);
    drawHangingBaskets(ctx, alt);
    drawMushrooms(ctx, alt);
    if (!alt.has('butterfly')) drawButterfly(ctx, 232, 148);
    drawLightAndAir(ctx);
    drawVignette(ctx);
    ctx.restore();
  }

  DT.registerScene({
    id: 'greenhouse',
    title: 'Greenhouse Morning',
    difficulty: 'Easy',
    pips: 1,
    blurb: 'Sunbeams, sleepy cats and one suspicious watering can.',
    time: 80,
    accent: '#ffcf6b',
    differences: [
      { id: 'cat-eyes', label: "Cat's eyes", x: 476, y: 286, r: 40 },
      { id: 'butterfly', label: 'Butterfly', x: 232, y: 148, r: 38 },
      { id: 'watering-can', label: 'Watering can', x: 78, y: 378, r: 44 },
      { id: 'basket-bloom', label: 'Basket bloom', x: 508, y: 118, r: 38 },
      { id: 'extra-mushroom', label: 'Extra mushroom', x: 579, y: 442, r: 36 },
    ],
    draw: draw,
  });
})();
