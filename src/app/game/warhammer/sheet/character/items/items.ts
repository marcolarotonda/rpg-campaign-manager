import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import { SortIcon } from '@game/shared/icons/sort-icon/sort-icon';
import { InlineAddPanel } from '@game/shared/inline-add-panel/inline-add-panel';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { CharacterItem, ItemUpdate, NewItemBody } from '@game/warhammer/sheet/sheet.types';
import { ItemRow } from './item-row/item-row';
import { draftToPrice, EMPTY_PRICE_DRAFT, PriceDraft } from './price';

type SortState = 'asc' | 'desc' | null;

/** Cycle: insertion order -> ascending -> descending -> insertion order. */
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

/** The generic items of the character, as in LUT: no catalogue, the user types them in. */
@Component({
  selector: 'app-items',
  imports: [FormsModule, AutoFocus, OrnateBox, SortIcon, InlineAddPanel, ItemRow],
  templateUrl: './items.html',
  styleUrl: './items.css',
})
export class Items {
  items = input.required<CharacterItem[]>();
  isAdding = input(false);
  errorMessage = input('');

  itemAdd = output<NewItemBody>();
  itemUpdate = output<ItemUpdate>();
  itemRemove = output<number>();

  nameSort = signal<SortState>(null);

  sortedItems = computed(() => {
    const direction = this.nameSort();
    const items = this.items();
    if (direction === null) return items;

    const sign = direction === 'asc' ? 1 : -1;
    return [...items].sort(
      (a, b) => a.name.localeCompare(b.name, 'it', { sensitivity: 'base' }) * sign,
    );
  });

  toggleNameSort() {
    this.nameSort.set(NEXT_SORT_STATE.get(this.nameSort()) ?? null);
  }

  nameAriaSort() {
    return ARIA_SORT.get(this.nameSort()) ?? 'none';
  }

  draftName = signal('');
  draftQuantity = signal<number | null>(1);
  draftPrice = signal<PriceDraft>(EMPTY_PRICE_DRAFT);

  updateDraftPrice(part: keyof PriceDraft, value: number | null) {
    this.draftPrice.update((draft) => ({ ...draft, [part]: value }));
  }

  /** Names are unique per character, ignoring case (the backend checks it too). */
  isDuplicateName = computed(() => {
    const name = this.draftName().trim().toLowerCase();
    return name !== '' && this.items().some((item) => item.name.toLowerCase() === name);
  });

  canConfirm = computed(
    () => this.draftName().trim() !== '' && !this.isDuplicateName() && !this.isAdding(),
  );

  resetDraft() {
    this.draftName.set('');
    this.draftQuantity.set(1);
    this.draftPrice.set(EMPTY_PRICE_DRAFT);
  }

  /** Returns whether the item was sent, so the panel can close. */
  confirmAdd(): boolean {
    if (!this.canConfirm()) return false;

    const quantity = this.draftQuantity();
    this.itemAdd.emit({
      name: this.draftName().trim(),
      quantity: quantity !== null && !Number.isNaN(quantity) && quantity >= 1 ? quantity : 1,
      ...draftToPrice(this.draftPrice()),
    });
    return true;
  }
}
