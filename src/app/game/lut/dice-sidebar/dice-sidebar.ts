import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LabeledField } from '../initiative-add/labeled-field/labeled-field';
import { DiceRollDie, DiceRollResult, DiceSides } from './dice-sidebar.types';

const DICE_SIDES: DiceSides[] = [4, 6, 8, 10, 12, 20];
const MAX_HISTORY = 20;

@Component({
  selector: 'app-dice-sidebar',
  imports: [FormsModule, LabeledField],
  templateUrl: './dice-sidebar.html',
  styleUrl: './dice-sidebar.css',
})
export class DiceSidebar {
  protected readonly math = Math;

  readonly diceSides = DICE_SIDES;

  draftDiceType = signal<DiceSides>(10);
  draftDiceCount = signal<number | null>(1);
  draftModifier = signal<number | null>(0);
  draftPregio = signal(false);

  collapsed = signal(false);

  lastRoll = signal<DiceRollResult | null>(null);
  history = signal<DiceRollResult[]>([]);

  incrementDiceCount() {
    this.draftDiceCount.update((count) => Math.max(1, (count ?? 1) + 1));
  }

  decrementDiceCount() {
    this.draftDiceCount.update((count) => Math.max(1, (count ?? 1) - 1));
  }

  incrementModifier() {
    this.draftModifier.update((modifier) => (modifier ?? 0) + 1);
  }

  decrementModifier() {
    this.draftModifier.update((modifier) => (modifier ?? 0) - 1);
  }

  private rollDie(sides: DiceSides): number {
    const arr = new Uint32Array(1);
    crypto.getRandomValues(arr);
    return (arr[0] % sides) + 1;
  }

  roll() {
    const sides = this.draftDiceType();
    const count = Math.max(1, this.draftDiceCount() ?? 1);
    const modifier = this.draftModifier() ?? 0;
    const pregio = this.draftPregio();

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
  }
}
