// Scene 6 - Clockwork Express. A brass-and-teal steam locomotive waiting under the
// arched glass roof of a sunset station, with ten Grandmaster-level differences.
(function () {
  'use strict';

  const DT = window.DT;
  const A = DT.Art;

  // ---- station architecture ---------------------------------------------------

  function drawStationArchitecture(ctx) {
    ctx.fillStyle = '#102838';
    ctx.fillRect(0, 0, 640, 480);

    // Arched glass wall.
    const arch = function () {
      ctx.beginPath();
      ctx.moveTo(16, 372);
      ctx.lineTo(16, 206);
      ctx.bezierCurveTo(16, 72, 150, 14, 320, 14);
      ctx.bezierCurveTo(490, 14, 624, 72, 624, 206);
      ctx.lineTo(624, 372);
      ctx.closePath();
    };
    ctx.save();
    arch();
    ctx.clip();
    const sky = A.linear(ctx, 0, 10, 0, 372, [
      [0, '#214a6b'],
      [0.28, '#4a7d96'],
      [0.52, '#b59a9d'],
      [0.72, '#efb58b'],
      [0.88, '#ffdc9f'],
      [1, '#ffcd8a'],
    ]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 640, 380);

    // Low golden sun and warm glow.
    A.glow(ctx, 584, 296, 138, '#ffe2a6', 0.58);
    A.glow(ctx, 584, 296, 62, '#fff2c6', 0.75);
    A.circle(ctx, 584, 296, 24, '#fff2c2');

    // Sunset clouds.
    A.cloud(ctx, 148, 138, 0.86, '#ffe5cf', 0.48);
    A.cloud(ctx, 340, 116, 0.62, '#ffe9d6', 0.36);
    A.cloud(ctx, 510, 192, 0.78, '#ffdcc4', 0.46);
    A.cloud(ctx, 72, 236, 0.6, '#ffd8bd', 0.34);
    A.cloud(ctx, 410, 252, 0.7, '#ffd5b6', 0.3);

    // Faraway rooftop skyline along the horizon.
    const farRoofs = '#755274';
    const nearRoofs = '#573c62';
    A.poly(ctx, [[0, 366], [0, 322], [22, 322], [22, 306], [48, 306], [48, 326], [64, 326], [64, 300], [86, 286], [108, 300], [108, 330], [132, 330], [132, 312], [160, 312], [160, 334], [180, 334], [180, 302], [200, 302], [200, 324], [228, 324], [228, 310], [254, 310], [254, 334], [286, 334], [286, 300], [310, 286], [334, 300], [334, 334], [372, 334], [372, 314], [398, 314], [398, 294], [420, 278], [442, 294], [442, 326], [470, 326], [470, 308], [498, 308], [498, 322], [520, 322], [520, 306], [548, 306], [548, 328], [574, 328], [574, 298], [588, 274], [602, 298], [602, 328], [624, 328], [624, 366]], farRoofs);
    A.poly(ctx, [[0, 370], [0, 344], [36, 344], [36, 338], [62, 338], [62, 350], [104, 350], [104, 336], [136, 336], [136, 352], [188, 352], [188, 340], [226, 340], [226, 354], [280, 354], [280, 342], [318, 342], [318, 354], [362, 354], [362, 338], [404, 338], [404, 352], [456, 352], [456, 342], [500, 342], [500, 354], [548, 354], [548, 340], [590, 340], [590, 354], [640, 354], [640, 370]], nearRoofs);
    // Tiny warm windows.
    const rng = DT.mulberry32(601);
    for (let i = 0; i < 28; i++) {
      const x = 8 + rng() * 616;
      const y = 340 + rng() * 18;
      ctx.globalAlpha = 0.35 + rng() * 0.5;
      ctx.fillStyle = rng() > 0.3 ? '#ffe1a0' : '#ffb68c';
      ctx.fillRect(Math.round(x), Math.round(y), 2.6, 3.4);
    }
    ctx.globalAlpha = 1;

    // Glazing bars.
    ctx.strokeStyle = '#1b3a4d';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    for (const x of [128, 224, 320, 416, 512]) {
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, 372);
      ctx.stroke();
    }
    ctx.lineWidth = 5;
    for (const y of [140, 238, 334]) {
      ctx.beginPath();
      ctx.moveTo(10, y);
      ctx.lineTo(630, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(140,194,214,0.26)';
    ctx.lineWidth = 1.5;
    for (const x of [128, 224, 320, 416, 512]) {
      ctx.beginPath();
      ctx.moveTo(x - 2, 16);
      ctx.lineTo(x - 2, 370);
      ctx.stroke();
    }
    // Curved roof ribs.
    ctx.strokeStyle = 'rgba(21,48,66,0.9)';
    ctx.lineWidth = 5;
    for (const rx of [86, 170, 258]) {
      ctx.beginPath();
      ctx.moveTo(320, 14);
      ctx.quadraticCurveTo(320 - rx * 0.55, 72, 320 - rx, 238);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(320, 14);
      ctx.quadraticCurveTo(320 + rx * 0.55, 72, 320 + rx, 238);
      ctx.stroke();
    }
    // Glass sheen.
    A.poly(ctx, [[58, 150], [92, 118], [92, 328], [58, 350]], 'rgba(255,255,255,0.055)');
    A.poly(ctx, [[442, 58], [468, 48], [468, 206], [442, 216]], 'rgba(255,255,255,0.05)');
    A.poly(ctx, [[252, 34], [276, 26], [276, 172], [252, 184]], 'rgba(255,255,255,0.045)');
    ctx.restore();

    // Arch frame.
    ctx.save();
    arch();
    ctx.strokeStyle = '#0f2637';
    ctx.lineWidth = 13;
    ctx.stroke();
    arch();
    ctx.strokeStyle = '#2e5569';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.restore();

    // Top border beam.
    const topBeam = A.linear(ctx, 0, 0, 0, 16, [[0, '#1c394c'], [1, '#0d2131']]);
    DT.fillRoundRect(ctx, -4, -4, 648, 20, 4, topBeam);
    A.line(ctx, 4, 4, 636, 4, 'rgba(133,182,200,0.28)', 1.6);

    // Riveted iron cross-beam behind the clock and mechanism housing.
    const beam = A.linear(ctx, 0, 170, 0, 183, [[0, '#254a5e'], [0.45, '#18374a'], [1, '#0d2233']]);
    DT.fillRoundRect(ctx, -4, 170, 648, 13, 3, beam);
    A.line(ctx, 0, 172, 640, 172, 'rgba(141,196,214,0.32)', 1.5);
    for (let x = 18; x < 640; x += 30) {
      A.circle(ctx, x, 177, 1.8, 'rgba(214,232,234,0.4)');
      A.circle(ctx, x, 177.7, 0.9, 'rgba(8,20,32,0.4)');
    }
  }

  function drawRailwayTracks(ctx) {
    // Ballast bed.
    ctx.fillStyle = '#2c2a3f';
    ctx.fillRect(0, 426, 640, 22);
    const rng = DT.mulberry32(613);
    for (let i = 0; i < 70; i++) {
      const x = rng() * 640;
      const y = 430 + rng() * 14;
      A.circle(ctx, x, y, 0.8 + rng() * 1.4, rng() > 0.5 ? 'rgba(154,144,170,0.4)' : 'rgba(20,18,36,0.5)');
    }
    // Sleepers.
    for (let x = 6; x < 650; x += 30) {
      const g = A.linear(ctx, x - 5, 0, x + 5, 0, [[0, '#4a2f36'], [0.5, '#704b48'], [1, '#3c2630']]);
      DT.fillRoundRect(ctx, x - 5, 428, 10, 17, 2, g);
      A.line(ctx, x - 4, 428.5, x + 4, 428.5, 'rgba(255,210,160,0.25)', 1.2);
    }
    // Steel rail.
    const rail = A.linear(ctx, 0, 422, 0, 431, [
      [0, '#f0f1f4'],
      [0.3, '#b8bdca'],
      [0.65, '#72798f'],
      [1, '#3e445b'],
    ]);
    DT.fillRoundRect(ctx, -4, 422.5, 648, 8.5, 3, rail);
    A.line(ctx, 0, 424, 640, 424, 'rgba(255,255,255,0.65)', 1.5);
    A.line(ctx, 0, 430, 640, 430, 'rgba(14,18,34,0.55)', 1.6);
  }

  function drawPlatformFloor(ctx) {
    const floor = A.linear(ctx, 0, 446, 0, 480, [
      [0, '#8a594c'],
      [0.4, '#744757'],
      [1, '#483044'],
    ]);
    ctx.fillStyle = floor;
    ctx.fillRect(0, 446, 640, 34);
    // Planks and joints.
    ctx.save();
    for (const y of [457, 468, 477]) {
      A.line(ctx, 0, y, 640, y, 'rgba(28,16,34,0.3)', 1.4);
    }
    for (const x of [44, 142, 248, 358, 468, 586]) {
      A.line(ctx, x, 448, x - 6, 480, 'rgba(28,16,34,0.26)', 1.2);
    }
    A.line(ctx, 0, 450, 640, 450, 'rgba(255,214,168,0.16)', 1.2);
    ctx.restore();
    // Brass-edged platform lip.
    const lip = A.linear(ctx, 0, 441, 0, 448, [
      [0, '#fff0bf'],
      [0.35, '#f3c875'],
      [0.75, '#b98243'],
      [1, '#7e5435'],
    ]);
    DT.fillRoundRect(ctx, -4, 441, 648, 7, 2, lip);
    A.line(ctx, 0, 442, 640, 442, 'rgba(255,255,255,0.6)', 1.2);
    A.line(ctx, 0, 448, 640, 448, 'rgba(34,20,34,0.62)', 2);
    // Short shadow cast by the train and platform furniture.
    ctx.fillStyle = A.linear(ctx, 0, 448, 0, 462, [[0, 'rgba(18,12,32,0.4)'], [1, 'rgba(18,12,32,0)']]);
    ctx.fillRect(36, 448, 590, 14);
  }

  // ---- gears and the station clock -------------------------------------------

  function drawGear(ctx, cx, cy, radius, teeth, rot, palette) {
    const pts = [];
    const innerR = radius * 0.8;
    for (let i = 0; i < teeth; i++) {
      const a = rot + (i / teeth) * Math.PI * 2;
      const step = (Math.PI * 2) / teeth;
      const angles = [a, a + step * 0.17, a + step * 0.34, a + step * 0.5, a + step * 0.67, a + step * 0.84];
      const radii = [innerR, radius, radius, innerR, innerR, innerR];
      for (let k = 0; k < angles.length; k++) {
        pts.push([cx + Math.cos(angles[k]) * radii[k], cy + Math.sin(angles[k]) * radii[k]]);
      }
    }
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;
    A.poly(ctx, pts, palette.main, palette.dark, 1.6);
    ctx.restore();
    // Lit bevel and inner cut-outs.
    A.circle(ctx, cx, cy, radius * 0.66, palette.inner || 'rgba(18,38,54,0.55)', palette.dark, 1.4);
    A.circle(ctx, cx, cy, radius * 0.55, null, palette.light, 1.2);
    A.circle(ctx, cx, cy, radius * 0.24, palette.light, palette.dark, 1.3);
    A.circle(ctx, cx, cy, radius * 0.09, palette.dark);
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1.3;
    for (let i = 0; i < 4; i++) {
      const a = rot + (i / 4) * Math.PI * 2 + 0.3;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * radius * 0.3, cy + Math.sin(a) * radius * 0.3);
      ctx.lineTo(cx + Math.cos(a) * radius * 0.58, cy + Math.sin(a) * radius * 0.58);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawGearMechanism(ctx, alt) {
    // Top-left mechanism housing.
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 4;
    DT.fillRoundRect(ctx, 20, 78, 124, 94, 14, A.linear(ctx, 20, 78, 144, 172, [[0, '#25475a'], [0.5, '#183547'], [1, '#0f2636']]));
    ctx.restore();
    DT.strokeRoundRect(ctx, 20.5, 78.5, 123, 93, 13.5, '#426a7c', 1.6);
    DT.strokeRoundRect(ctx, 26, 84, 112, 82, 10, 'rgba(255,214,140,0.22)', 1.2);
    // Corner rivets.
    for (const p of [[30, 88], [134, 88], [30, 162], [134, 162]]) {
      A.circle(ctx, p[0], p[1], 2.1, '#8fa6b0', '#0b1c2a', 0.9);
    }
    drawGear(ctx, 94, 127, 29, 12, 0.18, { main: '#e0a650', light: '#ffe8ad', dark: '#7a512e', inner: 'rgba(19,38,52,0.6)' });
    drawGear(ctx, 50, 104, 16, 9, 0.45, { main: '#d8865a', light: '#ffd0a4', dark: '#7a4432', inner: 'rgba(19,38,52,0.6)' });
    if (!alt.has('gear-missing')) {
      drawGear(ctx, 60, 148, 12.5, 8, 0.2, { main: '#f0c36c', light: '#fff5cc', dark: '#83572f', inner: 'rgba(19,38,52,0.62)' });
    } else {
      A.circle(ctx, 60, 148, 6.2, '#132c3d', '#6c8794', 1.3);
      A.circle(ctx, 60, 148, 2.3, '#0c1d2b');
    }
    // Bracket to the roof.
    A.line(ctx, 104, 78, 104, 58, '#1a3547', 7);
    A.line(ctx, 52, 78, 52, 62, '#1a3547', 6);
    A.circle(ctx, 104, 56, 4.4, '#c8934a', '#5e3e2c', 1.2);

    // Decorative secondary gear pair top-right.
    DT.fillRoundRect(ctx, 494, 86, 70, 54, 10, 'rgba(20,44,58,0.88)');
    DT.strokeRoundRect(ctx, 494.5, 86.5, 69, 53, 9.5, 'rgba(120,164,180,0.45)', 1.3);
    drawGear(ctx, 518, 108, 17.5, 10, 0.35, { main: '#d99b4e', light: '#ffdf9e', dark: '#754c2d', inner: 'rgba(18,36,50,0.6)' });
    drawGear(ctx, 546, 124, 11.5, 8, 0.1, { main: '#d8835c', light: '#ffcda4', dark: '#754232', inner: 'rgba(18,36,50,0.6)' });
  }

  function drawStationClock(ctx, alt) {
    const cx = 320;
    const cy = 78;
    // Hanger bracket.
    A.line(ctx, cx, 14, cx, cy - 40, '#173447', 7);
    A.cubic(ctx, cx - 34, 40, cx - 22, 30, cx - 12, 30, cx - 6, 38, '#173447', 4.5);
    A.cubic(ctx, cx + 34, 40, cx + 22, 30, cx + 12, 30, cx + 6, 38, '#173447', 4.5);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    A.circle(ctx, cx, cy, 42, A.radial(ctx, cx - 12, cy - 14, 4, cx, cy, 44, [[0, '#fff0b8'], [0.45, '#f2c364'], [0.82, '#c28a3f'], [1, '#7f532d']]), '#5c3c29', 2.4);
    ctx.restore();
    A.circle(ctx, cx, cy, 35, A.radial(ctx, cx - 8, cy - 10, 3, cx, cy, 36, [[0, '#fffdf2'], [0.6, '#f7ebcd'], [1, '#e4cda0']]), '#7c5a3a', 2);
    A.circle(ctx, cx, cy, 31.5, null, 'rgba(255,255,255,0.55)', 1.2);
    // Studs around the brass rim.
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + 0.26;
      A.circle(ctx, cx + Math.cos(a) * 38.5, cy + Math.sin(a) * 38.5, 1.7, '#fff0bd', '#8f6234', 0.7);
    }
    // Minute ticks.
    ctx.save();
    ctx.strokeStyle = '#4b3a36';
    ctx.lineCap = 'round';
    for (let i = 0; i < 60; i++) {
      const a = (i / 60) * Math.PI * 2;
      const major = i % 5 === 0;
      const r0 = major ? 25 : 27.5;
      const r1 = 30;
      ctx.lineWidth = major ? 2.4 : 1;
      ctx.strokeStyle = major ? '#3d2e2c' : 'rgba(61,46,44,0.5)';
      ctx.beginPath();
      ctx.moveTo(cx + Math.sin(a) * r0, cy - Math.cos(a) * r0);
      ctx.lineTo(cx + Math.sin(a) * r1, cy - Math.cos(a) * r1);
      ctx.stroke();
    }
    ctx.restore();
    // Quarter numerals.
    DT.drawText(ctx, '12', cx, cy - 16.5, { size: 8.5, weight: 700, family: DT.FONT_DISPLAY, fill: '#3f302d', align: 'center' });
    DT.drawText(ctx, '3', cx + 17.5, cy + 3, { size: 8.5, weight: 700, family: DT.FONT_DISPLAY, fill: '#3f302d', align: 'center' });
    DT.drawText(ctx, '6', cx, cy + 21.5, { size: 8.5, weight: 700, family: DT.FONT_DISPLAY, fill: '#3f302d', align: 'center' });
    DT.drawText(ctx, '9', cx - 17.5, cy + 3, { size: 8.5, weight: 700, family: DT.FONT_DISPLAY, fill: '#3f302d', align: 'center' });

    // Hands: 10:10 on the left, 10:15 on the right (difference: minute hand at 2 vs 3).
    const hourAngle = alt.has('clock-hands') ? ((10 + 15 / 60) / 12) * Math.PI * 2 : ((10 + 10 / 60) / 12) * Math.PI * 2;
    const minuteAngle = alt.has('clock-hands') ? (15 / 60) * Math.PI * 2 : (10 / 60) * Math.PI * 2;
    ctx.save();
    ctx.lineCap = 'round';
    // Hour hand.
    A.line(ctx, cx - Math.sin(hourAngle) * 4, cy + Math.cos(hourAngle) * 4, cx + Math.sin(hourAngle) * 15.5, cy - Math.cos(hourAngle) * 15.5, '#26323b', 4.4);
    // Minute hand.
    A.line(ctx, cx - Math.sin(minuteAngle) * 5, cy + Math.cos(minuteAngle) * 5, cx + Math.sin(minuteAngle) * 23.5, cy - Math.cos(minuteAngle) * 23.5, '#26323b', 3);
    A.circle(ctx, cx, cy, 4.8, '#f0bd5e', '#5c3c2a', 1.6);
    A.circle(ctx, cx - 1.3, cy - 1.4, 1.4, '#fff1c4');
    ctx.restore();
  }

  // ---- the locomotive ---------------------------------------------------------

  function drawSpokedWheel(ctx, cx, cy, r, spokes, crankAngle) {
    A.circle(ctx, cx, cy, r, A.radial(ctx, cx - r * 0.3, cy - r * 0.3, 2, cx, cy, r + 1, [[0, '#40526a'], [0.65, '#223448'], [1, '#0d1a29']]), '#07121f', 2.2);
    A.circle(ctx, cx, cy, r - 4.2, A.linear(ctx, cx - r, cy - r, cx + r, cy + r, [[0, '#ffe29a'], [0.45, '#d7964d'], [1, '#8f5a34']]), '#5a3827', 1.6);
    A.circle(ctx, cx, cy, r - 8.6, '#1a394d', '#0d2434', 1.5);
    // Spokes.
    ctx.save();
    ctx.translate(cx, cy);
    const rot = 0.24;
    ctx.rotate(rot);
    const spokeW = Math.max(2.2, r * 0.085);
    for (let i = 0; i < spokes; i++) {
      ctx.rotate((Math.PI * 2) / spokes);
      A.line(ctx, 4.5, 0, r - 10, 0, '#3a2628', spokeW + 2.2);
      A.line(ctx, 4.5, 0, r - 10, 0, '#e4ac5c', spokeW);
      A.line(ctx, 5, -spokeW * 0.25, r - 11, -spokeW * 0.25, 'rgba(255,238,188,0.6)', spokeW * 0.3);
    }
    ctx.restore();
    // Hub.
    A.circle(ctx, cx, cy, r * 0.24, A.radial(ctx, cx - 2, cy - 2, 1, cx, cy, r * 0.26, [[0, '#ffe6a2'], [0.65, '#cf5a50'], [1, '#7f2f3e']]), '#43232c', 1.6);
    A.circle(ctx, cx, cy, 2.2, '#38232b');
    let pin = null;
    if (crankAngle !== null && crankAngle !== undefined) {
      const px = cx + Math.cos(crankAngle) * r * 0.44;
      const py = cy + Math.sin(crankAngle) * r * 0.44;
      pin = [px, py];
    }
    return pin;
  }

  function drawCowcatcher(ctx) {
    const g = A.linear(ctx, 380, 374, 422, 426, [[0, '#2a5266'], [0.5, '#19394c'], [1, '#0c2231']]);
    A.poly(ctx, [[388, 374], [422, 426], [404, 426], [378, 390]], g, '#091b2a', 1.8);
    // Grille bars.
    for (let i = 0; i < 4; i++) {
      const x = 392 + i * 6.5;
      A.line(ctx, x, 380 + i * 1.5, x + 13, 423, 'rgba(214,172,98,0.55)', 1.8);
    }
    A.line(ctx, 386, 398, 412, 396, 'rgba(214,172,98,0.45)', 1.6);
  }

  function drawCab(ctx, alt) {
    // Roof.
    const roof = A.linear(ctx, 0, 228, 0, 250, [[0, '#347388'], [0.45, '#22546a'], [1, '#122f43']]);
    DT.fillRoundRect(ctx, 30, 228, 126, 20, 9, roof);
    DT.strokeRoundRect(ctx, 30.5, 228.5, 125, 19, 8.5, '#0d2433', 1.8);
    A.line(ctx, 38, 231, 148, 231, 'rgba(158,222,232,0.42)', 1.8);
    DT.fillRoundRect(ctx, 36, 245, 116, 5, 2.5, A.linear(ctx, 0, 245, 0, 250, [[0, '#ffe29a'], [1, '#b57a3a']]));
    // Small brass roof vent.
    A.ellipse(ctx, 88, 228, 10, 4.5, 0, '#d6a04e', '#5e402d', 1.3);
    A.line(ctx, 88, 224, 88, 219, '#d6a04e', 2.4);
    A.circle(ctx, 88, 218, 2.2, '#ffe39a');

    // Body.
    const body = A.linear(ctx, 42, 246, 146, 386, [
      [0, '#ad5468'],
      [0.42, '#8e3d57'],
      [1, '#642b46'],
    ]);
    DT.fillRoundRect(ctx, 42, 246, 104, 138, 7, body);
    DT.strokeRoundRect(ctx, 42.5, 246.5, 103, 137, 6.5, '#431c32', 2);
    // Gold pinstripe frame.
    DT.strokeRoundRect(ctx, 49, 253, 90, 123, 5, 'rgba(255,213,134,0.48)', 1.6);
    // Soft highlight strip left.
    DT.fillRoundRect(ctx, 46, 252, 5, 124, 2.5, 'rgba(255,220,205,0.15)');
    // Filigree curls at lower corners.
    A.cubic(ctx, 54, 372, 62, 356, 76, 354, 84, 366, 'rgba(255,213,134,0.5)', 1.8);
    A.cubic(ctx, 132, 372, 124, 356, 110, 354, 102, 366, 'rgba(255,213,134,0.5)', 1.8);

    // Cab window with warm glow.
    DT.fillRoundRect(ctx, 60, 260, 50, 50, 9, A.linear(ctx, 60, 260, 110, 310, [[0, '#fff0b4'], [0.55, '#ffd27a'], [1, '#f1a654']]));
    ctx.save();
    DT.roundRectPath(ctx, 60, 260, 50, 50, 9);
    ctx.clip();
    A.poly(ctx, [[66, 300], [84, 266], [92, 266], [74, 302]], 'rgba(255,255,255,0.28)');
    A.circle(ctx, 103, 268, 12, 'rgba(255,246,206,0.55)');
    ctx.restore();
    DT.strokeRoundRect(ctx, 60, 260, 50, 50, 9, '#2a2038', 5);
    A.line(ctx, 85, 263, 85, 307, 'rgba(42,32,56,0.85)', 3);
    A.line(ctx, 62, 285, 108, 285, 'rgba(42,32,56,0.7)', 2.2);
    DT.strokeRoundRect(ctx, 63, 263, 44, 44, 6.5, 'rgba(255,240,196,0.35)', 1.3);

    // Number plate (difference: 9 on the left, 6 on the right).
    const plate = A.linear(ctx, 60, 320, 108, 348, [[0, '#ffeab4'], [0.45, '#f2c263'], [1, '#b77c37']]);
    DT.fillRoundRect(ctx, 60, 320, 48, 28, 6, plate);
    DT.strokeRoundRect(ctx, 60.5, 320.5, 47, 27, 5.5, '#523629', 2);
    DT.strokeRoundRect(ctx, 64, 324, 40, 20, 4, 'rgba(91,58,38,0.38)', 1.1);
    DT.drawText(ctx, alt.has('cab-number') ? '6' : '9', 84, 335.5, { size: 22, weight: 700, family: DT.FONT_DISPLAY, fill: '#3e2b2b', align: 'center', baseline: 'middle' });
    for (const b of [[64.5, 324.5], [103.5, 324.5], [64.5, 343.5], [103.5, 343.5]]) A.circle(ctx, b[0], b[1], 1.3, '#6d482e');

    // Handrail.
    A.line(ctx, 126, 274, 126, 366, '#f1c262', 3);
    A.line(ctx, 124.7, 274, 124.7, 366, 'rgba(255,244,204,0.55)', 1);
    for (const ry of [275, 320, 365]) A.circle(ctx, 126, ry, 2.4, '#7c5331');

    // Lower cab skirt.
    const skirt = A.linear(ctx, 0, 374, 0, 388, [[0, '#1f475a'], [1, '#112b3d']]);
    DT.fillRoundRect(ctx, 42, 374, 104, 13, 3, skirt);
    A.line(ctx, 46, 376, 142, 376, 'rgba(228,181,98,0.55)', 1.5);
  }

  function drawSteamLocomotive(ctx, alt) {
    // Undercarriage frame.
    DT.fillRoundRect(ctx, 122, 356, 262, 30, 8, A.linear(ctx, 0, 356, 0, 388, [[0, '#1c3d50'], [1, '#0c2232']]));
    drawCowcatcher(ctx);

    // Wheels.
    const crank = 0.62;
    drawSpokedWheel(ctx, 106, 403, 21, 8, null);
    const pinA = drawSpokedWheel(ctx, 160, 396, 29, 10, crank);
    const pinB = drawSpokedWheel(ctx, 228, 396, 29, 10, crank);
    const pinC = drawSpokedWheel(ctx, 296, 396, 29, 10, crank);
    drawSpokedWheel(ctx, 356, 406, 18, 8, null);
    // Connecting rod.
    A.line(ctx, pinA[0], pinA[1], pinC[0], pinC[1], '#4e3028', 8);
    A.line(ctx, pinA[0], pinA[1], pinC[0], pinC[1], '#e6b25c', 4.6);
    A.line(ctx, pinA[0], pinA[1] - 1.2, pinC[0], pinC[1] - 1.2, 'rgba(255,244,204,0.55)', 1.3);
    for (const p of [pinA, pinB, pinC]) {
      A.circle(ctx, p[0], p[1], 4.4, '#ffe39a', '#5c3a28', 1.6);
      A.circle(ctx, p[0] - 1.2, p[1] - 1.2, 1.3, '#fffbe6');
    }

    // Footplate / running board.
    DT.fillRoundRect(ctx, 132, 350, 258, 10, 4, A.linear(ctx, 0, 350, 0, 360, [[0, '#347489'], [0.45, '#1e4d62'], [1, '#102c3e']]));
    A.line(ctx, 138, 352, 384, 352, 'rgba(158,222,232,0.45)', 1.5);
    A.line(ctx, 136, 357.5, 388, 357.5, 'rgba(232,102,90,0.85)', 2.4);

    drawCab(ctx, alt);

    // Boiler.
    const boiler = A.linear(ctx, 0, 282, 0, 348, [
      [0, '#52afb0'],
      [0.22, '#328891'],
      [0.58, '#1e5d70'],
      [1, '#11384e'],
    ]);
    DT.fillRoundRect(ctx, 144, 282, 242, 65, 26, boiler);
    DT.strokeRoundRect(ctx, 144.5, 282.5, 241, 64, 25.5, '#0d283a', 2);
    // Long specular highlight and reflected sky line.
    DT.fillRoundRect(ctx, 160, 290, 200, 8, 4, 'rgba(196,244,238,0.27)');
    A.line(ctx, 168, 335, 356, 335, 'rgba(8,28,44,0.42)', 2.4);
    // Rivet rows.
    for (let x = 166; x <= 358; x += 18) {
      A.circle(ctx, x, 302, 1.3, 'rgba(255,238,188,0.55)');
      A.circle(ctx, x, 329, 1.3, 'rgba(8,30,46,0.45)');
    }
    // Brass boiler bands.
    for (const bx of [170, 203, 298, 350]) {
      const band = A.linear(ctx, bx - 4, 0, bx + 4, 0, [[0, '#8f5c2d'], [0.4, '#ffe5a0'], [0.7, '#d39a4a'], [1, '#7a4e2b']]);
      DT.fillRoundRect(ctx, bx - 4, 280.5, 8.5, 68.5, 3.5, band);
      DT.strokeRoundRect(ctx, bx - 4, 280.5, 8.5, 68.5, 3.5, '#5a3a29', 1.3);
      A.circle(ctx, bx + 0.2, 290, 1.3, '#6f4b2e');
      A.circle(ctx, bx + 0.2, 336, 1.3, '#6f4b2e');
    }

    // Smokebox front section.
    DT.fillRoundRect(ctx, 366, 284, 25, 62, 11, A.linear(ctx, 366, 284, 391, 346, [[0, '#2d5a71'], [0.55, '#173b50'], [1, '#0c2435']]));
    DT.strokeRoundRect(ctx, 366, 284, 25, 62, 11, '#0b2131', 1.8);
    A.ellipse(ctx, 378, 315, 4.5, 9, 0, 'rgba(220,192,130,0.35)');

    // Steam dome (difference: small on the left, larger on the right).
    const big = alt.has('steam-dome-size');
    const dcx = 254;
    const drx = big ? 21 : 15;
    const dtop = big ? 248 : 260;
    ctx.beginPath();
    ctx.moveTo(dcx - drx, 285);
    ctx.bezierCurveTo(dcx - drx, dtop + 8, dcx - drx * 0.55, dtop, dcx, dtop);
    ctx.bezierCurveTo(dcx + drx * 0.55, dtop, dcx + drx, dtop + 8, dcx + drx, 285);
    ctx.closePath();
    ctx.fillStyle = A.linear(ctx, dcx - drx, 0, dcx + drx, 0, [[0, '#99622f'], [0.3, '#f5cf7c'], [0.55, '#fff0bc'], [0.8, '#d9a04d'], [1, '#87562d']]);
    ctx.fill();
    ctx.strokeStyle = '#5b3b2b';
    ctx.lineWidth = 2;
    ctx.stroke();
    DT.fillRoundRect(ctx, dcx - drx - 3, 279.5, drx * 2 + 6, 8.5, 3.5, A.linear(ctx, 0, 279.5, 0, 288, [[0, '#ffe3a0'], [1, '#a9713a']]));
    DT.strokeRoundRect(ctx, dcx - drx - 3, 279.5, drx * 2 + 6, 8.5, 3.5, '#5a3a29', 1.3);
    // Dome highlight.
    A.cubic(ctx, dcx - drx * 0.55, 280, dcx - drx * 0.55, dtop + 12, dcx - drx * 0.2, dtop + 4, dcx, dtop + 3, 'rgba(255,255,235,0.55)', 2.2);
    A.circle(ctx, dcx - drx * 0.3, dtop + 12, 2.2, 'rgba(122,80,43,0.6)');

    // Whistle pipes.
    for (const wx of [283, 288]) {
      const wg = A.linear(ctx, wx - 2.5, 0, wx + 2.5, 0, [[0, '#8f5d2e'], [0.45, '#ffe5a0'], [1, '#825329']]);
      DT.fillRoundRect(ctx, wx - 2.5, 254, 5, 32, 2.5, wg);
      DT.strokeRoundRect(ctx, wx - 2.5, 254, 5, 32, 2.5, '#5b3a29', 1.1);
    }
    DT.fillRoundRect(ctx, 280, 250, 11, 5, 2.5, '#ffd67a');
    DT.strokeRoundRect(ctx, 280, 250, 11, 5, 2.5, '#5b3a29', 1);

    // Chimney.
    const chimney = A.linear(ctx, 298, 0, 336, 0, [[0, '#194357'], [0.35, '#2e6c82'], [0.62, '#215166'], [1, '#102d40']]);
    ctx.beginPath();
    ctx.moveTo(302, 286);
    ctx.lineTo(305, 260);
    ctx.quadraticCurveTo(306, 246, 296, 234);
    ctx.lineTo(294, 228);
    ctx.lineTo(338, 228);
    ctx.lineTo(336, 234);
    ctx.quadraticCurveTo(326, 246, 327, 260);
    ctx.lineTo(330, 286);
    ctx.closePath();
    ctx.fillStyle = chimney;
    ctx.fill();
    ctx.strokeStyle = '#0a2030';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    // Brass lip and band.
    A.ellipse(ctx, 316, 228, 23.5, 5.5, 0, A.linear(ctx, 0, 222, 0, 234, [[0, '#fff0bc'], [0.5, '#e4ac55'], [1, '#98602f']]), '#5a3a29', 1.6);
    A.ellipse(ctx, 316, 228, 16, 3.2, 0, '#0d2333');
    DT.fillRoundRect(ctx, 302, 250, 29, 6.5, 2.5, A.linear(ctx, 0, 250, 0, 257, [[0, '#ffe6a4'], [1, '#b57a3a']]));
    DT.fillRoundRect(ctx, 304, 274, 26, 5.5, 2.2, A.linear(ctx, 0, 274, 0, 280, [[0, '#ffe6a4'], [1, '#a56e36']]));
    A.line(ctx, 311, 238, 308, 280, 'rgba(168,226,234,0.25)', 2);

    // Buffer beam, buffers and hook (front, right).
    const beamRed = A.linear(ctx, 380, 350, 404, 378, [[0, '#f07a6c'], [0.5, '#cf524f'], [1, '#8f3446']]);
    DT.fillRoundRect(ctx, 380, 350, 23, 28, 5, beamRed);
    DT.strokeRoundRect(ctx, 380, 350, 23, 28, 5, '#582436', 1.8);
    for (const b of [[386, 356], [397, 356], [386, 372], [397, 372]]) A.circle(ctx, b[0], b[1], 1.5, '#ffe4a0');
    for (const by of [357, 371]) {
      const buf = A.linear(ctx, 0, by - 6, 0, by + 6, [[0, '#f7dca0'], [0.45, '#c68d49'], [1, '#7e522f']]);
      A.ellipse(ctx, 408, by, 6.2, 8.2, 0, buf, '#4f3228', 1.6);
      A.ellipse(ctx, 406.5, by - 1.5, 2.1, 3.8, 0, 'rgba(255,248,218,0.55)');
    }
    A.cubic(ctx, 403, 386, 412, 388, 414, 394, 408, 398, '#7c5a3d', 3);

    // Headlamp (difference: warm lens on the left, aqua lens on the right).
    const lensAlt = alt.has('headlamp-lens');
    // Bracket.
    DT.fillRoundRect(ctx, 376, 281, 14, 5, 2, '#173447');
    // Lamp barrel.
    DT.fillRoundRect(ctx, 370, 254, 28, 28, 7, A.linear(ctx, 370, 254, 398, 282, [[0, '#ffe8a8'], [0.45, '#dca451'], [1, '#8d5a2f']]));
    DT.strokeRoundRect(ctx, 370, 254, 28, 28, 7, '#573929', 1.8);
    DT.fillRoundRect(ctx, 372, 256, 22, 4.5, 2.2, 'rgba(255,255,235,0.4)');
    // Top vent cap.
    A.ellipse(ctx, 384, 254, 9, 3.4, 0, '#f2c164', '#573929', 1.2);
    // Lens glow.
    A.glow(ctx, 397, 268.5, 28, lensAlt ? '#68e6f0' : '#ffd166', 0.48);
    const lens = lensAlt
      ? A.radial(ctx, 395, 264, 1, 396, 268.5, 14, [[0, '#f2fffd'], [0.45, '#a8f5f2'], [0.8, '#45c9d2'], [1, '#1b8fa4']])
      : A.radial(ctx, 395, 264, 1, 396, 268.5, 14, [[0, '#fffce8'], [0.45, '#fff0a8'], [0.8, '#ffc04f'], [1, '#dc832e']]);
    A.ellipse(ctx, 396, 268.5, 5.6, 11.2, 0, lens, '#563929', 1.8);
    A.ellipse(ctx, 394.6, 264.5, 1.6, 4.2, 0.1, 'rgba(255,255,255,0.65)');
  }

  function drawChimneySmoke(ctx, alt) {
    const puff = function (x, y, rx, ry, alpha) {
      ctx.save();
      ctx.globalAlpha *= alpha === undefined ? 1 : alpha;
      const g = ctx.createRadialGradient(x - rx * 0.25, y - ry * 0.3, 1, x, y, Math.max(rx, ry) * 1.12);
      g.addColorStop(0, 'rgba(255,250,242,0.96)');
      g.addColorStop(0.55, 'rgba(248,228,212,0.9)');
      g.addColorStop(0.85, 'rgba(230,196,178,0.55)');
      g.addColorStop(1, 'rgba(220,184,168,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, y, rx * 1.12, ry * 1.12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    // Main drifting plume.
    puff(318, 210, 12, 11, 0.96);
    puff(330, 194, 16, 14, 0.95);
    puff(348, 178, 19, 17, 0.94);
    puff(371, 166, 21, 19, 0.94);
    puff(394, 154, 16, 15, 0.9);
    puff(339, 182, 10, 9, 0.8);
    puff(362, 174, 12, 10, 0.8);
    // Extra puff at the tip (difference: present on the left, absent on the right).
    if (!alt.has('smoke-puff')) {
      puff(419, 137, 14, 12, 0.95);
      puff(427, 145, 9, 8, 0.86);
      puff(409, 128, 8, 7, 0.8);
    }
  }

  // ---- signals, timetable and platform furniture ------------------------------

  function drawSemaphoreSignal(ctx, alt) {
    const px = 452;
    // Pole.
    const pole = A.linear(ctx, px - 3.5, 0, px + 3.5, 0, [[0, '#2b4d60'], [0.45, '#577c8d'], [1, '#1a3648']]);
    DT.fillRoundRect(ctx, px - 3.5, 178, 7, 268, 3, pole);
    DT.strokeRoundRect(ctx, px - 3.5, 178, 7, 268, 3, '#0c2232', 1.3);
    // Ladder rungs.
    for (let y = 270; y < 436; y += 16) {
      A.line(ctx, px - 11, y, px + 11, y, '#c49352', 2);
      A.circle(ctx, px - 11, y, 1.5, '#edc377');
    }
    // Base.
    DT.fillRoundRect(ctx, px - 14, 436, 28, 11, 4, A.linear(ctx, 0, 436, 0, 447, [[0, '#3a5a6c'], [1, '#132c3d']]));
    DT.strokeRoundRect(ctx, px - 14, 436, 28, 11, 4, '#0b1e2d', 1.4);
    DT.fillRoundRect(ctx, px - 9, 428, 18, 9, 3, A.linear(ctx, 0, 428, 0, 437, [[0, '#ffe4a0'], [1, '#ad7437']]));
    // Finial.
    A.circle(ctx, px, 174, 5.5, A.radial(ctx, px - 2, 172, 1, px, 174, 6, [[0, '#fff1c0'], [0.6, '#dba550'], [1, '#8c5a2e']]), '#573929', 1.3);
    A.star4(ctx, px - 9, 184, 3.5, '#ffe4a8', 0.7);
    // Arm (difference: horizontal on the left, raised on the right).
    const angle = alt.has('semaphore-arm') ? -0.86 : 0;
    ctx.save();
    ctx.translate(px, 224);
    ctx.rotate(angle);
    // Spectacle / pivot ring.
    A.circle(ctx, 0, 0, 8.5, '#1a3648', '#0b1f2e', 1.6);
    A.circle(ctx, 0, 0, 3.2, '#ffd67a', '#5c3b2a', 1.1);
    // Blade pointing left.
    const blade = A.linear(ctx, -37, -5, 0, 5, [[0, '#ff8a78'], [0.45, '#df5a55'], [1, '#9d3548']]);
    DT.fillRoundRect(ctx, -37, -5.5, 36, 11, 5.5, blade);
    DT.strokeRoundRect(ctx, -37, -5.5, 36, 11, 5.5, '#571f31', 1.7);
    // Cream stripe near the tip.
    DT.fillRoundRect(ctx, -29, -5.5, 6, 11, 2, 'rgba(255,243,218,0.92)');
    A.circle(ctx, -33.5, 0, 1.8, '#8f3143');
    ctx.restore();
    A.glow(ctx, px, 224, 22, '#ff9a84', 0.12);
  }

  function drawDeparturesBoard(ctx, alt) {
    const x = 486;
    const y = 186;
    const w = 138;
    const h = 68;
    // Hanger rods.
    A.line(ctx, x + 20, y, x + 20, 176, '#152f40', 3);
    A.line(ctx, x + w - 18, y, x + w - 18, 176, '#152f40', 3);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.38)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    DT.fillRoundRect(ctx, x, y, w, h, 8, A.linear(ctx, 0, y, 0, y + h, [[0, '#173448'], [1, '#0d2233']]));
    ctx.restore();
    DT.strokeRoundRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 7.5, '#d6a352', 2.2);
    DT.strokeRoundRect(ctx, x + 5, y + 5, w - 10, h - 10, 4.5, 'rgba(255,224,162,0.24)', 1);
    // Header.
    DT.setFont(ctx, 9, 700, DT.FONT_UI);
    ctx.fillStyle = 'rgba(255,224,162,0.92)';
    DT.spacedText(ctx, 'DEPARTURES', x + 12, y + 18, 1.7, 'left');
    A.line(ctx, x + 10, y + 23, x + w - 10, y + 23, 'rgba(255,224,162,0.28)', 1.1);
    // Rows.
    const rows = [
      ['10:10', 'PLAT 2'],
      ['10:25', 'PLAT 5'],
      ['10:40', 'PLAT 9'],
    ];
    for (let i = 0; i < rows.length; i++) {
      if (i === 2 && alt.has('timetable-row')) continue;
      const ry = y + 36 + i * 12;
      DT.drawText(ctx, rows[i][0], x + 13, ry, { size: 8.8, weight: 700, fill: '#eef5ee' });
      DT.drawText(ctx, rows[i][1], x + w - 13, ry, { size: 8.8, weight: 700, fill: '#ffd98c', align: 'right' });
      A.line(ctx, x + 48, ry - 2.8, x + 94, ry - 2.8, 'rgba(196,220,220,0.24)', 1);
    }
    // Corner rivets.
    for (const p of [[x + 7, y + 7], [x + w - 7, y + 7], [x + 7, y + h - 7], [x + w - 7, y + h - 7]]) {
      A.circle(ctx, p[0], p[1], 1.5, '#ffe2a0');
    }
  }

  function drawPlatformBench(ctx) {
    // Soft shadow.
    A.ellipse(ctx, 550, 452, 82, 8, 0, 'rgba(8,10,28,0.34)');
    // Iron legs and scrollwork.
    for (const lx of [486, 610]) {
      const iron = A.linear(ctx, lx - 4, 0, lx + 4, 0, [[0, '#132a3b'], [0.5, '#4b6d7d'], [1, '#102434']]);
      DT.fillRoundRect(ctx, lx - 4, 402, 8, 60, 3, iron);
      A.cubic(ctx, lx, 448, lx + (lx < 550 ? -15 : 15), 436, lx + (lx < 550 ? -14 : 14), 420, lx + (lx < 550 ? -6 : 6), 426, '#2e5568', 3.5);
      A.cubic(ctx, lx, 438, lx + (lx < 550 ? 12 : -12), 430, lx + (lx < 550 ? 12 : -12), 416, lx + (lx < 550 ? 5 : -5), 420, '#c79651', 2.2);
    }
    // Backrest uprights.
    for (const ux of [486, 548, 610]) {
      DT.fillRoundRect(ctx, ux - 3, 380, 6, 30, 2, '#2a4a5b');
    }
    // Backrest slats.
    for (const sy of [388, 398]) {
      const wood = A.linear(ctx, 0, sy, 0, sy + 9, [[0, '#c4875c'], [0.45, '#985f48'], [1, '#6d3f3c']]);
      DT.fillRoundRect(ctx, 474, sy, 146, 8, 3, wood);
      A.line(ctx, 478, sy + 1.2, 614, sy + 1.2, 'rgba(255,225,190,0.3)', 1.2);
    }
    // Top backrest rail.
    const topRail = A.linear(ctx, 0, 372, 0, 384, [[0, '#d09b69'], [0.45, '#a56b4f'], [1, '#754442']]);
    DT.fillRoundRect(ctx, 472, 372, 152, 12, 5, topRail);
    DT.strokeRoundRect(ctx, 472, 372, 152, 12, 5, '#4d2d2e', 1.5);
    A.line(ctx, 480, 374.5, 616, 374.5, 'rgba(255,230,196,0.42)', 1.4);
    // Seat.
    const seat = A.linear(ctx, 0, 406, 0, 420, [[0, '#cf9465'], [0.42, '#a2684e'], [1, '#754442']]);
    DT.fillRoundRect(ctx, 468, 406, 158, 13, 5, seat);
    DT.strokeRoundRect(ctx, 468, 406, 158, 13, 5, '#4d2d2e', 1.5);
    A.line(ctx, 474, 408.5, 620, 408.5, 'rgba(255,230,196,0.42)', 1.4);
    // Armrest loops.
    for (const ax of [472, 626]) {
      A.cubic(ctx, ax, 420, ax + (ax < 550 ? 3 : -3), 402, ax + (ax < 550 ? 14 : -14), 398, ax + (ax < 550 ? 18 : -18), 404, '#2f5366', 4);
    }
    // Folded newspaper left on the seat.
    ctx.save();
    ctx.translate(500, 403);
    ctx.rotate(-0.08);
    DT.fillRoundRect(ctx, -12, -4, 24, 8, 2, '#f3e5c9');
    DT.fillRoundRect(ctx, -12, -4, 24, 3, 1.5, '#d9c3a0');
    A.line(ctx, -8, 0.5, 2, 0.5, 'rgba(72,62,60,0.5)', 1.1);
    A.line(ctx, -8, 2.4, -1, 2.4, 'rgba(72,62,60,0.4)', 1);
    ctx.restore();
  }

  function drawBenchPigeon(ctx, alt) {
    if (alt.has('pigeon-bench')) return;
    const x = 576;
    const y = 362;
    // Feet.
    A.line(ctx, x - 3, y + 9, x - 4, y + 13, '#f2a45a', 1.8);
    A.line(ctx, x + 3, y + 9, x + 4, y + 13, '#f2a45a', 1.8);
    A.line(ctx, x - 7, y + 13, x - 1, y + 13, '#f2a45a', 1.8);
    A.line(ctx, x + 1, y + 13, x + 8, y + 13, '#f2a45a', 1.8);
    // Tail feathers pointing left.
    A.poly(ctx, [[x - 7, y], [x - 25, y + 7], [x - 22, y + 11], [x - 4, y + 6]], '#4a5e82', '#273750', 1.3);
    A.line(ctx, x - 20, y + 7, x - 10, y + 4, 'rgba(190,208,236,0.4)', 1.2);
    // Body.
    const body = A.radial(ctx, x - 2, y - 3, 2, x, y, 15, [[0, '#a9bdd8'], [0.55, '#768fb2'], [1, '#4c6388']]);
    A.ellipse(ctx, x, y, 12, 8.5, -0.12, body, '#2d3f5e', 1.5);
    // Wing.
    A.ellipse(ctx, x - 2, y + 1.5, 9, 4.8, 0.12, '#566f95', '#30435f', 1.1);
    A.cubic(ctx, x - 8, y + 2, x - 3, y + 4, x + 2, y + 4, x + 6, y + 2, 'rgba(202,218,240,0.35)', 1.2);
    // Head and iridescent neck.
    A.circle(ctx, x + 9, y - 6, 5.8, A.radial(ctx, x + 7, y - 8, 1, x + 9, y - 6, 7, [[0, '#8ba4c6'], [1, '#465d84']]), '#2d3f5e', 1.3);
    A.ellipse(ctx, x + 7, y - 1.5, 3.8, 4.2, 0.3, '#3f9c98');
    A.ellipse(ctx, x + 8, y - 1, 2, 2.6, 0.3, 'rgba(154,236,214,0.55)');
    // Beak and eye.
    A.poly(ctx, [[x + 14, y - 7], [x + 20, y - 5.5], [x + 14, y - 4]], '#f4a24e', '#7e4b2a', 0.9);
    A.circle(ctx, x + 13.2, y - 7.4, 1.6, '#f7b84e');
    A.circle(ctx, x + 13.4, y - 7.4, 0.9, '#1f2738');
    A.circle(ctx, x + 9, y - 6, 1.6, '#ffffff');
    A.circle(ctx, x + 9.5, y - 6, 0.9, '#1e2637');
    // Soft highlight on the back.
    A.cubic(ctx, x - 7, y - 5, x - 2, y - 8.5, x + 3, y - 8.5, x + 6, y - 6, 'rgba(238,246,255,0.4)', 1.8);
  }

  // ---- foreground props -------------------------------------------------------

  function drawSuitcase(ctx, alt) {
    A.ellipse(ctx, 84, 477, 56, 7, 0, 'rgba(8,8,26,0.4)');
    // Main leather suitcase.
    const leather = A.linear(ctx, 34, 424, 132, 478, [
      [0, '#c27a4f'],
      [0.35, '#a25d3f'],
      [0.75, '#864934'],
      [1, '#63342f'],
    ]);
    DT.fillRoundRect(ctx, 34, 424, 98, 54, 10, leather);
    DT.strokeRoundRect(ctx, 34.5, 424.5, 97, 53, 9.5, '#4a2728', 2);
    DT.strokeRoundRect(ctx, 41, 431, 84, 40, 6, 'rgba(255,220,186,0.22)', 1.2);
    A.line(ctx, 42, 427.5, 124, 427.5, 'rgba(255,232,204,0.4)', 1.6);
    // Leather straps and buckles.
    for (const sx of [53, 104]) {
      DT.fillRoundRect(ctx, sx, 424, 8, 54, 2, '#5c3328');
      DT.strokeRoundRect(ctx, sx, 424, 8, 54, 2, '#341b20', 1);
      DT.fillRoundRect(ctx, sx - 1.5, 448, 11, 7, 2, A.linear(ctx, 0, 448, 0, 455, [[0, '#ffe4a0'], [1, '#b47a3a']]));
      DT.strokeRoundRect(ctx, sx - 1.5, 448, 11, 7, 2, '#5d3b2a', 1);
    }
    // Brass corner caps.
    for (const c of [[34, 424, 1, 1], [132, 424, -1, 1], [34, 478, 1, -1], [132, 478, -1, -1]]) {
      A.poly(ctx, [[c[0], c[1] + c[3] * 15], [c[0], c[1]], [c[0] + c[2] * 15, c[1]]], '#e9b55e', '#6c472c', 1.3);
      A.circle(ctx, c[0] + c[2] * 5, c[1] + c[3] * 5, 1.5, '#fff0c0');
    }
    // Top handle.
    ctx.strokeStyle = '#4a2728';
    ctx.lineWidth = 6.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(84, 424, 19, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    ctx.strokeStyle = '#9b5a3f';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.arc(84, 424, 19, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
    for (const hx of [66, 102]) A.circle(ctx, hx, 418, 2.8, '#f2c46b', '#69452c', 1);

    // Hat box perched on the left end.
    const box = A.linear(ctx, 40, 398, 86, 424, [[0, '#3a9a96'], [0.5, '#28757d'], [1, '#194e61']]);
    DT.fillRoundRect(ctx, 42, 398, 44, 26, 6, box);
    DT.strokeRoundRect(ctx, 42.5, 398.5, 43, 25, 5.5, '#0f3345', 1.6);
    DT.fillRoundRect(ctx, 40, 396, 48, 8, 4, A.linear(ctx, 0, 396, 0, 404, [[0, '#5ebbb1'], [1, '#236773']]));
    DT.strokeRoundRect(ctx, 40, 396, 48, 8, 4, '#0f3345', 1.3);
    // Cream ribbon.
    DT.fillRoundRect(ctx, 61, 396, 6, 28, 1.5, '#ffe9c2');
    DT.fillRoundRect(ctx, 42, 407, 44, 5, 1.5, 'rgba(255,233,194,0.82)');
    // Handle loop.
    ctx.strokeStyle = '#f0c574';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(64, 396, 8, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();

    // Always-there stickers.
    ctx.save();
    ctx.translate(70, 468);
    ctx.rotate(-0.12);
    DT.fillRoundRect(ctx, -13, -8, 26, 15, 3, '#f3e3c4');
    DT.strokeRoundRect(ctx, -13, -8, 26, 15, 3, '#7a533f', 1);
    A.line(ctx, -8, -3, 7, -3, 'rgba(98,72,64,0.55)', 1.3);
    A.line(ctx, -8, 1, 3, 1, 'rgba(98,72,64,0.45)', 1.2);
    ctx.restore();
    A.circle(ctx, 116, 436, 7.2, '#4f96c4', '#f5e6c9', 1.6);
    A.star4(ctx, 116, 436, 4, '#fff1cc');
    A.circle(ctx, 88, 438, 4.6, '#e8b55c', '#6c452c', 1.1);
    A.circle(ctx, 48, 438, 3.4, '#ffd166', '#6c452c', 1);

    // Round coral star sticker (difference: present on the left, absent on the right).
    if (!alt.has('suitcase-sticker')) {
      A.circle(ctx, 94, 449, 11.2, '#ff8a6e', '#ffefd8', 2);
      A.star(ctx, 94, 449, 7.6, 3.2, 5, 0, '#ffe6a0');
      A.circle(ctx, 94, 449, 1.7, '#a23e4a');
      A.glow(ctx, 94, 449, 18, '#ffb08a', 0.18);
    }
  }

  function drawCrateFern(ctx) {
    A.ellipse(ctx, 203, 478, 43, 6, 0, 'rgba(8,8,26,0.4)');
    // Crate.
    const crate = A.linear(ctx, 168, 440, 238, 478, [[0, '#b17b56'], [0.45, '#905f47'], [1, '#643f3d']]);
    DT.fillRoundRect(ctx, 168, 444, 70, 34, 4, crate);
    DT.strokeRoundRect(ctx, 168.5, 444.5, 69, 33, 3.5, '#482b2c', 1.8);
    A.line(ctx, 170, 455, 236, 455, 'rgba(64,36,34,0.42)', 1.5);
    A.line(ctx, 170, 467, 236, 467, 'rgba(64,36,34,0.42)', 1.5);
    for (const x of [182, 224]) {
      DT.fillRoundRect(ctx, x - 3, 444, 6, 34, 1.5, '#4d3030');
      A.circle(ctx, x, 447.5, 1.5, '#ffd98c');
    }
    DT.fillRoundRect(ctx, 163, 440, 80, 7, 3, A.linear(ctx, 0, 440, 0, 447, [[0, '#d39b6c'], [1, '#956047']]));
    DT.strokeRoundRect(ctx, 163, 440, 80, 7, 3, '#482b2c', 1.3);
    // Brass planter.
    const pot = A.linear(ctx, 182, 0, 226, 0, [[0, '#8b5a2c'], [0.35, '#f2c56b'], [0.62, '#d39845'], [1, '#7e5129']]);
    A.poly(ctx, [[185, 440], [223, 440], [217, 414], [191, 414]], pot);
    DT.strokeRoundRect(ctx, 188, 416, 32, 22, 3, 'rgba(95,58,32,0.45)', 1.1);
    DT.fillRoundRect(ctx, 188, 411, 32, 6, 2.5, A.linear(ctx, 0, 411, 0, 417, [[0, '#fff0bc'], [1, '#b57a39']]));
    DT.fillRoundRect(ctx, 188, 435, 32, 4.5, 2, 'rgba(100,62,32,0.4)');
    A.line(ctx, 193, 418, 192, 434, 'rgba(255,255,235,0.4)', 2);
    // Fern fronds.
    const fronds = [
      [204, 412, 180, 394, 164, 400, 176, 420],
      [204, 412, 190, 374, 184, 364, 200, 378],
      [204, 412, 204, 366, 210, 358, 214, 378],
      [204, 412, 224, 376, 238, 370, 224, 386],
      [204, 412, 234, 396, 246, 398, 228, 414],
      [204, 412, 196, 390, 188, 384, 202, 396],
      [204, 412, 214, 386, 224, 380, 212, 398],
    ];
    for (let i = 0; i < fronds.length; i++) {
      const f = fronds[i];
      ctx.strokeStyle = i % 2 === 0 ? '#2f8268' : '#3b9579';
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(f[0], f[1]);
      ctx.bezierCurveTo(f[2], f[3], f[4], f[5], f[6], f[7]);
      ctx.stroke();
      for (let k = 1; k <= 4; k++) {
        const t = k / 5;
        const bx = (1 - t) * (1 - t) * f[0] + 2 * (1 - t) * t * f[2] + t * t * f[6];
        const by = (1 - t) * (1 - t) * f[1] + 2 * (1 - t) * t * f[3] + t * t * f[7];
        A.ellipse(ctx, bx - 4.5, by - 1, 6.2, 2.8, -0.55, k % 2 === 0 ? '#4ba587' : '#68bf9c');
        A.ellipse(ctx, bx + 4.5, by - 1, 6.2, 2.8, 0.55, k % 2 === 0 ? '#3c9477' : '#59af90');
      }
    }
    A.leaf(ctx, 204, 412, 22, 5.5, -2.3, '#65b996', 'rgba(220,250,220,0.4)');
    A.leaf(ctx, 204, 412, 22, 5.5, -0.8, '#4ca487', 'rgba(220,250,220,0.35)');
  }

  function drawAtmosphere(ctx) {
    // Hanging dust motes in the sunset light.
    const rng = DT.mulberry32(641);
    for (let i = 0; i < 24; i++) {
      const x = 24 + rng() * 592;
      const y = 140 + rng() * 280;
      ctx.globalAlpha = 0.12 + rng() * 0.36;
      A.circle(ctx, x, y, 0.9 + rng() * 1.7, i % 3 === 0 ? '#ffe3a8' : '#ffe9cf');
    }
    ctx.globalAlpha = 1;
    A.star4(ctx, 478, 188, 4.5, '#fff0c8', 0.7);
    A.star4(ctx, 604, 238, 4, '#fff0c8', 0.6);
    A.star4(ctx, 164, 210, 3.6, '#ffe0b0', 0.55);

    // Warm window glow across the platform floor.
    const warm = ctx.createLinearGradient(0, 446, 0, 480);
    warm.addColorStop(0, 'rgba(255,200,132,0.12)');
    warm.addColorStop(1, 'rgba(255,200,132,0)');
    ctx.fillStyle = warm;
    ctx.fillRect(0, 446, 640, 34);

    // Vignette.
    const v = ctx.createRadialGradient(320, 236, 170, 320, 250, 430);
    v.addColorStop(0, 'rgba(8,12,32,0)');
    v.addColorStop(0.7, 'rgba(8,12,32,0.12)');
    v.addColorStop(1, 'rgba(6,8,26,0.46)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, 640, 480);
    const top = ctx.createLinearGradient(0, 0, 0, 70);
    top.addColorStop(0, 'rgba(255,220,160,0.10)');
    top.addColorStop(1, 'rgba(255,220,160,0)');
    ctx.fillStyle = top;
    ctx.fillRect(0, 0, 640, 70);
  }

  function draw(ctx, alt) {
    ctx.save();
    drawStationArchitecture(ctx);
    drawRailwayTracks(ctx);
    drawPlatformFloor(ctx);
    drawSteamLocomotive(ctx, alt);
    drawChimneySmoke(ctx, alt);
    drawStationClock(ctx, alt);
    drawGearMechanism(ctx, alt);
    drawSemaphoreSignal(ctx, alt);
    drawDeparturesBoard(ctx, alt);
    drawPlatformBench(ctx);
    drawBenchPigeon(ctx, alt);
    drawSuitcase(ctx, alt);
    drawCrateFern(ctx);
    drawAtmosphere(ctx);
    ctx.restore();
  }

  DT.registerScene({
    id: 'clockwork-express',
    title: 'Clockwork Express',
    difficulty: 'Grandmaster',
    pips: 6,
    blurb: 'A brass-and-teal locomotive waiting under a sunset station clock.',
    time: 70,
    accent: '#ffc56b',
    differences: [
      { id: 'clock-hands', label: 'Clock hands', x: 320, y: 78, r: 40 },
      { id: 'gear-missing', label: 'Missing gear', x: 60, y: 148, r: 34 },
      { id: 'smoke-puff', label: 'Smoke puff', x: 418, y: 136, r: 34 },
      { id: 'semaphore-arm', label: 'Signal arm', x: 448, y: 220, r: 38 },
      { id: 'timetable-row', label: 'Timetable row', x: 552, y: 236, r: 38 },
      { id: 'steam-dome-size', label: 'Steam dome', x: 254, y: 270, r: 34 },
      { id: 'headlamp-lens', label: 'Headlamp', x: 388, y: 268, r: 34 },
      { id: 'cab-number', label: 'Cab number', x: 84, y: 336, r: 34 },
      { id: 'pigeon-bench', label: 'Bench pigeon', x: 576, y: 362, r: 34 },
      { id: 'suitcase-sticker', label: 'Extra sticker', x: 92, y: 446, r: 32 },
    ],
    draw: draw,
  });
})();
