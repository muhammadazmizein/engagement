const MELODY = [659, 0, 784, 659, 587, 0, 523, 587, 659, 0, 784, 880, 784, 0, 659, 0, 587, 0, 659, 587, 523, 0, 440, 523, 587, 0, 523, 0, 0, 0, 0, 0];
const BASS = [262, 196, 220, 175];
const STEP_MS = 230;

/** Efek suara & musik latar sederhana berbasis Web Audio (tanpa file audio). */
export class AudioPlayer {
  ctx = null;
  musicOn = true;
  timer = null;
  step = 0;

  /** Harus dipanggil dari interaksi pengguna (klik) agar browser mengizinkan audio. */
  init() {
    try {
      this.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      this.ctx.resume?.();
    } catch {
      /* audio tidak didukung — game tetap jalan */
    }
    this.startMusic();
  }

  tone(freq, duration = 0.15, type = 'triangle', volume = 0.1, delay = 0) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(volume, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
    osc.connect(gain).connect(this.ctx.destination);
    osc.start(t);
    osc.stop(t + duration + 0.05);
  }

  chime() {
    [523, 659, 784, 1047].forEach((f, i) => this.tone(f, 0.4, 'sine', 0.12, i * 0.12));
  }

  jump() {
    this.tone(523, 0.12, 'square', 0.035);
    this.tone(784, 0.1, 'square', 0.03, 0.06);
  }

  gift() {
    this.tone(988, 0.12);
    this.tone(1319, 0.2, 'triangle', 0.1, 0.08);
  }

  sign() {
    this.tone(659, 0.25, 'sine', 0.1);
    this.tone(880, 0.3, 'sine', 0.08, 0.1);
  }

  startMusic() {
    clearInterval(this.timer);
    this.timer = setInterval(() => {
      if (!this.musicOn || !this.ctx) return;
      const note = MELODY[this.step % MELODY.length];
      if (note) this.tone(note, 0.5, 'sine', 0.055);
      if (this.step % 8 === 0) this.tone(BASS[Math.floor(this.step / 8) % BASS.length] / 2, 1.6, 'triangle', 0.05);
      this.step++;
    }, STEP_MS);
  }

  setMusic(on) {
    this.musicOn = on;
  }

  destroy() {
    clearInterval(this.timer);
    this.ctx?.close?.();
    this.ctx = null;
  }
}
