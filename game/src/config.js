// RANTAI KATA — tuning numbers, one place so the rules stay readable.
export const CONFIG = {
  lives: 3,
  minWordLength: 3,
  maxWordLength: 12,
  // Seconds to play the next word. It shrinks as the chain grows, so late
  // words feel urgent, but never below the floor.
  baseSeconds: 15,
  timeStepPerWord: 1,
  timeFloorSeconds: 7,
  timeStepEvery: 3,
  // Points: each letter is worth 10, times the combo multiplier.
  pointsPerLetter: 10,
  // The multiplier climbs one step every 5 words in the chain, capped at 3x.
  comboEvery: 5,
  comboMax: 3,
  // Every 5th word is a KATA EMAS and pays double.
  goldenEvery: 5,
  goldenMultiplier: 2,
  // Hints: 3 per game, each costs points and shows one valid word.
  hintsPerGame: 3,
  hintCost: 25,
  // How many played words the chain panel keeps on screen.
  chainShown: 8,
};
