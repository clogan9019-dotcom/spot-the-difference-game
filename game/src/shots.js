// Deterministic screenshot / demo states selected through the query string.
// Examples: ?shot=play&round=4&seed=1, ?shot=hint&round=5&seed=1, ?shot=gallery,
// ?shot=free-results&round=4&seed=1, ?shot=clear&seed=1 and ?shot=results&seed=1.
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
        timeLeft: 51.4, score: 220, streak: 2, maxStreak: 2, hintsLeft: 3,
        totalFound: 2, mistakes: 0, hints: 0, roundScore: 220,
      },
      {
        found: ['moon-mirror', 'steamer-stack', 'cat-bell'],
        timeLeft: 46.3, score: 1180, streak: 3, maxStreak: 5, hintsLeft: 2,
        totalFound: 8, mistakes: 1, hints: 1, roundScore: 420,
      },
      {
        found: ['sky-gull', 'vane-arrow', 'sail-emblem', 'cloud-puff'],
        timeLeft: 44.2, score: 2460, streak: 4, maxStreak: 7, hintsLeft: 2,
        totalFound: 19, mistakes: 2, hints: 1, roundScore: 680,
      },
      {
        found: ['shooting-star', 'planet-ring', 'lamp-flame', 'owl-eyes', 'plant-pot'],
        timeLeft: 36.8, score: 3820, streak: 5, maxStreak: 8, hintsLeft: 1,
        totalFound: 22, mistakes: 2, hints: 2, roundScore: 1000,
      },
      {
        // Coral Cove (Master, 9 spots): four found markers spread across the reef.
        found: ['turtle-scutes', 'seahorse-colour', 'manta-direction', 'clam-pearl-colour'],
        timeLeft: 46.5, score: 6450, streak: 4, maxStreak: 9, hintsLeft: 2,
        totalFound: 22, mistakes: 3, hints: 1, roundScore: 840,
      },
      {
        // Clockwork Express (Grandmaster, 10 spots): five found, five still hidden.
        found: ['gear-missing', 'cab-number', 'headlamp-lens', 'timetable-row', 'suitcase-sticker'],
        timeLeft: 41.6, score: 8680, streak: 5, maxStreak: 11, hintsLeft: 1,
        totalFound: 35, mistakes: 4, hints: 2, roundScore: 1200,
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
      // Hint always points at an unfound clue; held open so screenshots stay deterministic.
      const preferred = idx === 5 ? 'semaphore-arm' : idx === 1 ? 'lantern-color' : null;
      const unfound = r.scene.differences.filter(function (d) { return !r.found.has(d.id); });
      let target = null;
      if (preferred) target = unfound.find(function (d) { return d.id === preferred; }) || null;
      if (!target) target = unfound[0];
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

  function setupGallery(game) {
    game.state = 'gallery';
    game.stateTime = 0;
    game.round = null;
    game.effects = [];
    game.confetti = [];
    DT.announce('Screenshot state: Scene Gallery.');
  }

  function setupFreeResults(game, sceneIndex) {
    const idx = DT.clamp(sceneIndex | 0, 0, DT.scenes.length - 1);
    const scene = DT.scenes[idx];
    const run = game.freshRun();
    const rows = [
      { foundScore: 700, timeBonus: 136, roundBonus: 200, cleanBonus: 100, timeLeft: 34 },
      { foundScore: 1020, timeBonus: 112, roundBonus: 250, cleanBonus: 100, timeLeft: 28 },
      { foundScore: 1380, timeBonus: 84, roundBonus: 300, cleanBonus: 0, timeLeft: 21 },
      { foundScore: 1680, timeBonus: 68, roundBonus: 350, cleanBonus: 100, timeLeft: 17 },
      { foundScore: 2120, timeBonus: 56, roundBonus: 400, cleanBonus: 100, timeLeft: 14 },
      { foundScore: 2700, timeBonus: 44, roundBonus: 450, cleanBonus: 0, timeLeft: 11 },
    ];
    const row = rows[idx];
    const score = row.foundScore + row.timeBonus + row.roundBonus + row.cleanBonus;
    run.mode = 'free';
    run.freeSceneIndex = idx;
    run.freeSceneId = scene.id;
    run.freeBest = score;
    run.roundIndex = idx;
    run.results.push({
      sceneId: scene.id,
      title: scene.title,
      difficulty: scene.difficulty,
      score: score,
      foundScore: row.foundScore,
      timeBonus: row.timeBonus,
      roundBonus: row.roundBonus,
      cleanBonus: row.cleanBonus,
      timeLeft: row.timeLeft,
      found: scene.differences.length,
      total: scene.differences.length,
      failed: false,
    });
    run.totalScore = score;
    run.score = score;
    run.streak = scene.differences.length;
    run.maxStreak = scene.differences.length;
    run.hintsLeft = 3;
    run.totalHints = 0;
    run.totalFound = scene.differences.length;
    run.totalMistakes = 0;
    run.totalTimeLeft = row.timeLeft;
    run.completed = true;
    run.roundsCleared = 1;
    run.newBest = true;
    run.outOfTime = false;
    game.run = run;
    game.round = null;
    game.state = 'results';
    game.stateTime = 0;
    game.effects = [];
    game.confetti = [];
    DT.announce('Screenshot state: free play complete in ' + scene.title + '.');
  }

  function setupResults(game) {
    const run = game.freshRun();
    const rows = [
      { idx: 0, title: 'Greenhouse Morning', difficulty: 'Easy', foundScore: 700, timeBonus: 136, roundBonus: 200, cleanBonus: 100, timeLeft: 34, found: 5, total: 5 },
      { idx: 1, title: 'Night Market', difficulty: 'Medium', foundScore: 1020, timeBonus: 112, roundBonus: 250, cleanBonus: 100, timeLeft: 28, found: 6, total: 6 },
      { idx: 2, title: 'Sky Harbor', difficulty: 'Hard', foundScore: 1380, timeBonus: 84, roundBonus: 300, cleanBonus: 0, timeLeft: 21, found: 7, total: 7 },
      { idx: 3, title: 'Starlight Observatory', difficulty: 'Expert', foundScore: 1680, timeBonus: 68, roundBonus: 350, cleanBonus: 100, timeLeft: 17, found: 8, total: 8 },
      { idx: 4, title: 'Coral Cove', difficulty: 'Master', foundScore: 2120, timeBonus: 56, roundBonus: 400, cleanBonus: 100, timeLeft: 14, found: 9, total: 9 },
      { idx: 5, title: 'Clockwork Express', difficulty: 'Grandmaster', foundScore: 2700, timeBonus: 44, roundBonus: 450, cleanBonus: 0, timeLeft: 11, found: 10, total: 10 },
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
    run.roundIndex = 5;
    run.totalScore = total;
    run.score = total;
    run.streak = 10;
    run.maxStreak = 17;
    run.hintsLeft = 2;
    run.totalHints = 1;
    run.totalFound = 45;
    run.totalMistakes = 4;
    run.totalTimeLeft = timeLeft;
    run.completed = true;
    run.roundsCleared = 6;
    run.newBest = true;
    run.outOfTime = false;
    run.mode = 'run';
    game.run = run;
    game.round = null;
    game.state = 'results';
    game.stateTime = 0;
    game.effects = [];
    game.confetti = [];
    game.best = total;
    DT.announce('Screenshot state: completed six-scene run, total score ' + total + '.');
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
      if (shot === 'gallery') {
        setupGallery(game);
        return true;
      }
      if (shot === 'results' || shot === 'end') {
        setupResults(game);
        return true;
      }
      if (shot === 'free-results' || shot === 'free') {
        const freeRound = parseInt(query.get('round') || '4', 10);
        setupFreeResults(game, isNaN(freeRound) ? 4 : freeRound);
        return true;
      }
      if (shot === 'clear') {
        setupClear(game);
        return true;
      }
      if (shot === 'hint') {
        const hintRound = parseInt(query.get('round') || '5', 10);
        setupPlay(game, isNaN(hintRound) ? 5 : hintRound, true);
        return true;
      }
      // ?shot=play (default) with optional &round=0..5
      const round = parseInt(query.get('round') || '0', 10);
      setupPlay(game, isNaN(round) ? 0 : round, false);
      return true;
    },
  };
})();
