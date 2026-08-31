import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/lut/sheet/auto-focus';
import { Item, UpdateItemBody } from '@game/lut/sheet/character/equipment/equipment.types';
import { ItemTextField } from './equipment-item.types';
import { ConfirmDelete } from '../../../confirm-delete/confirm-delete';
import { EditableNumber } from '@game/lut/sheet/editable-number/editable-number';

@Component({
  selector: 'tr[app-equipment-item]',
  imports: [FormsModule, AutoFocus, ConfirmDelete, EditableNumber],
  templateUrl: './equipment-item.html',
  styleUrl: './equipment-item.css',
})
export class EquipmentItem {
  item = input.required<Item>();

  draftText = signal('');

  itemUpdate = output<{ id: number; changes: UpdateItemBody }>();
  itemDelete = output<number>();

  editingTextField = signal<ItemTextField | null>(null);
  isEditingText(field: ItemTextField) {
    return this.editingTextField() === field;
  }

  startEditText(item: Item, field: ItemTextField) {
    this.editingTextField.set(field);
    this.draftText.set(field === 'name' ? item.name : (item.description ?? ''));
  }

  confirmEditText(item: Item, field: ItemTextField) {
    if (!this.isEditingText(field)) return;

    const value = this.draftText().trim();
    this.editingTextField.set(null);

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

  onQuantityUpdate(quantity: number) {
    this.itemUpdate.emit({ id: this.item().id, changes: { quantity } });
  }

  onValueUpdate(value: number) {
    this.itemUpdate.emit({ id: this.item().id, changes: { value } });
  }
}
