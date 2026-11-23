import { Component, computed, input, output, signal } from '@angular/core';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import {
  CatalogueWeapon,
  CharacterCharacteristic,
  CharacterTalent,
  CharacterWeapon,
  QualityOption,
  WeaponInput,
  WeaponUpdate,
  WeaponWieldedChange,
} from '@game/warhammer/sheet/sheet.types';
import { bonus, formatPrice } from '../character.utils';
import { WeaponAdd } from './weapon-add/weapon-add';
import { WeaponForm } from './weapon-form/weapon-form';
import { damageTotal, formatDamage, qualityLabel, rangeTotal } from './weapon.utils';
import { Tooltip } from '@game/shared/tooltip';

const ACCURATE_SHOT = 'Tiro Accurato';

/** The weapons of the character: copied from the manual or custom, all editable. */
@Component({
  selector: 'app-weapons',
  imports: [Tooltip, OrnateBox, ConfirmDelete, WeaponAdd, WeaponForm],
  templateUrl: './weapons.html',
  styleUrl: './weapons.css',
})
export class Weapons {
  weapons = input.required<CharacterWeapon[]>();
  /** for the Strength Bonus in damage and ranges */
  characteristics = input.required<CharacterCharacteristic[]>();
  /** for the talents that add to the damage */
  talents = input<CharacterTalent[]>([]);
  catalogue = input<CatalogueWeapon[] | null>(null);
  qualityOptions = input<QualityOption[] | null>(null);
  isLoadingCatalogue = input(false);
  isSaving = input(false);
  errorMessage = input('');

  /** Fired when the catalogue or the quality list is needed: loaded on demand. */
  catalogueRequest = output<void>();
  weaponAdd = output<number>();
  customAdd = output<WeaponInput>();
  weaponUpdate = output<WeaponUpdate>();
  weaponRemove = output<number>();
  wieldedChange = output<WeaponWieldedChange>();

  strengthBonus = computed(() => {
    const strength = this.characteristics().find((c) => c.name === 'Forza');
    return strength ? bonus(strength) : 0;
  });

  /** Tiro Accurato: + its grade to the damage of every ranged weapon. */
  accurateShot = computed(() =>
    this.talents()
      .filter((t) => t.name === ACCURATE_SHOT)
      .reduce((sum, t) => sum + t.advancement, 0),
  );

  rows = computed(() => {
    const sb = this.strengthBonus();
    const accurateShot = this.accurateShot();
    return this.weapons().map((w) => {
      const range = w.kind === 'melee' ? w.reach : w.range;
      const rangeMetres = w.kind === 'ranged' ? rangeTotal(w.range, sb) : null;
      const talentBonus = w.kind === 'ranged' ? accurateShot : 0;
      // shown bare, signed as a damage without the Strength Bonus: "+7"
      const total = damageTotal(w, sb, talentBonus);
      const damage = formatDamage(w);
      return {
        weapon: w,
        reachOrRange: range ?? '–',
        rangeMetres,
        damage,
        damageTotal: total === null ? null : total < 0 ? String(total) : `+${total}`,
        damageFormula: [
          w.damageAddsSb ? `${damage} (Bonus Forza ${sb})` : damage,
          talentBonus > 0 ? `+${talentBonus} Tiro Accurato` : null,
        ]
          .filter(Boolean)
          .join(' '),
        qualities: w.qualities.map((q) => ({
          id: q.id,
          label: qualityLabel(q),
          flaw: q.kind === 'flaw',
          description: q.description,
        })),
        price: formatPrice(w),
      };
    });
  });

  editingId = signal<number | null>(null);
  editing = computed(() => this.weapons().find((w) => w.id === this.editingId()) ?? null);

  startEdit(id: number) {
    this.catalogueRequest.emit();
    this.editingId.set(id);
  }

  saveEdit(changes: WeaponInput) {
    const id = this.editingId();
    if (id === null) return;
    this.weaponUpdate.emit({ id, changes });
    this.editingId.set(null);
  }
}
