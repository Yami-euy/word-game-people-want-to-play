// RANTAI KATA — a tiny seeded random generator (mulberry32).
// Screenshots are staged from a fixed seed so the same seed always gives the
// same frame; live play uses Math.random through `livePick`.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A picker in [0, 1) for live play. */
export function livePick() {
  return Math.random();
}
