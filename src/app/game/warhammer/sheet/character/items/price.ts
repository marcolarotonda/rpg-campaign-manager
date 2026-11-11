import { ItemPrice } from '@game/warhammer/sheet/sheet.types';

/** The draft of the three price inputs: an empty input is a part not set. */
export type PriceDraft = { gold: number | null; silver: number | null; copper: number | null };

export const EMPTY_PRICE_DRAFT: PriceDraft = { gold: null, silver: null, copper: null };

/** A number input bound with ngModel gives null when emptied; negatives are not prices. */
function toPart(value: number | null): number | null {
  return value === null || Number.isNaN(value) || value < 0 ? null : Math.trunc(value);
}

export function draftToPrice(draft: PriceDraft): ItemPrice {
  return {
    priceGold: toPart(draft.gold),
    priceSilver: toPart(draft.silver),
    priceCopper: toPart(draft.copper),
  };
}

export function priceToDraft(price: ItemPrice): PriceDraft {
  return { gold: price.priceGold, silver: price.priceSilver, copper: price.priceCopper };
}
