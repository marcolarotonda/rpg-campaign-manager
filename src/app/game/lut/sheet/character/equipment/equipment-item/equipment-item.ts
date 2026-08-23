import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/lut/sheet/auto-focus';
import { Item, UpdateItemBody } from '@game/lut/sheet/sheet.types';

type ItemTextField = 'name' | 'description';
type ItemNumberField = 'quantity' | 'value';
type ItemField = ItemTextField | ItemNumberField;

@Component({
  selector: 'tr[app-equipment-item]',
  imports: [FormsModule, AutoFocus],
  templateUrl: './equipment-item.html',
  styleUrl: './equipment-item.css',
})
export class EquipmentItem {
  item = input.required<Item>();

  draftText = signal('');
  draftNumber = signal<number | null>(null);
  confirmingDeleteId = signal<number | null>(null);

  itemUpdate = output<{ id: number; changes: UpdateItemBody }>();
  itemDelete = output<number>();

  editingCell = signal<{ id: number; field: ItemField } | null>(null);
  isEditingCell(id: number, field: ItemField) {
    const cell = this.editingCell();
    return cell !== null && cell.id === id && cell.field === field;
  }

  startEditText(item: Item, field: ItemTextField) {
    this.editingCell.set({ id: item.id, field });
    this.draftText.set(field === 'name' ? item.name : (item.description ?? ''));
  }

  confirmEditText(item: Item, field: ItemTextField) {
    if (!this.isEditingCell(item.id, field)) return;

    const value = this.draftText().trim();
    this.editingCell.set(null);

    if (field === 'name') {
      if (value !== '' && value !== item.name) {
        this.itemUpdate.emit({ id: item.id, changes: { name: value } });
      }
      return;
    }

    if (value !== (item.description ?? '')) {
      this.itemUpdate.emit({ id: item.id, changes: { description: value } });
    }
  }

  startEditNumber(item: Item, field: ItemNumberField) {
    this.editingCell.set({ id: item.id, field });
    this.draftNumber.set(field === 'quantity' ? item.quantity : item.value);
  }

  confirmEditNumber(item: Item, field: ItemNumberField) {
    if (!this.isEditingCell(item.id, field)) return;

    const value = this.draftNumber();
    this.editingCell.set(null);

    if (field === 'quantity') {
      if (value !== null && !Number.isNaN(value) && value > 0 && value !== item.quantity) {
        this.itemUpdate.emit({ id: item.id, changes: { quantity: value } });
      }
      return;
    }

    if (value !== null && !Number.isNaN(value) && value >= 0 && value !== item.value) {
      this.itemUpdate.emit({ id: item.id, changes: { value } });
    }
  }

  isConfirmingDelete(id: number) {
    return this.confirmingDeleteId() === id;
  }

  startDelete(id: number) {
    this.confirmingDeleteId.set(id);
  }

  cancelDelete() {
    this.confirmingDeleteId.set(null);
  }

  confirmDelete(id: number) {
    this.confirmingDeleteId.set(null);
    this.itemDelete.emit(id);
  }
}
