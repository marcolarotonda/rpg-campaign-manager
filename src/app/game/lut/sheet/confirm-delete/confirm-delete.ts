import { Component, input, output, signal } from '@angular/core';
import { TrashIcon } from '@game/lut/sheet/icons/trash-icon/trash-icon';

@Component({
  selector: 'app-confirm-delete',
  imports: [TrashIcon],
  templateUrl: './confirm-delete.html',
  styleUrl: './confirm-delete.css',
})
export class ConfirmDelete {
  /** Tooltip on the trash-icon trigger button. */
  label = input('Elimina');

  confirmed = output<void>();

  isConfirming = signal(false);

  startDelete() {
    this.isConfirming.set(true);
  }

  cancelDelete() {
    this.isConfirming.set(false);
  }

  confirmDelete() {
    this.isConfirming.set(false);
    this.confirmed.emit();
  }
}
