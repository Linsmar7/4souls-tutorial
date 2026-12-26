// Lightweight Web Audio API tabletop sound effects (zero external dependencies)
class TabletopAudio {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getCtx(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(freq: number, duration: number, type: OscillatorType = 'triangle', gainVal = 0.08, delay = 0) {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(gainVal, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration);
  }

  cardPlay() {
    this.tone(240, 0.07, 'triangle', 0.09);
    this.tone(360, 0.09, 'sine', 0.07, 0.04);
  }

  tap() {
    this.tone(180, 0.06, 'square', 0.04);
    this.tone(130, 0.08, 'triangle', 0.06, 0.03);
  }

  coin() {
    this.tone(987, 0.08, 'sine', 0.08);
    this.tone(1318, 0.16, 'sine', 0.09, 0.06);
  }

  dice() {
    this.tone(320, 0.04, 'square', 0.05, 0);
    this.tone(410, 0.04, 'square', 0.05, 0.05);
    this.tone(280, 0.05, 'square', 0.05, 0.1);
    this.tone(520, 0.08, 'triangle', 0.08, 0.16);
  }

  hit() {
    this.tone(160, 0.12, 'sawtooth', 0.08);
    this.tone(90, 0.16, 'triangle', 0.1, 0.04);
  }

  cancel() {
    this.tone(420, 0.1, 'sawtooth', 0.07);
    this.tone(220, 0.18, 'sawtooth', 0.07, 0.08);
  }

  soul() {
    this.tone(523, 0.15, 'sine', 0.09, 0);
    this.tone(659, 0.15, 'sine', 0.09, 0.1);
    this.tone(784, 0.2, 'sine', 0.1, 0.2);
    this.tone(1046, 0.35, 'sine', 0.11, 0.32);
  }

  death() {
    this.tone(240, 0.18, 'sawtooth', 0.08, 0);
    this.tone(180, 0.22, 'sawtooth', 0.08, 0.14);
    this.tone(110, 0.35, 'triangle', 0.1, 0.28);
  }

  stepDone() {
    this.tone(587, 0.09, 'sine', 0.07);
    this.tone(880, 0.16, 'sine', 0.08, 0.07);
  }
}

export const sfx = new TabletopAudio();
