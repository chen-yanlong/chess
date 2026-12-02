// Tiny synthesized move sounds, so no audio files are needed.
let ctx: AudioContext | null = null;

function tone(freq: number, duration: number, gain: number, type: OscillatorType = 'triangle') {
  try {
    ctx ??= new AudioContext();
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    g.gain.setValueAtTime(gain, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    osc.connect(g).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (err) {
    // Audio is a nicety; log rather than break the lesson.
    console.warn('Sound unavailable:', err);
  }
}

export const sounds = {
  move: () => tone(420, 0.08, 0.25),
  capture: () => {
    tone(300, 0.1, 0.3, 'square');
    tone(180, 0.12, 0.2);
  },
  wrong: () => tone(140, 0.18, 0.25, 'sawtooth'),
  complete: () => {
    tone(523, 0.15, 0.2);
    setTimeout(() => tone(659, 0.15, 0.2), 120);
    setTimeout(() => tone(784, 0.25, 0.2), 240);
  },
};
