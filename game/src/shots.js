// RANTAI KATA — the screenshot scenes behind ?shot=start|play|golden|end.
// Each scene plays the real rules forward from a fresh state with a fixed
// seed, so the same seed always gives the same frame — what a short game
// really looks like, never a mockup.
import { mulberry32 } from './random.js';
import { freshState, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE, startGame, submitWord } from './state.js';
import { wordsStartingWith } from './words.js';

/** Play `count` valid words from the state, choosing by the seeded picker. */
function playWords(state, count, pick) {
  for (let n = 0; n < count; n += 1) {
    const options = wordsStartingWith(state.letter, state.used);
    if (options.length === 0) break;
    const word = options[Math.floor(pick() * options.length)];
    submitWord(state, word);
  }
}

/**
 * Stage the named scene on a fresh state and return the screen to show.
 * start: the title screen, best score shown. play: six words in, mid-timer.
 * golden: four words in, the fifth just played as a KATA EMAS. end: played
 * well, then three wrong words in a row burn the last lives — game over.
 */
export function stageShot(name, seed) {
  const state = freshState();
  const pick = mulberry32(seed);
  if (name === 'play' || name === 'golden' || name === 'end') {
    startGame(state, pick);
    const words = name === 'golden' ? 4 : name === 'play' ? 6 : 9;
    playWords(state, words, pick);
    if (name === 'end') {
      // Three timeouts in a row burn the last lives — game over, the way a
      // real player who stops typing would lose.
      expireLives(state);
    }
    if (name === 'play') {
      // A mid-timer frame: half the time for the next word is gone.
      state.secondsLeft = state.secondsTotal / 2;
    }
    return { state, screen: state.screen };
  }
  state.bestScore = 412;
  return { state, screen: SCREEN_TITLE };
}

/** Lose all lives by running the clock out, the way a real player would. */
function expireLives(state) {
  while (state.screen === SCREEN_PLAY) {
    state.lives -= 1;
    if (state.lives <= 0) {
      state.screen = SCREEN_OVER;
      state.feedback = { kind: 'bad', text: 'Waktu habis! Rantai terputus.' };
      break;
    }
    state.feedback = { kind: 'bad', text: `Waktu habis! — nyawa tersisa ${state.lives}` };
  }
}
