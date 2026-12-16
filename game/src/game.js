// Game rules and state machine for Double Take: rounds, timer, scoring, streak,
// hints, found-difference bookkeeping, effects and transitions between screens.
(function () {
  'use strict';

  const DT = window.DT;

  const ROUND_BASE = [100, 120, 140, 160, 180, 200];
  const WRONG_PENALTY = 5;
  const HINT_COST = 4;
  const HINT_DURATION = 2.2;
  const HINTS_PER_RUN = 3;
  const CLEAR_DELAY = 3.0;
  const CONFETTI_COLORS = ['#64f0c2', '#ffd166', '#ff8a78', '#9fd8ff', '#f6f0e4', '#c7b3ff', '#ffb0c8'];

  class Game {
    constructor() {
      this.time = 0;
      this.state = 'title'; // title | gallery | playing | clear | paused | results
      this.stateTime = 0;
      this.pointer = { x: -1000, y: -1000 };
      this.best = parseInt(DT.storage.get('best', '0'), 10) || 0;
      this.shotMode = false;
      this.shotHold = false;
      this.round = null;
      this.run = this.freshRun();
      this.effects = [];
      this.confetti = [];
    }

    freshRun() {
      return {
        roundIndex: 0,
        totalScore: 0,
        streak: 0,
        maxStreak: 0,
        hintsLeft: HINTS_PER_RUN,
        totalHints: 0,
        totalFound: 0,
        totalMistakes: 0,
        totalTimeLeft: 0,
        results: [],
        outOfTime: false,
        failedTitle: '',
        failedFound: 0,
        failedTotal: 0,
        failedLabels: [],
        completed: false,
        roundsCleared: 0,
        newBest: false,
        score: 0,
        mode: 'run', // 'run' = six-round main run, 'free' = single-scene free play
        freeSceneIndex: null,
        freeSceneId: '',
        freeBest: 0,
      };
    }

    // ---- run / round lifecycle ------------------------------------------------

    startRun() {
      this.run = this.freshRun();
      this.effects = [];
      this.confetti = [];
      this.round = null;
      this.shotHold = false;
      this.beginRound(0);
      DT.Audio.roundStart();
    }

    startFreePlay(sceneIndex) {
      const idx = DT.clamp(sceneIndex | 0, 0, DT.scenes.length - 1);
      this.run = this.freshRun();
      this.run.mode = 'free';
      this.run.freeSceneIndex = idx;
      this.run.freeSceneId = DT.scenes[idx].id;
      this.effects = [];
      this.confetti = [];
      this.round = null;
      this.shotHold = false;
      this.beginRound(idx);
      DT.Audio.roundStart();
      DT.announce('Free play: ' + DT.scenes[idx].title + '.');
    }

    restartCurrent() {
      if (this.run.mode === 'free' && this.run.freeSceneIndex !== null) {
        this.startFreePlay(this.run.freeSceneIndex);
      } else {
        this.startRun();
      }
    }

    openGallery() {
      this.state = 'gallery';
      this.stateTime = 0;
      this.round = null;
      DT.Audio.click();
      DT.announce('Scene gallery. Pick any scene for single-scene free play, or start the full six-scene run.');
    }

    goToTitle() {
      this.state = 'title';
      this.stateTime = 0;
      this.round = null;
      DT.Audio.click();
      DT.announce('Double Take title screen.');
    }

    beginRound(index) {
      const scene = DT.scenes[index];
      this.run.roundIndex = index;
      this.round = {
        index: index,
        scene: scene,
        found: new Set(),
        foundAt: {},
        timeLeft: scene.time,
        timeMax: scene.time,
        roundFoundScore: 0,
        mistakes: 0,
        hintUses: 0,
        hint: null,
        lastTick: null,
        total: scene.differences.length,
        summary: null,
      };
      this.state = 'playing';
      this.stateTime = 0;
      this.effects = [];
      this.confetti = [];
      DT.announce(
        'Round ' + (index + 1) + ' of ' + DT.scenes.length + ': ' + scene.title + '. ' +
        scene.differences.length + ' differences. ' + Math.round(scene.time) + ' seconds on the clock.'
      );
    }

    pause() {
      if (this.state !== 'playing') return;
      this.state = 'paused';
      this.stateTime = 0;
      DT.announce('Game paused.');
    }

    resume() {
      if (this.state !== 'paused') return;
      this.state = 'playing';
      this.stateTime = 0;
      DT.announce('Back to the hunt.');
    }

    timeout() {
      if (this.state !== 'playing') return;
      const r = this.round;
      r.timeLeft = 0;
      r.hint = null;
      const missing = r.scene.differences.filter((d) => !r.found.has(d.id));
      this.run.outOfTime = true;
      this.run.failedTitle = r.scene.title;
      this.run.failedFound = r.found.size;
      this.run.failedTotal = r.total;
      this.run.failedLabels = missing.map((d) => d.label);
      this.run.results.push({
        sceneId: r.scene.id,
        title: r.scene.title,
        difficulty: r.scene.difficulty,
        score: r.roundFoundScore,
        foundScore: r.roundFoundScore,
        timeBonus: 0,
        roundBonus: 0,
        cleanBonus: 0,
        timeLeft: 0,
        found: r.found.size,
        total: r.total,
        failed: true,
      });
      this.state = 'results';
      this.stateTime = 0;
      this.effects = [];
      this.confetti = [];
      DT.Audio.gameOver();
      this.finalizeRun(false);
      DT.announce("Time's up in " + r.scene.title + '. You found ' + r.found.size + ' of ' + r.total + ' differences.');
    }

    completeRound() {
      if (this.state !== 'playing') return;
      const r = this.round;
      const timeBonus = Math.round(Math.max(0, r.timeLeft)) * 4;
      const roundBonus = 200 + r.index * 50;
      const cleanBonus = r.mistakes === 0 ? 100 : 0;
      const entry = {
        sceneId: r.scene.id,
        title: r.scene.title,
        difficulty: r.scene.difficulty,
        score: r.roundFoundScore + timeBonus + roundBonus + cleanBonus,
        foundScore: r.roundFoundScore,
        timeBonus: timeBonus,
        roundBonus: roundBonus,
        cleanBonus: cleanBonus,
        timeLeft: Math.max(0, r.timeLeft),
        found: r.total,
        total: r.total,
        failed: false,
      };
      r.summary = entry;
      this.run.totalScore += timeBonus + roundBonus + cleanBonus;
      this.run.totalTimeLeft += Math.max(0, r.timeLeft);
      this.run.results.push(entry);
      r.hint = null;
      this.state = 'clear';
      this.stateTime = 0;
      this.spawnConfetti(130, 701 + r.index * 37);
      DT.Audio.roundClear();
      DT.announce('Round clear! ' + r.scene.title + ' complete. ' + entry.score + ' points this round.');
    }

    advanceFromClear() {
      if (this.state !== 'clear') return;
      if (this.run.mode === 'free') {
        this.showResults();
        return;
      }
      const next = this.run.roundIndex + 1;
      if (next < DT.scenes.length) {
        this.beginRound(next);
        DT.Audio.roundStart();
      } else {
        this.showResults();
      }
    }

    showResults() {
      this.state = 'results';
      this.stateTime = 0;
      this.round = null;
      this.effects = [];
      this.spawnConfetti(60, 4242);
      DT.Audio.roundClear();
      this.finalizeRun(true);
      const free = this.run.mode === 'free';
      DT.announce((free ? 'Free play complete! Score ' : 'Run complete! Total score ') + Math.round(this.run.score) + '.');
    }

    finalizeRun(completed) {
      const run = this.run;
      run.completed = completed;
      run.score = Math.round(run.totalScore);
      run.roundsCleared = run.results.filter((r) => !r.failed).length;
      if (!completed) run.newBest = false;
      if (this.shotMode) return;
      if (run.mode === 'free') {
        const key = 'free-best:' + run.freeSceneId;
        const previousFreeBest = parseInt(DT.storage.get(key, '0'), 10) || 0;
        run.newBest = completed && run.score > previousFreeBest && run.score > 0;
        if (run.newBest) DT.storage.set(key, run.score);
        run.freeBest = Math.max(previousFreeBest, run.score);
        return;
      }
      const previousBest = this.best || 0;
      if (run.score > previousBest) {
        run.newBest = run.score > 0;
        this.best = run.score;
        DT.storage.set('best', this.best);
      } else {
        run.newBest = false;
      }
    }

    // ---- hints -----------------------------------------------------------------

    useHint() {
      if (this.state !== 'playing') return;
      const r = this.round;
      if (!r || r.hint || this.run.hintsLeft <= 0) return;
      const unfound = r.scene.differences.filter((d) => !r.found.has(d.id));
      if (unfound.length === 0) return;
      // Deterministic pick that changes with time; it can only ever choose an unfound clue.
      const idx = Math.floor(this.time * 977 + r.index * 13) % unfound.length;
      const pick = unfound[idx];
      this.run.hintsLeft -= 1;
      this.run.totalHints += 1;
      r.hintUses += 1;
      r.hint = {
        id: pick.id,
        start: this.time,
        dur: HINT_DURATION,
        cost: HINT_COST,
      };
      r.timeLeft = Math.max(0, r.timeLeft - HINT_COST);
      DT.Audio.hint();
      this.addFloat('Hint  −' + HINT_COST + 's', 1188, 106, '#ffd27a', 13, 1.15);
      DT.announce('Hint shown for a moment. Time reduced by ' + HINT_COST + ' seconds.');
      if (r.timeLeft <= 0) this.timeout();
    }

    // ---- clicks ----------------------------------------------------------------

    onClick(x, y) {
      DT.Audio.unlock();
      this.pointer.x = x;
      this.pointer.y = y;

      const button = DT.Render.hitButton(this, x, y);
      if (button) {
        this.handleButton(button);
        return;
      }

      if (this.state === 'playing') {
        const P = DT.PANEL;
        let panel = -1;
        if (x >= P.x && x <= P.x + P.w && y >= P.y && y <= P.y + P.h) panel = 0;
        else if (x >= P.rightX && x <= P.rightX + P.w && y >= P.y && y <= P.y + P.h) panel = 1;
        if (panel < 0) return;
        const sx = (x - (panel === 0 ? P.x : P.rightX)) / P.scale;
        const sy = (y - P.y) / P.scale;
        this.handlePanelClick(panel, sx, sy);
      } else if (this.state === 'clear') {
        if (this.shotHold) return;
        if (this.stateTime > 0.25) this.advanceFromClear();
      }
    }

    handleButton(id) {
      if (id === 'mute') {
        DT.Audio.toggleMuted();
        return;
      }
      if (id === 'hint') {
        this.useHint();
        return;
      }
      if (id === 'pause') {
        if (this.state === 'playing') this.pause();
        return;
      }
      if (id === 'resume') {
        this.resume();
        return;
      }
      if (id === 'start' || id === 'gallery-start' || id === 'full-run') {
        DT.Audio.click();
        this.startRun();
        return;
      }
      if (id === 'play-again' || id === 'restart-run') {
        DT.Audio.click();
        this.restartCurrent();
        return;
      }
      if (id === 'gallery' || id === 'open-gallery') {
        this.openGallery();
        return;
      }
      if (id === 'gallery-back') {
        this.goToTitle();
        return;
      }
      if (typeof id === 'string' && id.indexOf('scene-') === 0) {
        const idx = parseInt(id.slice(6), 10);
        if (!isNaN(idx) && idx >= 0 && idx < DT.scenes.length) {
          DT.Audio.click();
          this.startFreePlay(idx);
        }
        return;
      }
      if (id === 'continue') {
        if (this.state !== 'clear') return;
        if (this.shotHold || this.stateTime <= 0.25) return;
        this.advanceFromClear();
      }
    }

    handlePanelClick(panel, sx, sy) {
      const r = this.round;
      const scene = r.scene;
      const P = DT.PANEL;
      const panelX = panel === 0 ? P.x : P.rightX;
      const px = panelX + sx * P.scale;
      const py = P.y + sy * P.scale;

      // Nearest unfound difference whose hotspot contains the click.
      let target = null;
      let targetDist = Infinity;
      for (const d of scene.differences) {
        if (r.found.has(d.id)) continue;
        const dist = Math.hypot(sx - d.x, sy - d.y);
        if (dist <= d.r && dist < targetDist) {
          target = d;
          targetDist = dist;
        }
      }
      if (target) {
        this.registerFind(target, px, py, panel);
        return;
      }

      // Clicking an already-found marker is harmless.
      for (const d of scene.differences) {
        if (r.found.has(d.id) && Math.hypot(sx - d.x, sy - d.y) <= d.r) {
          this.effects.push({ kind: 'ring', x: px, y: py, t: 0, dur: 0.45, color: '#9cecd8' });
          DT.Audio.click();
          return;
        }
      }

      // Miss: time penalty, streak reset, red puff.
      r.timeLeft = Math.max(0, r.timeLeft - WRONG_PENALTY);
      r.mistakes += 1;
      this.run.totalMistakes += 1;
      this.run.streak = 0;
      DT.Audio.wrong();
      this.effects.push({ kind: 'puff', x: px, y: py, t: 0, dur: 0.62 });
      this.addFloat('−' + WRONG_PENALTY + 's', px, py - 8, '#ff8b7a', 16, 0.95);
      DT.announce('Not quite. ' + WRONG_PENALTY + ' seconds lost.');
      if (r.timeLeft <= 0) this.timeout();
    }

    registerFind(diff, px, py, panel) {
      const r = this.round;
      const run = this.run;
      r.found.add(diff.id);
      r.foundAt[diff.id] = this.time;
      run.streak += 1;
      run.maxStreak = Math.max(run.maxStreak, run.streak);
      run.totalFound += 1;
      const base = ROUND_BASE[r.index] || 100;
      const combo = Math.min(5, Math.max(0, run.streak - 1)) * 20;
      const points = base + combo;
      r.roundFoundScore += points;
      run.totalScore += points;

      if (r.hint && r.hint.id === diff.id) r.hint = null;

      DT.Audio.find(run.streak);
      const seed = Math.floor((this.time + diff.x * 0.01) * 1000) % 9973;
      this.effects.push({ kind: 'burst', x: px, y: py, t: 0, dur: 0.62, color: '#78f5cc', seed: seed });
      const P = DT.PANEL;
      const otherX = (panel === 0 ? P.rightX : P.x) + diff.x * P.scale;
      this.effects.push({ kind: 'burst', x: otherX, y: py, t: 0.04, dur: 0.55, color: '#ffd77a', seed: seed + 5 });
      this.addFloat('+' + points, px, py - 24, combo > 0 ? '#ffe08a' : '#f8fff9', combo > 0 ? 24 : 21, 1.05);
      if (combo > 0) {
        this.addFloat('streak ×' + run.streak, px, py - 4, '#ffd27a', 11.5, 1.0);
      }

      const remaining = r.total - r.found.size;
      DT.announce('Found ' + diff.label + '. ' + remaining + ' left of ' + r.total + '.');
      if (remaining === 0) this.completeRound();
    }

    // ---- keyboard / cursor -----------------------------------------------------

    onKey(key, event) {
      const k = String(key).toLowerCase();
      if (k === 'm') {
        this.handleButton('mute');
        return;
      }
      if (this.state === 'title') {
        if (k === 'enter' || k === ' ') {
          if (event) event.preventDefault();
          this.startRun();
        } else if (k === 'g') {
          this.openGallery();
        }
        return;
      }
      if (this.state === 'gallery') {
        if (k === 'escape' || k === 'g' || k === 'backspace') {
          if (event) event.preventDefault();
          this.goToTitle();
        } else if (k === 'enter' || k === ' ') {
          if (event) event.preventDefault();
          DT.Audio.click();
          this.startRun();
        } else if (k >= '1' && k <= '6') {
          DT.Audio.click();
          this.startFreePlay(parseInt(k, 10) - 1);
        }
        return;
      }
      if (this.state === 'playing') {
        if (k === 'h' || k === '?') {
          this.useHint();
        } else if (k === 'p' || k === 'escape') {
          this.pause();
        }
        return;
      }
      if (this.state === 'paused') {
        if (k === 'p' || k === 'escape' || k === 'enter' || k === ' ') {
          if (event) event.preventDefault();
          this.resume();
        } else if (k === 'r') {
          this.restartCurrent();
        }
        return;
      }
      if (this.state === 'clear') {
        if (k === 'enter' || k === ' ' || k === 'p') {
          if (event) event.preventDefault();
          if (!this.shotHold && this.stateTime > 0.25) this.advanceFromClear();
        }
        return;
      }
      if (this.state === 'results') {
        if (k === 'r' || k === 'enter' || k === ' ') {
          if (event) event.preventDefault();
          this.restartCurrent();
        } else if (k === 'g') {
          this.openGallery();
        }
      }
    }

    getCursor(x, y) {
      if (DT.Render.hitButton(this, x, y)) return 'pointer';
      if (this.state === 'playing') {
        const P = DT.PANEL;
        const inLeft = x >= P.x && x <= P.x + P.w && y >= P.y && y <= P.y + P.h;
        const inRight = x >= P.rightX && x <= P.rightX + P.w && y >= P.y && y <= P.y + P.h;
        if (inLeft || inRight) return 'crosshair';
      }
      if (this.state === 'clear' && !this.shotHold) return 'pointer';
      return 'default';
    }

    // ---- effects ---------------------------------------------------------------

    addFloat(text, x, y, color, size, dur) {
      this.effects.push({ kind: 'float', text: text, x: x, y: y, t: 0, dur: dur || 1, color: color || '#fff', size: size || 18 });
    }

    spawnConfetti(count, seed) {
      const rng = DT.mulberry32(seed || 1234);
      for (let i = 0; i < count; i++) {
        this.confetti.push({
          x: -20 + rng() * 1320,
          y: -30 - rng() * 260,
          vx: (rng() - 0.5) * 75,
          vy: 95 + rng() * 190,
          g: 150 + rng() * 60,
          rot: rng() * Math.PI * 2,
          vr: (rng() - 0.5) * 10,
          w: 5 + rng() * 6,
          h: 9 + rng() * 6,
          color: CONFETTI_COLORS[Math.floor(rng() * CONFETTI_COLORS.length)],
          sway: rng() * Math.PI * 2,
          life: 5.5 + rng() * 2.5,
          t: 0,
          round: rng() > 0.45,
        });
      }
    }

    updateEffects(dt) {
      for (let i = this.effects.length - 1; i >= 0; i--) {
        const e = this.effects[i];
        e.t += dt;
        if (e.t >= e.dur) this.effects.splice(i, 1);
      }
      for (let i = this.confetti.length - 1; i >= 0; i--) {
        const c = this.confetti[i];
        c.t += dt;
        c.x += c.vx * dt + Math.sin(c.t * 3.1 + c.sway) * 26 * dt;
        c.y += c.vy * dt;
        c.vy += c.g * dt;
        c.rot += c.vr * dt;
        if (c.y > 770 || c.t > c.life) this.confetti.splice(i, 1);
      }
    }

    update(dt) {
      this.time += dt;
      this.stateTime += dt;

      if (this.state === 'playing') {
        // Screenshot states hold their mid-round clock still so captures stay deterministic.
        if (!this.shotMode) {
          const r = this.round;
          r.timeLeft -= dt;
          if (r.hint && this.time - r.hint.start >= r.hint.dur) r.hint = null;
          if (r.timeLeft <= 10 && r.timeLeft > 0) {
            const sec = Math.ceil(r.timeLeft);
            if (sec !== r.lastTick) {
              r.lastTick = sec;
              DT.Audio.tick();
            }
          }
          if (r.timeLeft <= 0) {
            this.timeout();
          }
        }
      } else if (this.state === 'clear') {
        if (!this.shotHold && this.stateTime >= CLEAR_DELAY) {
          this.advanceFromClear();
        }
      }
      this.updateEffects(dt);
    }
  }

  DT.Game = Game;
  DT.CONSTANTS = { ROUND_BASE, WRONG_PENALTY, HINT_COST, HINT_DURATION, HINTS_PER_RUN, CLEAR_DELAY, CONFETTI_COLORS };
})();
