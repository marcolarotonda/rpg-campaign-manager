import { Component, computed, input, output, signal } from '@angular/core';
import { Item, NewItem, UpdateItemBody } from '../../sheet.types';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '../../auto-focus';
import { EquipmentItem } from './equipment-item/equipment-item';
import { OrnateBox } from '../../ornate-box/ornate-box';
import { SortIcon } from '@game/lut/sheet/icons/sort-icon/sort-icon';
import { InlineAddPanel } from '@game/lut/sheet/inline-add-panel/inline-add-panel';

type SortDirection = 'asc' | 'desc';
type SortState = SortDirection | null;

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
  imports: [FormsModule, AutoFocus, EquipmentItem, OrnateBox, SortIcon, InlineAddPanel],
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

  onItemUpdate(update: { id: number; changes: UpdateItemBody }) {
    this.itemUpdate.emit(update);
  }

  onItemDelete(id: number) {
    this.itemDelete.emit(id);
  }

  draftName = signal('');
  draftDescription = signal('');
  draftQuantity = signal<number | null>(1);
  draftValue = signal<number | null>(null);

  isDuplicateName = computed(() => {
    const name = this.draftName().trim().toLowerCase();
    return name !== '' && this.equipment().some((item) => item.name.toLowerCase() === name);
  });

  canConfirm = computed(() => this.draftName().trim() !== '' && !this.isDuplicateName());

  resetDraft() {
    this.draftName.set('');
    this.draftDescription.set('');
    this.draftQuantity.set(1);
    this.draftValue.set(null);
  }

  /** Returns whether the item was added, so callers can decide to close the panel. */
  confirmAdd(): boolean {
    if (!this.canConfirm()) return false;

    const description = this.draftDescription().trim();
    const quantity = this.draftQuantity();
    const value = this.draftValue();

    this.itemAdd.emit({
      name: this.draftName().trim(),
      description: description || null,
      quantity: quantity !== null && !Number.isNaN(quantity) && quantity > 0 ? quantity : 1,
      value: value !== null && !Number.isNaN(value) && value >= 0 ? value : null,
    });

    return true;
  }
}
