export type DiceSides = 4 | 6 | 8 | 10 | 12 | 20;

export type DiceRollDie = { initial: number; final: number; rerolled: boolean };

export type DiceRollResult = {
  diceType: DiceSides;
  dice: DiceRollDie[];
  modifier: number;
  kept: number;
  total: number;
  timestamp: number;
};
