/* ==========================================================================
   CHRONO — Procedural Web Audio Soundscape Engine
   Zero external audio assets; pure Web Audio synthesis
   ========================================================================== */

(function () {
  class ChronoAudio {
    constructor() {
      this.ctx = null;
      this.enabled = false;
      this.noiseBuffer = null;
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
        this.noiseBuffer = this.createNoiseBuffer(this.ctx);
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    createNoiseBuffer(ctx) {
      const length = ctx.sampleRate * 1.2;
      const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      return buffer;
    }

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.ensureContext();
        this.playChime(587.33, 0.08, 0.35); // D5 soft confirmation
      }
      return this.enabled;
    }

    playChime(freq, gainLevel = 0.08, duration = 0.5) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainLevel, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    playTick(isFinalTen = false, secLeft = 60) {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;

      if (isFinalTen) {
        // Dramatic ascending countdown chime + warm sub heartbeat
        const pitchSteps = [440, 466.16, 493.88, 523.25, 554.37, 587.33, 622.25, 659.25, 739.99, 880];
        const idx = Math.max(0, Math.min(pitchSteps.length - 1, 10 - secLeft));
        const freq = pitchSteps[idx];

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.11, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.45);

        // Sub-bass pulse
        const sub = ctx.createOscillator();
        const subGain = ctx.createGain();
        sub.type = 'sine';
        sub.frequency.setValueAtTime(92, now);
        sub.frequency.exponentialRampToValueAtTime(42, now + 0.18);
        subGain.gain.setValueAtTime(0.14, now);
        subGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);

        sub.connect(subGain);
        subGain.connect(ctx.destination);
        sub.start(now);
        sub.stop(now + 0.24);
        return;
      }

      // Delicate mechanical escapement tick
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1650, now);
      osc.frequency.exponentialRampToValueAtTime(620, now + 0.025);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.024, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.04);
    }

    playFireworkBurst() {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx || !this.noiseBuffer) return;

      const now = ctx.currentTime;

      // Low resonant pop
      const thump = ctx.createOscillator();
      const thumpGain = ctx.createGain();
      thump.type = 'sine';
      thump.frequency.setValueAtTime(135 + Math.random() * 35, now);
      thump.frequency.exponentialRampToValueAtTime(34, now + 0.22);

      thumpGain.gain.setValueAtTime(0.11, now);
      thumpGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);

      thump.connect(thumpGain);
      thumpGain.connect(ctx.destination);
      thump.start(now);
      thump.stop(now + 0.28);

      // Airy shimmer crackle
      const src = ctx.createBufferSource();
      src.buffer = this.noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1600 + Math.random() * 900, now);
      filter.Q.setValueAtTime(1.4, now);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.0001, now);
      nGain.gain.exponentialRampToValueAtTime(0.065, now + 0.02);
      nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(ctx.destination);
      src.start(now);
      src.stop(now + 0.5);
    }

    playLanternRelease() {
      if (!this.enabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((n, idx) => {
        setTimeout(() => this.playChime(n, 0.055, 0.65), idx * 75);
      });
    }

    playMidnightFanfare() {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      // Lush Cmaj9 celestial swell + sparkling arpeggio
      const chord = [261.63, 329.63, 392.0, 493.88, 587.33, 783.99, 1046.5];
      chord.forEach((freq, i) => {
        setTimeout(() => {
          this.playChime(freq, 0.075, 2.2);
        }, i * 85);
      });
    }

    /* ---------- Cartoon Story Sound FX ---------- */

    playCartoonBoing() {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(160, now);
      osc.frequency.exponentialRampToValueAtTime(420, now + 0.14);
      osc.frequency.exponentialRampToValueAtTime(220, now + 0.42);

      lfo.frequency.setValueAtTime(24, now);
      lfoGain.gain.setValueAtTime(55, now);
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      lfo.start(now);
      osc.stop(now + 0.48);
      lfo.stop(now + 0.48);
    }

    playCartoonWelcome() {
      if (!this.enabled) return;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
      notes.forEach((f, idx) => {
        setTimeout(() => this.playChime(f, 0.08, 0.55), idx * 70);
      });
    }

    playCartoonCry() {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      // Cute comic sad trombone / descending slide ("wah-wah-waaaah")
      const steps = [
        { f1: 392, f2: 370, start: 0, dur: 0.24 },
        { f1: 370, f2: 349, start: 0.28, dur: 0.24 },
        { f1: 349, f2: 311, start: 0.56, dur: 0.55 },
      ];
      const base = ctx.currentTime;
      steps.forEach((s) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(s.f1, base + s.start);
        osc.frequency.exponentialRampToValueAtTime(s.f2, base + s.start + s.dur);

        gain.gain.setValueAtTime(0.0001, base + s.start);
        gain.gain.exponentialRampToValueAtTime(0.08, base + s.start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0001, base + s.start + s.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(base + s.start);
        osc.stop(base + s.start + s.dur + 0.03);
      });
    }

    playCartoonPop() {
      if (!this.enabled) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(980, now + 0.08);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.11);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    }
  }

  window.ChronoAudio = new ChronoAudio();
})();
