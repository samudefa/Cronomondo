(function () {
  'use strict';

  class SoundEngine {
    constructor() {
      this.ctx = null;
      this.enabled = true;
    }

    ensure() {
      if (!this.enabled) return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    tone(freq, dur = 0.08, type = 'sine', gainVal = 0.08, endFreq = null, delay = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    noise(dur = 0.12, gainVal = 0.06, cutoff = 1200, delay = 0) {
      const ctx = this.ensure();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const bufferSize = Math.floor(ctx.sampleRate * dur);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(cutoff, now);
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start(now);
    }

    playStart() {
      this.tone(420, 0.09, 'triangle', 0.07, 560);
      this.tone(630, 0.12, 'sine', 0.06, 760, 0.06);
    }

    playPause() {
      this.tone(460, 0.09, 'triangle', 0.06, 320);
    }

    playLap() {
      this.tone(740, 0.06, 'sine', 0.06);
      this.tone(980, 0.09, 'sine', 0.05, null, 0.055);
    }

    playClick() {
      this.tone(520, 0.04, 'triangle', 0.035, 380);
    }

    playAction(sceneId) {
      if (!this.enabled) return;
      switch (sceneId) {
        case 'mine':
          this.tone(1100 + Math.random() * 220, 0.055, 'triangle', 0.03, 620);
          this.noise(0.06, 0.032, 1900);
          break;
        case 'forge':
          this.tone(1480 + Math.random() * 140, 0.11, 'sine', 0.032, 920);
          this.tone(2220, 0.06, 'triangle', 0.018, 1700);
          break;
        case 'garden':
          this.tone(660 + Math.random() * 180, 0.07, 'sine', 0.022, 980);
          break;
        case 'alchemy':
          this.tone(300 + Math.random() * 180, 0.075, 'sine', 0.024, 590 + Math.random() * 120);
          break;
        case 'lighthouse':
          this.tone(330, 0.18, 'sine', 0.016, 310);
          break;
        case 'rocket':
          this.noise(0.09, 0.018, 520);
          break;
        default:
          this.playClick();
      }
    }

    playBreak(sceneId) {
      if (!this.enabled) return;
      switch (sceneId) {
        case 'mine':
          // Wooden snap + metallic clatter
          this.noise(0.14, 0.12, 2400);
          this.tone(260, 0.12, 'sawtooth', 0.09, 95);
          this.tone(920, 0.14, 'triangle', 0.06, 310, 0.12);
          this.tone(620, 0.18, 'triangle', 0.04, 240, 0.24);
          break;
        case 'lighthouse':
          // Glass shatter
          this.noise(0.24, 0.11, 5200);
          this.tone(2400, 0.08, 'triangle', 0.05, 1100);
          this.tone(1850, 0.1, 'triangle', 0.04, 800, 0.06);
          this.tone(1320, 0.15, 'sine', 0.04, 420, 0.14);
          break;
        case 'forge':
          // Cracked brittle steel
          this.tone(1600, 0.09, 'sawtooth', 0.07, 420);
          this.noise(0.18, 0.09, 3200, 0.04);
          this.tone(340, 0.22, 'triangle', 0.06, 120, 0.1);
          break;
        case 'rocket':
          // Alarm + pop
          this.tone(680, 0.1, 'square', 0.05, 420);
          this.tone(680, 0.1, 'square', 0.05, 420, 0.14);
          this.noise(0.26, 0.12, 900, 0.1);
          break;
        case 'alchemy':
          // Cartoonish poof-boom
          this.tone(220, 0.22, 'sawtooth', 0.08, 70);
          this.noise(0.25, 0.11, 1400, 0.02);
          this.tone(520, 0.1, 'sine', 0.04, 280, 0.18);
          break;
        default:
          // Garden spill
          this.noise(0.2, 0.08, 1200);
          this.tone(380, 0.16, 'sine', 0.06, 160);
          this.tone(260, 0.22, 'triangle', 0.04, 130, 0.14);
      }
    }

    playRepair() {
      const notes = [392, 523.25, 659.25, 783.99];
      notes.forEach((n, i) => {
        this.tone(n, 0.14, 'triangle', 0.06, null, i * 0.055);
      });
    }

    playVictory() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, i) => {
        this.tone(n, 0.28, 'triangle', 0.07, null, i * 0.09);
        this.tone(n * 1.5, 0.22, 'sine', 0.025, null, i * 0.09 + 0.04);
      });
    }

    playWarning() {
      this.tone(600, 0.09, 'square', 0.04, 480);
    }

    playBadge() {
      this.tone(880, 0.12, 'sine', 0.06);
      this.tone(1174.66, 0.22, 'triangle', 0.07, null, 0.08);
    }
  }

  window.ChronoAudio = new SoundEngine();
})();
