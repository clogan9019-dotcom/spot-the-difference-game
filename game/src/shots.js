// Deterministic screenshot / demo states selected through the query string.
// Examples: ?shot=play&round=2&seed=1, ?shot=hint, ?shot=clear and ?shot=results.
(function () {
  'use strict';

  const DT = window.DT;

  function installFound(game, ids) {
    const r = game.round;
    for (const d of r.scene.differences) {
      if (ids.indexOf(d.id) !== -1) {
        r.found.add(d.id);
        r.foundAt[d.id] = -100;
      }
    }
  }

  function setupPlay(game, roundIndex, withHint) {
    const idx = DT.clamp(roundIndex | 0, 0, DT.scenes.length - 1);
    game.beginRound(idx);
    const r = game.round;
    const presets = [
      {
        found: ['watering-can', 'cat-eyes'],
        timeLeft: 51.4,
        score: 220,
        streak: 2,
        maxStreak: 2,
        hintsLeft: 3,
        totalFound: 2,
        mistakes: 0,
        hints: 0,
        roundScore: 220,
      },
      {
        found: ['moon-mirror', 'steamer-stack', 'cat-bell'],
        timeLeft: 46.3,
        score: 1180,
        streak: 3,
        maxStreak: 5,
        hintsLeft: 2,
        totalFound: 8,
        mistakes: 1,
        hints: 1,
        roundScore: 420,
      },
      {
        found: ['sky-gull', 'vane-arrow', 'sail-emblem', 'cloud-puff'],
        timeLeft: 44.2,
        score: 2460,
        streak: 4,
        maxStreak: 7,
        hintsLeft: 2,
        totalFound: 19,
        mistakes: 2,
        hints: 1,
        roundScore: 680,
      },
      {
        found: ['shooting-star', 'planet-ring', 'lamp-flame', 'owl-eyes', 'plant-pot'],
        timeLeft: 36.8,
        score: 3820,
        streak: 5,
        maxStreak: 8,
        hintsLeft: 1,
        totalFound: 22,
        mistakes: 2,
        hints: 2,
        roundScore: 1000,
      },
    ];
    const p = presets[idx];
    installFound(game, p.found);
    r.timeLeft = p.timeLeft;
    r.roundFoundScore = p.roundScore;
    r.mistakes = 0;
    game.run.roundIndex = idx;
    game.run.totalScore = p.score;
    game.run.streak = p.streak;
    game.run.maxStreak = p.maxStreak;
    game.run.hintsLeft = p.hintsLeft;
    game.run.totalFound = p.totalFound;
    game.run.totalMistakes = p.mistakes;
    game.run.totalHints = p.hints;
    game.state = 'playing';
    game.stateTime = 0;
    game.effects = [];
    game.confetti = [];

    if (withHint) {
      // Hint always points at an unfound clue; held open so the screenshot is deterministic.
      const unfound = r.scene.differences.filter(function (d) { return !r.found.has(d.id); });
      const target = unfound.find(function (d) { return d.id === 'lantern-color'; }) || unfound[0];
      r.hint = { id: target.id, start: -3, dur: 500, cost: 4 };
      r.hintUses = 1;
    }
  }

  function setupClear(game) {
    game.beginRound(1);
    const r = game.round;
    const all = r.scene.differences.map(function (d) { return d.id; });
    installFound(game, all);
    r.timeLeft = 34.2;
    r.roundFoundScore = 1020;
    r.mistakes = 0;
    game.run.roundIndex = 1;
    game.run.totalScore = 760 + 1020;
    game.run.streak = 6;
    game.run.maxStreak = 6;
    game.run.hintsLeft = 2;
    game.run.totalFound = 11;
    game.run.totalMistakes = 1;
    game.run.totalHints = 1;
    game.completeRound();
    game.shotHold = true;
    game.stateTime = 0;
    game.confetti = [];
    game.spawnConfetti(90, 909);
  }

  function setupResults(game) {
    const run = game.freshRun();
    const rows = [
      { idx: 0, title: 'Greenhouse Morning', difficulty: 'Easy', foundScore: 700, timeBonus: 136, roundBonus: 200, cleanBonus: 100, timeLeft: 34, found: 5, total: 5 },
      { idx: 1, title: 'Night Market', difficulty: 'Medium', foundScore: 1020, timeBonus: 112, roundBonus: 250, cleanBonus: 100, timeLeft: 28, found: 6, total: 6 },
      { idx: 2, title: 'Sky Harbor', difficulty: 'Hard', foundScore: 1380, timeBonus: 84, roundBonus: 300, cleanBonus: 0, timeLeft: 21, found: 7, total: 7 },
      { idx: 3, title: 'Starlight Observatory', difficulty: 'Expert', foundScore: 1680, timeBonus: 68, roundBonus: 350, cleanBonus: 100, timeLeft: 17, found: 8, total: 8 },
    ];
    let total = 0;
    let timeLeft = 0;
    for (const row of rows) {
      const scene = DT.scenes[row.idx];
      const score = row.foundScore + row.timeBonus + row.roundBonus + row.cleanBonus;
      total += score;
      timeLeft += row.timeLeft;
      run.results.push({
        sceneId: scene.id,
        title: row.title,
        difficulty: row.difficulty,
        score: score,
        foundScore: row.foundScore,
        timeBonus: row.timeBonus,
        roundBonus: row.roundBonus,
        cleanBonus: row.cleanBonus,
        timeLeft: row.timeLeft,
        found: row.found,
        total: row.total,
        failed: false,
      });
    }
    run.roundIndex = 3;
    run.totalScore = total;
    run.score = total;
    run.streak = 8;
    run.maxStreak = 11;
    run.hintsLeft = 2;
    run.totalHints = 1;
    run.totalFound = 26;
    run.totalMistakes = 3;
    run.totalTimeLeft = timeLeft;
    run.completed = true;
    run.roundsCleared = 4;
    run.newBest = true;
    run.outOfTime = false;
    game.run = run;
    game.round = null;
    game.state = 'results';
    game.stateTime = 0;
    game.effects = [];
    game.confetti = [];
    game.best = total;
    DT.announce('Screenshot state: completed run, total score ' + total + '.');
  }

  DT.Shots = {
    apply: function (game, query) {
      const shot = query.get('shot');
      if (!shot) return false;
      game.shotMode = true;
      // Screenshot states are silent: no AudioContext is created before a real click.
      DT.Audio.suppress = true;
      if (shot === 'title' || shot === 'start') {
        game.state = 'title';
        game.round = null;
        return true;
      }
      if (shot === 'results' || shot === 'end') {
        setupResults(game);
        return true;
      }
      if (shot === 'clear') {
        setupClear(game);
        return true;
      }
      if (shot === 'hint') {
        setupPlay(game, 1, true);
        return true;
      }
      // ?shot=play (default) with optional &round=0..3
      const round = parseInt(query.get('round') || '0', 10);
      setupPlay(game, isNaN(round) ? 0 : round, false);
      return true;
    },
  };
})();
