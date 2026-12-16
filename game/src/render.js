// All Canvas 2D drawing: backgrounds, HUD, scene panels, found markers, hint pulse,
// click effects, dock, title, pause, round-clear and results screens.
(function () {
  'use strict';

  const DT = window.DT;
  const A = DT.Art;
  const P = DT.PANEL;
  const D = DT.DOCK;

  const CREAM = '#f6f0e4';
  const MUTED = '#9db4ba';
  const ACCENT = '#64f0c2';
  const GOLD = '#ffd166';
  const CORAL = '#ff8a78';
  const INK = '#13252a';

  const sceneCache = new Map();

  // ---- scene bitmap cache (2x for the panels, 1x for postcards) ----------------

  function getSceneCanvas(scene, side, small) {
    const key = scene.id + ':' + side + (small ? ':s' : '');
    if (sceneCache.has(key)) return sceneCache.get(key);
    const c = document.createElement('canvas');
    const res = small ? 1 : 2;
    c.width = 640 * res;
    c.height = 480 * res;
    const g = c.getContext('2d');
    g.scale(res, res);
    const active = new Set();
    if (side === 1) {
      for (const d of scene.differences) active.add(d.id);
    }
    scene.draw(g, active);
    sceneCache.set(key, c);
    return c;
  }

  // ---- small vector icons -----------------------------------------------------

  function drawCheck(ctx, x, y, size, color, lw) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = lw || 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x - size * 0.5, y + size * 0.02);
    ctx.lineTo(x - size * 0.12, y + size * 0.4);
    ctx.lineTo(x + size * 0.55, y - size * 0.4);
    ctx.stroke();
    ctx.restore();
  }

  function drawBrandMark(ctx, cx, cy, scale) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.shadowColor = 'rgba(80,240,200,0.35)';
    ctx.shadowBlur = 16;
    const g = A.linear(ctx, -21, -21, 21, 21, [[0, '#3db7ac'], [0.5, '#1d7d82'], [1, '#124c5d']]);
    DT.fillRoundRect(ctx, -21, -21, 42, 42, 13, g);
    ctx.shadowBlur = 0;
    DT.strokeRoundRect(ctx, -20, -20, 40, 40, 12, 'rgba(170,255,232,0.45)', 1.5);
    // Lens with crosshair ticks and a sparkle.
    A.circle(ctx, -1.5, -1.5, 10.5, 'rgba(6,22,28,0.42)', '#9afbe0', 2.8);
    A.line(ctx, 6.2, 6.2, 13.2, 13.2, '#9afbe0', 3.6);
    A.circle(ctx, -1.5, -1.5, 2.2, '#ffe08a');
    A.star4(ctx, 8, -11, 4, '#ffe08a', 0.95);
    for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) {
      const dx = Math.cos(a);
      const dy = Math.sin(a);
      A.line(ctx, -1.5 + dx * 12.5, -1.5 + dy * 12.5, -1.5 + dx * 15.6, -1.5 + dy * 15.6, 'rgba(186,255,236,0.85)', 1.8);
    }
    ctx.restore();
  }

  function drawSoundIcon(ctx, cx, cy, muted, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-9, -3.3);
    ctx.lineTo(-4.5, -3.3);
    ctx.lineTo(1.5, -8.5);
    ctx.lineTo(1.5, 8.5);
    ctx.lineTo(-4.5, 3.3);
    ctx.lineTo(-9, 3.3);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    if (!muted) {
      ctx.beginPath();
      ctx.arc(2.5, 0, 5, -0.85, 0.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(2.5, 0, 9.2, -0.8, 0.8);
      ctx.stroke();
    } else {
      ctx.strokeStyle = CORAL;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(5, -5.5);
      ctx.lineTo(13, 5.5);
      ctx.moveTo(13, -5.5);
      ctx.lineTo(5, 5.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPauseIcon(ctx, cx, cy, color) {
    ctx.save();
    ctx.fillStyle = color;
    DT.fillRoundRect(ctx, cx - 6, cy - 7, 4.2, 14, 1.6, color);
    DT.fillRoundRect(ctx, cx + 1.8, cy - 7, 4.2, 14, 1.6, color);
    ctx.restore();
  }

  function drawFlame(ctx, x, y, scale, active) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = active ? '#ff9b4c' : 'rgba(255,255,255,0.24)';
    ctx.beginPath();
    ctx.moveTo(0, 8);
    ctx.bezierCurveTo(-8, 5, -7, -2, -1.5, -8);
    ctx.bezierCurveTo(-1.5, -2, 3, -3, 1.5, -10.5);
    ctx.bezierCurveTo(8.5, -3, 9, 5, 0, 8);
    ctx.closePath();
    ctx.fill();
    if (active) {
      ctx.fillStyle = '#ffe08a';
      ctx.beginPath();
      ctx.moveTo(0.5, 7);
      ctx.bezierCurveTo(-3.5, 5, -3.5, 0.5, 0, -2.5);
      ctx.bezierCurveTo(4, 0.5, 4.2, 5, 0.5, 7);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBulb(ctx, x, y, color, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(0, -2.5, 7.2, 0, Math.PI * 2);
    ctx.stroke();
    A.line(ctx, -3.8, 5.6, 3.8, 5.6, color, 2.2);
    A.line(ctx, -2.4, 9.2, 2.4, 9.2, color, 2.2);
    // Rays.
    for (const a of [-2.55, -1.57, -0.6]) {
      const dx = Math.cos(a);
      const dy = Math.sin(a);
      A.line(ctx, dx * 10.4, -2.5 + dy * 10.4, dx * 13.4, -2.5 + dy * 13.4, color, 2.1);
    }
    ctx.restore();
  }

  function drawKeycap(ctx, x, y, w, h, label, fill, textColor, border) {
    DT.fillRoundRect(ctx, x, y, w, h, 7, fill);
    DT.strokeRoundRect(ctx, x + 0.5, y + 0.5, w - 1, h - 1, 6.5, border, 1.3);
    DT.drawText(ctx, label, x + w / 2, y + h / 2 + 1, { size: 12, weight: 700, fill: textColor, align: 'center', baseline: 'middle' });
  }

  // ---- shared panels ----------------------------------------------------------

  function drawVignetteOverlay(ctx) {
    const g = ctx.createRadialGradient(640, 340, 380, 640, 340, 860);
    g.addColorStop(0, 'rgba(2,8,12,0)');
    g.addColorStop(1, 'rgba(2,8,12,0.46)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, DT.W, DT.H);
  }

  function drawBackground(ctx, rich) {
    const bg = A.linear(ctx, 0, 0, 0, 720, [
      [0, '#06141c'],
      [0.48, '#0a2029'],
      [1, '#07151d'],
    ]);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1280, 720);

    A.glow(ctx, 120, 60, 560, '#1e6b73', 0.34);
    A.glow(ctx, 1180, 660, 560, '#47316f', 0.28);
    A.glow(ctx, 640, 710, 420, '#c47b42', 0.08);

    // Faint dot lattice.
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.045)';
    for (let gy = 16; gy < 720; gy += 38) {
      for (let gx = 16; gx < 1280; gx += 38) {
        ctx.beginPath();
        ctx.arc(gx + ((gy / 38) % 2 ? 19 : 0), gy, 1.15, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // Decorative botanical line work in the corners.
    ctx.save();
    ctx.globalAlpha = 0.5;
    for (const l of [[-10, 640, 180, 44, -0.62, '#2f7d7a', 0.14], [-4, 706, 220, 54, -0.42, '#3d8f86', 0.12], [1288, 80, 190, 48, Math.PI + 0.5, '#5b6ea8', 0.14], [1290, 150, 220, 52, Math.PI + 0.34, '#6b5ca3', 0.11]]) {
      A.leaf(ctx, l[0], l[1], l[2], l[3], l[4], DT.rgba(l[5], l[6]), null);
    }
    ctx.restore();

    // Scattered pinprick stars.
    const rng = DT.mulberry32(9001);
    for (let i = 0; i < 46; i++) {
      const x = rng() * 1280;
      const y = rng() * 720;
      ctx.globalAlpha = 0.08 + rng() * 0.16;
      A.circle(ctx, x, y, 0.7 + rng() * 1.3, i % 4 === 0 ? '#ffe4ab' : '#d9f4ff');
    }
    ctx.globalAlpha = 1;

    if (rich) {
      // Orbit lines and a big soft moon-glow on the right for the title/results stage.
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.045)';
      ctx.lineWidth = 1.4;
      for (const r of [260, 350, 450]) {
        ctx.beginPath();
        ctx.arc(930, 350, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
      A.glow(ctx, 930, 340, 360, '#2e7f86', 0.2);
      A.glow(ctx, 1080, 180, 260, '#6f4aa8', 0.16);
      A.glow(ctx, 160, 560, 300, '#c1844e', 0.1);
    }
  }

  // ---- stage header / timer ---------------------------------------------------

  function setSpacedLabel(ctx, text, x, y, spacing, color, align, size, weight) {
    DT.setFont(ctx, size || 9.5, weight || 700, DT.FONT_UI);
    ctx.fillStyle = color;
    DT.spacedText(ctx, text, x, y, spacing, align || 'left');
  }

  function drawHeader(ctx, game) {
    drawBrandMark(ctx, 46, 40, 0.95);
    DT.drawText(ctx, 'DOUBLE TAKE', 78, 39, { size: 24, weight: 700, family: DT.FONT_DISPLAY, fill: CREAM, shadow: 'rgba(0,0,0,0.35)', shadowBlur: 6, shadowOffsetY: 2 });
    setSpacedLabel(ctx, 'SPOT THE DIFFERENCE', 79, 57, 2.1, 'rgba(124,240,208,0.86)', 'left', 9, 700);

    const r = game.round;
    const scene = r ? r.scene : DT.scenes[0];
    const idx = r ? r.index : 0;
    const freePlay = game.run.mode === 'free';
    const headerLabel = (freePlay ? 'FREE PLAY' : 'ROUND ' + (idx + 1) + ' OF ' + DT.scenes.length) + '   ·   ' + scene.difficulty.toUpperCase() + '   ·   ' + scene.differences.length + ' DIFFERENCES';
    setSpacedLabel(ctx, headerLabel, 640, 24, 1.8, 'rgba(255,224,162,0.9)', 'center', 10, 700);
    DT.drawText(ctx, scene.title, 640, 55, { size: 27, weight: 700, family: DT.FONT_DISPLAY, fill: CREAM, align: 'center', shadow: 'rgba(0,0,0,0.35)', shadowBlur: 8, shadowOffsetY: 2 });

    // Score card.
    DT.fillRoundRect(ctx, 886, 15, 132, 50, 14, 'rgba(255,255,255,0.055)');
    DT.strokeRoundRect(ctx, 886.5, 15.5, 131, 49, 13.5, 'rgba(255,255,255,0.1)', 1);
    setSpacedLabel(ctx, 'SCORE', 900, 32, 1.7, MUTED, 'left', 9, 700);
    DT.drawText(ctx, DT.formatScore(game.run.totalScore), 900, 53, { size: 24, weight: 700, family: DT.FONT_DISPLAY, fill: CREAM });

    // Streak card.
    DT.fillRoundRect(ctx, 1032, 15, 114, 50, 14, 'rgba(255,255,255,0.055)');
    DT.strokeRoundRect(ctx, 1032.5, 15.5, 113, 49, 13.5, 'rgba(255,255,255,0.1)', 1);
    setSpacedLabel(ctx, 'STREAK', 1046, 32, 1.7, MUTED, 'left', 9, 700);
    const streak = game.run.streak || 0;
    drawFlame(ctx, 1051, 43, 0.86, streak > 0);
    DT.drawText(ctx, '×' + streak, 1064, 52, { size: 21, weight: 700, family: DT.FONT_DISPLAY, fill: streak > 1 ? GOLD : CREAM });

    // Round icon buttons.
    const hoverMute = hitButton(game, game.pointer.x, game.pointer.y) === 'mute';
    drawRoundButton(ctx, 1180, 40, 22, hoverMute, false, function () {
      drawSoundIcon(ctx, 1180, 40, DT.Audio.muted, hoverMute ? '#ffffff' : CREAM);
    });
    const canPause = game.state === 'playing' || game.state === 'paused';
    const hoverPause = hitButton(game, game.pointer.x, game.pointer.y) === 'pause';
    drawRoundButton(ctx, 1232, 40, 22, hoverPause, !canPause, function () {
      drawPauseIcon(ctx, 1232, 40, hoverPause ? '#ffffff' : CREAM);
    });
  }

  function drawRoundButton(ctx, cx, cy, r, hover, disabled, drawIcon) {
    ctx.save();
    if (disabled) ctx.globalAlpha *= 0.45;
    A.circle(ctx, cx, cy, r, hover ? 'rgba(255,255,255,0.13)' : 'rgba(255,255,255,0.055)', hover ? 'rgba(255,255,255,0.3)' : 'rgba(255,255,255,0.12)', 1.3);
    drawIcon();
    ctx.restore();
  }

  function timerFillColor(frac) {
    if (frac > 0.5) {
      const t = (1 - frac) / 0.5;
      return DT.mixHex('#64f0c2', '#a8ecc6', t * 0.6);
    }
    if (frac > 0.25) {
      const t = (0.5 - frac) / 0.25;
      return DT.mixHex('#a8ecc6', '#ffd166', t);
    }
    const t = DT.clamp((0.25 - frac) / 0.25, 0, 1);
    return DT.mixHex('#ffd166', '#ff7c6d', t);
  }

  function drawTimer(ctx, game) {
    const r = game.round;
    if (!r) return;
    const frac = DT.clamp(r.timeLeft / r.timeMax, 0, 1);
    const low = r.timeLeft <= 10;
    const pulse = 0.5 + 0.5 * Math.sin(game.time * 8.5);
    const timeColor = low ? DT.mixHex('#ff9c8d', '#ff6f61', pulse) : CREAM;

    // Clock icon.
    ctx.save();
    ctx.strokeStyle = low ? '#ff9c8d' : MUTED;
    ctx.lineWidth = 1.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(32, 89, 7.3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(32, 84.6);
    ctx.lineTo(32, 89);
    ctx.lineTo(35.6, 90.8);
    ctx.stroke();
    ctx.restore();
    setSpacedLabel(ctx, 'TIME', 47, 92.5, 1.8, low ? '#ffa797' : MUTED, 'left', 9.5, 700);
    DT.drawText(ctx, DT.formatTime(r.timeLeft), 143, 95, { size: 15, weight: 700, family: DT.FONT_DISPLAY, fill: timeColor, align: 'right' });

    // Track.
    const bx = 156;
    const by = 82;
    const bw = 1100;
    const bh = 14;
    DT.fillRoundRect(ctx, bx, by, bw, bh, 7, 'rgba(255,255,255,0.075)');
    DT.strokeRoundRect(ctx, bx + 0.5, by + 0.5, bw - 1, bh - 1, 6.5, 'rgba(255,255,255,0.08)', 1);

    ctx.save();
    DT.roundRectPath(ctx, bx, by, bw, bh, 7);
    ctx.clip();
    const color = timerFillColor(frac);
    const fillW = (bw - 4) * frac;
    if (fillW > 0.5) {
      const fg = A.linear(ctx, bx, 0, bx + bw, 0, [[0, color], [1, DT.mixHex('#ffffff', '#7df7d0', 0.25)]]);
      DT.fillRoundRect(ctx, bx + 2, by + 2, fillW, bh - 4, 5, color);
      // Soft bright top edge and diagonal sheen stripes.
      ctx.globalAlpha = 0.35;
      DT.fillRoundRect(ctx, bx + 2, by + 2.5, fillW, 3, 1.5, '#ffffff');
      ctx.globalAlpha = 0.10;
      ctx.fillStyle = '#ffffff';
      for (let x = bx - 20; x < bx + fillW + 20; x += 22) {
        ctx.beginPath();
        ctx.moveTo(x, by + bh);
        ctx.lineTo(x + 10, by + bh);
        ctx.lineTo(x + 24, by);
        ctx.lineTo(x + 14, by);
        ctx.closePath();
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (fillW > 8) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 12 + pulse * (low ? 10 : 3);
        A.circle(ctx, bx + 2 + fillW - 5, by + bh / 2, 3.6, '#ffffff');
      }
    }
    // Second ticks.
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(4,14,20,0.35)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 10; i++) {
      const x = bx + (bw * i) / 10;
      ctx.beginPath();
      ctx.moveTo(x, by + 3);
      ctx.lineTo(x, by + bh - 3);
      ctx.stroke();
    }
    if (low) {
      ctx.fillStyle = 'rgba(255,92,80,' + (0.06 + pulse * 0.12) + ')';
      ctx.fillRect(bx, by, bw, bh);
    }
    ctx.restore();
  }

  // ---- scene panels, markers, hint, effects -----------------------------------

  function drawFoundMarker(ctx, cx, cy, age, time, order, scale) {
    const k = age < 0 ? 1 : age >= 0.5 ? 1 : DT.easeOutBack(DT.clamp(age / 0.45, 0, 1));
    const s = (scale || 1) * k;
    ctx.save();
    ctx.translate(cx, cy);
    if (age >= 0 && age < 0.62) {
      const p = DT.clamp(age / 0.62, 0, 1);
      ctx.save();
      ctx.strokeStyle = DT.rgba(ACCENT, (1 - p) * 0.9);
      ctx.lineWidth = 3.6 * (1 - p) + 0.8;
      ctx.beginPath();
      ctx.arc(0, 0, (18 + DT.easeOutCubic(p) * 36) * (scale || 1), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.scale(s, s);
    const pulse = 0.5 + 0.5 * Math.sin(time * 2.2 + order * 0.9);
    A.glow(ctx, 0, 0, 30, ACCENT, 0.22 + 0.08 * pulse);
    ctx.save();
    ctx.shadowColor = 'rgba(100,242,196,0.9)';
    ctx.shadowBlur = 13;
    A.circle(ctx, 0, 0, 17.4, 'rgba(4,20,26,0.66)', '#6ff3c5', 3.3);
    ctx.restore();
    A.circle(ctx, 0, 0, 13.2, null, 'rgba(255,255,255,0.42)', 1.15);
    ctx.strokeStyle = DT.rgba(ACCENT, 0.24 + 0.26 * pulse);
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 22 + pulse * 2.2, 0, Math.PI * 2);
    ctx.stroke();
    drawCheck(ctx, 0.5, 0, 16, '#f5fffa', 3.8);
    ctx.restore();
  }

  function drawHintPulse(ctx, cx, cy, r, time, hint, px, py, pw, ph) {
    const age = time - hint.start;
    let alpha = 1;
    if (hint.dur < 10) {
      alpha = Math.min(1, age / 0.16, Math.max(0, (hint.dur - age) / 0.3));
    }
    alpha = DT.clamp(alpha, 0, 1);
    if (alpha <= 0) return;
    const phase = 0.5 + 0.5 * Math.sin(time * 7.2);
    const R = r * (1.03 + 0.07 * phase) + 4;
    ctx.save();
    ctx.globalAlpha *= alpha;
    // Warm spotlight wash.
    const spot = ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 2.05);
    spot.addColorStop(0, 'rgba(255,226,140,0.4)');
    spot.addColorStop(0.55, 'rgba(255,204,104,0.17)');
    spot.addColorStop(1, 'rgba(255,204,104,0)');
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.arc(cx, cy, R * 2.05, 0, Math.PI * 2);
    ctx.fill();
    // Expanding pulse.
    ctx.strokeStyle = 'rgba(255,224,148,' + (0.5 + 0.35 * phase) + ')';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 6 + phase * 5, 0, Math.PI * 2);
    ctx.stroke();
    // Main glowing ring.
    ctx.save();
    ctx.shadowColor = 'rgba(255,207,100,0.95)';
    ctx.shadowBlur = 16;
    ctx.strokeStyle = '#ffe19a';
    ctx.lineWidth = 3.6;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
    // Rotating dashed outer ring.
    ctx.setLineDash([7, 7]);
    ctx.lineDashOffset = -time * 26;
    ctx.strokeStyle = 'rgba(255,246,214,0.85)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 11, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // Corner brackets.
    const hs = R + 19;
    const arm = 12;
    ctx.strokeStyle = '#fff2c4';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        const bx = cx + sx * hs;
        const by = cy + sy * hs;
        ctx.beginPath();
        ctx.moveTo(bx - sx * arm, by);
        ctx.lineTo(bx, by);
        ctx.lineTo(bx, by - sy * arm);
        ctx.stroke();
      }
    }
    // Label pill.
    const label = 'Look here';
    DT.setFont(ctx, 12.5, 700, DT.FONT_UI);
    const tw = ctx.measureText(label).width + 28;
    const lw = tw;
    const lh = 26;
    let lx = DT.clamp(cx - tw / 2, px + 12, px + pw - tw - 12);
    let ly = cy - R - 54;
    ly = DT.clamp(ly, py + 12, py + ph - lh - 12);
    const pointerX = DT.clamp(cx, lx + 14, lx + lw - 14);
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 3;
    DT.fillRoundRect(ctx, lx, ly, lw, lh, 13, GOLD);
    ctx.restore();
    ctx.fillStyle = GOLD;
    ctx.beginPath();
    ctx.moveTo(pointerX - 6, ly + lh - 1);
    ctx.lineTo(pointerX + 6, ly + lh - 1);
    ctx.lineTo(pointerX, ly + lh + 7);
    ctx.closePath();
    ctx.fill();
    DT.drawText(ctx, label, lx + tw / 2, ly + lh / 2 + 1, { size: 12.5, weight: 700, fill: '#1c2a27', align: 'center', baseline: 'middle' });
    ctx.restore();
  }

  function drawPanel(ctx, game, side) {
    const px = side === 0 ? P.x : P.rightX;
    const py = P.y;
    const w = P.w;
    const h = P.h;
    const scene = game.round.scene;
    const r = game.round;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 26;
    ctx.shadowOffsetY = 12;
    DT.fillRoundRect(ctx, px, py, w, h, 18, '#0a1c25');
    ctx.restore();

    ctx.save();
    DT.roundRectPath(ctx, px, py, w, h, 18);
    ctx.clip();
    const cache = getSceneCanvas(scene, side, false);
    ctx.drawImage(cache, 0, 0, 1280, 960, px, py, w, h);
    // Glass sheen over the artwork.
    const sheen = A.linear(ctx, px, py, px + w, py + h, [
      [0, 'rgba(255,255,255,0.07)'],
      [0.22, 'rgba(255,255,255,0.0)'],
      [0.82, 'rgba(0,0,0,0.0)'],
      [1, 'rgba(0,0,0,0.12)'],
    ]);
    ctx.fillStyle = sheen;
    ctx.fillRect(px, py, w, h);

    // A / B chip.
    A.circle(ctx, px + 27, py + 27, 12.5, 'rgba(5,18,25,0.62)', 'rgba(255,255,255,0.42)', 1.4);
    DT.drawText(ctx, side === 0 ? 'A' : 'B', px + 27, py + 27.8, { size: 11.5, weight: 700, fill: CREAM, align: 'center', baseline: 'middle' });

    // Found markers on both panels.
    let order = 0;
    for (const d of scene.differences) {
      if (!r.found.has(d.id)) continue;
      const at = r.foundAt[d.id];
      const age = at === undefined ? -100 : game.time - at;
      drawFoundMarker(ctx, px + d.x * P.scale, py + d.y * P.scale, age, game.time, order, 1);
      order++;
    }

    // Hint pulse on the right-hand picture only, and only for an unfound clue.
    if (r.hint && side === 1) {
      const hd = scene.differences.find((d) => d.id === r.hint.id);
      if (hd && !r.found.has(hd.id)) {
        drawHintPulse(ctx, px + hd.x * P.scale, py + hd.y * P.scale, hd.r * P.scale, game.time, r.hint, px, py, w, h);
      }
    }
    ctx.restore();

    // Frame lines.
    DT.strokeRoundRect(ctx, px + 1, py + 1, w - 2, h - 2, 17.5, 'rgba(255,255,255,0.30)', 2);
    DT.strokeRoundRect(ctx, px - 2.5, py - 2.5, w + 5, h + 5, 20.5, 'rgba(255,255,255,0.07)', 1.2);
  }

  function drawDividerBadge(ctx) {
    const cx = 640;
    const cy = 340;
    A.circle(ctx, cx, cy, 14, '#0c222b', 'rgba(255,255,255,0.16)', 1.4);
    A.circle(ctx, cx - 3.5, cy, 3.6, null, ACCENT, 1.8);
    A.circle(ctx, cx + 3.5, cy, 3.6, null, GOLD, 1.8);
  }

  function drawEffects(ctx, game) {
    for (const e of game.effects) {
      const p = DT.clamp(e.t / e.dur, 0, 1);
      if (e.kind === 'burst') {
        const rng = DT.mulberry32((e.seed || 7) + 11);
        const out = DT.easeOutCubic(p);
        ctx.save();
        ctx.globalAlpha = 1 - p;
        ctx.strokeStyle = DT.rgba(e.color, 0.55 * (1 - p));
        ctx.lineWidth = 2.4 * (1 - p) + 0.6;
        ctx.beginPath();
        ctx.arc(e.x, e.y, 18 + out * 34, 0, Math.PI * 2);
        ctx.stroke();
        for (let i = 0; i < 14; i++) {
          const a = (i / 14) * Math.PI * 2 + rng() * 0.5;
          const dist = 16 + out * (28 + rng() * 34);
          const size = (3.2 + rng() * 3.2) * (1 - p * 0.65);
          A.star4(ctx, e.x + Math.cos(a) * dist, e.y + Math.sin(a) * dist, size, i % 3 === 0 ? '#fff1c2' : e.color, 1 - p);
        }
        ctx.restore();
      } else if (e.kind === 'ring') {
        ctx.save();
        ctx.globalAlpha = 1 - p;
        ctx.strokeStyle = e.color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.arc(e.x, e.y, 16 + DT.easeOutCubic(p) * 22, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      } else if (e.kind === 'puff') {
        ctx.save();
        const rng = DT.mulberry32(81);
        for (let i = 0; i < 8; i++) {
          const a = rng() * Math.PI * 2;
          const d = 6 + DT.easeOutCubic(p) * (18 + rng() * 20);
          A.circle(ctx, e.x + Math.cos(a) * d, e.y + Math.sin(a) * d, (8 + rng() * 8) * (0.7 + p * 0.5), 'rgba(255,92,84,' + (0.36 * (1 - p)) + ')');
        }
        ctx.strokeStyle = 'rgba(255,112,98,' + (0.85 * (1 - p)) + ')';
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        const s = 7 + p * 4;
        ctx.beginPath();
        ctx.moveTo(e.x - s, e.y - s);
        ctx.lineTo(e.x + s, e.y + s);
        ctx.moveTo(e.x + s, e.y - s);
        ctx.lineTo(e.x - s, e.y + s);
        ctx.stroke();
        ctx.restore();
      } else if (e.kind === 'float') {
        const rise = DT.easeOutCubic(p) * 30;
        const alpha = p < 0.14 ? p / 0.14 : DT.clamp((1 - p) / 0.42, 0, 1);
        const y = e.y - rise;
        const bounce = p < 0.3 ? DT.easeOutBack(p / 0.3) : 1;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(e.x, y);
        ctx.scale(0.8 + 0.2 * bounce, 0.8 + 0.2 * bounce);
        ctx.textAlign = 'center';
        ctx.textBaseline = 'alphabetic';
        DT.setFont(ctx, e.size, 700, DT.FONT_DISPLAY);
        ctx.lineJoin = 'round';
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = 'rgba(5,14,20,0.72)';
        ctx.strokeText(e.text, 0, 0);
        ctx.fillStyle = e.color;
        ctx.fillText(e.text, 0, 0);
        ctx.restore();
      }
    }
  }

  function drawConfetti(ctx, game, alpha) {
    ctx.save();
    if (alpha !== undefined) ctx.globalAlpha = alpha;
    for (const c of game.confetti) {
      const a = DT.clamp((c.life - c.t) / 0.6, 0, 1);
      ctx.save();
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rot);
      ctx.globalAlpha = (alpha === undefined ? 1 : alpha) * a;
      ctx.fillStyle = c.color;
      if (c.round) {
        ctx.beginPath();
        ctx.ellipse(0, 0, c.w * 0.48, c.h * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
      } else {
        DT.roundRectPath(ctx, -c.w / 2, -c.h / 2, c.w, c.h, 1.6);
        ctx.fill();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  // ---- bottom dock ------------------------------------------------------------

  function drawDock(ctx, game) {
    const r = game.round;
    if (!r) return;
    const scene = r.scene;
    const x = D.x;
    const y = D.y;
    const w = D.w;
    const h = D.h;
    const remaining = r.total - r.found.size;

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.35)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 9;
    DT.fillRoundRect(ctx, x, y, w, h, 22, '#0c1e27');
    ctx.restore();
    const g = A.linear(ctx, 0, y, 0, y + h, [[0, 'rgba(23,50,61,0.96)'], [1, 'rgba(10,25,34,0.97)']]);
    DT.fillRoundRect(ctx, x, y, w, h, 22, g);
    DT.strokeRoundRect(ctx, x + 0.75, y + 0.75, w - 1.5, h - 1.5, 21.5, 'rgba(255,255,255,0.11)', 1.5);
    A.line(ctx, x + 26, y + 1.6, x + w - 26, y + 1.6, 'rgba(255,255,255,0.11)', 1.2);

    // Remaining ring.
    const rcx = 82;
    const rcy = 641;
    const rr = 30;
    A.circle(ctx, rcx, rcy, rr, null, 'rgba(255,255,255,0.09)', 6);
    if (r.total > 0 && r.found.size > 0) {
      const prog = r.found.size / r.total;
      ctx.save();
      ctx.strokeStyle = remaining === 0 ? GOLD : ACCENT;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.shadowColor = DT.rgba(remaining === 0 ? '#ffd166' : '#64f0c2', 0.55);
      ctx.shadowBlur = 9;
      ctx.beginPath();
      ctx.arc(rcx, rcy, rr, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.02, prog));
      ctx.stroke();
      ctx.restore();
    }
    // Lens icon inside the ring.
    ctx.save();
    ctx.strokeStyle = remaining === 0 ? GOLD : ACCENT;
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(rcx - 2.4, rcy - 2.4, 7.4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(rcx + 3, rcy + 3);
    ctx.lineTo(rcx + 9, rcy + 9);
    ctx.stroke();
    A.circle(ctx, rcx - 2.4, rcy - 2.4, 2.2, remaining === 0 ? GOLD : ACCENT);
    ctx.restore();

    // Counter text.
    setSpacedLabel(ctx, 'REMAINING', 124, 615, 1.9, MUTED, 'left', 9.5, 700);
    const num = String(remaining);
    const accent = remaining === 0 ? ACCENT : GOLD;
    DT.setFont(ctx, 31, 700, DT.FONT_DISPLAY);
    const numW = ctx.measureText(num).width;
    DT.drawText(ctx, num, 124, 643, { size: 31, weight: 700, family: DT.FONT_DISPLAY, fill: accent });
    DT.drawText(ctx, ' left of ' + r.total, 124 + numW, 642, { size: 17, weight: 400, fill: CREAM });
    // Progress pips.
    for (let i = 0; i < r.total; i++) {
      const px = 130 + i * 18;
      const py = 661;
      if (i < r.found.size) {
        A.circle(ctx, px, py, 5, ACCENT);
        drawCheck(ctx, px, py, 6.5, '#0d2a27', 1.5);
      } else {
        A.circle(ctx, px, py, 4.4, 'rgba(255,255,255,0.035)', 'rgba(255,255,255,0.26)', 1.4);
      }
    }

    // Dividers.
    A.line(ctx, 342, 598, 342, 684, 'rgba(255,255,255,0.08)', 1.2);
    A.line(ctx, 895, 598, 895, 684, 'rgba(255,255,255,0.08)', 1.2);

    // Found clues grid: four columns, up to three rows for the 9- and 10-clue scenes.
    setSpacedLabel(ctx, 'FOUND CLUES', 362, 601, 1.8, MUTED, 'left', 9, 700);
    for (let i = 0; i < scene.differences.length; i++) {
      const d = scene.differences[i];
      const col = i % 4;
      const row = Math.floor(i / 4);
      const cx = 362 + col * 132;
      const cy = 607 + row * 27;
      const cw = 123;
      const ch = 23;
      const found = r.found.has(d.id);
      if (found) {
        DT.fillRoundRect(ctx, cx, cy, cw, ch, 7, 'rgba(100,240,194,0.12)');
        DT.strokeRoundRect(ctx, cx + 0.5, cy + 0.5, cw - 1, ch - 1, 6.5, 'rgba(100,240,194,0.38)', 1);
        A.circle(ctx, cx + 13.5, cy + 11.5, 6.2, 'rgba(100,240,194,0.9)');
        drawCheck(ctx, cx + 13.5, cy + 11.5, 6.6, '#0c2a27', 1.6);
        let label = d.label;
        DT.setFont(ctx, 10.2, 700, DT.FONT_UI);
        while (ctx.measureText(label).width > cw - 29 && label.length > 4) label = label.slice(0, -1);
        DT.drawText(ctx, label, cx + 24, cy + 14.8, { size: 10.2, weight: 700, fill: '#e9f6f1' });
      } else {
        DT.fillRoundRect(ctx, cx, cy, cw, ch, 7, 'rgba(255,255,255,0.03)');
        DT.strokeRoundRect(ctx, cx + 0.5, cy + 0.5, cw - 1, ch - 1, 6.5, 'rgba(255,255,255,0.06)', 1);
        for (let k = -1; k <= 1; k++) A.circle(ctx, cx + 14.5 + k * 7, cy + 11.5, 1.5, 'rgba(160,186,190,0.45)');
      }
    }

    // Hint button.
    const hintActive = !!r.hint;
    const canHint = game.state === 'playing' && game.run.hintsLeft > 0 && !hintActive;
    const hoverHint = hitButton(game, game.pointer.x, game.pointer.y) === 'hint';
    const bx = 909;
    const by = 598;
    const bw = 329;
    const bh = 84;
    const lift = hoverHint ? -1.5 : 0;
    ctx.save();
    if (!canHint && !hintActive) {
      DT.fillRoundRect(ctx, bx, by, bw, bh, 20, 'rgba(255,255,255,0.045)');
      DT.strokeRoundRect(ctx, bx + 0.75, by + 0.75, bw - 1.5, bh - 1.5, 19.5, 'rgba(255,255,255,0.09)', 1.4);
    } else {
      ctx.shadowColor = 'rgba(255,183,78,' + (hintActive ? 0.24 : 0.35) + ')';
      ctx.shadowBlur = hoverHint ? 26 : 18;
      ctx.shadowOffsetY = hoverHint ? 8 : 6;
      const bg = A.linear(ctx, bx, by, bx + bw, by + bh, hintActive
        ? [[0, '#f3cd7c'], [0.5, '#ffcb70'], [1, '#e9a955']]
        : [[0, '#ffe08a'], [0.5, '#ffd166'], [1, '#ffb64f']]);
      DT.fillRoundRect(ctx, bx, by + lift, bw, bh, 20, bg);
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetY = 0;
      DT.fillRoundRect(ctx, bx + 2, by + 2 + lift, bw - 4, 5, 2.5, 'rgba(255,255,255,0.32)');
      DT.strokeRoundRect(ctx, bx + 1, by + 1 + lift, bw - 2, bh - 2, 19, 'rgba(255,247,218,0.55)', 1.4);
      if (hoverHint) {
        DT.fillRoundRect(ctx, bx, by + lift, bw, bh, 20, 'rgba(255,255,255,0.09)');
      }
      if (hintActive) {
        const phase = 0.5 + 0.5 * Math.sin(game.time * 6.5);
        ctx.strokeStyle = 'rgba(255,247,214,' + (0.35 + 0.45 * phase) + ')';
        ctx.lineWidth = 2.2;
        DT.roundRectPath(ctx, bx - 1.5 - phase * 2.5, by + lift - 1.5 - phase * 2.5, bw + 3 + phase * 5, bh + 3 + phase * 5, 22 + phase * 2);
        ctx.stroke();
      }
    }
    const ink = canHint || hintActive ? '#17292b' : 'rgba(190,210,214,0.62)';
    // Icon disc.
    A.circle(ctx, bx + 44, by + 42 + lift, 24, canHint || hintActive ? 'rgba(26,42,42,0.14)' : 'rgba(255,255,255,0.05)');
    drawBulb(ctx, bx + 44, by + 41 + lift, ink, 1.05);
    // Labels.
    const title = hintActive ? 'Look closely!' : 'Hint';
    DT.drawText(ctx, title, bx + 82, by + 40 + lift, { size: 24, weight: 700, family: DT.FONT_DISPLAY, fill: ink });
    let sub;
    if (hintActive) sub = game.run.hintsLeft + ' hint' + (game.run.hintsLeft === 1 ? '' : 's') + ' left · showing';
    else if (game.run.hintsLeft <= 0) sub = 'No hints left this run';
    else sub = game.run.hintsLeft + ' left · costs 4s';
    DT.drawText(ctx, sub, bx + 83, by + 60 + lift, { size: 11.5, weight: 700, fill: canHint || hintActive ? 'rgba(23,41,43,0.72)' : 'rgba(180,202,206,0.55)' });
    if (canHint) {
      drawKeycap(ctx, bx + bw - 46, by + 24 + lift, 30, 30, 'H', 'rgba(22,38,38,0.13)', 'rgba(23,41,43,0.85)', 'rgba(23,41,43,0.28)');
    } else if (hintActive) {
      A.glow(ctx, bx + bw - 31, by + 40 + lift, 16, '#fff1c0', 0.35);
      A.circle(ctx, bx + bw - 31, by + 40 + lift, 5, 'rgba(23,41,43,0.28)');
    }
    ctx.restore();
  }

  // ---- title screen -----------------------------------------------------------

  function isHover(game, id) {
    return hitButton(game, game.pointer.x, game.pointer.y) === id;
  }

  // Compact 4:3 postcard used by the six-card results gallery.
  function drawPostcard(ctx, scene, side, cx, cy, rot, caption, sub, score, seal, dim) {
    const w = 188;
    const h = 174;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot || 0);
    ctx.shadowColor = 'rgba(0,0,0,0.45)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 10;
    DT.fillRoundRect(ctx, -w / 2, -h / 2, w, h, 12, '#f5ecd9');
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    DT.strokeRoundRect(ctx, -w / 2 + 0.5, -h / 2 + 0.5, w - 1, h - 1, 11.5, 'rgba(255,255,255,0.55)', 1.1);
    const pad = 8;
    const iw = w - pad * 2;
    const ih = iw * 0.75;
    const ix = -iw / 2;
    const iy = -h / 2 + pad;
    ctx.save();
    DT.roundRectPath(ctx, ix, iy, iw, ih, 7);
    ctx.clip();
    const cache = getSceneCanvas(scene, side, true);
    ctx.drawImage(cache, 0, 0, 640, 480, ix, iy, iw, ih);
    if (dim) {
      ctx.fillStyle = dim;
      ctx.fillRect(ix, iy, iw, ih);
    }
    ctx.restore();
    DT.strokeRoundRect(ctx, ix, iy, iw, ih, 7, 'rgba(40,30,30,0.22)', 1.1);
    // Caption: title on its own line, then difficulty/spots with score on the right.
    const capY = iy + ih + 15;
    DT.drawText(ctx, caption, ix + 2, capY, { size: 11.5, weight: 700, family: DT.FONT_DISPLAY, fill: '#233638' });
    if (sub) DT.drawText(ctx, sub, ix + 2, capY + 13.5, { size: 8.5, weight: 700, fill: 'rgba(35,54,56,0.58)' });
    if (score !== undefined && score !== null) {
      DT.drawText(ctx, score, ix + iw - 2, capY + 13.5, { size: 11.5, weight: 700, family: DT.FONT_DISPLAY, fill: '#96562e', align: 'right' });
    }
    if (seal) {
      const sx = ix + iw - 14;
      const sy = iy + ih - 14;
      A.circle(ctx, sx, sy, 10.5, seal === 'gold' ? GOLD : seal === 'coral' ? '#ff8a78' : ACCENT, '#fdf7ea', 2.2);
      if (seal === 'coral') {
        ctx.strokeStyle = '#40201e';
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        A.line(ctx, sx - 3.4, sy, sx + 3.4, sy, '#40201e', 2);
      } else {
        drawCheck(ctx, sx, sy + 0.4, 9, '#17312d', 2.1);
      }
    }
    ctx.restore();
  }

  function drawTitleCard(ctx, scene, side, cx, cy, rot, caption, sub, markers, tape) {
    const w = 352;
    const h = 286;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 18;
    DT.fillRoundRect(ctx, -w / 2, -h / 2, w, h, 14, '#f6eddb');
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    DT.strokeRoundRect(ctx, -w / 2 + 0.5, -h / 2 + 0.5, w - 1, h - 1, 13.5, 'rgba(255,255,255,0.6)', 1.2);
    const pad = 12;
    const iw = w - pad * 2;
    const ih = iw * 0.75;
    const ix = -iw / 2;
    const iy = -h / 2 + pad;
    ctx.save();
    DT.roundRectPath(ctx, ix, iy, iw, ih, 8);
    ctx.clip();
    const cache = getSceneCanvas(scene, side, true);
    ctx.drawImage(cache, 0, 0, 640, 480, ix, iy, iw, ih);
    ctx.restore();
    DT.strokeRoundRect(ctx, ix, iy, iw, ih, 8, 'rgba(40,30,30,0.22)', 1.2);
    if (markers) {
      const k = iw / 640;
      let order = 0;
      for (const d of markers) {
        drawFoundMarker(ctx, ix + d[0] * k, iy + d[1] * k, -50, 0, order, 0.62);
        order++;
      }
    }
    const capY = iy + ih + 23;
    DT.drawText(ctx, caption, ix + 4, capY, { size: 14, weight: 700, family: DT.FONT_DISPLAY, fill: '#233638' });
    DT.drawText(ctx, sub, ix + iw - 4, capY - 1, { size: 10, weight: 700, fill: 'rgba(35,54,56,0.58)', align: 'right' });
    if (tape) {
      ctx.save();
      ctx.translate(0, -h / 2 + 4);
      ctx.rotate(-0.03);
      DT.fillRoundRect(ctx, -42, -11, 84, 22, 2, 'rgba(255,212,128,0.78)');
      DT.fillRoundRect(ctx, -42, -11, 84, 3, 1, 'rgba(255,255,255,0.25)');
      ctx.restore();
    }
    ctx.restore();
  }

  function drawTitle(ctx, game) {
    drawBackground(ctx, true);

    // Brand lockup.
    drawBrandMark(ctx, 58, 46, 1.02);
    DT.drawText(ctx, 'DOUBLE TAKE', 90, 46, { size: 26, weight: 700, family: DT.FONT_DISPLAY, fill: CREAM, shadow: 'rgba(0,0,0,0.4)', shadowBlur: 8, shadowOffsetY: 2 });
    setSpacedLabel(ctx, 'SPOT THE DIFFERENCE', 91, 64, 2.3, 'rgba(124,240,208,0.88)', 'left', 9, 700);

    // Best chip and mute button.
    const hasBest = game.best > 0;
    const bestText = hasBest ? 'BEST  ' + DT.formatScore(game.best) : 'NO BEST YET';
    DT.setFont(ctx, 9.5, 700, DT.FONT_UI);
    const bw = 62 + bestText.length * 7.4;
    const bxx = 1152 - bw;
    DT.fillRoundRect(ctx, bxx, 30, bw, 32, 16, 'rgba(255,255,255,0.05)');
    DT.strokeRoundRect(ctx, bxx + 0.5, 30.5, bw - 1, 31, 15.5, 'rgba(255,255,255,0.1)', 1);
    A.star4(ctx, bxx + 18, 46, 5.5, hasBest ? GOLD : 'rgba(255,255,255,0.3)', 1);
    setSpacedLabel(ctx, bestText, bxx + 30, 49.5, 1.4, hasBest ? GOLD : MUTED, 'left', 9.5, 700);
    const hoverMute = isHover(game, 'mute');
    drawRoundButton(ctx, 1218, 46, 22, hoverMute, false, function () {
      drawSoundIcon(ctx, 1218, 46, DT.Audio.muted, hoverMute ? '#ffffff' : CREAM);
    });

    // Left editorial column.
    setSpacedLabel(ctx, 'A COZY SPOT-THE-DIFFERENCE GAME', 84, 134, 2.6, GOLD, 'left', 11, 700);

    // Big serif headline.
    ctx.save();
    const g1 = A.linear(ctx, 0, 140, 0, 235, [[0, '#fffaf0'], [1, '#eadfce']]);
    const g2 = A.linear(ctx, 0, 245, 0, 330, [[0, '#ffe9b4'], [1, '#ffb45c']]);
    ctx.shadowColor = 'rgba(0,0,0,0.38)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 7;
    DT.setFont(ctx, 104, 700, DT.FONT_DISPLAY);
    ctx.textAlign = 'left';
    ctx.fillStyle = g1;
    ctx.fillText('Double', 78, 228);
    ctx.fillStyle = g2;
    ctx.fillText('Take.', 78, 324);
    ctx.restore();

    DT.drawText(ctx, 'Six hand-drawn worlds. Tiny clever changes.', 84, 362, { size: 17, weight: 400, fill: '#d5e3e1' });
    DT.drawText(ctx, 'How sharp is your eye today?', 84, 386, { size: 17, weight: 400, fill: '#d5e3e1' });

    // How-to steps.
    const steps = [
      'Study two almost-identical scenes',
      'Click every difference you spot',
      'Beat the clock — 3 hints per run',
    ];
    for (let i = 0; i < steps.length; i++) {
      const cy = 420 + i * 25;
      A.circle(ctx, 94, cy, 10.5, 'rgba(100,240,194,0.12)', 'rgba(100,240,194,0.45)', 1.3);
      DT.drawText(ctx, String(i + 1), 94, cy + 1, { size: 11.5, weight: 700, fill: ACCENT, align: 'center', baseline: 'middle' });
      DT.drawText(ctx, steps[i], 116, cy + 1, { size: 14.5, weight: 400, fill: '#e9f1ee', baseline: 'middle' });
    }

    // Start button.
    const hoverStart = isHover(game, 'start');
    const sbx = 84;
    const sby = 490 - (hoverStart ? 2 : 0);
    const sbw = 252;
    const sbh = 58;
    ctx.save();
    ctx.shadowColor = 'rgba(80,235,195,' + (hoverStart ? 0.5 : 0.34) + ')';
    ctx.shadowBlur = hoverStart ? 30 : 20;
    ctx.shadowOffsetY = 8;
    const sg = A.linear(ctx, sbx, sby, sbx + sbw, sby + sbh, hoverStart
      ? [[0, '#98ffe0'], [0.52, '#6ff3c5'], [1, '#4ddab6']]
      : [[0, '#7df7cf'], [0.52, '#5be9bd'], [1, '#3fcaa8']]);
    DT.fillRoundRect(ctx, sbx, sby, sbw, sbh, 18, sg);
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetY = 0;
    DT.fillRoundRect(ctx, sbx + 3, sby + 3, sbw - 6, 5, 2.5, 'rgba(255,255,255,0.35)');
    ctx.restore();
    DT.drawText(ctx, 'Start the hunt', sbx + 112, sby + 36, { size: 19.5, weight: 700, fill: '#0f2b2a', align: 'center' });
    // Arrow icon.
    ctx.save();
    ctx.strokeStyle = '#0f2b2a';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    A.line(ctx, sbx + 196, sby + 30, sbx + 226, sby + 30, '#0f2b2a', 2.6);
    ctx.beginPath();
    ctx.moveTo(sbx + 217, sby + 21);
    ctx.lineTo(sbx + 226, sby + 30);
    ctx.lineTo(sbx + 217, sby + 39);
    ctx.stroke();
    ctx.restore();

    // Scene Gallery button (free play / scene select).
    const hoverGallery = isHover(game, 'gallery');
    const gbx = 352;
    const gby = 490 - (hoverGallery ? 2 : 0);
    const gbw = 170;
    const gbh = 58;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    DT.fillRoundRect(ctx, gbx, gby, gbw, gbh, 18, hoverGallery ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.055)');
    ctx.restore();
    DT.strokeRoundRect(ctx, gbx + 0.75, gby + 0.75, gbw - 1.5, gbh - 1.5, 17.5, hoverGallery ? 'rgba(255,224,162,0.65)' : 'rgba(255,255,255,0.2)', 1.5);
    // 2 x 2 gallery glyph.
    for (let gr = 0; gr < 2; gr++) {
      for (let gc = 0; gc < 2; gc++) {
        DT.fillRoundRect(ctx, gbx + 20 + gc * 11, gby + 20 + gr * 11, 8.5, 8.5, 2, gr === 0 && gc === 0 ? GOLD : 'rgba(255,255,255,0.78)');
      }
    }
    DT.drawText(ctx, 'Scenes', gbx + 52, gby + 36, { size: 18, weight: 700, fill: hoverGallery ? '#ffffff' : CREAM });
    DT.fillRoundRect(ctx, gbx + 130, gby + 19, 24, 22, 6, 'rgba(255,255,255,0.08)');
    DT.strokeRoundRect(ctx, gbx + 130, gby + 19, 24, 22, 6, 'rgba(255,255,255,0.22)', 1.1);
    DT.drawText(ctx, 'G', gbx + 142, gby + 31, { size: 11, weight: 700, fill: 'rgba(246,240,228,0.85)', align: 'center', baseline: 'middle' });

    DT.drawText(ctx, 'or press Enter to start  ·  G opens the Scene Gallery', 84, 576, { size: 12.5, weight: 400, fill: MUTED });
    DT.drawText(ctx, '6 scenes  ·  45 differences  ·  three hints per run', 84, 688, { size: 11.5, weight: 400, fill: 'rgba(157,180,186,0.82)' });

    // Right-hand hero postcards, staggered so both captions stay readable.
    drawTitleCard(ctx, DT.scenes[5], 1, 1000, 214, 0.058, 'Clockwork Express', '10 spots · Grandmaster', [[254, 270], [576, 362]], false);
    // A gold "hint" ring around the station clock on the back card for extra flavour.
    ctx.save();
    ctx.translate(1000, 214);
    ctx.rotate(0.058);
    const pad = 12;
    const iw = 352 - pad * 2;
    const ix = -iw / 2;
    const iy = -286 / 2 + pad;
    const k = iw / 640;
    ctx.strokeStyle = 'rgba(255,214,102,0.85)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.arc(ix + 320 * k, iy + 78 * k, 24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    drawTitleCard(ctx, DT.scenes[4], 1, 800, 506, -0.042, 'Coral Cove', '9 spots · Master', [[130, 106], [528, 406]], true);

    // Small doodles.
    A.star4(ctx, 1188, 444, 9, '#ffe4a6', 0.8);
    A.star4(ctx, 636, 96, 6, '#bfe8ff', 0.6);
    A.star4(ctx, 1136, 560, 5, '#ffd0e2', 0.6);
    A.star4(ctx, 610, 614, 4.5, '#8ff4d7', 0.55);

    // Footer hint.
    DT.drawText(ctx, 'G gallery  ·  M mute', 1222, 692, { size: 11, weight: 400, fill: 'rgba(157,180,186,0.7)', align: 'right' });
  }

  // ---- overlays: round clear and pause ---------------------------------------

  function drawClearOverlay(ctx, game) {
    const r = game.round;
    if (!r || !r.summary) return;
    const s = r.summary;
    ctx.save();
    ctx.fillStyle = 'rgba(4,11,16,0.66)';
    ctx.fillRect(0, 0, 1280, 720);
    const rad = ctx.createRadialGradient(640, 350, 80, 640, 350, 520);
    rad.addColorStop(0, 'rgba(255,207,110,0.10)');
    rad.addColorStop(1, 'rgba(255,207,110,0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 1280, 720);
    ctx.restore();

    drawConfetti(ctx, game, 1);

    const x = 350;
    const y = 150;
    const w = 580;
    const h = 420;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 36;
    ctx.shadowOffsetY = 18;
    DT.fillRoundRect(ctx, x, y, w, h, 26, '#0c202a');
    ctx.restore();
    const cg = A.linear(ctx, 0, y, 0, y + h, [[0, 'rgba(26,56,66,0.98)'], [1, 'rgba(11,29,38,0.99)']]);
    DT.fillRoundRect(ctx, x, y, w, h, 26, cg);
    DT.strokeRoundRect(ctx, x + 1, y + 1, w - 2, h - 2, 25, 'rgba(255,255,255,0.16)', 1.6);
    DT.strokeRoundRect(ctx, x + 8, y + 8, w - 16, h - 16, 20, 'rgba(255,214,130,0.13)', 1.2);

    // Medallion ribbon.
    A.poly(ctx, [[610, 150], [548, 122], [558, 172]], '#e5685a', 'rgba(70,30,40,0.5)', 1.4);
    A.poly(ctx, [[670, 150], [732, 122], [722, 172]], '#e5685a', 'rgba(70,30,40,0.5)', 1.4);
    ctx.save();
    ctx.shadowColor = 'rgba(255,207,100,0.5)';
    ctx.shadowBlur = 22;
    const mg = A.radial(ctx, 628, 136, 3, 640, 150, 37, [[0, '#fff3c2'], [0.55, '#ffd166'], [1, '#e59c3f']]);
    A.circle(ctx, 640, 150, 34, mg, '#112832', 4);
    ctx.restore();
    A.star(ctx, 640, 150, 16, 7, 8, 0, '#1a3338');
    A.circle(ctx, 640, 150, 3.2, GOLD);

    DT.drawText(ctx, 'ROUND CLEAR!', 640, 228, { size: 42, weight: 700, family: DT.FONT_DISPLAY, fill: '#ffe4a0', align: 'center', shadow: 'rgba(255,176,84,0.35)', shadowBlur: 16 });
    DT.drawText(ctx, r.scene.title + '  ·  ' + r.scene.difficulty, 640, 252, { size: 14, weight: 400, fill: MUTED, align: 'center' });
    A.line(ctx, 466, 266, 814, 266, 'rgba(255,255,255,0.1)', 1.2);

    // Breakdown rows.
    const rows = [
      ['Differences spotted', '+' + DT.formatScore(s.foundScore)],
      ['Time bonus  (' + Math.ceil(s.timeLeft) + 's left)', '+' + DT.formatScore(s.timeBonus)],
      ['Round bonus', '+' + DT.formatScore(s.roundBonus)],
      ['Clean round bonus', s.cleanBonus > 0 ? '+' + DT.formatScore(s.cleanBonus) : '—'],
    ];
    for (let i = 0; i < rows.length; i++) {
      const ry = 292 + i * 25;
      DT.drawText(ctx, rows[i][0], 460, ry, { size: 14, weight: 400, fill: 'rgba(226,237,234,0.84)' });
      DT.drawText(ctx, rows[i][1], 820, ry, { size: 14.5, weight: 700, fill: i === 3 && s.cleanBonus === 0 ? 'rgba(157,180,186,0.6)' : CREAM, align: 'right' });
    }
    // Total box.
    DT.fillRoundRect(ctx, 444, 382, 392, 48, 13, 'rgba(255,255,255,0.055)');
    DT.strokeRoundRect(ctx, 444.5, 382.5, 391, 47, 12.5, 'rgba(255,214,130,0.28)', 1.3);
    setSpacedLabel(ctx, 'ROUND SCORE', 464, 411, 1.9, 'rgba(255,224,162,0.85)', 'left', 9.5, 700);
    DT.drawText(ctx, DT.formatScore(s.score), 816, 415, { size: 26, weight: 700, family: DT.FONT_DISPLAY, fill: GOLD, align: 'right' });

    const freePlay = game.run.mode === 'free';
    const nextIdx = r.index + 1;
    const hasNext = !freePlay && nextIdx < DT.scenes.length;
    const nextTitle = freePlay ? 'Free play results' : hasNext ? DT.scenes[nextIdx].title + '  ·  ' + DT.scenes[nextIdx].difficulty : 'Full run results';
    DT.drawText(ctx, 'Next up:  ' + nextTitle, 640, 456, { size: 13.5, weight: 400, fill: 'rgba(226,237,234,0.82)', align: 'center' });

    // Continue button.
    const hover = isHover(game, 'continue') && !game.shotHold;
    const cbx = 520;
    const cby = 468 - (hover ? 1.5 : 0);
    const cbw = 240;
    const cbh = 44;
    ctx.save();
    ctx.shadowColor = 'rgba(80,235,195,' + (game.shotHold ? 0.18 : 0.34) + ')';
    ctx.shadowBlur = hover ? 24 : 16;
    ctx.shadowOffsetY = 6;
    const cg2 = A.linear(ctx, cbx, cby, cbx + cbw, cby + cbh, hover
      ? [[0, '#98ffe0'], [1, '#56e3bb']]
      : [[0, '#7bf5cc'], [1, '#48d4b0']]);
    DT.fillRoundRect(ctx, cbx, cby, cbw, cbh, 14, cg2);
    ctx.restore();
    DT.drawText(ctx, hasNext ? 'Continue' : 'See results', cbx + cbw / 2 - 9, cby + 29, { size: 16.5, weight: 700, fill: '#0e2a28', align: 'center' });
    ctx.save();
    ctx.strokeStyle = '#0e2a28';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    A.line(ctx, cbx + cbw / 2 + 38, cby + 22, cbx + cbw / 2 + 58, cby + 22, '#0e2a28', 2.2);
    ctx.beginPath();
    ctx.moveTo(cbx + cbw / 2 + 51, cby + 15);
    ctx.lineTo(cbx + cbw / 2 + 58, cby + 22);
    ctx.lineTo(cbx + cbw / 2 + 51, cby + 29);
    ctx.stroke();
    ctx.restore();

    if (game.shotHold) {
      DT.drawText(ctx, 'Click to continue', 640, 534, { size: 11.5, weight: 400, fill: 'rgba(157,180,186,0.78)', align: 'center' });
    } else {
      const p = DT.clamp(game.stateTime / DT.CONSTANTS.CLEAR_DELAY, 0, 1);
      DT.fillRoundRect(ctx, 460, 542, 360, 4, 2, 'rgba(255,255,255,0.08)');
      DT.fillRoundRect(ctx, 460, 542, 360 * p, 4, 2, ACCENT);
      DT.drawText(ctx, 'auto-continues in ' + Math.max(0, Math.ceil(DT.CONSTANTS.CLEAR_DELAY - game.stateTime)) + 's', 640, 532, { size: 11, weight: 400, fill: 'rgba(157,180,186,0.7)', align: 'center' });
    }
  }

  function drawPauseOverlay(ctx, game) {
    ctx.save();
    ctx.fillStyle = 'rgba(4,11,16,0.7)';
    ctx.fillRect(0, 0, 1280, 720);
    ctx.restore();
    const x = 400;
    const y = 208;
    const w = 480;
    const h = 332;
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 16;
    DT.fillRoundRect(ctx, x, y, w, h, 24, '#0c202a');
    ctx.restore();
    DT.fillRoundRect(ctx, x, y, w, h, 24, A.linear(ctx, 0, y, 0, y + h, [[0, 'rgba(25,53,63,0.98)'], [1, 'rgba(11,29,38,0.99)']]));
    DT.strokeRoundRect(ctx, x + 1, y + 1, w - 2, h - 2, 23, 'rgba(255,255,255,0.15)', 1.6);

    DT.drawText(ctx, 'Paused', 640, 272, { size: 44, weight: 700, family: DT.FONT_DISPLAY, fill: CREAM, align: 'center' });
    DT.drawText(ctx, 'The clock is taking a breather.', 640, 298, { size: 14, weight: 400, fill: MUTED, align: 'center' });
    const r = game.round;
    const freePlay = game.run.mode === 'free';
    if (r) {
      const left = r.total - r.found.size;
      const info = (freePlay ? 'Free play  ·  ' + r.scene.title : 'Round ' + (r.index + 1) + ' of ' + DT.scenes.length) + '  ·  ' + left + ' left of ' + r.total + '  ·  ' + DT.formatScore(game.run.totalScore) + ' pts';
      DT.drawText(ctx, info, 640, 324, { size: 12, weight: 700, fill: 'rgba(255,224,162,0.85)', align: 'center' });
    }

    // Resume.
    const hoverResume = isHover(game, 'resume');
    const rby = 350 - (hoverResume ? 1.5 : 0);
    ctx.save();
    ctx.shadowColor = 'rgba(80,235,195,0.3)';
    ctx.shadowBlur = hoverResume ? 24 : 16;
    ctx.shadowOffsetY = 6;
    DT.fillRoundRect(ctx, 460, rby, 360, 54, 16, A.linear(ctx, 460, rby, 820, rby + 54, hoverResume ? [[0, '#98ffe0'], [1, '#56e3bb']] : [[0, '#7bf5cc'], [1, '#48d4b0']]));
    ctx.restore();
    DT.drawText(ctx, 'Resume', 640, rby + 34, { size: 18, weight: 700, fill: '#0e2a28', align: 'center' });

    // Restart run.
    const hoverRestart = isHover(game, 'restart-run');
    DT.fillRoundRect(ctx, 460, 418, 360, 46, 14, hoverRestart ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)');
    DT.strokeRoundRect(ctx, 460.5, 418.5, 359, 45, 13.5, 'rgba(255,255,255,0.16)', 1.3);
    DT.drawText(ctx, freePlay ? 'Restart scene' : 'Restart run', 640, 447, { size: 15.5, weight: 700, fill: hoverRestart ? '#ffffff' : CREAM, align: 'center' });
    DT.drawText(ctx, 'P or Esc to resume  ·  R to restart', 640, 498, { size: 11.5, weight: 400, fill: 'rgba(157,180,186,0.75)', align: 'center' });
  }

  // ---- results screen ---------------------------------------------------------

  function drawResults(ctx, game) {
    const run = game.run;
    const completed = run.completed;
    const isFree = run.mode === 'free';
    const freeScene = isFree && run.freeSceneIndex !== null && run.freeSceneIndex !== undefined ? DT.scenes[run.freeSceneIndex] : null;
    const resultsByScene = {};
    for (const res of run.results) resultsByScene[res.sceneId] = res;

    drawBackground(ctx, true);
    drawConfetti(ctx, game, 0.85);

    // Header.
    drawBrandMark(ctx, 46, 42, 0.92);
    DT.drawText(ctx, 'DOUBLE TAKE', 78, 41, { size: 22, weight: 700, family: DT.FONT_DISPLAY, fill: CREAM });
    setSpacedLabel(ctx, 'SPOT THE DIFFERENCE', 79, 58, 2.1, 'rgba(124,240,208,0.85)', 'left', 8.5, 700);
    const headerText = isFree
      ? (completed ? 'FREE PLAY COMPLETE' : 'FREE PLAY OVER  ·  TIME RAN OUT')
      : (completed ? 'RUN COMPLETE  ·  ' + DT.scenes.length + ' OF ' + DT.scenes.length + ' SCENES' : 'RUN OVER  ·  TIME RAN OUT');
    setSpacedLabel(ctx, headerText, 640, 44, 2.2, completed ? 'rgba(255,224,162,0.9)' : 'rgba(255,154,138,0.92)', 'center', 10.5, 700);
    const hoverMute = isHover(game, 'mute');
    drawRoundButton(ctx, 1218, 46, 22, hoverMute, false, function () {
      drawSoundIcon(ctx, 1218, 46, DT.Audio.muted, hoverMute ? '#ffffff' : CREAM);
    });

    // ---- Left column: score and stats.
    setSpacedLabel(ctx, completed ? (isFree ? 'FREE PLAY COMPLETE' : 'RUN COMPLETE') : "TIME'S UP", 72, 118, 2.6, completed ? GOLD : CORAL, 'left', 11.5, 700);
    DT.drawText(ctx, completed ? (isFree ? 'Scene Mastered!' : 'A Sharp Eye!') : 'So Close!', 70, 182, { size: 56, weight: 700, family: DT.FONT_DISPLAY, fill: CREAM, shadow: 'rgba(0,0,0,0.35)', shadowBlur: 12, shadowOffsetY: 4 });
    const totalDiff = DT.scenes.reduce(function (n, sc) { return n + sc.differences.length; }, 0);
    let subtitle;
    if (completed && isFree && freeScene) {
      subtitle = 'Free play cleared — every difference found in ' + freeScene.title + '.';
    } else if (completed) {
      subtitle = run.totalFound >= totalDiff ? 'Every difference found across all six hand-drawn worlds.' : 'You spotted ' + run.totalFound + ' of ' + totalDiff + ' differences.';
    } else if (isFree && freeScene) {
      subtitle = 'Free play ended in ' + freeScene.title + ' — ' + (run.failedFound || 0) + ' of ' + (run.failedTotal || freeScene.differences.length) + ' found.';
    } else {
      subtitle = 'Caught out in ' + (run.failedTitle || 'the last scene') + ' — ' + (run.failedFound || 0) + ' of ' + (run.failedTotal || 0) + ' found.';
    }
    DT.drawText(ctx, subtitle, 72, 207, { size: 14.5, weight: 400, fill: MUTED });

    setSpacedLabel(ctx, 'TOTAL SCORE', 72, 250, 2.1, MUTED, 'left', 9.5, 700);
    ctx.save();
    const sg = A.linear(ctx, 0, 266, 0, 338, [[0, '#fff4cc'], [0.5, '#ffd978'], [1, '#ffb24e']]);
    ctx.shadowColor = 'rgba(255,186,86,0.3)';
    ctx.shadowBlur = 22;
    ctx.shadowOffsetY = 6;
    DT.setFont(ctx, 80, 700, DT.FONT_DISPLAY);
    ctx.fillStyle = sg;
    ctx.textAlign = 'left';
    ctx.fillText(DT.formatScore(run.score), 70, 332);
    const scoreW = ctx.measureText(DT.formatScore(run.score)).width;
    ctx.restore();

    // Best pill next to the score (overall run best, or per-scene best in free play).
    let pillLabel;
    if (run.newBest) pillLabel = isFree ? '★  NEW SCENE BEST' : '★  NEW PERSONAL BEST';
    else if (isFree) pillLabel = 'SCENE BEST  ' + DT.formatScore(run.freeBest || 0);
    else pillLabel = 'PERSONAL BEST  ' + DT.formatScore(game.best);
    DT.setFont(ctx, 9.5, 700, DT.FONT_UI);
    let pillWidth = 34;
    for (let i = 0; i < pillLabel.length; i++) pillWidth += ctx.measureText(pillLabel[i]).width + 1.3;
    const pillW = Math.min(232, Math.ceil(pillWidth));
    const pillX = Math.min(72 + scoreW + 18, 592 - pillW);
    const pillY = 292;
    DT.fillRoundRect(ctx, pillX, pillY, pillW, 28, 14, run.newBest ? 'rgba(100,240,194,0.14)' : 'rgba(255,255,255,0.055)');
    DT.strokeRoundRect(ctx, pillX + 0.5, pillY + 0.5, pillW - 1, 27, 13.5, run.newBest ? 'rgba(100,240,194,0.48)' : 'rgba(255,255,255,0.12)', 1.1);
    DT.setFont(ctx, 9.5, 700, DT.FONT_UI);
    ctx.fillStyle = run.newBest ? ACCENT : MUTED;
    DT.spacedText(ctx, pillLabel, pillX + pillW / 2, pillY + 18.3, 1.3, 'center');

    // Stats tiles.
    const attempts = run.totalFound + run.totalMistakes;
    const accuracy = attempts > 0 ? Math.round((run.totalFound / attempts) * 100) : 0;
    const possibleFound = isFree && freeScene ? freeScene.differences.length : totalDiff;
    const stats = [
      ['FOUND', run.totalFound + '/' + possibleFound],
      ['ACCURACY', accuracy + '%'],
      ['BEST STREAK', '×' + run.maxStreak],
      ['TIME LEFT', DT.formatTime(run.totalTimeLeft || 0)],
    ];
    for (let i = 0; i < stats.length; i++) {
      const tx = 72 + i * 132;
      const ty = 348;
      DT.fillRoundRect(ctx, tx, ty, 124, 62, 13, 'rgba(255,255,255,0.05)');
      DT.strokeRoundRect(ctx, tx + 0.5, ty + 0.5, 123, 61, 12.5, 'rgba(255,255,255,0.085)', 1);
      setSpacedLabel(ctx, stats[i][0], tx + 13, ty + 21, 1.5, MUTED, 'left', 8.5, 700);
      DT.drawText(ctx, stats[i][1], tx + 13, ty + 46, { size: 21, weight: 700, family: DT.FONT_DISPLAY, fill: i === 0 ? GOLD : CREAM });
    }

    // Round breakdown: six compact rows.
    setSpacedLabel(ctx, 'ROUND BREAKDOWN', 72, 436, 1.9, MUTED, 'left', 9, 700);
    for (let i = 0; i < DT.scenes.length; i++) {
      const sc = DT.scenes[i];
      const res = resultsByScene[sc.id];
      const ry = 444 + i * 24;
      DT.fillRoundRect(ctx, 72, ry, 520, 21, 6, i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(255,255,255,0.015)');
      DT.drawText(ctx, '0' + (i + 1), 86, ry + 14.8, { size: 10, weight: 700, fill: res ? (res.failed ? CORAL : ACCENT) : 'rgba(157,180,186,0.5)' });
      let label = sc.title;
      let scoreText = '—';
      if (res) {
        label = res.title + (res.failed ? '  ·  time’s up' : '');
        scoreText = DT.formatScore(res.score);
      } else if (isFree) {
        label = sc.title + '  ·  not played';
      } else if (completed) {
        label = sc.title;
      } else {
        label = sc.title + '  ·  not reached';
      }
      DT.drawText(ctx, label, 112, ry + 15.2, { size: 12, weight: res && !res.failed ? 700 : 400, fill: res ? (res.failed ? '#ffb3a6' : '#eef5f1') : 'rgba(200,216,218,0.55)' });
      DT.drawText(ctx, scoreText, 578, ry + 15.2, { size: 12.5, weight: 700, family: DT.FONT_DISPLAY, fill: res ? (res.failed ? '#ffb3a6' : GOLD) : 'rgba(200,216,218,0.45)', align: 'right' });
    }

    // Primary action: replay the scene in free play, or start a fresh full run.
    const hover = isHover(game, 'play-again');
    const bx = 72;
    const by = 604 - (hover ? 2 : 0);
    const bw = 246;
    const bh = 56;
    ctx.save();
    ctx.shadowColor = 'rgba(80,235,195,' + (hover ? 0.46 : 0.3) + ')';
    ctx.shadowBlur = hover ? 28 : 18;
    ctx.shadowOffsetY = 8;
    DT.fillRoundRect(ctx, bx, by, bw, bh, 17, A.linear(ctx, bx, by, bx + bw, by + bh, hover ? [[0, '#98ffe0'], [0.55, '#6ff3c5'], [1, '#4ddab6']] : [[0, '#7df7cf'], [0.55, '#5be9bd'], [1, '#3fcaa8']]));
    ctx.restore();
    DT.fillRoundRect(ctx, bx + 3, by + 3, bw - 6, 4.5, 2.2, 'rgba(255,255,255,0.34)');
    DT.drawText(ctx, 'Play again', bx + bw / 2 - 6, by + 35, { size: 19, weight: 700, fill: '#0f2b2a', align: 'center' });
    // Replay circular arrow.
    ctx.save();
    ctx.strokeStyle = '#0f2b2a';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.arc(bx + bw / 2 + 72, by + 28, 7.2, -Math.PI * 0.35, Math.PI * 1.25);
    ctx.stroke();
    A.poly(ctx, [[bx + bw / 2 + 63, by + 22], [bx + bw / 2 + 72, by + 19.5], [bx + bw / 2 + 71, by + 28]], '#0f2b2a');
    ctx.restore();
    let keyHintX = 336;
    if (isFree) {
      // Secondary action after a free-play scene: jump into the full six-scene run.
      const hoverFull = isHover(game, 'full-run');
      const fx = 334;
      const fy = 606 - (hoverFull ? 1.5 : 0);
      const fw = 168;
      const fh = 52;
      DT.fillRoundRect(ctx, fx, fy, fw, fh, 15, hoverFull ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.055)');
      DT.strokeRoundRect(ctx, fx + 0.75, fy + 0.75, fw - 1.5, fh - 1.5, 14.5, hoverFull ? 'rgba(255,224,162,0.62)' : 'rgba(255,255,255,0.18)', 1.4);
      DT.drawText(ctx, 'Full run', fx + fw / 2, fy + 32, { size: 14.5, weight: 700, fill: hoverFull ? '#ffffff' : CREAM, align: 'center' });
      keyHintX = 516;
    }
    DT.drawText(ctx, isFree ? 'R replay' : 'or press R', keyHintX, 638, { size: 11.5, weight: 400, fill: MUTED });
    DT.drawText(ctx, 'Double Take  ·  thanks for playing', 72, 698, { size: 10.5, weight: 400, fill: 'rgba(157,180,186,0.62)' });

    // ---- Right column: six-postcard gallery plus a free-play promo panel.
    setSpacedLabel(ctx, 'YOUR GALLERY', 628, 106, 2.1, GOLD, 'left', 10, 700);
    const collected = run.results.filter(function (res) { return !res.failed; }).length;
    const galleryCountText = isFree
      ? collected + ' of ' + DT.scenes.length + ' postcards'
      : completed ? DT.scenes.length + ' postcards collected' : collected + ' postcards collected';
    DT.drawText(ctx, galleryCountText, 1216, 106, { size: 10.5, weight: 400, fill: MUTED, align: 'right' });
    const rots = [-0.012, 0.011, 0.009, 0.01, -0.011, 0.012];
    const cw = 188;
    const ch = 174;
    const gapX = 12;
    const gapY = 14;
    const gridX = 628;
    const gridY = 126;
    for (let i = 0; i < DT.scenes.length; i++) {
      const sc = DT.scenes[i];
      const res = resultsByScene[sc.id];
      const col = i % 3;
      const row = Math.floor(i / 3);
      const cx = gridX + cw / 2 + col * (cw + gapX);
      const cy = gridY + ch / 2 + row * (ch + gapY);
      let dim = null;
      let seal = 'mint';
      let sub = sc.difficulty + '  ·  ' + sc.differences.length + ' spots';
      let score = '—';
      if (res) {
        score = DT.formatScore(res.score);
        if (res.failed) {
          dim = 'rgba(10,14,34,0.56)';
          seal = 'coral';
          sub = 'Time’s up  ·  ' + res.found + ' of ' + res.total + ' found';
        }
      } else {
        dim = 'rgba(10,14,30,0.64)';
        seal = null;
        sub = isFree ? 'Not played' : 'Not reached';
        score = null;
      }
      drawPostcard(ctx, sc, 1, cx, cy, rots[i], sc.title, sub, score, seal, dim);
    }

    // Free Play & Scene Gallery panel under the cards.
    const px = 628;
    const py = 506;
    const pw = 588;
    const ph = 132;
    DT.fillRoundRect(ctx, px, py, pw, ph, 16, 'rgba(255,255,255,0.045)');
    DT.strokeRoundRect(ctx, px + 0.75, py + 0.75, pw - 1.5, ph - 1.5, 15.5, 'rgba(255,255,255,0.1)', 1.3);
    A.glow(ctx, px + 30, py + 30, 42, ACCENT, 0.16);
    // Small 2 x 2 gallery glyph.
    for (let gr = 0; gr < 2; gr++) {
      for (let gc = 0; gc < 2; gc++) {
        DT.fillRoundRect(ctx, px + 20 + gc * 10, py + 22 + gr * 10, 8, 8, 2, gr === 0 && gc === 0 ? GOLD : 'rgba(255,255,255,0.72)');
      }
    }
    setSpacedLabel(ctx, 'FREE PLAY & SCENE GALLERY', px + 52, py + 33, 1.8, GOLD, 'left', 9.5, 700);
    DT.drawText(ctx, 'Replay any of the six worlds on its own, or jump', px + 20, py + 61, { size: 12.5, weight: 400, fill: 'rgba(213,227,225,0.88)' });
    DT.drawText(ctx, 'to a favourite scene from the Scene Gallery.', px + 20, py + 79, { size: 12.5, weight: 400, fill: 'rgba(213,227,225,0.88)' });
    DT.drawText(ctx, 'Single-scene runs keep their own scene best.', px + 20, py + 103, { size: 10.5, weight: 400, fill: 'rgba(157,180,186,0.75)' });

    const hoverGallery = isHover(game, 'open-gallery');
    const gx = 1040;
    const gy = 546;
    const gw = 156;
    const gh = 46;
    const gLift = hoverGallery ? -1.5 : 0;
    DT.fillRoundRect(ctx, gx, gy + gLift, gw, gh, 13, hoverGallery ? 'rgba(100,240,194,0.26)' : 'rgba(100,240,194,0.12)');
    DT.strokeRoundRect(ctx, gx + 0.75, gy + gLift + 0.75, gw - 1.5, gh - 1.5, 12.5, hoverGallery ? 'rgba(100,240,194,0.85)' : 'rgba(100,240,194,0.48)', 1.5);
    const gcol = hoverGallery ? '#ffffff' : ACCENT;
    DT.drawText(ctx, 'Browse scenes', gx + 66, gy + 28 + gLift, { size: 13, weight: 700, fill: gcol, align: 'center' });
    ctx.save();
    ctx.strokeStyle = gcol;
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const ax = gx + gw - 28 + (hoverGallery ? 3 : 0);
    const ay = gy + 23 + gLift;
    A.line(ctx, ax - 9, ay, ax + 4, ay, gcol, 2);
    ctx.beginPath();
    ctx.moveTo(ax - 1, ay - 5);
    ctx.lineTo(ax + 4, ay);
    ctx.lineTo(ax - 1, ay + 5);
    ctx.stroke();
    ctx.restore();

    DT.drawText(ctx, 'Six worlds, forty-five tiny mysteries.', 922, 660, { size: 11.5, weight: 400, fill: 'rgba(157,180,186,0.78)', align: 'center' });
    A.star4(ctx, 630, 648, 5, '#ffe4a6', 0.65);
    A.star4(ctx, 1222, 654, 4, '#bfe8ff', 0.55);
  }

  // ---- button hit boxes -------------------------------------------------------

  function getButtons(game) {
    const list = [];
    const st = game.state;
    if (st === 'title') {
      list.push({ id: 'start', x: 84, y: 486, w: 252, h: 64 });
      list.push({ id: 'gallery', x: 352, y: 486, w: 170, h: 64 });
      list.push({ id: 'mute', x: 1218, y: 46, r: 26, circle: true });
    } else if (st === 'gallery') {
      return DT.SceneGallery.getButtons(game);
    } else if (st === 'playing') {
      list.push({ id: 'mute', x: 1180, y: 40, r: 26, circle: true });
      list.push({ id: 'pause', x: 1232, y: 40, r: 26, circle: true });
      if (game.round && !game.round.hint && game.run.hintsLeft > 0) {
        list.push({ id: 'hint', x: 909, y: 598, w: 329, h: 84 });
      }
    } else if (st === 'paused') {
      list.push({ id: 'resume', x: 460, y: 350, w: 360, h: 54 });
      list.push({ id: 'restart-run', x: 460, y: 418, w: 360, h: 46 });
    } else if (st === 'clear') {
      if (!game.shotHold) list.push({ id: 'continue', x: 520, y: 468, w: 240, h: 44 });
    } else if (st === 'results') {
      list.push({ id: 'play-again', x: 72, y: 598, w: 246, h: 64 });
      if (game.run.mode === 'free') list.push({ id: 'full-run', x: 334, y: 602, w: 168, h: 60 });
      list.push({ id: 'open-gallery', x: 1040, y: 540, w: 156, h: 56 });
      list.push({ id: 'mute', x: 1218, y: 46, r: 26, circle: true });
    }
    return list;
  }

  function hitButton(game, x, y) {
    const list = getButtons(game);
    for (let i = 0; i < list.length; i++) {
      const b = list[i];
      if (b.circle) {
        if (Math.hypot(x - b.x, y - b.y) <= b.r) return b.id;
      } else if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) {
        return b.id;
      }
    }
    return null;
  }

  // ---- top-level draw ---------------------------------------------------------

  function draw(ctx, game) {
    ctx.save();
    if (game.state === 'title') {
      drawTitle(ctx, game);
      ctx.restore();
      return;
    }
    if (game.state === 'gallery') {
      DT.SceneGallery.draw(ctx, game);
      ctx.restore();
      return;
    }
    if (game.state === 'results') {
      drawResults(ctx, game);
      ctx.restore();
      return;
    }

    // Playing, paused, or clear: draw the stage behind overlays.
    drawBackground(ctx, false);
    drawHeader(ctx, game);
    drawTimer(ctx, game);
    drawPanel(ctx, game, 0);
    drawPanel(ctx, game, 1);
    drawDividerBadge(ctx);
    drawEffects(ctx, game);
    drawDock(ctx, game);

    if (game.state === 'clear') drawClearOverlay(ctx, game);
    else if (game.state === 'paused') drawPauseOverlay(ctx, game);
    ctx.restore();
  }

  DT.Render = {
    draw: draw,
    getButtons: getButtons,
    hitButton: hitButton,
    getSceneCanvas: getSceneCanvas,
    drawBackground: drawBackground,
    drawBrandMark: drawBrandMark,
    drawRoundButton: drawRoundButton,
    drawSoundIcon: drawSoundIcon,
    setSpacedLabel: setSpacedLabel,
    drawCheck: drawCheck,
    drawPostcard: drawPostcard,
    isHover: isHover,
  };
})();
