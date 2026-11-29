import { Component, input, output } from '@angular/core';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { Prayer } from '@game/warhammer/sheet/sheet.types';

/** A blessing, a miracle or a spell: spells also have a Valore di Lancio. */
export type Power = Prayer & { cn?: number };

/**
 * Blessings, miracles or spells: name (and VL for spells), then range, targets and duration; the
 * description unfolds.
 */
@Component({
  selector: 'app-power-list',
  imports: [ConfirmDelete],
  templateUrl: './power-list.html',
  styleUrl: './power-list.css',
})
export class PowerList {
  powers = input.required<Power[]>();
  /** Shown when the list is empty. */
  emptyLabel = input('Nessuna voce.');
  /** Label of the remove button; without it the list is read only. */
  removeLabel = input<string | null>(null);

  /** The id of the power to remove. */
  remove = output<number>();
}
