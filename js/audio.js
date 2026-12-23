// Procedural Web Audio SFX engine (iPhone Safari safe, unlocks on first gesture)
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    try {
      this.muted = localStorage.getItem("lll_muted") === "1";
    } catch (_) {}
  }

  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  setMuted(val) {
    this.muted = Boolean(val);
    try { localStorage.setItem("lll_muted", this.muted ? "1" : "0"); } catch (_) {}
  }

  toggleMute() {
    this.setMuted(!this.muted);
    if (!this.muted) { this.unlock(); this.lidFlip(); }
    return this.muted;
  }

  _ready() {
    if (this.muted) return false;
    this.unlock();
    return Boolean(this.ctx);
  }

  _tone(freq, endFreq, dur, type = "sine", gainVal = 0.14, delay = 0) {
    if (!this._ready()) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (endFreq !== freq) osc.frequency.exponentialRampToValueAtTime(Math.max(24, endFreq), t + dur);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.linearRampToValueAtTime(gainVal, t + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  _noise(dur, filterFreq, gainVal = 0.1, delay = 0, q = 1.2) {
    if (!this._ready()) return;
    const t = this.ctx.currentTime + delay;
    const len = Math.max(1, Math.floor(this.ctx.sampleRate * dur));
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(filterFreq, t);
    filter.Q.setValueAtTime(q, t);
    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(gainVal, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  cushionThump() {
    this._tone(135, 58, 0.16, "sine", 0.22);
    this._noise(0.08, 420, 0.07, 0, 0.9);
  }

  lidFlip() {
    this._noise(0.09, 1450, 0.09, 0, 1.4);
    this._tone(320, 520, 0.08, "triangle", 0.09, 0.01);
  }

  drawerSlide() {
    this._noise(0.16, 780, 0.08, 0, 1.8);
    this._tone(190, 260, 0.12, "triangle", 0.07);
  }

  lighterFound(count = 1) {
    this._noise(0.055, 3600, 0.12, 0, 2.2);
    const base = 523.25 * (1 + ((count - 1) % 3) * 0.12);
    this._tone(base, base * 1.02, 0.18, "triangle", 0.16, 0.04);
    this._tone(base * 1.25, base * 1.26, 0.22, "sine", 0.15, 0.11);
    this._tone(base * 1.5, base * 1.52, 0.3, "sine", 0.14, 0.18);
  }

  sightGagFound() {
    this._tone(280, 680, 0.09, "sine", 0.16);
    this._tone(784, 1046.5, 0.22, "triangle", 0.13, 0.07);
    this._tone(1318.5, 1320, 0.24, "sine", 0.1, 0.14);
  }

  wrongTap() {
    this._tone(195, 128, 0.15, "triangle", 0.12);
  }

  couchGulp() {
    this._tone(110, 46, 0.34, "sawtooth", 0.12);
    this._tone(155, 72, 0.24, "sine", 0.2, 0.14);
    this._noise(0.22, 320, 0.12, 0.08, 0.8);
  }

  hintRustle() {
    this._noise(0.18, 2200, 0.1, 0, 1.1);
    this._tone(440, 587.3, 0.18, "sine", 0.1, 0.09);
    this._tone(659.25, 880, 0.22, "sine", 0.09, 0.18);
  }

  fogFan() {
    this._noise(0.22, 1100, 0.11, 0, 0.7);
    this._tone(360, 620, 0.16, "sine", 0.08, 0.04);
  }

  roomClear() {
    const notes = [587.33, 739.99, 880, 1174.66];
    notes.forEach((n, idx) => {
      this._tone(n, n * 1.01, 0.24, "triangle", 0.15, idx * 0.07);
    });
  }

  victoryFanfare() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this._tone(n, n * 1.01, 0.28, "triangle", 0.14, idx * 0.095);
    });
    this._tone(1318.5, 1320, 0.42, "sine", 0.12, 0.38);
  }
}

export const sound = new SoundEngine();
