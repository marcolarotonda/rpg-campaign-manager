import { Component, computed, input, output, signal } from '@angular/core';
import { Item, NewItem, UpdateItemBody } from '../../sheet.types';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '../../auto-focus';

type SortDirection = 'asc' | 'desc';
type SortState = SortDirection | null;
type ItemTextField = 'name' | 'description';
type ItemNumberField = 'quantity' | 'value';
type ItemField = ItemTextField | ItemNumberField;

/** Ciclo: ordine originale -> crescente -> decrescente -> ordine originale. */
const NEXT_SORT_STATE = new Map<SortState, SortState>([
  [null, 'asc'],
  ['asc', 'desc'],
  ['desc', null],
]);

const ARIA_SORT = new Map<SortState, string>([
  [null, 'none'],
  ['asc', 'ascending'],
  ['desc', 'descending'],
]);

@Component({
  selector: 'app-equipment',
  imports: [FormsModule, AutoFocus],
  templateUrl: './equipment.html',
  styleUrl: './equipment.css',
})
export class Equipment {
  equipment = input.required<Item[]>();

  itemAdd = output<NewItem>();
  itemUpdate = output<{ id: number; changes: UpdateItemBody }>();
  itemDelete = output<number>();

  nameSortDirection = signal<SortState>(null);

  sortedEquipment = computed(() => {
    const direction = this.nameSortDirection();
    const items = this.equipment();
    if (direction === null) return items;

    const sign = direction === 'asc' ? 1 : -1;
    return [...items].sort(
      (a, b) => a.name.localeCompare(b.name, 'it', { sensitivity: 'base' }) * sign,
    );
  });

  toggleNameSort() {
    this.nameSortDirection.set(NEXT_SORT_STATE.get(this.nameSortDirection()) ?? null);
  }

  nameAriaSort() {
    return ARIA_SORT.get(this.nameSortDirection()) ?? 'none';
  }

  editingCell = signal<{ id: number; field: ItemField } | null>(null);
  draftText = signal('');
  draftNumber = signal<number | null>(null);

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

  confirmingDeleteId = signal<number | null>(null);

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
