// Scene 3 - Sky Harbor. A harbor town on a floating island at golden hour, with a
// striped airship, a docked sailboat, a lighthouse and seven harder differences.
(function () {
  'use strict';

  const DT = window.DT;
  const A = DT.Art;

  function puff(ctx, x, y, scale, light, shadow, alpha) {
    A.cloud(ctx, x + 6 * scale, y + 10 * scale, scale, shadow, (alpha === undefined ? 1 : alpha) * 0.62);
    A.cloud(ctx, x, y, scale, light, alpha === undefined ? 1 : alpha);
  }

  function drawSky(ctx) {
    const sky = A.linear(ctx, 0, 0, 0, 480, [
      [0, '#123462'],
      [0.26, '#286895'],
      [0.5, '#58aeb9'],
      [0.7, '#a9d8c0'],
      [0.84, '#ffdca6'],
      [1, '#ffbf88'],
    ]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 640, 480);

    // Soft sun halo at the upper right.
    const sx = 562;
    const sy = 102;
    A.glow(ctx, sx, sy, 170, '#ffe7a8', 0.5);
    A.glow(ctx, sx, sy, 70, '#fff3c8', 0.75);
    A.circle(ctx, sx, sy, 27, '#fff4c9');
    A.circle(ctx, sx, sy, 27, null, 'rgba(255,250,224,0.5)', 2);

    // Sweeping sunbeams.
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    A.poly(ctx, [[554, 100], [576, 92], [240, 480], [40, 480]], 'rgba(255,236,184,0.10)');
    A.poly(ctx, [[574, 110], [590, 124], [470, 480], [340, 480]], 'rgba(255,236,184,0.075)');
    ctx.restore();

    // High wisps of cloud.
    A.cloud(ctx, 126, 92, 0.72, '#fff0d8', 0.42);
    A.cloud(ctx, 318, 54, 0.54, '#fff0d8', 0.32);
    A.cloud(ctx, 472, 190, 0.64, '#ffe4cc', 0.5);
    A.cloud(ctx, 648, 196, 0.58, '#ffe4cc', 0.4);
    A.cloud(ctx, 212, 178, 0.46, '#fff0d8', 0.34);
  }

  function drawDistantIslets(ctx) {
    // Far-left floating islet with a tiny tree and flag.
    A.ellipse(ctx, 42, 252, 36, 8, 0, 'rgba(244,214,196,0.55)');
    A.poly(ctx, [[16, 192], [42, 184], [68, 191], [60, 214], [42, 232], [26, 212]], '#5d4a6a');
    A.poly(ctx, [[16, 192], [42, 184], [68, 191], [62, 200], [42, 197], [22, 201]], '#69a96b');
    A.poly(ctx, [[42, 197], [62, 200], [60, 214], [42, 232]], 'rgba(36,28,64,0.35)');
    // Tree.
    A.line(ctx, 36, 188, 36, 172, '#5a3d46', 3);
    A.circle(ctx, 34, 164, 9, '#4c8f63');
    A.circle(ctx, 42, 168, 7, '#5ba170');
    A.circle(ctx, 30, 170, 6, '#3f8059');
    // Little pennant.
    A.line(ctx, 50, 186, 50, 166, '#5a3d46', 1.6);
    A.poly(ctx, [[50, 166], [64, 170], [50, 175]], '#ef7460');

    // Far-right floating islet with two trees.
    A.ellipse(ctx, 604, 252, 38, 8, 0, 'rgba(244,214,196,0.55)');
    A.poly(ctx, [[574, 204], [604, 195], [634, 202], [626, 224], [604, 242], [584, 222]], '#5d4a6a');
    A.poly(ctx, [[574, 204], [604, 195], [634, 202], [628, 212], [604, 207], [580, 213]], '#6bab6d');
    A.poly(ctx, [[604, 207], [628, 212], [626, 224], [604, 242]], 'rgba(36,28,64,0.35)');
    A.line(ctx, 598, 202, 598, 186, '#5a3d46', 2.6);
    A.circle(ctx, 594, 180, 8, '#4c8f63');
    A.circle(ctx, 604, 183, 6.5, '#5ba170');
    A.line(ctx, 616, 204, 616, 188, '#5a3d46', 2.4);
    A.circle(ctx, 614, 182, 7.5, '#458860');
    A.circle(ctx, 622, 186, 5.5, '#5fa774');

    // Two tiny drifting rocks on the horizon.
    A.poly(ctx, [[356, 240], [367, 235], [378, 241], [371, 250], [360, 249]], '#6e6184');
    A.poly(ctx, [[356, 240], [367, 235], [378, 241], [368, 242]], '#76b073');
    A.poly(ctx, [[332, 260], [339, 257], [346, 261], [341, 266], [335, 265]], '#726683');

    // Hot-air balloon in the upper-left sky.
    const bx = 70;
    const by = 98;
    A.glow(ctx, bx, by, 34, '#ffe4b5', 0.2);
    // Ropes and basket.
    A.line(ctx, bx - 7, by + 15, bx - 5, by + 25, '#5a4048', 1.2);
    A.line(ctx, bx + 7, by + 15, bx + 5, by + 25, '#5a4048', 1.2);
    DT.fillRoundRect(ctx, bx - 6, by + 24, 12, 9, 2, '#9a603f');
    // Envelope.
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(bx, by, 16, 18, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#f6dfbd';
    ctx.fillRect(bx - 18, by - 20, 36, 40);
    A.poly(ctx, [[bx - 14, by - 18], [bx - 5, by - 18], [bx - 7, by + 18], [bx - 16, by + 18]], '#e76a5c');
    A.poly(ctx, [[bx + 5, by - 18], [bx + 14, by - 18], [bx + 16, by + 18], [bx + 7, by + 18]], '#2f9997');
    A.poly(ctx, [[bx - 5, by - 18], [bx + 5, by - 18], [bx + 5, by + 18], [bx - 5, by + 18]], '#f6dfbd');
    ctx.restore();
    A.circle(ctx, bx, by, 16, null, 'rgba(74,50,64,0.4)', 1.2);
    A.ellipse(ctx, bx - 5, by - 7, 5, 8, -0.4, 'rgba(255,255,255,0.28)');
    A.line(ctx, bx - 6, by + 17, bx - 4, by + 24, '#5a4048', 1);
    A.line(ctx, bx + 6, by + 17, bx + 4, by + 24, '#5a4048', 1);

    // Tiny distant gulls (decorative).
    ctx.strokeStyle = 'rgba(46,68,104,0.7)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    const gulls = [[188, 64, 6], [214, 50, 5], [316, 70, 6], [446, 72, 5], [512, 50, 6], [424, 100, 4.5]];
    for (const g of gulls) {
      ctx.beginPath();
      ctx.moveTo(g[0] - g[2], g[1] - 1);
      ctx.quadraticCurveTo(g[0] - g[2] * 0.4, g[1] - g[2] * 0.8, g[0], g[1]);
      ctx.quadraticCurveTo(g[0] + g[2] * 0.4, g[1] - g[2] * 0.8, g[0] + g[2], g[1] - 1);
      ctx.stroke();
    }
  }

  function drawSkyGull(ctx) {
    // The difference gull: larger, white, near the airship's nose.
    ctx.save();
    ctx.translate(252, 83);
    ctx.rotate(-0.18);
    ctx.fillStyle = '#fff9ec';
    ctx.strokeStyle = '#3e4c70';
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    // Left wing.
    ctx.beginPath();
    ctx.moveTo(-1, 1);
    ctx.quadraticCurveTo(-10, -13, -20, -12);
    ctx.quadraticCurveTo(-12, -6, -5, 3);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Right wing.
    ctx.beginPath();
    ctx.moveTo(1, 1);
    ctx.quadraticCurveTo(10, -13, 21, -10);
    ctx.quadraticCurveTo(12, -5, 5, 4);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Body and head.
    ctx.beginPath();
    ctx.ellipse(0, 3.5, 6.5, 3.6, 0.1, 0, Math.PI * 2);
    ctx.fillStyle = '#fff9ec';
    ctx.fill();
    ctx.stroke();
    A.circle(ctx, 5.5, 1.2, 2.8, '#fff9ec', '#3e4c70', 1.3);
    A.poly(ctx, [[8, 1], [12.5, 2.6], [8, 3.6]], '#f3a44c');
    A.circle(ctx, 6.2, 0.7, 0.7, '#2e3a58');
    // Wing-tip shading.
    A.line(ctx, -17, -11, -11, -6, '#b9c7e0', 1.2);
    A.line(ctx, 18, -9, 11, -5, '#b9c7e0', 1.2);
    ctx.restore();
  }

  function drawAirship(ctx, alt) {
    ctx.save();
    // Tail fins (behind balloon).
    A.poly(ctx, [[396, 96], [438, 68], [426, 106]], '#e6675b', '#8f3d50', 1.5);
    A.poly(ctx, [[396, 124], [438, 152], [424, 114]], '#2b9898', '#1c5f70', 1.5);
    A.poly(ctx, [[402, 92], [444, 88], [418, 110]], '#f3b55d', '#9a6239', 1.3);
    // A soft cast shadow/halo.
    A.glow(ctx, 352, 110, 84, '#ffe7c2', 0.2);
    // Envelope.
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(352, 110, 76, 28, -0.03, 0, Math.PI * 2);
    ctx.fillStyle = A.linear(ctx, 0, 82, 0, 140, [
      [0, '#fff6e4'],
      [0.45, '#f6dfc0'],
      [0.8, '#e6bd9c'],
      [1, '#c9947d'],
    ]);
    ctx.fill();
    ctx.clip();
    // Soft top highlight.
    A.ellipse(ctx, 342, 94, 58, 8, -0.03, 'rgba(255,255,255,0.35)');
    // Painted bands: two on the original, an extra middle band in the variant.
    const bands = alt.has('airship-stripes') ? [322, 356, 390] : [322, 390];
    for (const bx of bands) {
      const grad = A.linear(ctx, bx - 6, 0, bx + 14, 0, [[0, '#f2836e'], [0.5, '#dc5a54'], [1, '#b5404a']]);
      ctx.beginPath();
      ctx.moveTo(bx - 6, 74);
      ctx.bezierCurveTo(bx + 11, 94, bx + 11, 126, bx - 6, 146);
      ctx.lineTo(bx + 6, 146);
      ctx.bezierCurveTo(bx + 23, 126, bx + 23, 94, bx + 6, 74);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();
    }
    // Soft lower shading and a long highlight along the envelope.
    ctx.fillStyle = A.linear(ctx, 0, 120, 0, 140, [[0, 'rgba(108,66,88,0)'], [1, 'rgba(108,66,88,0.28)']]);
    ctx.fillRect(274, 120, 160, 24);
    A.cubic(ctx, 294, 99, 322, 86, 372, 86, 402, 96, 'rgba(255,255,255,0.4)', 2.2);
    ctx.restore();
    A.ellipse(ctx, 352, 110, 76, 28, -0.03, null, 'rgba(86,56,68,0.6)', 1.8);
    // Nose tip.
    A.ellipse(ctx, 279, 111, 4, 6, 0.1, '#f4d28e', '#92633f', 1.2);
    // Suspension ropes and gondola.
    A.line(ctx, 334, 135, 336, 147, '#5d4048', 1.4);
    A.line(ctx, 372, 136, 370, 147, '#5d4048', 1.4);
    A.line(ctx, 352, 137, 352, 147, '#5d4048', 1.2);
    DT.fillRoundRect(ctx, 326, 146, 50, 15, 6, '#955549');
    DT.fillRoundRect(ctx, 326, 146, 50, 5, 2.5, '#c98560');
    DT.strokeRoundRect(ctx, 326, 146, 50, 15, 6, '#5e3440', 1.4);
    for (const wx of [336, 352, 368]) {
      A.circle(ctx, wx, 154, 3.4, '#ffe08a', '#6f4438', 1);
    }
    // Little propeller housing at the tail.
    A.circle(ctx, 438, 110, 4, '#f1c56f', '#865c3b', 1.2);
    A.line(ctx, 442, 98, 442, 122, 'rgba(255,243,208,0.6)', 2.4);
    // Gondola pennant.
    A.line(ctx, 378, 146, 378, 135, '#5d4048', 1.4);
    A.poly(ctx, [[378, 135], [391, 139], [378, 143]], '#f2b552');
    ctx.restore();
  }

  function drawBackClouds(ctx) {
    puff(ctx, 42, 374, 1.6, '#f6dccb', '#dcb2b0', 0.95);
    puff(ctx, 206, 388, 1.75, '#f9e2d0', '#e1b9b4', 0.95);
    puff(ctx, 470, 378, 1.65, '#f8dfcd', '#dfb6b1', 0.95);
    puff(ctx, 630, 392, 1.7, '#f5d8c6', '#d9b0ae', 0.95);
    A.cloud(ctx, 300, 360, 1.1, '#f3d2c2', 0.55);
  }

  function drawIsland(ctx, alt) {
    // Main floating island: rocky underside first, then grassy cap.
    const rock = A.linear(ctx, 0, 310, 0, 460, [
      [0, '#9b6a58'],
      [0.35, '#7d555b'],
      [0.72, '#58405c'],
      [1, '#3a2f57'],
    ]);
    A.poly(ctx, [
      [66, 324], [98, 312], [168, 305], [300, 303], [410, 312], [442, 324],
      [424, 348], [398, 362], [374, 388], [342, 396], [318, 424], [288, 446],
      [258, 452], [236, 428], [204, 416], [178, 392], [142, 378], [110, 356],
    ], rock);
    // Lit top facets.
    A.poly(ctx, [[98, 312], [168, 305], [300, 303], [410, 312], [442, 324], [424, 340], [350, 332], [250, 334], [150, 338], [84, 334]], 'rgba(224,150,108,0.55)');
    // Rock strata.
    ctx.strokeStyle = 'rgba(52,34,62,0.38)';
    ctx.lineWidth = 2;
    for (const l of [[110, 342, 182, 350, 236, 372], [168, 360, 230, 390, 286, 402], [246, 426, 282, 418, 322, 402], [330, 372, 370, 366, 414, 344], [90, 330, 130, 334, 148, 352]]) {
      ctx.beginPath();
      ctx.moveTo(l[0], l[1]);
      ctx.quadraticCurveTo(l[2], l[3], l[4], l[5]);
      ctx.stroke();
    }
    // Warm edge highlights.
    A.line(ctx, 424, 348, 398, 362, 'rgba(255,190,138,0.4)', 2);
    A.line(ctx, 374, 388, 342, 396, 'rgba(255,190,138,0.3)', 2);
    A.line(ctx, 178, 392, 204, 416, 'rgba(40,26,56,0.35)', 2.5);
    A.line(ctx, 258, 452, 288, 446, 'rgba(32,22,54,0.35)', 2.5);

    // Grassy top cap.
    ctx.beginPath();
    ctx.moveTo(62, 328);
    ctx.quadraticCurveTo(90, 308, 150, 305);
    ctx.lineTo(300, 303);
    ctx.quadraticCurveTo(402, 307, 444, 324);
    ctx.quadraticCurveTo(430, 336, 376, 337);
    ctx.lineTo(150, 338);
    ctx.quadraticCurveTo(86, 338, 62, 328);
    ctx.closePath();
    ctx.fillStyle = A.linear(ctx, 0, 303, 0, 338, [[0, '#8cc06d'], [0.45, '#64a562'], [1, '#3e7c5a']]);
    ctx.fill();
    // Darker grass edge under the lip.
    A.cubic(ctx, 62, 328, 96, 342, 128, 338, 150, 339, '#376a55', 4);
    A.line(ctx, 150, 339, 438, 337, '#376a55', 4);
    // Grass tufts and wildflowers.
    const rng = DT.mulberry32(301);
    for (let i = 0; i < 44; i++) {
      const x = 78 + rng() * 360;
      const y = 308 + rng() * 24;
      ctx.strokeStyle = rng() > 0.5 ? 'rgba(48,102,74,0.65)' : 'rgba(170,216,128,0.65)';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(x, y + 5);
      ctx.lineTo(x - 2, y);
      ctx.moveTo(x, y + 5);
      ctx.lineTo(x + 2.5, y + 1);
      ctx.stroke();
      if (i % 4 === 0) A.circle(ctx, x + 4, y + 2, 1.8, i % 8 === 0 ? '#ffe38c' : '#ff9e9e');
    }
  }

  function drawWaterfall(ctx) {
    // A bright waterfall spilling off the island's left shoulder.
    const fall = A.linear(ctx, 0, 334, 0, 458, [
      [0, '#ffffff'],
      [0.3, '#c6f5f6'],
      [0.75, '#7cd6e2'],
      [1, 'rgba(188,236,244,0.25)'],
    ]);
    ctx.beginPath();
    ctx.moveTo(108, 332);
    ctx.quadraticCurveTo(120, 328, 130, 334);
    ctx.bezierCurveTo(138, 362, 122, 386, 136, 412);
    ctx.bezierCurveTo(144, 430, 134, 448, 142, 464);
    ctx.lineTo(92, 464);
    ctx.bezierCurveTo(104, 442, 90, 422, 100, 398);
    ctx.bezierCurveTo(110, 374, 98, 354, 108, 332);
    ctx.closePath();
    ctx.fillStyle = fall;
    ctx.fill();
    // Foamy streaks.
    ctx.save();
    ctx.globalAlpha = 0.65;
    A.cubic(ctx, 114, 338, 108, 372, 118, 392, 108, 430, '#ffffff', 3);
    A.cubic(ctx, 123, 338, 128, 366, 114, 398, 126, 438, 'rgba(255,255,255,0.85)', 2.2);
    ctx.restore();
    // Mist where the fall meets the cloud bank.
    const rng = DT.mulberry32(313);
    for (let i = 0; i < 10; i++) {
      A.circle(ctx, 96 + rng() * 54, 444 + rng() * 20, 6 + rng() * 12, 'rgba(255,248,238,' + (0.16 + rng() * 0.2) + ')');
    }
  }

  function drawLighthouse(ctx, alt) {
    // Small stone plinth.
    A.ellipse(ctx, 147, 320, 32, 6, 0, 'rgba(34,52,60,0.25)');
    DT.fillRoundRect(ctx, 122, 312, 50, 9, 3, '#8d7b7e');
    DT.fillRoundRect(ctx, 122, 312, 50, 3, 1.5, '#c2ada0');

    // Tower body (cream with coral stripes).
    const bodyPath = function () {
      ctx.beginPath();
      ctx.moveTo(125, 314);
      ctx.lineTo(169, 314);
      ctx.lineTo(157, 202);
      ctx.lineTo(137, 202);
      ctx.closePath();
    };
    ctx.save();
    bodyPath();
    ctx.fillStyle = A.linear(ctx, 124, 0, 170, 0, [[0, '#fff3dd'], [0.45, '#f7e2c6'], [1, '#d5b3a1']]);
    ctx.fill();
    bodyPath();
    ctx.clip();
    // Coral bands.
    for (const band of [[292, 275], [252, 237], [222, 210]]) {
      ctx.fillStyle = A.linear(ctx, 124, 0, 170, 0, [[0, '#f07b66'], [0.5, '#e05f56'], [1, '#b24a55']]);
      ctx.fillRect(122, band[0], 50, band[1] - band[0]);
    }
    // Side shading.
    ctx.fillStyle = A.linear(ctx, 146, 0, 170, 0, [[0, 'rgba(70,50,90,0)'], [1, 'rgba(70,50,90,0.25)']]);
    ctx.fillRect(122, 200, 50, 118);
    // Subtle masonry lines.
    ctx.strokeStyle = 'rgba(110,76,78,0.16)';
    ctx.lineWidth = 1;
    for (let y = 208; y < 314; y += 9) {
      ctx.beginPath();
      ctx.moveTo(122, y);
      ctx.lineTo(170, y);
      ctx.stroke();
    }
    ctx.restore();
    bodyPath();
    ctx.strokeStyle = 'rgba(86,56,72,0.65)';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // Door and little windows.
    A.archPath(ctx, 141, 296, 12, 19);
    ctx.fillStyle = '#31415f';
    ctx.fill();
    A.circle(ctx, 147, 306, 1.8, '#ffd27a');
    A.archPath(ctx, 143, 262, 8, 11);
    ctx.fillStyle = '#ffd67e';
    ctx.fill();
    ctx.strokeStyle = '#5b475d';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    A.archPath(ctx, 144, 224, 7, 10);
    ctx.fillStyle = '#ffd67e';
    ctx.fill();
    ctx.stroke();

    // Gallery deck and railing.
    DT.fillRoundRect(ctx, 130, 195, 34, 8, 3, '#35415e');
    DT.fillRoundRect(ctx, 132, 194, 30, 3, 1.5, '#667391');
    ctx.strokeStyle = '#35415e';
    ctx.lineWidth = 1.6;
    for (let x = 131; x <= 163; x += 6.4) {
      A.line(ctx, x, 188, x, 196, '#35415e', 1.6);
    }
    A.line(ctx, 130, 188, 164, 188, '#35415e', 2);

    // Lantern room.
    const lamp = A.linear(ctx, 138, 0, 156, 0, [[0, '#fff3b8'], [0.5, '#ffe48e'], [1, '#f4b95e']]);
    DT.fillRoundRect(ctx, 138, 176, 18, 19, 2, lamp);
    A.line(ctx, 144, 176, 144, 195, '#4b435d', 1.6);
    A.line(ctx, 150, 176, 150, 195, '#4b435d', 1.6);
    A.line(ctx, 138, 185.5, 156, 185.5, '#4b435d', 1.4);
    A.glow(ctx, 147, 185, 36, '#ffe59a', 0.5);
    // Soft light beams.
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    A.poly(ctx, [[136, 182], [136, 190], [28, 228], [14, 196]], 'rgba(255,238,172,0.17)');
    A.poly(ctx, [[158, 182], [158, 190], [272, 208], [256, 170]], 'rgba(255,238,172,0.14)');
    ctx.restore();

    // Roof cap.
    A.poly(ctx, [[132, 177], [147, 156], [162, 177]], '#e4675b', '#8d3e52', 1.8);
    A.poly(ctx, [[138, 172], [147, 159], [148, 172]], 'rgba(255,205,160,0.35)');
    A.line(ctx, 147, 156, 147, 146, '#4c4059', 2.4);

    // Weather vane (difference: arrow points right on the left, left on the right).
    const dir = alt.has('vane-arrow') ? -1 : 1;
    const vx = 147;
    const vy = 148;
    // Compass cross bar.
    A.line(ctx, vx, vy - 4, vx, vy + 7, '#54415a', 2);
    A.line(ctx, vx - 4, vy + 1, vx + 4, vy + 1, '#54415a', 1.6);
    // Arrow shaft.
    A.line(ctx, vx - dir * 14, vy, vx + dir * 13, vy, '#ffd478', 3.2);
    A.line(ctx, vx - dir * 14, vy, vx + dir * 13, vy, '#72513c', 1, 'butt');
    // Arrowhead.
    A.poly(ctx, [[vx + dir * 14, vy], [vx + dir * 6, vy - 5], [vx + dir * 8, vy], [vx + dir * 6, vy + 5]], '#ffd478', '#72513c', 1.2);
    // Tail feathers.
    A.poly(ctx, [[vx - dir * 14, vy], [vx - dir * 19, vy - 5], [vx - dir * 16, vy], [vx - dir * 19, vy + 5]], '#ffd478', '#72513c', 1.2);
    A.circle(ctx, vx, vy, 2.2, '#ffd478', '#72513c', 1);
  }

  function drawTree(ctx, x, baseY, scale, colors) {
    ctx.save();
    ctx.translate(x, baseY);
    ctx.scale(scale, scale);
    A.line(ctx, 0, 0, 0, -22, '#684538', 5);
    A.circle(ctx, -7, -31, 15, colors[0]);
    A.circle(ctx, 8, -35, 16, colors[1]);
    A.circle(ctx, 0, -46, 16, colors[2]);
    A.circle(ctx, -12, -43, 11, colors[1]);
    A.circle(ctx, -3, -40, 10, 'rgba(255,255,255,0.08)');
    // Warm rim light on the sun side.
    ctx.strokeStyle = 'rgba(255,224,160,0.4)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(4, -38, 17, -1.2, 0.2);
    ctx.stroke();
    ctx.restore();
  }

  function drawTown(ctx, alt) {
    // Winding pale path.
    ctx.beginPath();
    ctx.moveTo(162, 322);
    ctx.quadraticCurveTo(210, 314, 254, 318);
    ctx.quadraticCurveTo(320, 324, 402, 320);
    ctx.strokeStyle = '#f2dfbd';
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,248,230,0.5)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // ---- Left civic tower.
    DT.fillRoundRect(ctx, 204, 286, 34, 29, 2, '#f0d5b4');
    DT.fillRoundRect(ctx, 204, 286, 34, 5, 2, '#d8b896');
    A.poly(ctx, [[198, 288], [221, 266], [244, 288]], '#d9735f', '#8d4352', 1.8);
    A.line(ctx, 221, 266, 221, 252, '#5c404e', 2);
    A.poly(ctx, [[221, 252], [236, 257], [221, 262]], '#2d9997');
    A.archPath(ctx, 211, 274, 8, 12);
    ctx.fillStyle = '#ffd67e';
    ctx.fill();
    A.archPath(ctx, 224, 274, 8, 12);
    ctx.fillStyle = '#ffd67e';
    ctx.fill();
    A.archPath(ctx, 216, 300, 10, 15);
    ctx.fillStyle = '#3d4c69';
    ctx.fill();

    // ---- Centre cottage (roof colour difference).
    DT.fillRoundRect(ctx, 257, 288, 56, 30, 2, '#f7e2c4');
    DT.fillRoundRect(ctx, 257, 288, 56, 5, 2, 'rgba(160,106,94,0.25)');
    // Chimney behind roof.
    DT.fillRoundRect(ctx, 298, 266, 9, 22, 2, '#9a5d52');
    DT.fillRoundRect(ctx, 296, 264, 13, 5, 2, '#c1806b');
    // Smoke.
    A.circle(ctx, 303, 258, 4.5, 'rgba(255,246,234,0.65)');
    A.circle(ctx, 309, 250, 5.5, 'rgba(255,246,234,0.5)');
    A.circle(ctx, 304, 242, 4.2, 'rgba(255,246,234,0.34)');
    // Roof.
    const roofColor = alt.has('cottage-roof') ? '#2d9997' : '#e7685a';
    const roofLight = alt.has('cottage-roof') ? '#5ac1b5' : '#ff9480';
    const roofDark = alt.has('cottage-roof') ? '#1f6f7a' : '#b34850';
    const roofG = A.linear(ctx, 250, 262, 320, 296, [[0, roofDark], [0.45, roofColor], [0.78, roofColor], [1, roofDark]]);
    A.poly(ctx, [[246, 291], [285, 262], [324, 291]], roofG, '#743a4c', 2);
    // Roof tiles.
    ctx.save();
    A.poly(ctx, [[246, 291], [285, 262], [324, 291]], null);
    ctx.beginPath();
    ctx.moveTo(246, 291);
    ctx.lineTo(285, 262);
    ctx.lineTo(324, 291);
    ctx.closePath();
    ctx.clip();
    ctx.strokeStyle = 'rgba(255,240,220,0.22)';
    ctx.lineWidth = 1.4;
    for (let y = 272; y <= 292; y += 7) {
      ctx.beginPath();
      ctx.moveTo(246, y + 3);
      ctx.quadraticCurveTo(285, y - 2, 324, y + 3);
      ctx.stroke();
    }
    for (let x = 258; x <= 314; x += 11) {
      ctx.beginPath();
      ctx.moveTo(285 + (x - 285) * 0.2, 264);
      ctx.lineTo(x, 294);
      ctx.stroke();
    }
    // Roof highlight.
    A.line(ctx, 285, 263, 320, 289, DT.rgba(roofLight, 0.55), 1.8);
    ctx.restore();
    // Round attic window.
    A.circle(ctx, 285, 279, 6.5, '#ffd67e', '#7c4b4a', 1.4);
    A.line(ctx, 285, 273, 285, 285, '#7c4b4a', 1.1);
    A.line(ctx, 279, 279, 291, 279, '#7c4b4a', 1.1);
    // Windows and door.
    DT.fillRoundRect(ctx, 263, 294, 12, 13, 2, '#ffd67e');
    DT.fillRoundRect(ctx, 292, 294, 12, 13, 2, '#ffd67e');
    A.line(ctx, 269, 294, 269, 307, '#8f5a4b', 1.4);
    A.line(ctx, 263, 300.5, 275, 300.5, '#8f5a4b', 1.4);
    A.line(ctx, 298, 294, 298, 307, '#8f5a4b', 1.4);
    A.line(ctx, 292, 300.5, 304, 300.5, '#8f5a4b', 1.4);
    DT.fillRoundRect(ctx, 278, 302, 13, 16, 2, '#3a5b71');
    A.circle(ctx, 288, 311, 1.4, '#ffd67e');
    // Flower box.
    DT.fillRoundRect(ctx, 290, 307, 16, 4, 1.5, '#9a5d52');
    for (let i = 0; i < 4; i++) A.circle(ctx, 292 + i * 4, 305.5, 1.9, i % 2 ? '#ffb0a2' : '#ffe17e');

    // ---- Right cottage.
    DT.fillRoundRect(ctx, 330, 293, 56, 28, 2, '#f3d9bd');
    DT.fillRoundRect(ctx, 330, 293, 56, 5, 2, 'rgba(150,100,98,0.22)');
    DT.fillRoundRect(ctx, 368, 272, 9, 22, 2, '#96594f');
    DT.fillRoundRect(ctx, 366, 270, 13, 5, 2, '#bf7e69');
    A.circle(ctx, 373, 264, 4.2, 'rgba(255,246,234,0.6)');
    A.circle(ctx, 379, 257, 5, 'rgba(255,246,234,0.42)');
    A.poly(ctx, [[319, 296], [358, 268], [396, 296]], A.linear(ctx, 320, 268, 396, 298, [[0, '#c58a45'], [0.45, '#e5ad58'], [1, '#a8703c']]), '#7e4a46', 2);
    // Tile texture.
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(319, 296);
    ctx.lineTo(358, 268);
    ctx.lineTo(396, 296);
    ctx.closePath();
    ctx.clip();
    ctx.strokeStyle = 'rgba(255,238,204,0.28)';
    ctx.lineWidth = 1.3;
    for (let y = 277; y <= 296; y += 7) {
      ctx.beginPath();
      ctx.moveTo(319, y + 3);
      ctx.quadraticCurveTo(358, y - 1, 396, y + 3);
      ctx.stroke();
    }
    ctx.restore();
    A.circle(ctx, 358, 284, 5.5, '#ffd67e', '#7a4d46', 1.3);
    DT.fillRoundRect(ctx, 337, 301, 12, 12, 2, '#ffd67e');
    DT.fillRoundRect(ctx, 368, 301, 12, 12, 2, '#ffd67e');
    A.line(ctx, 374, 301, 374, 313, '#8f5a4b', 1.3);
    A.line(ctx, 368, 307, 380, 307, '#8f5a4b', 1.3);
    DT.fillRoundRect(ctx, 352, 305, 12, 16, 2, '#7a4a50');
    A.circle(ctx, 361, 313, 1.3, '#ffd67e');

    // Bushes and trees around the houses.
    A.circle(ctx, 250, 316, 11, '#4f8f62');
    A.circle(ctx, 241, 319, 8, '#63a371');
    A.circle(ctx, 259, 320, 7, '#417e5a');
    A.circle(ctx, 320, 318, 10, '#4c8c62');
    A.circle(ctx, 328, 321, 7, '#63a371');
    drawTree(ctx, 402, 323, 0.95, ['#3f7f5b', '#4f9468', '#3b7658']);
    drawTree(ctx, 196, 317, 0.52, ['#427f5c', '#54986b', '#3a7356']);
    // Tiny flowers on the lawn.
    const rng = DT.mulberry32(329);
    for (let i = 0; i < 14; i++) {
      const x = 182 + rng() * 230;
      const y = 319 + rng() * 16;
      A.circle(ctx, x, y, 1.7, i % 3 === 0 ? '#fff0a8' : i % 3 === 1 ? '#ffb0aa' : '#ffffff');
    }
  }

  function drawPierAndBoat(ctx, alt) {
    // Dock posts hanging below the pier.
    for (const post of [[396, 322, 44], [450, 316, 52]]) {
      const pg = A.linear(ctx, post[0] - 5, 0, post[0] + 5, 0, [[0, '#684240'], [0.5, '#a2664d'], [1, '#57363b']]);
      DT.fillRoundRect(ctx, post[0] - 5, post[1], 10, post[2], 3, pg);
      DT.fillRoundRect(ctx, post[0] - 6, post[1], 12, 5, 2, '#c1875e');
    }
    // Deck planks.
    const deck = A.linear(ctx, 0, 322, 0, 336, [[0, '#d39a65'], [0.5, '#b87c52'], [1, '#85533c']]);
    A.poly(ctx, [[378, 322], [476, 322], [476, 336], [384, 336]], deck, '#6a4038', 1.5);
    for (let x = 392; x < 474; x += 9) {
      A.line(ctx, x, 323, x, 335, 'rgba(72,42,36,0.35)', 1.3);
    }
    A.line(ctx, 380, 324, 475, 324, 'rgba(255,222,176,0.55)', 2);
    // Rails on the deck side? A small upright lantern at the pier start.
    A.line(ctx, 388, 322, 388, 306, '#6b443c', 3);
    A.circle(ctx, 388, 303, 3.6, '#ffe08e', '#8a5c3c', 1.2);
    A.glow(ctx, 388, 303, 18, '#ffd27a', 0.4);

    // Life ring on the end post (difference: removed in the variant).
    if (!alt.has('pier-ring')) {
      const rx = 450;
      const ry = 342;
      A.glow(ctx, rx, ry, 24, '#fff0dc', 0.2);
      A.circle(ctx, rx, ry, 12.5, '#fff8ec', '#7f4c3c', 1.8);
      ctx.save();
      ctx.beginPath();
      ctx.arc(rx, ry, 12.5, 0, Math.PI * 2);
      ctx.arc(rx, ry, 6, 0, Math.PI * 2, true);
      ctx.clip('evenodd');
      for (const q of [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2]) {
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(q + Math.PI / 4);
        ctx.fillStyle = '#e45f55';
        ctx.fillRect(-4.5, -14, 9, 28);
        ctx.restore();
      }
      ctx.restore();
      A.circle(ctx, rx, ry, 5.8, '#bd8a62', '#7f4c3c', 1.4);
    }

    // Mooring rope from the post to the bow.
    A.quad(ctx, 452, 326, 468, 342, 486, 330, '#d9b17a', 2.2);

    // ---------------- Sailboat
    // Cloud tufts nestling the hull.
    puff(ctx, 548, 360, 1.05, '#fff2e4', '#ecc5b8', 0.95);

    // Shadow under the boat.
    A.ellipse(ctx, 548, 357, 68, 8, 0, 'rgba(70,48,84,0.24)');

    // Mast.
    A.line(ctx, 540, 334, 540, 210, '#5e3e45', 5);
    A.line(ctx, 538.5, 332, 538.5, 212, 'rgba(255,204,150,0.4)', 1.5);

    // Rigging.
    A.line(ctx, 540, 216, 610, 322, 'rgba(73,52,74,0.6)', 1.3);
    A.line(ctx, 540, 228, 492, 304, 'rgba(73,52,74,0.5)', 1.1);

    // Jib sail (left of mast).
    const jibG = A.linear(ctx, 492, 240, 535, 310, [[0, '#fff7e6'], [0.55, '#ffe9c8'], [1, '#efc7a2']]);
    A.poly(ctx, [[532, 240], [490, 303], [530, 311]], jibG, '#a06a68', 1.8);
    A.line(ctx, 530, 248, 523, 309, 'rgba(154,104,98,0.35)', 1.3);
    A.line(ctx, 522, 262, 507, 305, 'rgba(154,104,98,0.28)', 1.2);

    // Main sail (right of mast).
    const mainG = A.linear(ctx, 545, 224, 590, 312, [[0, '#fff8e8'], [0.55, '#ffebcf'], [1, '#ecc4a0']]);
    A.poly(ctx, [[547, 224], [592, 306], [548, 313]], mainG, '#a06a68', 1.8);
    A.line(ctx, 549, 236, 581, 300, 'rgba(154,104,98,0.32)', 1.3);
    A.line(ctx, 549, 268, 568, 306, 'rgba(154,104,98,0.26)', 1.2);
    // Soft sail highlight.
    A.line(ctx, 549, 232, 575, 280, 'rgba(255,255,255,0.5)', 2.2);
    // Boom.
    A.line(ctx, 544, 312, 595, 307, '#6a4446', 4);
    // Emblem on the main sail (difference: present on the left, absent on the right).
    if (!alt.has('sail-emblem')) {
      const ex = 560;
      const ey = 288;
      A.glow(ctx, ex, ey, 22, '#ffd166', 0.35);
      A.circle(ctx, ex, ey, 8.4, '#f4b84c', '#a86b32', 1.4);
      A.star(ctx, ex, ey, 6, 2.8, 8, 0, '#ffe6a0');
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.2;
        A.circle(ctx, ex + Math.cos(a) * 12.5, ey + Math.sin(a) * 12.5, 1.8, '#e77658');
      }
    }
    // Pennant at the masthead.
    ctx.save();
    ctx.translate(541, 211);
    const pen = A.linear(ctx, 0, 0, 26, 8, [[0, '#42bbb2'], [1, '#1e7f88']]);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(12, -4, 26, 2);
    ctx.quadraticCurveTo(15, 8, 4, 15);
    ctx.closePath();
    ctx.fillStyle = pen;
    ctx.fill();
    ctx.strokeStyle = '#195f6e';
    ctx.lineWidth = 1.3;
    ctx.stroke();
    ctx.restore();

    // Hull.
    const hullG = A.linear(ctx, 0, 322, 0, 360, [
      [0, '#e77862'],
      [0.45, '#cb5552'],
      [1, '#8e3a4f'],
    ]);
    ctx.beginPath();
    ctx.moveTo(477, 331);
    ctx.quadraticCurveTo(548, 342, 617, 319);
    ctx.lineTo(609, 341);
    ctx.quadraticCurveTo(566, 359, 512, 355);
    ctx.quadraticCurveTo(490, 350, 477, 331);
    ctx.closePath();
    ctx.fillStyle = hullG;
    ctx.fill();
    ctx.strokeStyle = '#753b4e';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Cream gunwale stripe.
    ctx.beginPath();
    ctx.moveTo(484, 334);
    ctx.quadraticCurveTo(550, 343, 612, 324);
    ctx.strokeStyle = '#ffedd2';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    // Hull plank lines.
    ctx.strokeStyle = 'rgba(104,42,58,0.32)';
    ctx.lineWidth = 1.3;
    A.quad(ctx, 496, 342, 552, 352, 604, 335, 'rgba(104,42,58,0.32)', 1.3);
    // Portholes.
    for (const p of [[506, 341], [532, 344], [558, 344]]) {
      A.circle(ctx, p[0], p[1], 3.6, '#ffe08d', '#763c48', 1.2);
      A.circle(ctx, p[0] - 0.8, p[1] - 0.8, 1.1, 'rgba(255,255,255,0.6)');
    }
    // Little bowsprit.
    A.line(ctx, 613, 320, 632, 308, '#6a4446', 3.2);
  }

  function drawForegroundClouds(ctx, alt) {
    // Layered cloud sea across the bottom.
    puff(ctx, 16, 436, 2.15, '#fff0e0', '#edc4b9', 1);
    puff(ctx, 186, 458, 2.1, '#fde9d9', '#e8bfb4', 1);
    puff(ctx, 322, 476, 2.35, '#fcedde', '#e9c2b7', 1);
    puff(ctx, 468, 466, 2.15, '#fde9da', '#e8bfb4', 1);
    puff(ctx, 620, 440, 2.15, '#fff1e2', '#edc6bb', 1);
    puff(ctx, 104, 486, 2.4, '#fff5ea', '#eec9be', 1);
    puff(ctx, 402, 498, 2.5, '#fff4e8', '#edc8bd', 1);
    puff(ctx, 606, 490, 2.2, '#fff2e5', '#ecc6bc', 1);

    // Extra little cloud puff in the middle (difference: present on the left only).
    if (!alt.has('cloud-puff')) {
      ctx.save();
      A.cloud(ctx, 318, 442, 0.63, '#fff6ec', 0.98);
      // A tiny curl to give the puff a memorable silhouette.
      ctx.strokeStyle = 'rgba(203,148,132,0.55)';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(317, 438, 7, 0.2, Math.PI * 1.55);
      ctx.stroke();
      A.circle(ctx, 317, 438, 2.1, 'rgba(255,255,255,0.9)');
      ctx.restore();
    }

    // A few warm sparkles over the cloud tops.
    A.star4(ctx, 150, 430, 4, '#fff6da', 0.7);
    A.star4(ctx, 500, 444, 3.6, '#fff6da', 0.6);
    A.star4(ctx, 584, 414, 3.2, '#fff6da', 0.55);
  }

  function drawAtmosphere(ctx) {
    // Cast glow from the sun across the lower scene.
    A.glow(ctx, 562, 102, 240, '#ffe4ae', 0.12);

    const v = ctx.createRadialGradient(320, 238, 180, 320, 248, 420);
    v.addColorStop(0, 'rgba(18,26,60,0)');
    v.addColorStop(0.72, 'rgba(18,26,60,0.08)');
    v.addColorStop(1, 'rgba(18,24,58,0.34)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, 640, 480);
    // Warm bottom haze so the cloud sea stays soft.
    const b = ctx.createLinearGradient(0, 440, 0, 480);
    b.addColorStop(0, 'rgba(255,225,200,0)');
    b.addColorStop(1, 'rgba(128,88,110,0.18)');
    ctx.fillStyle = b;
    ctx.fillRect(0, 440, 640, 40);
  }

  function draw(ctx, alt) {
    ctx.save();
    drawSky(ctx);
    drawDistantIslets(ctx);
    drawAirship(ctx, alt);
    if (!alt.has('sky-gull')) drawSkyGull(ctx);
    drawBackClouds(ctx);
    drawIsland(ctx, alt);
    drawWaterfall(ctx);
    drawLighthouse(ctx, alt);
    drawTown(ctx, alt);
    drawPierAndBoat(ctx, alt);
    drawForegroundClouds(ctx, alt);
    drawAtmosphere(ctx);
    ctx.restore();
  }

  DT.registerScene({
    id: 'sky-harbor',
    title: 'Sky Harbor',
    difficulty: 'Hard',
    pips: 3,
    blurb: 'A harbor adrift above the clouds, lit by a low golden sun.',
    time: 76,
    accent: '#ffbf7a',
    differences: [
      { id: 'sky-gull', label: 'Lone gull', x: 252, y: 83, r: 36 },
      { id: 'vane-arrow', label: 'Weather vane', x: 147, y: 149, r: 36 },
      { id: 'airship-stripes', label: 'Airship stripe', x: 356, y: 112, r: 40 },
      { id: 'cottage-roof', label: 'Cottage roof', x: 285, y: 279, r: 40 },
      { id: 'sail-emblem', label: 'Sail emblem', x: 558, y: 287, r: 38 },
      { id: 'pier-ring', label: 'Life ring', x: 450, y: 342, r: 36 },
      { id: 'cloud-puff', label: 'Cloud puff', x: 318, y: 441, r: 38 },
    ],
    draw: draw,
  });
})();
