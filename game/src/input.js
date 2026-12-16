// Pointer and keyboard input. Client coordinates are mapped into the game's fixed
// 1280 x 720 logical stage so clicks line up at any window size.
(function () {
  'use strict';

  const DT = window.DT;

  function toStage(canvas, clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * DT.W,
      y: ((clientY - rect.top) / rect.height) * DT.H,
    };
  }

  function attach(canvas, game) {
    let lastCursor = '';

    function setCursor(p) {
      const next = game.getCursor(p.x, p.y);
      if (next !== lastCursor) {
        lastCursor = next;
        canvas.style.cursor = next;
      }
    }

    canvas.addEventListener('pointermove', function (e) {
      const p = toStage(canvas, e.clientX, e.clientY);
      game.pointer.x = p.x;
      game.pointer.y = p.y;
      setCursor(p);
    });

    canvas.addEventListener('pointerleave', function () {
      game.pointer.x = -1000;
      game.pointer.y = -1000;
      lastCursor = 'default';
      canvas.style.cursor = 'default';
    });

    canvas.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      const p = toStage(canvas, e.clientX, e.clientY);
      game.pointer.x = p.x;
      game.pointer.y = p.y;
      game.onClick(p.x, p.y);
      setCursor(p);
      if (canvas.focus) canvas.focus({ preventScroll: true });
    });

    canvas.addEventListener('contextmenu', function (e) {
      e.preventDefault();
    });

    window.addEventListener('keydown', function (e) {
      if (e.repeat) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      game.onKey(e.key, e);
    });
  }

  DT.Input = { attach: attach };
})();
