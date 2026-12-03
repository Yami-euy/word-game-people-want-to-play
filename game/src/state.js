// RANTAI KATA — the game state and its transitions. No DOM here: render.js
// reads this state and draws it, main.js calls these methods on input.
import { CONFIG } from './config.js';
import {
  checkWord,
  comboFor,
  isGolden,
  pointsFor,
  requiredLetter,
  secondsFor,
} from './chain.js';
import { pickWord, WORDS } from './words.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

/** A fresh state: title screen, nothing played yet. */
export function freshState() {
  return {
    screen: SCREEN_TITLE,
    score: 0,
    lives: CONFIG.lives,
    hintsLeft: CONFIG.hintsPerGame,
    chain: [], // { word, points, golden } in play order
    used: new Set(),
    letter: 'A', // the letter the next word must start with
    secondsLeft: CONFIG.baseSeconds,
    secondsTotal: CONFIG.baseSeconds,
    feedback: null, // { kind: 'ok' | 'bad' | 'info', text }
    bestWord: null,
    bestScore: 0,
    muted: false,
    startedAt: 0,
  };
}

/** Pick the opening word: a random word from the list (seeded by `pick()`). */
export function startGame(state, pick) {
  const first = WORDS[Math.floor(pick() * WORDS.length)];
  state.screen = SCREEN_PLAY;
  state.score = 0;
  state.lives = CONFIG.lives;
  state.hintsLeft = CONFIG.hintsPerGame;
  state.chain = [{ word: first, points: 0, golden: false }];
  state.used = new Set([first]);
  state.letter = requiredLetter(first);
  state.secondsTotal = secondsFor(1);
  state.secondsLeft = state.secondsTotal;
  state.feedback = {
    kind: 'info',
    text: `Kata pembuka: ${first} — lanjutkan dengan huruf ${state.letter}!`,
  };
  state.bestWord = null;
  state.startedAt = Date.now();
  return first;
}

/** One tick of the clock (dt in seconds). Returns 'timeout' when time runs out. */
export function tick(state, dt) {
  if (state.screen !== SCREEN_PLAY) return null;
  state.secondsLeft -= dt;
  if (state.secondsLeft > 0) return null;
  return loseLife(state, 'Waktu habis! Rantai terputus di huruf ' + state.letter);
}

/** Lose one life; when the last life goes, the game is over. */
function loseLife(state, reason) {
  state.lives -= 1;
  state.secondsTotal = secondsFor(state.chain.length);
  state.secondsLeft = state.secondsTotal;
  if (state.lives <= 0) {
    state.screen = SCREEN_OVER;
    state.feedback = { kind: 'bad', text: reason };
    return 'over';
  }
  state.feedback = { kind: 'bad', text: `${reason} — nyawa tersisa ${state.lives}` };
  return 'timeout';
}

/**
 * Submit a typed word. Returns 'ok' (accepted), 'bad' (rejected, no life
 * lost — a wrong guess only costs time, not a life) or 'over'.
 */
export function submitWord(state, raw) {
  if (state.screen !== SCREEN_PLAY) return null;
  const checked = checkWord(raw, state.letter, state.used);
  if (!checked.ok) {
    state.feedback = { kind: 'bad', text: checked.reason };
    return 'bad';
  }
  const word = checked.word;
  const points = pointsFor(word, state.chain.length);
  const golden = isGolden(state.chain.length);
  state.chain.push({ word, points, golden });
  state.used.add(word);
  state.score += points;
  if (!state.bestWord || word.length > state.bestWord.length) state.bestWord = word;
  state.letter = requiredLetter(word);
  state.secondsTotal = secondsFor(state.chain.length);
  state.secondsLeft = state.secondsTotal;
  state.feedback = {
    kind: 'ok',
    text: golden
      ? `KATA EMAS! ${word} +${points} poin (2x)`
      : `${word} +${points} poin — lanjut huruf ${state.letter}`,
  };
  return 'ok';
}

/** Spend one hint: reveal a valid word for the required letter. */
export function useHint(state, pick) {
  if (state.screen !== SCREEN_PLAY) return null;
  if (state.hintsLeft <= 0) {
    state.feedback = { kind: 'bad', text: 'Petunjuk habis — sisa 0' };
    return null;
  }
  const hint = pickWord(state.letter, state.used, pick);
  if (hint === null) {
    state.feedback = { kind: 'bad', text: `Tidak ada kata berawalan ${state.letter} yang tersisa` };
    return null;
  }
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - CONFIG.hintCost);
  state.feedback = {
    kind: 'info',
    text: `Petunjuk: coba "${hint}" (−${CONFIG.hintCost} poin)`,
  };
  return hint;
}

/** Read the best score saved in this browser (guarded: storage may be off). */
export function loadBest() {
  try {
    return Number(window.localStorage.getItem('rantai-kata-best') || 0) || 0;
  } catch {
    return 0;
  }
}

/** Save the best score in this browser (guarded: storage may be off). */
export function saveBest(score) {
  try {
    window.localStorage.setItem('rantai-kata-best', String(score));
  } catch {
    // A browser without storage simply keeps no record; the game plays on.
  }
}
