// Procedural Web Audio synthesizer for Andrew's Memory Palace.
// Zero external audio files — lightweight, offline-safe, and gentle by default.

const SCALE = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5]; // C5 major pentatonic

export class SoundEngine {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.ambientGain = null;
    this.ambientNodes = [];
    this.enabled = false;
    this.lastHoverAt = 0;
  }

  _ensure() {
    if (this.ctx) return this.ctx;
    const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioCtx) return null;
    const ctx = new AudioCtx();
    const master = ctx.createGain();
    master.gain.value = 0.0001;

    // Gentle soft limiter via compressor so overlapping chimes stay silky.
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 4;
    comp.attack.value = 0.005;
    comp.release.value = 0.15;

    master.connect(comp).connect(ctx.destination);
    this.ctx = ctx;
    this.master = master;
    this._startAmbient();
    return ctx;
  }

  _startAmbient() {
    const ctx = this.ctx;
    if (!ctx || this.ambientGain) return;

    const ambientGain = ctx.createGain();
    ambientGain.gain.value = 0.0001;
    ambientGain.connect(this.master);
    this.ambientGain = ambientGain;

    // Soft filtered pink-ish ocean surf noise loop.
    const len = ctx.sampleRate * 3;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + w * 0.029;
      b1 = 0.985 * b1 + w * 0.032;
      b2 = 0.95 * b2 + w * 0.048;
      data[i] = (b0 + b1 + b2 + w * 0.02) * 0.6;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 340;
    filter.Q.value = 0.7;

    // Slow LFO swaying the surf filter like gentle waves.
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.12;
    lfoGain.gain.value = 140;
    lfo.connect(lfoGain).connect(filter.frequency);

    const surfGain = ctx.createGain();
    surfGain.gain.value = 0.22;

    noise.connect(filter).connect(surfGain).connect(ambientGain);
    noise.start();
    lfo.start();

    // Warm subtle pentatonic drone pad (two detuned sine voices).
    const padGain = ctx.createGain();
    padGain.gain.value = 0.045;
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.value = 480;
    padFilter.connect(padGain).connect(ambientGain);

    for (const freq of [130.81, 196.0, 261.63]) {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq;
      osc.connect(padFilter);
      osc.start();
      this.ambientNodes.push(osc);
    }

    this.ambientNodes.push(noise, lfo);
    this.padFilter = padFilter;
  }

  setEnabled(on) {
    this.enabled = Boolean(on);
    if (this.enabled) {
      const ctx = this._ensure();
      if (!ctx) {
        this.enabled = false;
        return false;
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      const now = ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.42, now, 0.08);
      if (this.ambientGain) {
        this.ambientGain.gain.cancelScheduledValues(now);
        this.ambientGain.gain.setTargetAtTime(0.32, now, 0.35);
      }
      this.playChord([523.25, 659.25, 783.99], 0.24, 'triangle');
    } else if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setTargetAtTime(0.0001, now, 0.06);
      if (this.ambientGain) {
        this.ambientGain.gain.cancelScheduledValues(now);
        this.ambientGain.gain.setTargetAtTime(0.0001, now, 0.12);
      }
    }
    return this.enabled;
  }

  toggle() {
    return this.setEnabled(!this.enabled);
  }

  setMoodTone(mood) {
    if (!this.ctx || !this.padFilter) return;
    const target = mood === 'prism' ? 760 : mood === 'night' ? 320 : 480;
    this.padFilter.frequency.setTargetAtTime(target, this.ctx.currentTime, 0.4);
  }

  _tone(freq, { duration = 0.25, type = 'triangle', gain = 0.22, delay = 0, slideTo = null } = {}) {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + duration);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + duration + 0.03);
  }

  playChord(freqs, duration = 0.4, type = 'sine') {
    freqs.forEach((f, i) => {
      this._tone(f, { duration, type, gain: 0.11, delay: i * 0.045 });
    });
  }

  playPlace(index) {
    if (!this.enabled) return;
    const base = SCALE[index % SCALE.length];
    this._tone(base, { duration: 0.34, type: 'triangle', gain: 0.2 });
    this._tone(base * 1.5, { duration: 0.26, type: 'sine', gain: 0.09, delay: 0.03 });
  }

  playClose() {
    if (!this.enabled) return;
    this._tone(587.33, { duration: 0.16, type: 'sine', gain: 0.12, slideTo: 392.0 });
  }

  playHover() {
    if (!this.enabled || !this.ctx) return;
    const now = performance.now();
    if (now - this.lastHoverAt < 90) return;
    this.lastHoverAt = now;
    this._tone(880, { duration: 0.055, type: 'sine', gain: 0.045, slideTo: 1046.5 });
  }

  playRipple() {
    if (!this.enabled) return;
    this._tone(340, { duration: 0.22, type: 'sine', gain: 0.11, slideTo: 540 });
    this._tone(680, { duration: 0.16, type: 'triangle', gain: 0.05, delay: 0.03, slideTo: 860 });
  }

  playPulse() {
    if (!this.enabled) return;
    this._tone(160, { duration: 0.28, type: 'sine', gain: 0.26, slideTo: 62 });
    this._tone(523.25, { duration: 0.24, type: 'triangle', gain: 0.14, delay: 0.03, slideTo: 783.99 });
    this._tone(1046.5, { duration: 0.32, type: 'sine', gain: 0.09, delay: 0.07 });
  }

  playModeShift(mood) {
    this.setMoodTone(mood);
    if (!this.enabled) return;
    if (mood === 'prism') {
      this.playChord([523.25, 659.25, 783.99, 987.77, 1174.66], 0.45, 'triangle');
    } else if (mood === 'night') {
      this.playChord([440, 392, 329.63], 0.42, 'sine');
    } else {
      this.playChord([392, 493.88, 587.33], 0.38, 'triangle');
    }
  }

  playKey() {
    if (!this.enabled) return;
    const jitter = 0.94 + Math.random() * 0.12;
    this._tone(640 * jitter, { duration: 0.032, type: 'square', gain: 0.028, slideTo: 240 });
  }

  playCommand(ok = true) {
    if (!this.enabled) return;
    if (ok) {
      this._tone(659.25, { duration: 0.14, type: 'triangle', gain: 0.12 });
      this._tone(987.77, { duration: 0.2, type: 'sine', gain: 0.1, delay: 0.055 });
    } else {
      this._tone(240, { duration: 0.18, type: 'sawtooth', gain: 0.07, slideTo: 185 });
    }
  }

  playComplete() {
    if (!this.enabled) return;
    this.playChord([523.25, 659.25, 783.99, 1046.5, 1318.5], 0.55, 'triangle');
  }
}
