import { Injectable, signal } from '@angular/core';
import { Difficulty, isDouble, rollD100, rollModifier } from './dice-rules';
import { D100Entry } from './dice-sidebar.types';

const MAX_HISTORY = 20;

/** The player's own rolls: kept in memory only, nobody else sees them. */
@Injectable({ providedIn: 'root' })
export class DiceRollerService {
  readonly lastRoll = signal<D100Entry | null>(null);
  readonly history = signal<D100Entry[]>([]);

  private nextId = 1;

  roll(difficulty: Difficulty, modifier: number): D100Entry {
    return this.push(this.d100(difficulty, modifier));
  }

  /** Empties the history; the last roll stays shown. */
  clearHistory() {
    this.history.set([]);
  }

  private d100(difficulty: Difficulty, modifier: number): D100Entry {
    const roll = rollD100();
    const totalModifier = rollModifier(difficulty) + modifier;
    return {
      id: this.nextId++,
      roll,
      difficulty,
      modifier,
      totalModifier,
      modifiedRoll: roll.value + totalModifier,
      automatic: roll.value <= 5 ? 'success' : roll.value >= 96 ? 'failure' : null,
      double: isDouble(roll),
    };
  }

  private push(entry: D100Entry): D100Entry {
    this.lastRoll.set(entry);
    this.history.update((h) => [entry, ...h].slice(0, MAX_HISTORY));
    return entry;
  }
}
