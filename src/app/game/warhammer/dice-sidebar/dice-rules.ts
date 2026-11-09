/**
 * WFRP 4e dice rules (core rulebook): every roll is made of d10s, a d100 being two d10s read
 * as tens and units. Pure functions: the random source is injectable, for tests.
 */

/** A number in [0, 1), like Math.random. */
export type RandomSource = () => number;

/** 1-10 (the 0 on the die counts as 10). */
export function rollD10(random: RandomSource = Math.random): number {
  return Math.floor(random() * 10) + 1;
}

export type D100 = {
  /** 1-100: "00" is 100 */
  value: number;
  /** what the tens die shows, 0-9 */
  tens: number;
  /** what the units die shows, 0-9 */
  units: number;
};

/** Two d10s, one for the tens and one for the units (p. 6). */
export function rollD100(random: RandomSource = Math.random): D100 {
  const tens = rollD10(random) % 10;
  const units = rollD10(random) % 10;
  return fromDigits(tens, units);
}

function fromDigits(tens: number, units: number): D100 {
  return { value: tens * 10 + units || 100, tens, units };
}

/** Same digit on both dice: 11, 22, ..., 00 (p. 150). */
export function isDouble({ tens, units }: D100): boolean {
  return tens === units;
}

/** `modifier` as in the rulebook: added to the skill or characteristic, not to the roll. */
export type Difficulty = { label: string; modifier: number };

/** p. 153; without a stated difficulty a test is Impegnativa (+0). */
export const DIFFICULTIES: readonly Difficulty[] = [
  { label: 'Molto Facile', modifier: 60 },
  { label: 'Facile', modifier: 40 },
  { label: 'Media', modifier: 20 },
  { label: 'Impegnativa', modifier: 0 },
  { label: 'Difficile', modifier: -10 },
  { label: 'Ardua', modifier: -20 },
  { label: 'Molto Ardua', modifier: -30 },
];

/**
 * The same difficulty as a modifier to the roll: roll <= skill + m is the same as
 * roll - m <= skill, so an easy test (+20 to the skill) is -20 to the roll.
 */
export function rollModifier(difficulty: Difficulty): number {
  return 0 - difficulty.modifier; // not -modifier: no -0 for Impegnativa
}
