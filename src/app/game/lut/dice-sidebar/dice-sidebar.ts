import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LabeledField } from '../initiative-add/labeled-field/labeled-field';
import { DiceRollerService } from './dice-roller.service';
import { DiceSides } from './dice-sidebar.types';

const DICE_SIDES: DiceSides[] = [4, 6, 8, 10, 12, 20];

@Component({
  selector: 'app-dice-sidebar',
  imports: [FormsModule, LabeledField],
  templateUrl: './dice-sidebar.html',
  styleUrl: './dice-sidebar.css',
})
export class DiceSidebar {
  protected readonly math = Math;
  private diceRoller = inject(DiceRollerService);

  readonly diceSides = DICE_SIDES;

  draftDiceType = signal<DiceSides>(10);
  draftDiceCount = signal<number | null>(1);
  draftModifier = signal<number | null>(0);
  draftPregio = signal(false);

  collapsed = signal(false);

  readonly lastRoll = this.diceRoller.lastRoll;
  readonly history = this.diceRoller.history;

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

  roll() {
    const sides = this.draftDiceType();
    const count = Math.max(1, this.draftDiceCount() ?? 1);
    const modifier = this.draftModifier() ?? 0;
    const pregio = this.draftPregio();

    this.diceRoller.roll(sides, count, modifier, pregio);
  }
}
