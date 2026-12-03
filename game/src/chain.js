// RANTAI KATA — the wordplay rules, pure functions with no DOM in them.
// A word is legal when it starts with the required letter, is long enough,
// is a real Indonesian word from the list, and has not been played yet.
// Every word's last letter becomes the next word's required letter — that
// single rule IS the game.
import { CONFIG } from './config.js';
import { isWord } from './words.js';

/** The letter the next word must start with: the last letter of `word`. */
export function requiredLetter(word) {
  return word[word.length - 1];
}

/** Seconds allowed for the next word when the chain already holds `chainLength`. */
export function secondsFor(chainLength) {
  const cut = Math.floor(chainLength / CONFIG.timeStepEvery) * CONFIG.timeStepPerWord;
  return Math.max(CONFIG.timeFloorSeconds, CONFIG.baseSeconds - cut);
}

/** The combo multiplier for a chain of `chainLength` words (1x, 2x, 3x). */
export function comboFor(chainLength) {
  return Math.min(CONFIG.comboMax, 1 + Math.floor(chainLength / CONFIG.comboEvery));
}

/** True when the word played at position `chainLength` (0-based) is a KATA EMAS. */
export function isGolden(chainLength) {
  return (chainLength + 1) % CONFIG.goldenEvery === 0;
}

/** Points for `word` played as the `chainLength`-th word of the chain (0-based). */
export function pointsFor(word, chainLength) {
  const points = word.length * CONFIG.pointsPerLetter * comboFor(chainLength);
  return isGolden(chainLength) ? points * CONFIG.goldenMultiplier : points;
}

/**
 * Check a typed word against the chain. Returns { ok: true, word } or
 * { ok: false, reason } with a reason the player can read at a glance.
 */
export function checkWord(raw, letter, used) {
  const word = String(raw).trim().toUpperCase();
  if (word.length < CONFIG.minWordLength) {
    return { ok: false, reason: `Terlalu pendek — minimal ${CONFIG.minWordLength} huruf` };
  }
  if (word.length > CONFIG.maxWordLength) {
    return { ok: false, reason: `Terlalu panjang — maksimal ${CONFIG.maxWordLength} huruf` };
  }
  if (!/^[A-Z]+$/.test(word)) {
    return { ok: false, reason: 'Hanya huruf A–Z, tanpa angka atau spasi' };
  }
  if (word[0] !== letter) {
    return { ok: false, reason: `Harus diawali huruf ${letter}` };
  }
  if (used.has(word)) {
    return { ok: false, reason: `"${word}" sudah dipakai di rantai ini` };
  }
  if (!isWord(word)) {
    return { ok: false, reason: `"${word}" bukan kata Indonesia yang dikenal` };
  }
  return { ok: true, word };
}
