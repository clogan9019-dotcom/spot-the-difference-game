// Entry point: sizes the canvas crisply, boots the game, applies optional screenshot
// states, starts the animation loop and feeds real elapsed time into the game.
(function () {
  'use strict';

  const DT = window.DT;
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');

  function resize() {
    const dpr = Math.min(3, Math.max(1, window.devicePixelRatio || 1));
    const vw = Math.max(320, window.innerWidth || DT.W);
    const vh = Math.max(180, window.innerHeight || DT.H);
    const fit = Math.min(vw / DT.W, vh / DT.H);
    const cssW = Math.max(1, Math.floor(DT.W * fit));
    const cssH = Math.max(1, Math.floor(DT.H * fit));
    canvas.style.width = cssW + 'px';
    canvas.style.height = cssH + 'px';
    const bw = Math.round(cssW * dpr);
    const bh = Math.round(cssH * dpr);
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
  }

  window.addEventListener('resize', resize);
  resize();

  // Scripts load in an order that keeps the dossier outline focused on the newest scenes and game logic;
  // sort the registry back into the six-scene play ramp before the game boots.
  const SCENE_ORDER = ['greenhouse', 'night-market', 'sky-harbor', 'observatory', 'coral-cove', 'clockwork-express'];
  DT.scenes.sort(function (a, b) {
    return SCENE_ORDER.indexOf(a.id) - SCENE_ORDER.indexOf(b.id);
  });

  const game = new DT.Game();
  DT.Shots.apply(game, DT.query());
  DT.Input.attach(canvas, game);

  let last = performance.now();
  function frame(now) {
    const rawDt = (now - last) / 1000;
    last = now;
    const dt = Math.min(0.05, Math.max(0, rawDt));
    game.update(dt);

    const sx = canvas.width / DT.W;
    const sy = canvas.height / DT.H;
    ctx.setTransform(sx, 0, 0, sy, 0, 0);
    ctx.clearRect(0, 0, DT.W, DT.H);
    DT.Render.draw(ctx, game);
    window.requestAnimationFrame(frame);
  }
  window.requestAnimationFrame(frame);

  // Handy for debugging in the console.
  window.__doubleTake = { game: game, render: DT.Render };
})();
