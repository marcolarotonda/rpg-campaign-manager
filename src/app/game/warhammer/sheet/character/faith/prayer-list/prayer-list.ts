import { Component, input, output } from '@angular/core';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { Prayer } from '@game/warhammer/sheet/sheet.types';

/** Blessings or miracles: name, then range, targets and duration; the description unfolds. */
@Component({
  selector: 'app-prayer-list',
  imports: [ConfirmDelete],
  templateUrl: './prayer-list.html',
  styleUrl: './prayer-list.css',
})
export class PrayerList {
  prayers = input.required<Prayer[]>();
  /** Shown when the list is empty. */
  emptyLabel = input('Nessuna preghiera.');
  /** Label of the remove button; without it the list is read only. */
  removeLabel = input<string | null>(null);

  /** The id of the prayer to remove. */
  remove = output<number>();
}
