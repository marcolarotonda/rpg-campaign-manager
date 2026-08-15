import { Component, computed, input, output, signal } from '@angular/core';
import { Item, NewItem } from '../../sheet.types';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '../../auto-focus';

@Component({
  selector: 'app-equipment',
  imports: [FormsModule, AutoFocus],
  templateUrl: './equipment.html',
  styleUrl: './equipment.css',
})
export class Equipment {
  equipment = input.required<Item[]>();

  itemAdd = output<NewItem>();

  isAdding = signal(false);
  draftName = signal('');
  draftDescription = signal('');
  draftQuantity = signal<number | null>(1);
  draftValue = signal<number | null>(null);

  isDuplicateName = computed(() => {
    const name = this.draftName().trim().toLowerCase();
    return name !== '' && this.equipment().some((item) => item.name.toLowerCase() === name);
  });

  canConfirm = computed(() => this.draftName().trim() !== '' && !this.isDuplicateName());

  startAdd() {
    this.draftName.set('');
    this.draftDescription.set('');
    this.draftQuantity.set(1);
    this.draftValue.set(null);
    this.isAdding.set(true);
  }

  cancelAdd() {
    this.isAdding.set(false);
  }

  confirmAdd() {
    if (!this.canConfirm()) return;

    const description = this.draftDescription().trim();
    const quantity = this.draftQuantity();
    const value = this.draftValue();

    this.itemAdd.emit({
      name: this.draftName().trim(),
      description: description || null,
      quantity: quantity !== null && !Number.isNaN(quantity) && quantity > 0 ? quantity : 1,
      value: value !== null && !Number.isNaN(value) && value >= 0 ? value : null,
    });

    this.isAdding.set(false);
  }
}
