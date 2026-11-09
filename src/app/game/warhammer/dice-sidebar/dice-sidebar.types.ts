import { D100, Difficulty } from './dice-rules';

/** A d100 test: the player compares it with their own skill or characteristic. */
export type D100Entry = {
  id: number;
  roll: D100;
  difficulty: Difficulty;
  /** added to the roll, like the difficulty's `rollModifier` */
  modifier: number;
  /** difficulty and modifier, both as modifiers to the roll */
  totalModifier: number;
  /** the roll plus the total modifier, to compare with the bare skill or characteristic */
  modifiedRoll: number;
  /** 01-05 always succeeds, 96-00 always fails: read on the true roll (p. 150) */
  automatic: 'success' | 'failure' | null;
  /** a double: a Critical on a successful combat test, a Fumble on a failed one */
  double: boolean;
};
