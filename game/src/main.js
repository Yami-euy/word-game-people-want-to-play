// RANTAI KATA — bootstrap: wire the buttons and the input, run the clock,
// and hand every frame to render.js. A ?shot=start|play|golden|end&seed=N
// query stages a deterministic screenshot scene instead of live play.
import { render } from './render.js';
import { livePick } from './random.js';
import { sounds } from './sound.js';
import {
  freshState,
  loadBest,
  saveBest,
  startGame,
  submitWord,
  tick,
  useHint,
  SCREEN_PLAY,
} from './state.js';
import { stageShot } from './shots.js';

const state = freshState();
state.bestScore = loadBest();

const input = document.getElementById('word-input');
const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seed = Number(params.get('seed') || '1') || 1;

if (shot) {
  // Screenshot mode: stage the scene, draw it once, and stop — no clock.
  const staged = stageShot(shot, seed);
  Object.assign(state, staged.state);
  state.screen = staged.screen;
  if (staged.screen === 'title') state.bestScore = 412;
  render(state);
} else {
  render(state);
  // The clock: one frame at a time, only while a round is being played.
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.5, (now - last) / 1000);
    last = now;
    if (state.screen === SCREEN_PLAY) {
      const result = tick(state, dt);
      if (result === 'timeout' && !state.muted) sounds.lose();
      if (result === 'over') {
        if (!state.muted) sounds.over();
        finishGame();
      }
      render(state);
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

/** The game just ended: record the best score and show the panel. */
function finishGame() {
  if (state.score > state.bestScore) {
    state.bestScore = state.score;
    saveBest(state.score);
  }
  render(state);
}

document.getElementById('btn-start').addEventListener('click', () => {
  startGame(state, livePick);
  render(state);
  input.focus();
});

document.getElementById('btn-restart').addEventListener('click', () => {
  startGame(state, livePick);
  render(state);
  input.focus();
});

function submit() {
  const value = input.value;
  if (value.trim() === '') return;
  const result = submitWord(state, value);
  input.value = '';
  input.focus();
  if (!state.muted) {
    if (result === 'ok') {
      const last = state.chain[state.chain.length - 1];
      if (last.golden) sounds.golden();
      else sounds.good();
    } else if (result === 'bad') {
      sounds.bad();
    }
  }
  render(state);
}

document.getElementById('btn-submit').addEventListener('click', submit);
input.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    submit();
  }
});

document.getElementById('btn-hint').addEventListener('click', () => {
  const hint = useHint(state, livePick);
  if (hint !== null && !state.muted) sounds.hint();
  render(state);
  input.focus();
});

document.getElementById('btn-mute').addEventListener('click', () => {
  state.muted = !state.muted;
  render(state);
});
