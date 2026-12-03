// RANTAI KATA — everything the player sees, drawn from the state.
// render() is called after every move and every clock tick; it only touches
// the DOM, it never changes the game.
import { CONFIG } from './config.js';
import { comboFor, isGolden } from './chain.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './state.js';

function el(id) {
  return document.getElementById(id);
}

function hearts(lives) {
  return '♥'.repeat(lives) + '♡'.repeat(Math.max(0, CONFIG.lives - lives));
}

/** The chain panel: the last words played, newest at the bottom, with points. */
function chainHtml(state) {
  const shown = state.chain.slice(-CONFIG.chainShown);
  return shown
    .map((entry, index) => {
      const first = index === 0 && state.chain.length <= CONFIG.chainShown;
      const arrow = first ? '' : '<span class="chain-arrow">↓</span>';
      const golden = entry.golden ? ' chain-golden' : '';
      const points = entry.points > 0 ? `<span class="chain-points">+${entry.points}</span>` : '';
      return `${arrow}<div class="chain-word${golden}">${entry.word}${points}</div>`;
    })
    .join('');
}

/** Draw the whole game from `state`. */
export function render(state) {
  const playing = state.screen === SCREEN_PLAY;
  const over = state.screen === SCREEN_OVER;

  el('screen-title').hidden = state.screen !== SCREEN_TITLE;
  el('screen-play').hidden = !playing;
  el('screen-over').hidden = !over;

  // The timer bar only means something while a round is being played.
  el('timer').hidden = !playing;

  // Title screen: the best score so far, if any.
  el('title-best').textContent =
    state.bestScore > 0 ? `Skor terbaikmu: ${state.bestScore}` : 'Belum ada skor — jadilah yang pertama!';

  // Heads-up display.
  el('hud-score').textContent = String(state.score);
  el('hud-chain').textContent = String(state.chain.length);
  el('hud-best').textContent = String(state.bestScore);
  el('hud-lives').textContent = hearts(state.lives);
  el('hud-hints').textContent = `Petunjuk: ${state.hintsLeft}`;
  const combo = comboFor(state.chain.length);
  el('hud-combo').textContent = combo > 1 ? `Kombo x${combo}` : 'Kombo x1';
  el('hud-combo').classList.toggle('combo-hot', combo > 1);

  // The timer bar: width and colour follow the seconds left.
  const ratio = state.secondsTotal > 0 ? state.secondsLeft / state.secondsTotal : 0;
  const fill = el('timer-fill');
  fill.style.width = `${Math.max(0, Math.min(1, ratio)) * 100}%`;
  fill.classList.toggle('timer-low', ratio < 0.35);
  el('timer-text').textContent = `${Math.ceil(Math.max(0, state.secondsLeft))} dtk`;

  // The letter the next word must start with, and the chain so far.
  el('letter-big').textContent = state.letter;
  el('chain-list').innerHTML = chainHtml(state);
  const nextGolden = isGolden(state.chain.length);
  el('golden-note').hidden = !nextGolden;
  el('golden-note').textContent = nextGolden
    ? '★ Kata berikutnya KATA EMAS — poin ganda! ★'
    : '';

  // Feedback line: green for a good word, red for a miss, plain for a hint.
  const feedback = el('feedback');
  if (state.feedback) {
    feedback.textContent = state.feedback.text;
    feedback.dataset.kind = state.feedback.kind;
  } else {
    feedback.textContent = '';
    feedback.dataset.kind = '';
  }

  // Hint + mute buttons follow the state.
  el('btn-hint').disabled = !playing || state.hintsLeft <= 0;
  el('btn-mute').textContent = state.muted ? '🔇 Suara mati' : '🔊 Suara nyala';

  // Game-over panel: the final numbers.
  if (over) {
    el('over-score').textContent = String(state.score);
    el('over-chain').textContent = String(state.chain.length);
    el('over-words').textContent = String(Math.max(0, state.chain.length - 1));
    el('over-best-word').textContent = state.bestWord || '—';
    el('over-new-best').hidden = !(state.score > 0 && state.score >= state.bestScore);
  }

  // Screen-reader status: the same feedback, announced politely.
  el('status').textContent = state.feedback ? state.feedback.text : '';
}
