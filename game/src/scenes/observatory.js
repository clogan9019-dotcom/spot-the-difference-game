// Scene 4 - Starlight Observatory. A hilltop observatory terrace under a nebula-lit sky,
// with a brass telescope, a warm reading table, an owl and eight expert differences.
(function () {
  'use strict';

  const DT = window.DT;
  const A = DT.Art;

  const CONSTELLATION = [
    [204, 76],
    [232, 100],
    [268, 88],
    [290, 114],
    [258, 129],
  ];

  function drawSky(ctx, alt) {
    const sky = A.linear(ctx, 0, 0, 0, 360, [
      [0, '#070722'],
      [0.35, '#14113f'],
      [0.68, '#2a2163'],
      [1, '#55337c'],
    ]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 640, 360);

    // Nebula wash.
    A.glow(ctx, 140, 190, 200, '#365dc6', 0.3);
    A.glow(ctx, 470, 230, 210, '#c2479b', 0.22);
    A.glow(ctx, 310, 96, 190, '#6453da', 0.24);
    // Milky Way band.
    const bandColors = ['#4160cb', '#7650d2', '#2a8fb4', '#ca559f', '#5064d8'];
    for (let i = 0; i < 13; i++) {
      const t = i / 12;
      const x = 40 + t * 560;
      const y = 318 - t * 250;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-0.52);
      ctx.globalAlpha = 0.07 + (i % 3) * 0.02;
      A.ellipse(ctx, 0, 0, 78, 22 + (i % 4) * 5, 0, bandColors[i % bandColors.length]);
      ctx.restore();
    }
    ctx.globalAlpha = 1;

    // Star field.
    const rng = DT.mulberry32(404);
    for (let i = 0; i < 190; i++) {
      const x = rng() * 640;
      const y = rng() * 322;
      const r = 0.5 + rng() * 1.45;
      ctx.globalAlpha = 0.28 + rng() * 0.68;
      const pick = rng();
      ctx.fillStyle = pick < 0.68 ? '#f4f3ff' : pick < 0.84 ? '#ffe4ae' : '#a9d9ff';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Dense dust of stars along the band.
    for (let i = 0; i < 80; i++) {
      const t = rng();
      const x = 40 + t * 560 + (rng() - 0.5) * 44;
      const y = 318 - t * 250 + (rng() - 0.5) * 44;
      ctx.globalAlpha = 0.3 + rng() * 0.5;
      A.circle(ctx, x, y, 0.5 + rng() * 0.9, '#ffffff');
    }
    ctx.globalAlpha = 1;

    // Bright accent stars.
    const bright = [[164, 128, 4.6], [346, 62, 5], [446, 146, 4], [596, 168, 4.2], [62, 246, 3.6], [382, 206, 3.8], [308, 42, 3.4]];
    for (const b of bright) {
      A.glow(ctx, b[0], b[1], b[2] * 3, '#d9e5ff', 0.28);
      A.star4(ctx, b[0], b[1], b[2], '#ffffff', 0.95);
    }

    // Shooting star (difference: present on the left, absent on the right).
    if (!alt.has('shooting-star')) {
      const grad = ctx.createLinearGradient(148, 40, 90, 79);
      grad.addColorStop(0, 'rgba(160,220,255,0)');
      grad.addColorStop(0.65, 'rgba(190,234,255,0.75)');
      grad.addColorStop(1, 'rgba(255,255,255,1)');
      ctx.save();
      ctx.strokeStyle = grad;
      ctx.lineWidth = 3.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(148, 40);
      ctx.lineTo(92, 78);
      ctx.stroke();
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = 'rgba(255,255,255,0.55)';
      ctx.beginPath();
      ctx.moveTo(146, 43);
      ctx.lineTo(100, 75);
      ctx.stroke();
      ctx.restore();
      A.glow(ctx, 92, 78, 17, '#bfe8ff', 0.7);
      A.star4(ctx, 91, 79, 6.5, '#ffffff', 1);
      A.circle(ctx, 120, 58, 1.4, 'rgba(255,255,255,0.65)');
      A.circle(ctx, 132, 49, 1.1, 'rgba(255,255,255,0.5)');
    }

    // Constellation (difference: the bottom star and its two links are missing on the right).
    const hasMissing = alt.has('constellation-star');
    const links = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]];
    ctx.save();
    ctx.strokeStyle = 'rgba(154,204,255,0.5)';
    ctx.lineWidth = 1.4;
    for (const l of links) {
      if (hasMissing && (l[0] === 4 || l[1] === 4)) continue;
      ctx.beginPath();
      ctx.moveTo(CONSTELLATION[l[0]][0], CONSTELLATION[l[0]][1]);
      ctx.lineTo(CONSTELLATION[l[1]][0], CONSTELLATION[l[1]][1]);
      ctx.stroke();
    }
    ctx.restore();
    for (let i = 0; i < CONSTELLATION.length; i++) {
      if (i === 4 && hasMissing) continue;
      const p = CONSTELLATION[i];
      const size = i === 4 ? 4.3 : 3.3;
      A.glow(ctx, p[0], p[1], size * 3.4, '#a9d5ff', 0.4);
      A.star4(ctx, p[0], p[1], size * 1.9, '#eaf5ff', 0.98);
      A.circle(ctx, p[0], p[1], size * 0.55, '#ffffff');
    }

    // Ringed planet (difference: the ring tilt is mirrored).
    const px = 514;
    const py = 84;
    const ringRot = alt.has('planet-ring') ? 0.36 : -0.36;
    A.glow(ctx, px, py, 78, '#ffe2a0', 0.24);
    // Back of the ring.
    A.ellipse(ctx, px, py, 40, 11, ringRot, null, 'rgba(246,214,140,0.85)', 4.4);
    // Planet disc.
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, 21, 0, Math.PI * 2);
    ctx.clip();
    const pg = A.radial(ctx, px - 7, py - 8, 3, px, py, 24, [[0, '#fff8e4'], [0.45, '#ffe0a2'], [0.8, '#e8ae6d'], [1, '#ad6a5b']]);
    ctx.fillStyle = pg;
    ctx.fillRect(px - 24, py - 24, 48, 48);
    // Soft cloud bands.
    A.ellipse(ctx, px - 2, py - 8, 24, 4.2, -0.15, 'rgba(255,245,214,0.55)');
    A.ellipse(ctx, px + 2, py + 2, 23, 3.6, -0.1, 'rgba(196,122,86,0.35)');
    A.ellipse(ctx, px + 1, py + 11, 18, 3.4, -0.1, 'rgba(208,136,92,0.3)');
    A.circle(ctx, px - 8, py - 8, 8, 'rgba(255,255,255,0.22)');
    ctx.restore();
    A.circle(ctx, px, py, 21, null, 'rgba(110,64,86,0.5)', 1.4);
    // Front arc of the ring crossing the planet.
    ctx.save();
    ctx.strokeStyle = 'rgba(255,234,174,0.98)';
    ctx.lineWidth = 4.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.ellipse(px, py, 40, 11, ringRot, 0.05, Math.PI - 0.05);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,250,224,0.75)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(px, py, 33, 8, ringRot, 0.05, Math.PI - 0.05);
    ctx.stroke();
    ctx.restore();
    // Tiny moons.
    A.circle(ctx, 564, 56, 2.6, '#d9e6ff');
    A.circle(ctx, 470, 110, 2, '#ffe4b0');
  }

  function drawDistantMountains(ctx) {
    // Far lilac range.
    A.poly(ctx, [
      [0, 334], [44, 312], [86, 326], [132, 294], [170, 316], [214, 286], [252, 310],
      [300, 292], [340, 316], [398, 284], [444, 310], [506, 276], [558, 306], [604, 290], [640, 314],
      [640, 366], [0, 366],
    ], '#302a63');
    // Snow-lit ridges.
    A.poly(ctx, [[132, 294], [144, 305], [136, 308], [126, 303]], 'rgba(210,200,246,0.55)');
    A.poly(ctx, [[214, 286], [228, 298], [217, 302], [204, 297]], 'rgba(210,200,246,0.5)');
    A.poly(ctx, [[506, 276], [521, 288], [508, 293], [495, 287]], 'rgba(255,214,200,0.45)');
    A.poly(ctx, [[398, 284], [411, 295], [400, 299], [388, 293]], 'rgba(210,200,246,0.45)');
    A.line(ctx, 214, 286, 252, 310, 'rgba(255,180,200,0.18)', 2);
    // Near range.
    A.poly(ctx, [
      [0, 346], [70, 332], [128, 342], [196, 328], [264, 342], [330, 334], [400, 344],
      [468, 330], [540, 342], [600, 332], [640, 340], [640, 380], [0, 380],
    ], '#201c4b');
    // Valley village lights.
    const rng = DT.mulberry32(411);
    for (let i = 0; i < 12; i++) {
      const x = 338 + rng() * 90;
      const y = 344 + rng() * 16;
      A.circle(ctx, x, y, 1.2 + rng(), i % 3 === 0 ? '#ffbe7c' : '#ffe09a');
    }
    A.glow(ctx, 386, 350, 40, '#ffb86e', 0.14);
  }

  function drawDome(ctx, alt) {
    // Dome cap.
    const domePath = function () {
      ctx.beginPath();
      ctx.ellipse(108, 246, 92, 98, 0, Math.PI, Math.PI * 2, false);
      ctx.closePath();
    };
    ctx.save();
    domePath();
    const dg = A.linear(ctx, 16, 150, 200, 246, [
      [0, '#3e5f94'],
      [0.35, '#34518a'],
      [0.7, '#252c68'],
      [1, '#181a48'],
    ]);
    ctx.fillStyle = dg;
    ctx.fill();
    ctx.clip();
    // Meridian ribs.
    for (let i = 1; i <= 6; i++) {
      const bx = 16 + i * (184 / 7);
      ctx.beginPath();
      ctx.moveTo(108, 148);
      ctx.quadraticCurveTo(bx, 186, bx, 248);
      ctx.strokeStyle = 'rgba(10,14,46,0.42)';
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(110, 149);
      ctx.quadraticCurveTo(bx + 2.5, 186, bx + 2.5, 248);
      ctx.strokeStyle = 'rgba(138,190,244,0.16)';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
    // Horizontal seams.
    for (const yy of [198, 222]) {
      const f = (246 - yy) / 98;
      const hw = 92 * Math.sqrt(Math.max(0, 1 - f * f));
      ctx.beginPath();
      ctx.moveTo(108 - hw, yy);
      ctx.quadraticCurveTo(108, yy + 11, 108 + hw, yy);
      ctx.strokeStyle = 'rgba(10,14,46,0.36)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    // Closed shutter slit.
    ctx.beginPath();
    ctx.moveTo(108, 148);
    ctx.quadraticCurveTo(99, 176, 97, 200);
    ctx.lineTo(119, 200);
    ctx.quadraticCurveTo(117, 176, 108, 148);
    ctx.closePath();
    ctx.fillStyle = 'rgba(12,15,48,0.62)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(210,170,110,0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(108, 150);
    ctx.quadraticCurveTo(99.5, 176, 97.5, 200);
    ctx.moveTo(108, 150);
    ctx.quadraticCurveTo(116.5, 176, 118.5, 200);
    ctx.stroke();
    // Moonlit sheen.
    A.ellipse(ctx, 66, 192, 36, 14, -0.72, 'rgba(150,205,255,0.12)');
    ctx.strokeStyle = 'rgba(150,205,255,0.25)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(108, 246, 82, 88, 0, Math.PI * 1.08, Math.PI * 1.42);
    ctx.stroke();
    ctx.restore();
    domePath();
    ctx.strokeStyle = 'rgba(9,12,40,0.7)';
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Finial and lightning rod.
    A.line(ctx, 108, 150, 108, 128, '#d8aa62', 3);
    A.circle(ctx, 108, 130, 4.2, '#ffd27a', '#8c5d36', 1.2);
    A.star4(ctx, 108, 120, 4.6, '#ffeab8', 0.85);

    // Cornice.
    const cornice = A.linear(ctx, 12, 0, 204, 0, [[0, '#232454'], [0.35, '#45477c'], [0.75, '#313468'], [1, '#1c1d48']]);
    DT.fillRoundRect(ctx, 10, 240, 196, 12, 4, cornice);
    A.line(ctx, 14, 242, 202, 242, 'rgba(255,219,150,0.4)', 1.6);
    A.line(ctx, 14, 250, 202, 250, 'rgba(8,10,36,0.45)', 2);

    // Stone drum wall.
    const wall = A.linear(ctx, 0, 252, 0, 346, [[0, '#4b4679'], [0.55, '#3a3566'], [1, '#282650']]);
    DT.fillRoundRect(ctx, 42, 252, 132, 94, 3, wall);
    // Stone blocks.
    ctx.save();
    DT.roundRectPath(ctx, 42, 252, 132, 94, 3);
    ctx.clip();
    ctx.strokeStyle = 'rgba(16,16,46,0.28)';
    ctx.lineWidth = 1.2;
    for (let y = 262; y < 346; y += 12) {
      ctx.beginPath();
      ctx.moveTo(42, y);
      ctx.lineTo(174, y);
      ctx.stroke();
      const offset = ((y - 262) / 12) % 2 === 0 ? 0 : 16;
      for (let x = 56 + offset; x < 174; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 12);
        ctx.stroke();
      }
    }
    ctx.fillStyle = A.linear(ctx, 42, 0, 174, 0, [[0, 'rgba(8,10,38,0.24)'], [0.25, 'rgba(8,10,38,0)'], [0.8, 'rgba(8,10,38,0)'], [1, 'rgba(8,10,38,0.3)']]);
    ctx.fillRect(42, 252, 132, 94);
    ctx.restore();
    // Corner pilasters.
    DT.fillRoundRect(ctx, 38, 250, 10, 96, 2, '#57528a');
    DT.fillRoundRect(ctx, 168, 250, 10, 96, 2, '#474276');
    DT.fillRoundRect(ctx, 36, 248, 14, 5, 2, '#716ba0');
    DT.fillRoundRect(ctx, 166, 248, 14, 5, 2, '#5d588f');

    // Arched window (difference: warmly lit on the left, dark on the right).
    const wx = 91;
    const wy = 284;
    const ww = 30;
    const wh = 44;
    const lit = !alt.has('dome-window');
    // Stone arch surround.
    A.archPath(ctx, wx - 5, wy - 5, ww + 10, wh + 8);
    ctx.fillStyle = '#24254f';
    ctx.fill();
    A.archPath(ctx, wx - 2.5, wy - 2.5, ww + 5, wh + 5);
    ctx.fillStyle = lit ? '#6e5a6e' : '#3a3a6a';
    ctx.fill();
    // Window glass.
    ctx.save();
    A.archPath(ctx, wx, wy, ww, wh);
    ctx.clip();
    if (lit) {
      const lw = A.linear(ctx, 0, wy, 0, wy + wh, [[0, '#fff3bb'], [0.45, '#ffd77e'], [1, '#ee9a4e']]);
      ctx.fillStyle = lw;
      ctx.fillRect(wx, wy, ww, wh);
      // A hint of shelves inside.
      A.ellipse(ctx, wx + ww / 2, wy + wh + 6, 28, 16, 0, 'rgba(255,190,110,0.35)');
      A.line(ctx, wx, wy + 28, wx + ww, wy + 28, 'rgba(120,68,64,0.35)', 2);
      A.fillRoundRect(ctx, wx + 5, wy + 20, 7, 8, 1, 'rgba(126,72,62,0.55)');
      A.fillRoundRect(ctx, wx + 17, wy + 22, 8, 6, 1, 'rgba(126,72,62,0.45)');
      A.circle(ctx, wx + 18, wy + 12, 7, 'rgba(255,252,225,0.55)');
    } else {
      const dw = A.linear(ctx, 0, wy, 0, wy + wh, [[0, '#243567'], [0.55, '#152147'], [1, '#0c1432']]);
      ctx.fillStyle = dw;
      ctx.fillRect(wx, wy, ww, wh);
      // Faint cold glint and a reflected star.
      A.poly(ctx, [[wx + 4, wy + 18], [wx + 16, wy + 6], [wx + 20, wy + 8], [wx + 7, wy + 21]], 'rgba(150,190,255,0.16)');
      A.circle(ctx, wx + 20, wy + 14, 1.4, 'rgba(210,228,255,0.7)');
      A.circle(ctx, wx + 8, wy + 27, 1.1, 'rgba(210,228,255,0.5)');
    }
    ctx.restore();
    // Mullions.
    ctx.strokeStyle = lit ? 'rgba(72,48,66,0.85)' : 'rgba(12,16,44,0.9)';
    ctx.lineWidth = 2;
    A.line(ctx, wx + ww / 2, wy + 2, wx + ww / 2, wy + wh, ctx.strokeStyle, 2);
    A.line(ctx, wx, wy + 20, wx + ww, wy + 20, ctx.strokeStyle, 2);
    A.line(ctx, wx - 4, wy + wh - 1, wx + ww + 4, wy + wh - 1, '#8780ad', 2.2);
    A.archPath(ctx, wx, wy, ww, wh);
    ctx.strokeStyle = '#1a1b44';
    ctx.lineWidth = 2.4;
    ctx.stroke();
    if (lit) {
      A.glow(ctx, wx + ww / 2, wy + 20, 44, '#ffd27a', 0.34);
      // Warm spill on the sill.
      A.ellipse(ctx, wx + ww / 2, wy + wh + 3, 24, 5, 0, 'rgba(255,214,132,0.2)');
    }

    // Little wall lantern to the right of the window (always lit).
    A.glow(ctx, 152, 296, 26, '#ffcf7c', 0.4);
    A.line(ctx, 152, 286, 152, 290, '#2a2852', 2);
    DT.fillRoundRect(ctx, 147, 290, 10, 13, 3, '#ffe19a');
    DT.fillRoundRect(ctx, 146, 289, 12, 3, 1.5, '#9a7647');
    DT.fillRoundRect(ctx, 146, 302, 12, 3, 1.5, '#9a7647');
    // Brass plaque above the lantern.
    DT.fillRoundRect(ctx, 140, 270, 24, 10, 2, '#c79a58');
    A.line(ctx, 144, 274, 160, 274, 'rgba(72,48,40,0.5)', 1.2);
    A.line(ctx, 144, 277, 156, 277, 'rgba(72,48,40,0.4)', 1.2);
  }

  function drawBaluster(ctx, x) {
    ctx.beginPath();
    ctx.moveTo(x - 3.2, 350);
    ctx.lineTo(x - 2.2, 353);
    ctx.quadraticCurveTo(x - 6.4, 357, x - 5.2, 362);
    ctx.quadraticCurveTo(x - 4.4, 365, x - 3.6, 366);
    ctx.lineTo(x + 3.6, 366);
    ctx.quadraticCurveTo(x + 4.4, 365, x + 5.2, 362);
    ctx.quadraticCurveTo(x + 6.4, 357, x + 2.2, 353);
    ctx.lineTo(x + 3.2, 350);
    ctx.closePath();
    ctx.fillStyle = A.linear(ctx, x - 6, 0, x + 6, 0, [[0, '#4a437a'], [0.45, '#6f669d'], [1, '#3d376a']]);
    ctx.fill();
  }

  function drawBalustrade(ctx) {
    // Balusters.
    for (let x = 12; x <= 630; x += 24) drawBaluster(ctx, x);
    // Top rail.
    const rail = A.linear(ctx, 0, 340, 0, 350, [[0, '#8a80b6'], [0.35, '#665e96'], [1, '#443e73']]);
    DT.fillRoundRect(ctx, -4, 340, 648, 10, 3, rail);
    A.line(ctx, 0, 342, 640, 342, 'rgba(230,216,255,0.45)', 1.6);
    // Base rail.
    const base = A.linear(ctx, 0, 365, 0, 377, [[0, '#4c467c'], [0.5, '#393463'], [1, '#26234e']]);
    DT.fillRoundRect(ctx, -4, 364, 648, 13, 3, base);
    A.line(ctx, 0, 366, 640, 366, 'rgba(190,174,240,0.28)', 1.5);
    A.line(ctx, 0, 376, 640, 376, 'rgba(8,8,32,0.5)', 2);
  }

  function drawOwl(ctx, alt) {
    const ox = 304;
    const oy = 341;
    A.glow(ctx, ox, 320, 46, '#ffcf8a', 0.16);
    // Feet gripping the rail.
    for (const fx of [ox - 9, ox + 9]) {
      for (let i = -1; i <= 1; i++) {
        A.line(ctx, fx + i * 3, oy - 4, fx + i * 3.8, oy + 1, '#e0a25e', 1.8);
      }
    }
    // Body.
    const bodyG = A.radial(ctx, ox - 5, 318, 4, ox, 327, 26, [[0, '#d2a17a'], [0.55, '#ad7a68'], [1, '#7c5665']]);
    A.ellipse(ctx, ox, 327, 17.5, 19, 0, bodyG);
    A.ellipse(ctx, ox, 327, 17.5, 19, 0, null, 'rgba(54,36,66,0.5)', 1.4);
    // Wings.
    A.ellipse(ctx, ox - 13.5, 331, 5.6, 13, 0.12, '#8d6263');
    A.ellipse(ctx, ox + 13.5, 331, 5.6, 13, -0.12, '#805862');
    // Pale speckled chest.
    A.ellipse(ctx, ox, 332, 10.5, 12.5, 0, '#ecd2ae');
    ctx.strokeStyle = 'rgba(130,88,82,0.6)';
    ctx.lineWidth = 1.3;
    ctx.lineCap = 'round';
    for (const r of [[-5, 327], [0, 330], [5, 327], [-3, 334], [3, 334], [0, 338], [-5, 338], [5, 338]]) {
      ctx.beginPath();
      ctx.moveTo(ox + r[0] - 2.2, r[1]);
      ctx.lineTo(ox + r[0], r[1] + 2.6);
      ctx.lineTo(ox + r[0] + 2.2, r[1]);
      ctx.stroke();
    }
    // Ear tufts.
    A.poly(ctx, [[ox - 15, 306], [ox - 17, 291], [ox - 5, 300]], '#a57465', '#5c4058', 1.3);
    A.poly(ctx, [[ox + 15, 306], [ox + 17, 291], [ox + 5, 300]], '#a57465', '#5c4058', 1.3);
    // Head.
    const headG = A.radial(ctx, ox - 4, 304, 2, ox, 312, 20, [[0, '#d9ab82'], [0.6, '#b8846b'], [1, '#8b5f67']]);
    A.ellipse(ctx, ox, 312, 16.5, 14.5, 0, headG);
    A.ellipse(ctx, ox, 312, 16.5, 14.5, 0, null, 'rgba(54,36,66,0.5)', 1.4);
    // Facial discs.
    A.circle(ctx, ox - 7, 311, 8.2, '#f3dfc2');
    A.circle(ctx, ox + 7, 311, 8.2, '#f3dfc2');
    ctx.strokeStyle = 'rgba(126,84,80,0.55)';
    ctx.lineWidth = 1.3;
    A.circle(ctx, ox - 7, 311, 8.2, null, 'rgba(126,84,80,0.55)', 1.3);
    A.circle(ctx, ox + 7, 311, 8.2, null, 'rgba(126,84,80,0.55)', 1.3);
    // Eyes (difference: open amber eyes on the left, peacefully closed on the right).
    if (alt.has('owl-eyes')) {
      ctx.strokeStyle = '#4a2f3e';
      ctx.lineWidth = 2.3;
      ctx.lineCap = 'round';
      for (const ex of [ox - 7, ox + 7]) {
        ctx.beginPath();
        ctx.arc(ex, 310, 4.6, 0.14 * Math.PI, 0.86 * Math.PI);
        ctx.stroke();
        A.line(ctx, ex - 4.5, 310.5, ex - 7, 313, '#4a2f3e', 1.3);
        A.line(ctx, ex + 4.5, 310.5, ex + 7, 313, '#4a2f3e', 1.3);
      }
    } else {
      for (const ex of [ox - 7, ox + 7]) {
        A.circle(ctx, ex, 311, 5.5, '#3a2a34');
        A.circle(ctx, ex, 311, 4.4, '#ffc84f');
        A.circle(ctx, ex, 311, 2.2, '#241722');
        A.circle(ctx, ex - 1.5, 309.4, 1.25, '#fffdf0');
      }
    }
    // Beak.
    A.poly(ctx, [[ox, 316], [ox - 3.2, 311.5], [ox + 3.2, 311.5]], '#f0a94e', '#7b4a3f', 1.1);
  }

  function drawFloor(ctx) {
    const g = A.linear(ctx, 0, 376, 0, 480, [[0, '#221f48'], [0.35, '#34305f'], [1, '#211d41']]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 376, 640, 104);
    // Perspective stone tiles.
    const vpx = 320;
    const vpy = 300;
    const rows = [376, 390, 408, 432, 462, 484];
    const bases = [-300, -180, -70, 30, 125, 215, 300, 380, 460, 540, 640, 760, 880, 1000];
    const proj = function (bx, y) {
      const t = (y - vpy) / (480 - vpy);
      return vpx + (bx - vpx) * t;
    };
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 376, 640, 104);
    ctx.clip();
    for (let r = 0; r < rows.length - 1; r++) {
      const y0 = rows[r];
      const y1 = rows[r + 1];
      for (let i = 0; i < bases.length - 1; i++) {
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
        ctx.fillStyle = (r + i) % 2 === 0 ? '#3b3567' : '#322d5b';
        ctx.fill();
        ctx.strokeStyle = 'rgba(12,10,38,0.32)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }
    }
    // Cool sheen from the sky.
    const sheen = ctx.createLinearGradient(0, 376, 0, 480);
    sheen.addColorStop(0, 'rgba(138,158,255,0.12)');
    sheen.addColorStop(0.4, 'rgba(138,158,255,0)');
    sheen.addColorStop(1, 'rgba(8,6,28,0.26)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 376, 640, 104);
    ctx.restore();

    // Astrolabe floor mosaic beneath the telescope.
    const mx = 424;
    const my = 446;
    ctx.save();
    A.ellipse(ctx, mx, my, 62, 22, 0, 'rgba(20,16,50,0.4)', 'rgba(255,212,128,0.35)', 1.8);
    A.ellipse(ctx, mx, my, 47, 16, 0, null, 'rgba(255,212,128,0.25)', 1.4);
    A.ellipse(ctx, mx, my, 26, 9, 0, null, 'rgba(120,214,230,0.24)', 1.4);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const long = i % 3 === 0;
      const rx = long ? 59 : 44;
      const ry = long ? 21 : 15;
      A.line(ctx, mx + Math.cos(a) * 12, my + Math.sin(a) * 4, mx + Math.cos(a) * rx, my + Math.sin(a) * ry, long ? 'rgba(255,212,128,0.32)' : 'rgba(160,170,255,0.24)', 1.2);
    }
    A.star(ctx, mx, my, 8, 3.5, 8, 0, 'rgba(255,220,150,0.35)', null, 0);
    ctx.restore();
  }

  function drawTable(ctx, alt) {
    // Shadow.
    A.ellipse(ctx, 140, 472, 100, 10, 0, 'rgba(5,5,22,0.45)');
    // Legs.
    for (const x of [44, 222]) {
      const lg = A.linear(ctx, x, 0, x + 12, 0, [[0, '#3e283f'], [0.5, '#7a4e5c'], [1, '#3a243a']]);
      DT.fillRoundRect(ctx, x, 402, 12, 68, 3, lg);
      DT.fillRoundRect(ctx, x - 2, 402, 16, 6, 2, '#8a5b62');
      DT.fillRoundRect(ctx, x - 2, 464, 16, 6, 2, '#d0a05c');
    }
    // Apron.
    const apron = A.linear(ctx, 0, 391, 0, 409, [[0, '#72465a'], [1, '#472b47']]);
    DT.fillRoundRect(ctx, 34, 391, 212, 17, 4, apron);
    DT.strokeRoundRect(ctx, 100, 395, 84, 10, 3, 'rgba(255,212,150,0.3)', 1.2);
    A.circle(ctx, 142, 400, 2.8, '#ffd27a', '#8e5e34', 1);
    // Top surface.
    A.poly(ctx, [[26, 385], [246, 381], [252, 391], [34, 396]], '#a26c69');
    A.poly(ctx, [[34, 392], [252, 388], [252, 394], [34, 398]], '#704558');
    A.line(ctx, 28, 386, 244, 382, 'rgba(255,222,176,0.55)', 2);
    // Wood grain hints.
    for (const gy of [387, 390, 393]) {
      A.quad(ctx, 46, gy, 140, gy + 2, 236, gy - 2, 'rgba(85,50,62,0.18)', 1.1);
    }

    // ---- Oil lamp (difference: flame lit on the left, extinguished on the right).
    const lx = 58;
    const lit = !alt.has('lamp-flame');
    if (lit) {
      A.glow(ctx, lx, 350, 76, '#ffd27a', 0.45);
    }
    // Base and stem.
    const brass = A.linear(ctx, lx - 16, 0, lx + 16, 0, [[0, '#9a632e'], [0.4, '#ffe08c'], [0.7, '#d99c4e'], [1, '#8a582a']]);
    DT.fillRoundRect(ctx, lx - 15, 381, 30, 6, 3, brass);
    DT.fillRoundRect(ctx, lx - 3, 371, 6, 11, 2, brass);
    A.ellipse(ctx, lx, 373, 6, 2.4, 0, '#c58c42');
    // Handle ring.
    ctx.strokeStyle = '#c7924b';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(lx + 15, 368, 7, -1.25, 1.3);
    ctx.stroke();
    // Oil font.
    const font = A.linear(ctx, lx - 13, 0, lx + 13, 0, [[0, '#a76a34'], [0.4, '#ffe29a'], [0.75, '#e0a252'], [1, '#96602e']]);
    A.ellipse(ctx, lx, 367, 13, 7.5, 0, font, '#7e502e', 1.3);
    A.ellipse(ctx, lx - 4, 365, 5, 2.4, -0.2, 'rgba(255,255,255,0.35)');
    // Burner.
    DT.fillRoundRect(ctx, lx - 7, 357, 14, 6, 2, brass);
    A.line(ctx, lx + 6, 360, lx + 12, 360, '#c7924b', 2.2);
    // Glass chimney.
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(lx - 11, 358);
    ctx.quadraticCurveTo(lx - 12, 336, lx - 6.5, 330);
    ctx.lineTo(lx + 6.5, 330);
    ctx.quadraticCurveTo(lx + 12, 336, lx + 11, 358);
    ctx.closePath();
    const glass = A.linear(ctx, lx - 12, 0, lx + 12, 0, [[0, 'rgba(170,214,255,0.28)'], [0.35, 'rgba(230,246,255,0.12)'], [0.7, 'rgba(160,200,250,0.14)'], [1, 'rgba(120,164,230,0.3)']]);
    ctx.fillStyle = glass;
    ctx.fill();
    ctx.strokeStyle = lit ? 'rgba(208,236,255,0.65)' : 'rgba(170,204,246,0.55)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    A.line(ctx, lx - 7, 350, lx - 5.5, 336, 'rgba(255,255,255,0.45)', 1.7);
    ctx.restore();
    if (lit) {
      // Teardrop flame.
      const fg = A.linear(ctx, 0, 338, 0, 357, [[0, '#fff7c8'], [0.4, '#ffd05e'], [0.8, '#ff9744'], [1, '#ff7d3d']]);
      ctx.beginPath();
      ctx.moveTo(lx, 337);
      ctx.bezierCurveTo(lx + 7, 346, lx + 6, 355, lx, 357);
      ctx.bezierCurveTo(lx - 6, 355, lx - 7, 346, lx, 337);
      ctx.closePath();
      ctx.fillStyle = fg;
      ctx.fill();
      A.ellipse(ctx, lx, 351, 2.4, 4.8, 0, '#fffbe2');
    } else {
      // Cold wick and a tiny curl of smoke.
      A.line(ctx, lx, 357, lx, 352, '#3a2b36', 2);
      ctx.strokeStyle = 'rgba(190,205,235,0.36)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(lx, 349);
      ctx.quadraticCurveTo(lx - 5, 344, lx + 1, 339);
      ctx.quadraticCurveTo(lx + 5, 335, lx + 1, 331);
      ctx.stroke();
    }

    // ---- Stack of books.
    A.ellipse(ctx, 112, 385, 27, 4, 0, 'rgba(12,8,34,0.3)');
    // Bottom book (plum).
    DT.fillRoundRect(ctx, 87, 374, 46, 11, 3, '#7a3f60');
    DT.fillRoundRect(ctx, 90, 376, 38, 3, 1.5, 'rgba(255,206,160,0.4)');
    DT.fillRoundRect(ctx, 129, 372, 5, 13, 2, '#f2d6a2');
    A.circle(ctx, 96, 380, 1.8, '#ffd27a');
    // Top book (teal).
    DT.fillRoundRect(ctx, 92, 363, 46, 11, 3, '#2d6f88');
    DT.fillRoundRect(ctx, 95, 365, 38, 3, 1.5, 'rgba(190,240,240,0.35)');
    DT.fillRoundRect(ctx, 134, 361, 5, 13, 2, '#f6e3bd');
    A.star(ctx, 101, 369, 3.4, 1.5, 5, 0, '#ffd780');
    // Little red ribbon bookmark.
    A.poly(ctx, [[122, 363], [128, 363], [128, 358], [125, 360], [122, 358]], '#e4685b');

    // ---- Open star atlas.
    A.ellipse(ctx, 170, 387, 30, 3.4, 0, 'rgba(12,8,34,0.28)');
    A.poly(ctx, [[142, 377], [171, 381], [171, 389], [140, 385]], '#f5e6c8', '#b9a07a', 1.3);
    A.poly(ctx, [[171, 381], [200, 375], [201, 383], [171, 389]], '#fff2d8', '#b9a07a', 1.3);
    A.line(ctx, 171, 381, 171, 389, '#b59a70', 1.5);
    ctx.strokeStyle = 'rgba(180,150,108,0.55)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      A.line(ctx, 145, 380 + i * 2, 168, 383 + i * 2, 'rgba(170,140,100,0.45)', 1);
      A.line(ctx, 175, 382 - i * 1.5, 197, 377.5 - i * 1.5, 'rgba(170,140,100,0.45)', 1);
    }
    // Tiny constellation in the book.
    const pts = [[148, 381], [154, 378.5], [160, 381], [166, 379.5]];
    ctx.strokeStyle = 'rgba(82,106,160,0.7)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
    for (const p of pts) A.circle(ctx, p[0], p[1], 1.2, '#5476b8');
    A.circle(ctx, 185, 381, 1.6, '#e0955a');
    A.circle(ctx, 190, 378, 1.1, '#5476b8');
    A.circle(ctx, 183, 377, 1.1, '#5476b8');

    // ---- Celestial globe.
    A.ellipse(ctx, 220, 386, 20, 3.5, 0, 'rgba(12,8,34,0.3)');
    DT.fillRoundRect(ctx, 208, 382, 24, 5, 2, '#c7924b');
    DT.fillRoundRect(ctx, 216, 374, 8, 9, 2, '#b58040');
    // Meridian ring back.
    ctx.strokeStyle = '#d8a657';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.ellipse(220, 359, 23, 24, 0.22, Math.PI * 0.55, Math.PI * 1.75);
    ctx.stroke();
    // Sphere.
    ctx.save();
    ctx.beginPath();
    ctx.arc(220, 359, 21, 0, Math.PI * 2);
    const sg = A.radial(ctx, 213, 351, 2, 220, 360, 25, [[0, '#4f93b8'], [0.45, '#245f8c'], [1, '#10284f']]);
    ctx.fillStyle = sg;
    ctx.fill();
    ctx.clip();
    // Constellation dots on the globe.
    const gstars = [[210, 350], [217, 345], [226, 351], [222, 360], [212, 365], [229, 369], [216, 373], [232, 357]];
    ctx.strokeStyle = 'rgba(255,226,158,0.55)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(gstars[0][0], gstars[0][1]);
    ctx.lineTo(gstars[1][0], gstars[1][1]);
    ctx.lineTo(gstars[2][0], gstars[2][1]);
    ctx.moveTo(gstars[2][0], gstars[2][1]);
    ctx.lineTo(gstars[3][0], gstars[3][1]);
    ctx.lineTo(gstars[4][0], gstars[4][1]);
    ctx.moveTo(gstars[3][0], gstars[3][1]);
    ctx.lineTo(gstars[5][0], gstars[5][1]);
    ctx.stroke();
    for (const s of gstars) {
      A.glow(ctx, s[0], s[1], 4, '#ffe7a8', 0.45);
      A.circle(ctx, s[0], s[1], 1.3, '#fff3c8');
    }
    // Latitude rings.
    ctx.strokeStyle = 'rgba(170,226,255,0.24)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.ellipse(220, 359, 22, 7, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(220, 359, 10, 22, -0.25, 0, Math.PI * 2);
    ctx.stroke();
    A.ellipse(ctx, 211, 349, 8, 5, -0.6, 'rgba(200,240,255,0.22)');
    ctx.restore();
    A.circle(ctx, 220, 359, 21, null, 'rgba(9,20,48,0.8)', 1.5);
    // Meridian ring front.
    ctx.strokeStyle = '#ffd27a';
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.ellipse(220, 359, 23, 24, 0.22, -Math.PI * 0.25, Math.PI * 0.55);
    ctx.stroke();
    A.circle(ctx, 220, 332, 3, '#ffd27a', '#8a5c34', 1);

    // Warm glow spilling over the table when the lamp is lit.
    if (lit) {
      A.ellipse(ctx, 92, 382, 86, 18, 0, 'rgba(255,214,132,0.09)');
    }
  }

  function drawTelescope(ctx, alt) {
    // Tripod shadow.
    A.ellipse(ctx, 410, 469, 76, 9, 0, 'rgba(5,5,20,0.4)');

    // Back leg.
    ctx.save();
    ctx.strokeStyle = '#4d3045';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(412, 388);
    ctx.lineTo(438, 462);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(190,140,128,0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(409.5, 389);
    ctx.lineTo(435, 462);
    ctx.stroke();
    ctx.restore();

    // Left and right wooden legs.
    const legs = [
      { x0: 400, y0: 388, x1: 344, y1: 474, w: 10, flip: 1 },
      { x0: 416, y0: 388, x1: 466, y1: 472, w: 10, flip: -1 },
    ];
    for (const leg of legs) {
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = '#3c2238';
      ctx.lineWidth = leg.w + 2.5;
      ctx.beginPath();
      ctx.moveTo(leg.x0, leg.y0);
      ctx.lineTo(leg.x1, leg.y1);
      ctx.stroke();
      ctx.strokeStyle = '#7c4a4c';
      ctx.lineWidth = leg.w - 1;
      ctx.beginPath();
      ctx.moveTo(leg.x0, leg.y0);
      ctx.lineTo(leg.x1, leg.y1);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(255,206,150,0.35)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(leg.x0 + leg.flip * 2.4, leg.y0 + 2);
      ctx.lineTo(leg.x1 + leg.flip * 2.4, leg.y1 - 2);
      ctx.stroke();
      // Brass foot.
      A.circle(ctx, leg.x1, leg.y1, 5.5, A.radial(ctx, leg.x1 - 2, leg.y1 - 2, 1, leg.x1, leg.y1, 6, [[0, '#ffe7a4'], [0.6, '#d59b4c'], [1, '#8e5c2f']]), '#6d452d', 1.2);
      // Brass band mid-leg.
      ctx.restore();
    }
    // Spreader braces.
    A.line(ctx, 374, 430, 443, 431, '#c08c4d', 3.2);
    A.circle(ctx, 408, 431, 4.4, A.radial(ctx, 406, 429, 1, 408, 431, 5, [[0, '#ffe8a8'], [0.7, '#d39a4c'], [1, '#94602f']]), '#6b452e', 1.1);

    // Tripod hub.
    const hubG = A.radial(ctx, 403, 379, 2, 408, 385, 13, [[0, '#fff0b6'], [0.45, '#f2bd62'], [0.82, '#b77a3a'], [1, '#7e522e']]);
    A.circle(ctx, 408, 384, 11.5, hubG, '#63412e', 1.8);
    A.circle(ctx, 408, 384, 4.2, '#7e532f', '#5a3a2b', 1);
    // Mount bracket between hub and tube.
    A.poly(ctx, [[400, 376], [408, 366], [418, 372], [416, 384], [404, 390]], '#b57d3e', '#5d3d2d', 1.6);
    A.circle(ctx, 409, 374, 3.2, '#ffe28f', '#6e492e', 1);

    // Telescope tube, drawn in its own rotated frame.
    ctx.save();
    ctx.translate(410, 373);
    ctx.rotate(-0.507);
    // Main tube.
    const tube = A.linear(ctx, 0, -14, 0, 14, [
      [0, '#7d542d'],
      [0.22, '#dca64e'],
      [0.45, '#ffe9a8'],
      [0.68, '#eab75d'],
      [1, '#7e532c'],
    ]);
    DT.fillRoundRect(ctx, -90, -13.5, 178, 27, 6, tube);
    DT.strokeRoundRect(ctx, -90, -13.5, 178, 27, 6, '#5c3b2d', 1.8);
    // Long specular highlight.
    A.line(ctx, -66, -8, 70, -8, 'rgba(255,250,226,0.55)', 2.4);
    A.line(ctx, -60, 9.5, 62, 9.5, 'rgba(84,50,34,0.3)', 2);

    // Brass bands.
    const band = function (bx, w, halfH) {
      const bg = A.linear(ctx, 0, -halfH, 0, halfH, [[0, '#83552d'], [0.25, '#e0aa52'], [0.5, '#fff0b4'], [0.75, '#d39a48'], [1, '#7a4e2c']]);
      DT.fillRoundRect(ctx, bx - w / 2, -halfH, w, halfH * 2, 3, bg);
      DT.strokeRoundRect(ctx, bx - w / 2, -halfH, w, halfH * 2, 3, '#5d3c2d', 1.4);
      A.circle(ctx, bx, -halfH + 4, 1.2, 'rgba(90,58,34,0.7)');
      A.circle(ctx, bx, halfH - 4, 1.2, 'rgba(90,58,34,0.7)');
    };
    band(-76, 11, 15.5);
    band(-22, 8, 15.6);
    band(42, 9, 15.8);
    band(72, 10, 16.5);

    // Eyepiece (left end).
    DT.fillRoundRect(ctx, -108, -9, 20, 18, 4, A.linear(ctx, 0, -9, 0, 9, [[0, '#2e2b4b'], [0.45, '#625d86'], [1, '#23203e']]));
    DT.strokeRoundRect(ctx, -108, -9, 20, 18, 4, '#16152f', 1.5);
    A.ellipse(ctx, -108, 0, 3.2, 9, 0, '#454267', '#16152f', 1.4);
    A.ellipse(ctx, -108.6, 0, 1.5, 5.5, 0, '#101226');
    A.line(ctx, -103, -6, -103, 6, 'rgba(200,200,240,0.3)', 1.5);

    // Objective hood (right end).
    const hood = A.linear(ctx, 0, -19, 0, 19, [[0, '#7c522b'], [0.25, '#dba34c'], [0.5, '#ffe9a4'], [0.75, '#d59a47'], [1, '#7a4e2b']]);
    ctx.beginPath();
    ctx.moveTo(86, -15);
    ctx.lineTo(104, -19);
    ctx.lineTo(104, 19);
    ctx.lineTo(86, 15);
    ctx.closePath();
    ctx.fillStyle = hood;
    ctx.fill();
    ctx.strokeStyle = '#5b3a2b';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    A.ellipse(ctx, 104, 0, 5, 19, 0, '#3d5d8e', '#5b3a2b', 1.8);
    A.ellipse(ctx, 104.5, 0, 3.2, 14, 0, A.linear(ctx, 0, -14, 0, 14, [[0, '#bfe8ff'], [0.45, '#5fa1cf'], [1, '#2f4c84']]));
    A.ellipse(ctx, 103.2, -6, 1.1, 5, 0.15, 'rgba(255,255,255,0.75)');
    // Decorative gold line on hood.
    ctx.strokeStyle = '#fff1bd';
    ctx.lineWidth = 1.6;
    A.line(ctx, 90, -13.5, 101, -16.5, 'rgba(255,244,204,0.7)', 1.6);

    // Finder scope above the main tube.
    A.line(ctx, -2, -13, -2, -23, '#8c5d33', 3.4);
    A.line(ctx, 44, -13, 44, -23, '#8c5d33', 3.4);
    const finder = A.linear(ctx, 0, -29, 0, -19, [[0, '#7d532d'], [0.35, '#e2ac55'], [0.55, '#fff0b5'], [0.8, '#d09645'], [1, '#774c2b']]);
    DT.fillRoundRect(ctx, -16, -28, 74, 9, 4, finder);
    DT.strokeRoundRect(ctx, -16, -28, 74, 9, 4, '#57382b', 1.4);
    DT.fillRoundRect(ctx, -22, -30, 9, 13, 3, '#b9823f');
    DT.strokeRoundRect(ctx, -22, -30, 9, 13, 3, '#57382b', 1.2);
    DT.fillRoundRect(ctx, 55, -31, 9, 15, 3, '#c68f47');
    DT.strokeRoundRect(ctx, 55, -31, 9, 15, 3, '#57382b', 1.2);
    A.line(ctx, -8, -25.5, 50, -25.5, 'rgba(255,248,222,0.55)', 1.6);
    A.ellipse(ctx, 64, -23.5, 2.4, 6, 0, '#43618e', '#57382b', 1.2);
    // Focus knob.
    A.circle(ctx, 12, -18, 3, '#ffd27a', '#6c482c', 1.1);
    ctx.restore();

    // Hanging star charm from the mount (difference: present on the left, absent on the right).
    if (!alt.has('tripod-charm')) {
      A.line(ctx, 424, 391, 424, 404, '#d7ae69', 1.6);
      A.glow(ctx, 424, 412, 16, '#ffd47a', 0.4);
      A.star(ctx, 424, 412, 8.8, 3.9, 5, 0.15, '#ffd776', '#8b5a2f', 1.6);
      A.circle(ctx, 422.5, 410, 1.6, 'rgba(255,250,220,0.85)');
    }
  }

  function drawPottedPlant(ctx, alt) {
    // Shadow.
    A.ellipse(ctx, 606, 473, 28, 6, 0, 'rgba(5,5,22,0.42)');
    // Leaves and stems behind the pot rim.
    const stems = [
      [604, 432, 582, 380, -0.1],
      [606, 432, 600, 360, 0],
      [608, 432, 624, 372, 0.15],
      [610, 432, 634, 396, 0.3],
      [602, 432, 572, 406, -0.4],
    ];
    for (let i = 0; i < stems.length; i++) {
      const s = stems[i];
      A.cubic(ctx, s[0], s[1], s[0] + (s[2] - s[0]) * 0.3, s[1] - 20, s[2] - (s[2] - s[0]) * 0.2, s[3] + 14, s[2], s[3], i % 2 === 0 ? '#2e7668' : '#3b8b7b', 3);
    }
    const leaves = [
      [598, 386, 40, 12, -2.25, '#2f7d70', '#96e4cf'],
      [600, 366, 42, 13, -1.62, '#3f9585', '#b0f0dd'],
      [620, 378, 40, 12, -0.95, '#347f73', '#96e4cf'],
      [632, 398, 34, 11, -0.45, '#4aa390', '#b0f0dd'],
      [578, 408, 36, 11, 2.85, '#286b62', '#86d6c2'],
      [604, 404, 34, 11, 0.55, '#3c9082', '#a8ecd9'],
      [588, 420, 30, 10, 2.35, '#338074', '#96e4cf'],
      [616, 414, 30, 10, 0.2, '#46a08e', '#b0f0dd'],
    ];
    for (const l of leaves) {
      A.leaf(ctx, l[0], l[1], l[2], l[3], l[4], l[5], l[6]);
    }
    // Pot (difference: deep teal on the left, warm coral on the right).
    const changed = alt.has('plant-pot');
    const g = changed
      ? A.linear(ctx, 580, 0, 636, 0, [[0, '#8a3c3a'], [0.35, '#f08a68'], [0.68, '#d7644d'], [1, '#873839']])
      : A.linear(ctx, 580, 0, 636, 0, [[0, '#154b5e'], [0.35, '#66c5b8'], [0.68, '#2c918e'], [1, '#143f58']]);
    A.poly(ctx, [[582, 436], [628, 436], [621, 471], [591, 471]], g);
    const rim = changed
      ? A.linear(ctx, 0, 426, 0, 439, [[0, '#ffb090'], [0.5, '#e97b5c'], [1, '#a84a3e']])
      : A.linear(ctx, 0, 426, 0, 439, [[0, '#8fe0d2'], [0.5, '#3ba6a0'], [1, '#1c6274']]);
    DT.fillRoundRect(ctx, 579, 427, 52, 12, 5, rim);
    DT.strokeRoundRect(ctx, 582, 436, 46, 35, 3, 'rgba(10,14,38,0.35)', 1.3);
    A.line(ctx, 588, 443, 588, 466, 'rgba(255,255,255,0.22)', 2);
    // Little gold star emblem.
    A.star(ctx, 606, 453, 6.5, 2.8, 5, 0, changed ? '#ffe0a0' : '#ffd780', 'rgba(70,40,40,0.45)', 1);
  }

  function drawAirMotes(ctx) {
    const rng = DT.mulberry32(449);
    for (let i = 0; i < 18; i++) {
      const x = 30 + rng() * 590;
      const y = 120 + rng() * 280;
      const r = 0.9 + rng() * 1.8;
      ctx.globalAlpha = 0.16 + rng() * 0.3;
      A.circle(ctx, x, y, r, rng() > 0.4 ? '#ffe2a8' : '#b8dcff');
    }
    ctx.globalAlpha = 1;
    A.star4(ctx, 262, 216, 4.2, '#ffe9c2', 0.6);
    A.star4(ctx, 360, 296, 3.4, '#cfe2ff', 0.65);
    A.star4(ctx, 548, 172, 3.8, '#ffd9ee', 0.55);
  }

  function drawVignette(ctx) {
    const g = ctx.createRadialGradient(320, 238, 170, 320, 250, 430);
    g.addColorStop(0, 'rgba(6,5,26,0)');
    g.addColorStop(0.72, 'rgba(6,5,26,0.12)');
    g.addColorStop(1, 'rgba(4,4,22,0.42)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 640, 480);
    const b = ctx.createLinearGradient(0, 438, 0, 480);
    b.addColorStop(0, 'rgba(4,4,20,0)');
    b.addColorStop(1, 'rgba(4,4,20,0.28)');
    ctx.fillStyle = b;
    ctx.fillRect(0, 438, 640, 42);
  }

  function draw(ctx, alt) {
    ctx.save();
    drawSky(ctx, alt);
    drawDistantMountains(ctx);
    drawDome(ctx, alt);
    drawFloor(ctx);
    drawBalustrade(ctx);
    drawOwl(ctx, alt);
    drawTable(ctx, alt);
    drawTelescope(ctx, alt);
    drawPottedPlant(ctx, alt);
    drawAirMotes(ctx);
    drawVignette(ctx);
    ctx.restore();
  }

  DT.registerScene({
    id: 'observatory',
    title: 'Starlight Observatory',
    difficulty: 'Expert',
    pips: 4,
    blurb: 'Brass, starlight and a sleeping owl on the edge of the galaxy.',
    time: 74,
    accent: '#c7b3ff',
    differences: [
      { id: 'shooting-star', label: 'Shooting star', x: 108, y: 68, r: 36 },
      { id: 'constellation-star', label: 'Constellation star', x: 258, y: 129, r: 36 },
      { id: 'planet-ring', label: 'Planet ring', x: 514, y: 84, r: 40 },
      { id: 'dome-window', label: 'Dome window', x: 106, y: 304, r: 34 },
      { id: 'lamp-flame', label: 'Lamp flame', x: 58, y: 356, r: 34 },
      { id: 'owl-eyes', label: "Owl's eyes", x: 304, y: 315, r: 36 },
      { id: 'tripod-charm', label: 'Star charm', x: 424, y: 404, r: 34 },
      { id: 'plant-pot', label: 'Plant pot', x: 602, y: 442, r: 36 },
    ],
    draw: draw,
  });
})();
