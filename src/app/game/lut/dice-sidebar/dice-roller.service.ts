import { Injectable, signal } from '@angular/core';
import { DiceRollDie, DiceRollResult, DiceSides } from './dice-sidebar.types';

const MAX_HISTORY = 20;

@Injectable({ providedIn: 'root' })
export class DiceRollerService {
  readonly lastRoll = signal<DiceRollResult | null>(null);
  readonly history = signal<DiceRollResult[]>([]);

  roll(sides: DiceSides, count: number, modifier: number, pregio: boolean): DiceRollResult {
    const dice: DiceRollDie[] = Array.from({ length: count }, () => {
      const initial = this.rollDie(sides);
      const final = pregio && initial <= 2 ? this.rollDie(sides) : initial;
      return { initial, final, rerolled: final !== initial };
    });

    const kept = Math.max(...dice.map((d) => d.final));
    const result: DiceRollResult = {
      diceType: sides,
      dice,
      modifier,
      kept,
      total: kept + modifier,
      timestamp: Date.now(),
    };

    this.lastRoll.set(result);
    this.history.update((h) => [result, ...h].slice(0, MAX_HISTORY));

    return result;
  }

  private rollDie(sides: DiceSides): number {
    return Math.floor(Math.random() * sides) + 1;
  }
}
