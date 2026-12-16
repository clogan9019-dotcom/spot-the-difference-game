// Scene Gallery / Free Play screen. Shows all six hand-drawn worlds as browsable
// cards: click any card to play that scene on its own, or jump into the full run.
(function () {
  'use strict';

  const DT = window.DT;
  const A = DT.Art;

  const GALLERY_LAYOUT = {
    startX: 64,
    startY: 170,
    cardW: 568,
    cardH: 152,
    gapX: 16,
    gapY: 14,
    cols: 2,
  };

  const GALLERY_CARD_RECTS = [];
  for (let i = 0; i < 6; i++) {
    const col = i % GALLERY_LAYOUT.cols;
    const row = Math.floor(i / GALLERY_LAYOUT.cols);
    GALLERY_CARD_RECTS.push({
      id: 'scene-' + i,
      x: GALLERY_LAYOUT.startX + col * (GALLERY_LAYOUT.cardW + GALLERY_LAYOUT.gapX),
      y: GALLERY_LAYOUT.startY + row * (GALLERY_LAYOUT.cardH + GALLERY_LAYOUT.gapY),
      w: GALLERY_LAYOUT.cardW,
      h: GALLERY_LAYOUT.cardH,
    });
  }

  function galleryButtons() {
    const list = GALLERY_CARD_RECTS.slice();
    list.push({ id: 'gallery-back', x: 776, y: 100, w: 128, h: 48 });
    list.push({ id: 'gallery-start', x: 920, y: 100, w: 296, h: 48 });
    list.push({ id: 'mute', x: 1218, y: 46, r: 26, circle: true });
    return list;
  }

  function getGalleryButtons() {
    return galleryButtons();
  }

  // Wraps a sentence to a pixel width and returns the lines that fit.
  function wrapText(ctx, text, maxWidth, maxLines) {
    const words = String(text).split(' ');
    const lines = [];
    let line = '';
    for (let i = 0; i < words.length; i++) {
      const test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width <= maxWidth || !line) {
        line = test;
      } else {
        lines.push(line);
        line = words[i];
      }
    }
    if (line) lines.push(line);
    if (maxLines && lines.length > maxLines) {
      lines.length = maxLines;
      let last = lines[maxLines - 1];
      while (last.length > 3 && ctx.measureText(last + '…').width > maxWidth) last = last.slice(0, -1);
      lines[maxLines - 1] = last.replace(/[ ,.;:]+$/, '') + '…';
    }
    return lines;
  }

  function drawGalleryCard(ctx, game, scene, index, rect, hovered) {
    const x = rect.x;
    const y = rect.y - (hovered ? 2 : 0);
    const w = rect.w;
    const h = rect.h;
    const accent = scene.accent || '#64f0c2';

    // Card shell.
    ctx.save();
    ctx.shadowColor = hovered ? DT.rgba(accent, 0.28) : 'rgba(0,0,0,0.32)';
    ctx.shadowBlur = hovered ? 26 : 18;
    ctx.shadowOffsetY = hovered ? 10 : 8;
    DT.fillRoundRect(ctx, x, y, w, h, 17, '#0b1f29');
    ctx.restore();
    const cardFill = A.linear(ctx, x, y, x + w, y + h, hovered
      ? [[0, 'rgba(32,70,80,0.98)'], [1, 'rgba(13,34,45,0.98)']]
      : [[0, 'rgba(23,52,63,0.96)'], [1, 'rgba(10,27,37,0.97)']]);
    DT.fillRoundRect(ctx, x, y, w, h, 17, cardFill);
    DT.strokeRoundRect(ctx, x + 0.75, y + 0.75, w - 1.5, h - 1.5, 16.5, hovered ? DT.rgba(accent, 0.68) : 'rgba(255,255,255,0.11)', hovered ? 1.8 : 1.3);
    A.line(ctx, x + 24, y + 1.5, x + w - 24, y + 1.5, hovered ? DT.rgba(accent, 0.45) : 'rgba(255,255,255,0.1)', 1.2);

    // Left thumbnail.
    const thumbX = x + 11;
    const thumbY = y + 11;
    const thumbW = 173;
    const thumbH = 130;
    ctx.save();
    DT.roundRectPath(ctx, thumbX, thumbY, thumbW, thumbH, 10);
    ctx.clip();
    const cache = DT.Render.getSceneCanvas(scene, 1, true);
    ctx.drawImage(cache, 0, 0, 640, 480, thumbX, thumbY, thumbW, thumbH);
    const sheen = A.linear(ctx, thumbX, thumbY, thumbX + thumbW, thumbY + thumbH, [[0, 'rgba(255,255,255,0.12)'], [0.35, 'rgba(255,255,255,0)'], [1, 'rgba(0,0,0,0.16)']]);
    ctx.fillStyle = sheen;
    ctx.fillRect(thumbX, thumbY, thumbW, thumbH);
    ctx.restore();
    DT.strokeRoundRect(ctx, thumbX, thumbY, thumbW, thumbH, 10, hovered ? DT.rgba(accent, 0.55) : 'rgba(255,255,255,0.2)', 1.4);
    // Number badge in the thumbnail corner.
    DT.fillRoundRect(ctx, thumbX + 8, thumbY + 8, 32, 22, 8, 'rgba(5,16,23,0.72)');
    DT.drawText(ctx, '0' + (index + 1), thumbX + 24, thumbY + 23, { size: 10.5, weight: 700, fill: accent, align: 'center' });

    // Right-hand copy.
    const tx = x + 198;
    const tw = w - 198 - 16;
    // Difficulty pill + spots/time.
    DT.setFont(ctx, 9.5, 700, DT.FONT_UI);
    const diffLabel = scene.difficulty.toUpperCase();
    const pillW = ctx.measureText(diffLabel).width + 24;
    DT.fillRoundRect(ctx, tx, y + 14, pillW, 21, 10.5, DT.rgba(accent, 0.15));
    DT.strokeRoundRect(ctx, tx + 0.5, y + 14.5, pillW - 1, 20, 10, DT.rgba(accent, 0.48), 1);
    ctx.fillStyle = accent;
    DT.spacedText(ctx, diffLabel, tx + 12, y + 28, 1.3, 'left');
    DT.drawText(ctx, scene.differences.length + ' spots  ·  ' + scene.time + 's', tx + tw, y + 28, { size: 10.5, weight: 700, fill: 'rgba(207,226,228,0.8)', align: 'right' });

    // Title.
    DT.drawText(ctx, scene.title, tx - 1, y + 61, { size: 21, weight: 700, family: DT.FONT_DISPLAY, fill: '#f6f0e4' });

    // Blurb, wrapped to two lines.
    DT.setFont(ctx, 12, 400, DT.FONT_UI);
    const lines = wrapText(ctx, scene.blurb, tw, 2);
    for (let i = 0; i < lines.length; i++) {
      DT.drawText(ctx, lines[i], tx, y + 81 + i * 16, { size: 12, weight: 400, fill: 'rgba(190,211,214,0.86)' });
    }

    // Call to action + saved scene best.
    const freeBest = parseInt(DT.storage.get('free-best:' + scene.id, '0'), 10) || 0;
    DT.drawText(ctx, 'Free play', tx, y + 130, { size: 13, weight: 700, fill: hovered ? '#ffffff' : accent });
    ctx.save();
    ctx.strokeStyle = hovered ? '#ffffff' : accent;
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const ax = tx + 64 + (hovered ? 4 : 0);
    A.line(ctx, ax, y + 125.5, ax + 20, y + 125.5, ctx.strokeStyle, 2.2);
    ctx.beginPath();
    ctx.moveTo(ax + 13, y + 119);
    ctx.lineTo(ax + 20, y + 125.5);
    ctx.lineTo(ax + 13, y + 132);
    ctx.stroke();
    ctx.restore();
    if (freeBest > 0) {
      DT.drawText(ctx, 'Scene best  ' + DT.formatScore(freeBest), tx + tw - 30, y + 130, { size: 10.5, weight: 700, fill: 'rgba(207,226,228,0.7)', align: 'right' });
    } else {
      DT.drawText(ctx, '1 scene  ·  3 hints', tx + tw - 30, y + 130, { size: 10.5, weight: 400, fill: 'rgba(157,180,186,0.72)', align: 'right' });
    }
    // Tiny keycap.
    DT.fillRoundRect(ctx, tx + tw - 22, y + 112, 22, 22, 6, 'rgba(255,255,255,0.06)');
    DT.strokeRoundRect(ctx, tx + tw - 22, y + 112, 22, 22, 6, 'rgba(255,255,255,0.16)', 1.1);
    DT.drawText(ctx, String(index + 1), tx + tw - 11, y + 124, { size: 10.5, weight: 700, fill: 'rgba(226,237,234,0.8)', align: 'center', baseline: 'middle' });
    void game;
  }

  function drawSceneGallery(ctx, game) {
    const R = DT.Render;
    R.drawBackground(ctx, true);

    // Header.
    R.drawBrandMark(ctx, 58, 46, 0.98);
    DT.drawText(ctx, 'DOUBLE TAKE', 90, 46, { size: 25, weight: 700, family: DT.FONT_DISPLAY, fill: '#f6f0e4', shadow: 'rgba(0,0,0,0.4)', shadowBlur: 8, shadowOffsetY: 2 });
    R.setSpacedLabel(ctx, 'SPOT THE DIFFERENCE', 91, 64, 2.3, 'rgba(124,240,208,0.88)', 'left', 9, 700);
    R.setSpacedLabel(ctx, 'SCENE GALLERY  ·  FREE PLAY', 640, 44, 2.2, 'rgba(255,224,162,0.92)', 'center', 10.5, 700);

    const hoverMute = R.hitButton(game, game.pointer.x, game.pointer.y) === 'mute';
    R.drawRoundButton(ctx, 1218, 46, 22, hoverMute, false, function () {
      R.drawSoundIcon(ctx, 1218, 46, DT.Audio.muted, hoverMute ? '#ffffff' : '#f6f0e4');
    });

    // Heading block.
    DT.drawText(ctx, 'Scene Gallery', 62, 130, { size: 42, weight: 700, family: DT.FONT_DISPLAY, fill: '#f6f0e4', shadow: 'rgba(0,0,0,0.35)', shadowBlur: 10, shadowOffsetY: 3 });
    DT.drawText(ctx, 'Pick any world for a single-scene free play, or take on all six in order.', 64, 153, { size: 13.5, weight: 400, fill: '#9db4ba' });

    // Top-right actions.
    const hoverBack = R.hitButton(game, game.pointer.x, game.pointer.y) === 'gallery-back';
    DT.fillRoundRect(ctx, 776, 100, 128, 48, 14, hoverBack ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.05)');
    DT.strokeRoundRect(ctx, 776.5, 100.5, 127, 47, 13.5, 'rgba(255,255,255,0.16)', 1.3);
    DT.drawText(ctx, '←  Back', 840, 130, { size: 14, weight: 700, fill: hoverBack ? '#ffffff' : '#f6f0e4', align: 'center' });

    const hoverStart = R.hitButton(game, game.pointer.x, game.pointer.y) === 'gallery-start';
    const sy = 100 - (hoverStart ? 1.5 : 0);
    ctx.save();
    ctx.shadowColor = 'rgba(80,235,195,' + (hoverStart ? 0.46 : 0.28) + ')';
    ctx.shadowBlur = hoverStart ? 24 : 16;
    ctx.shadowOffsetY = 6;
    DT.fillRoundRect(ctx, 920, sy, 296, 48, 14, A.linear(ctx, 920, sy, 1216, sy + 48, hoverStart ? [[0, '#98ffe0'], [1, '#56e3bb']] : [[0, '#7bf5cc'], [1, '#48d4b0']]));
    ctx.restore();
    DT.drawText(ctx, 'Start full 6-scene run', 1068, sy + 30, { size: 15.5, weight: 700, fill: '#0e2a28', align: 'center' });

    // Scene cards.
    const hoverId = R.hitButton(game, game.pointer.x, game.pointer.y);
    for (let i = 0; i < DT.scenes.length; i++) {
      drawGalleryCard(ctx, game, DT.scenes[i], i, GALLERY_CARD_RECTS[i], hoverId === 'scene-' + i);
    }

    // Footer.
    DT.drawText(ctx, 'Click a scene to start free play  ·  keys 1–6 pick a scene  ·  Esc or G returns to the title', 640, 690, { size: 11.5, weight: 400, fill: 'rgba(157,180,186,0.78)', align: 'center' });
    A.star4(ctx, 1228, 690, 5, '#ffe4a6', 0.7);
    A.star4(ctx, 44, 676, 4.5, '#bfe8ff', 0.6);
  }

  DT.SceneGallery = {
    draw: drawSceneGallery,
    getButtons: getGalleryButtons,
    wrapText: wrapText,
    GALLERY_LAYOUT: GALLERY_LAYOUT,
  };
})();
