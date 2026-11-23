import { CharacterCharacteristic, ItemPrice, TalentMax } from '@game/warhammer/sheet/sheet.types';

/** Initial value plus the talent bonus and the advances. */
export function currentValue(characteristic: CharacterCharacteristic): number {
  return characteristic.value + characteristic.talentBonus + characteristic.advancement;
}

/** The tens digit of the current value. */
export function bonus(characteristic: CharacterCharacteristic): number {
  return Math.floor(currentValue(characteristic) / 10);
}

/** e.g. "Lingua (Bretonniano)", "Atletica". */
export function entryName(entry: { name: string; specialization: string | null }): string {
  return entry.specialization ? `${entry.name} (${entry.specialization})` : entry.name;
}

/**
 * e.g. "Etichetta (Nobiltà)" for "Etichetta (Gruppo)" with specialization "Nobiltà": the
 * placeholder in brackets gives way to the specialization. "Fortunato" stays as it is.
 */
export function talentName(talent: { name: string; specialization: string | null }): string {
  if (!talent.specialization) return talent.name;
  const base = talent.name.replace(/\s*\([^)]*\)\s*$/, '');
  return `${base} (${talent.specialization})`;
}

/** e.g. "1", "Bonus Agilità", "∞", "speciale": the max as written in the rulebook. */
export function talentMaxDescription(max: TalentMax): string {
  switch (max.type) {
    case 'fixed':
      return String(max.value ?? '?');
    case 'characteristic_bonus':
      return `Bonus ${max.characteristic?.name ?? '?'}`;
    case 'unlimited':
      return '∞';
    case 'special':
      return 'speciale';
  }
}

/**
 * The price as on the manual (e.g. "2Co 4s 10p"), skipping the parts not set; null when none is
 * set. A part set to 0 is shown, since the user typed it.
 */
export function formatPrice(price: ItemPrice): string | null {
  const parts = [
    [price.priceGold, 'Co'],
    [price.priceSilver, 's'],
    [price.priceCopper, 'p'],
  ] as const;
  const shown = parts.filter(([value]) => value !== null).map(([value, unit]) => `${value}${unit}`);
  return shown.length > 0 ? shown.join(' ') : null;
}
