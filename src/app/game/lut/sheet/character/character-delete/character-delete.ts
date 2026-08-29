import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-character-delete',
  imports: [],
  templateUrl: './character-delete.html',
  styleUrl: './character-delete.css',
})
export class CharacterDelete {
  isDeleting = input(false);

  deleteConfirm = output<void>();

  isConfirming = signal(false);

  startConfirming() {
    this.isConfirming.set(true);
  }

  cancel() {
    this.isConfirming.set(false);
  }

  confirm() {
    this.deleteConfirm.emit();
  }
}
