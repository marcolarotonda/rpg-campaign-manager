import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'li[app-ability]',
  imports: [],
  templateUrl: './ability.html',
  styleUrl: './ability.css',
})
export class Ability {
  id = input.required<number>();
  name = input.required<string>();
  description = input.required<string>();
  canDelete = input(false);

  abilityDelete = output<number>();

  isConfirmingDelete = signal(false);

  startDelete() {
    this.isConfirmingDelete.set(true);
  }

  cancelDelete() {
    this.isConfirmingDelete.set(false);
  }

  confirmDelete() {
    this.isConfirmingDelete.set(false);
    this.abilityDelete.emit(this.id());
  }
}
