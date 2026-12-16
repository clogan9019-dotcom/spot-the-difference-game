// Tiny WebAudio synthesiser: every sound is generated from oscillators, no audio files.
// All calls are guarded so a suspended or unavailable AudioContext can never break play.
(function () {
  'use strict';

  const DT = window.DT;

  class SoundBoard {
    constructor() {
      this.ctx = null;
      this.muted = DT.storage.get('muted', '0') === '1';
      this.suppress = false;
    }

    context() {
      if (this.muted || this.suppress) return null;
      try {
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          this.ctx = new AC();
        }
        if (this.ctx.state === 'suspended') {
          const p = this.ctx.resume();
          if (p && p.catch) p.catch(function () {});
        }
        return this.ctx;
      } catch (err) {
        return null;
      }
    }

    unlock() {
      this.context();
    }

    setMuted(value) {
      this.muted = !!value;
      DT.storage.set('muted', this.muted ? '1' : '0');
    }

    toggleMuted() {
      this.setMuted(!this.muted);
      if (!this.muted) this.click();
      return this.muted;
    }

    tone(freq, duration, opts) {
      const o = opts || {};
      const ctx = this.context();
      if (!ctx) return;
      try {
        const t0 = ctx.currentTime + (o.delay || 0);
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = o.type || 'sine';
        osc.frequency.setValueAtTime(Math.max(20, freq), t0);
        if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t0 + duration);
        const peak = Math.max(0.0002, o.gain === undefined ? 0.07 : o.gain);
        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(peak, t0 + Math.min(0.018, duration * 0.25));
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + duration + 0.04);
      } catch (err) {
        /* ignore audio glitches */
      }
    }

    noise(duration, opts) {
      const o = opts || {};
      const ctx = this.context();
      if (!ctx) return;
      try {
        const t0 = ctx.currentTime + (o.delay || 0);
        const frames = Math.max(1, Math.floor(ctx.sampleRate * duration));
        const buffer = ctx.createBuffer(1, frames, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < frames; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / frames);
        const src = ctx.createBufferSource();
        src.buffer = buffer;
        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = o.cutoff || 900;
        const gain = ctx.createGain();
        gain.gain.value = o.gain || 0.04;
        src.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        src.start(t0);
      } catch (err) {
        /* ignore audio glitches */
      }
    }

    click() {
      this.tone(520, 0.06, { type: 'triangle', gain: 0.04, to: 660 });
    }

    find(streak) {
      const lift = Math.min(5, Math.max(0, (streak || 1) - 1));
      const base = 523.25 * Math.pow(2, lift / 12);
      const notes = [1, 1.25, 1.5, 2];
      for (let i = 0; i < notes.length; i++) {
        this.tone(base * notes[i], 0.22, { type: 'sine', gain: 0.065, delay: i * 0.055 });
        this.tone(base * notes[i] * 2, 0.12, { type: 'triangle', gain: 0.018, delay: i * 0.055 });
      }
    }

    wrong() {
      this.tone(190, 0.24, { type: 'sawtooth', gain: 0.045, to: 92 });
      this.tone(140, 0.2, { type: 'square', gain: 0.02, to: 80, delay: 0.02 });
      this.noise(0.16, { gain: 0.025, cutoff: 500 });
    }

    hint() {
      this.tone(784, 0.18, { type: 'sine', gain: 0.045 });
      this.tone(987.77, 0.24, { type: 'sine', gain: 0.045, delay: 0.1 });
      this.tone(1318.5, 0.34, { type: 'triangle', gain: 0.03, delay: 0.2 });
    }

    tick() {
      this.tone(1040, 0.045, { type: 'square', gain: 0.018, to: 760 });
    }

    roundClear() {
      const seq = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
      for (let i = 0; i < seq.length; i++) {
        this.tone(seq[i], 0.32, { type: 'triangle', gain: 0.06, delay: i * 0.085 });
        this.tone(seq[i] / 2, 0.3, { type: 'sine', gain: 0.035, delay: i * 0.085 });
      }
      this.tone(1046.5, 0.9, { type: 'sine', gain: 0.04, delay: 0.55 });
      this.tone(1318.5, 0.9, { type: 'sine', gain: 0.035, delay: 0.55 });
    }

    roundStart() {
      this.tone(392, 0.16, { type: 'sine', gain: 0.04 });
      this.tone(587.33, 0.26, { type: 'sine', gain: 0.045, delay: 0.11 });
    }

    gameOver() {
      const seq = [392, 329.63, 261.63, 196];
      for (let i = 0; i < seq.length; i++) {
        this.tone(seq[i], 0.38, { type: 'triangle', gain: 0.055, delay: i * 0.16 });
      }
    }
  }

  DT.Audio = new SoundBoard();
})();
