import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { CharacterItem, ItemChanges, ItemUpdate } from '@game/warhammer/sheet/sheet.types';
import { formatPrice } from '../../character.utils';
import { draftToPrice, EMPTY_PRICE_DRAFT, PriceDraft, priceToDraft } from '../price';

@Component({
  selector: 'tr[app-item-row]',
  imports: [FormsModule, AutoFocus, ConfirmDelete, EditableNumber],
  templateUrl: './item-row.html',
  styleUrl: './item-row.css',
})
export class ItemRow {
  item = input.required<CharacterItem>();

  itemUpdate = output<ItemUpdate>();
  itemRemove = output<number>();

  price = computed(() => formatPrice(this.item()));

  isEditingName = signal(false);
  draftName = signal('');

  startEditName() {
    this.draftName.set(this.item().name);
    this.isEditingName.set(true);
  }

  confirmEditName() {
    if (!this.isEditingName()) return;
    this.isEditingName.set(false);

    const name = this.draftName().trim();
    if (name !== '' && name !== this.item().name) {
      this.emit({ name });
    }
  }

  onQuantityUpdate(quantity: number) {
    this.emit({ quantity });
  }

  isEditingPrice = signal(false);
  draftPrice = signal<PriceDraft>(EMPTY_PRICE_DRAFT);

  startEditPrice() {
    this.draftPrice.set(priceToDraft(this.item()));
    this.isEditingPrice.set(true);
  }

  updateDraftPrice(part: keyof PriceDraft, value: number | null) {
    this.draftPrice.update((draft) => ({ ...draft, [part]: value }));
  }

  /** Focus moving between the three inputs keeps the editor open; leaving it confirms. */
  onPriceFocusOut(event: FocusEvent) {
    const editor = event.currentTarget as HTMLElement;
    if (!editor.contains(event.relatedTarget as Node | null)) {
      this.confirmEditPrice();
    }
  }

  /** Sends only the parts that changed; an emptied input clears its part. */
  confirmEditPrice() {
    if (!this.isEditingPrice()) return;
    this.isEditingPrice.set(false);

    const item = this.item();
    const price = draftToPrice(this.draftPrice());
    const changes: ItemChanges = {};
    if (price.priceGold !== item.priceGold) changes.priceGold = price.priceGold;
    if (price.priceSilver !== item.priceSilver) changes.priceSilver = price.priceSilver;
    if (price.priceCopper !== item.priceCopper) changes.priceCopper = price.priceCopper;
    if (Object.keys(changes).length > 0) {
      this.emit(changes);
    }
  }

  cancelEditPrice() {
    this.isEditingPrice.set(false);
  }

  private emit(changes: ItemChanges) {
    this.itemUpdate.emit({ id: this.item().id, changes });
  }
}
