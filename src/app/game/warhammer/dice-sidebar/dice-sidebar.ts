import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { Tooltip } from '@game/shared/tooltip';
import { DIFFICULTIES, Difficulty, rollModifier } from './dice-rules';
import { DiceRollerService } from './dice-roller.service';

/** "+20", "-10", "+0". */
function signed(value: number): string {
  return value < 0 ? String(value) : `+${value}`;
}

@Component({
  selector: 'app-dice-sidebar',
  imports: [FormsModule, Tooltip, ConfirmDelete],
  templateUrl: './dice-sidebar.html',
  styleUrl: './dice-sidebar.css',
})
export class DiceSidebar {
  protected readonly signed = signed;
  protected readonly rollModifier = rollModifier;
  private diceRoller = inject(DiceRollerService);

  readonly difficulties = DIFFICULTIES;

  collapsed = signal(false);
  draftModifier = signal<number | null>(0);

  readonly lastRoll = this.diceRoller.lastRoll;
  readonly history = this.diceRoller.history;
  /** Highlighted: the difficulty of the last roll. */
  lastDifficulty = computed(() => this.lastRoll()?.difficulty ?? null);

  stepModifier(delta: number) {
    this.draftModifier.update((value) => (value ?? 0) + delta);
  }

  /** Choosing the difficulty rolls the d100. */
  roll(difficulty: Difficulty) {
    this.diceRoller.roll(difficulty, this.draftModifier() ?? 0);
  }

  clearHistory() {
    this.diceRoller.clearHistory();
  }
}
