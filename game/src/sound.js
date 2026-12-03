// RANTAI KATA — tiny WebAudio bleeps, no sound files. The context is created
// on the first user gesture (browsers block audio before that), and every
// sound is a short oscillator note, so the game stays silent until played.
let context = null;

function ensureContext() {
  if (context === null) {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    context = new AudioContext();
  }
  if (context.state === 'suspended') void context.resume();
  return context;
}

/** Play one note: `frequency` in Hz, `seconds` long, `type` of wave. */
function note(frequency, seconds, type, when = 0) {
  const ctx = ensureContext();
  if (ctx === null) return;
  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.12, ctx.currentTime + when);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + when + seconds);
  oscillator.connect(gain);
  gain.connect(ctx.destination);
  oscillator.start(ctx.currentTime + when);
  oscillator.stop(ctx.currentTime + when + seconds);
}

export const sounds = {
  /** A correct word: two rising notes. */
  good() {
    note(523.25, 0.12, 'sine');
    note(783.99, 0.18, 'sine', 0.09);
  },
  /** A golden word: three rising notes. */
  golden() {
    note(523.25, 0.12, 'triangle');
    note(659.25, 0.12, 'triangle', 0.08);
    note(1046.5, 0.24, 'triangle', 0.16);
  },
  /** A rejected word: one low buzz. */
  bad() {
    note(160, 0.22, 'sawtooth');
  },
  /** A lost life / timeout: two falling notes. */
  lose() {
    note(392, 0.18, 'sine');
    note(246.94, 0.3, 'sine', 0.14);
  },
  /** Game over: three slow falling notes. */
  over() {
    note(392, 0.25, 'triangle');
    note(311.13, 0.25, 'triangle', 0.22);
    note(233.08, 0.45, 'triangle', 0.44);
  },
  /** A hint used: a soft tick. */
  hint() {
    note(880, 0.08, 'sine');
  },
};
