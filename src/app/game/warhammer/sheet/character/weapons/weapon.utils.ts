import { WeaponFields, ItemQuality } from '@game/warhammer/sheet/sheet.types';

/** The Mischia and Mira specializations, suggested as weapon groups (manual p. 294-295). */
export const MELEE_GROUPS = [
  'Armi Base',
  'Armi da Cavalleria',
  'Scherma',
  'Rissa',
  'Flagelli',
  'Armi Difensive',
  'Armi in Asta',
  'Armi a Due Mani',
];
export const RANGED_GROUPS = [
  'Archi',
  'Armi da Fuoco',
  'Armi da Lancio',
  'Armi Intralcianti',
  'Armi Sperimentali',
  'Balestre',
  'Esplosivi',
  'Frombole',
];

type Damage = Pick<WeaponFields, 'damage' | 'damageAddsSb'>;

/** As in the manual: "+BF+4", "+BF", "+9"; null when the weapon has no damage of its own. */
export function formatDamage({ damage, damageAddsSb }: Damage): string | null {
  if (damage === null) return null;
  if (!damageAddsSb) return `+${damage}`;
  if (damage === 0) return '+BF';
  return damage > 0 ? `+BF+${damage}` : `+BF${damage}`;
}

/**
 * The damage with the current Strength Bonus (when it depends on it) and the talent bonuses;
 * null when there is nothing to add to the damage as written.
 */
export function damageTotal(
  { damage, damageAddsSb }: Damage,
  strengthBonus: number,
  talentBonus = 0,
): number | null {
  if (damage === null || (!damageAddsSb && talentBonus === 0)) return null;
  return (damageAddsSb ? strengthBonus : 0) + damage + talentBonus;
}

/**
 * Ranges written as a formula of the Strength Bonus ("BF", "BF×2") in metres for the current
 * value; null for any other range (already in metres).
 */
export function rangeTotal(range: string | null, strengthBonus: number): number | null {
  const match = range?.replace(/\s/g, '').match(/^BF(?:[×x*](\d+))?$/i);
  if (!match) return null;
  return strengthBonus * Number(match[1] ?? 1);
}

/** "Scudo 2", "Difensiva". */
export function qualityLabel(quality: Pick<ItemQuality, 'name' | 'grade'>): string {
  return quality.grade === null ? quality.name : `${quality.name} ${quality.grade}`;
}
