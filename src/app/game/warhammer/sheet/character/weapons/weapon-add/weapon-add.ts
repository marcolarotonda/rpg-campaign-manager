import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import { InlineAddPanel } from '@game/shared/inline-add-panel/inline-add-panel';
import { CatalogueWeapon, QualityOption, WeaponInput } from '@game/warhammer/sheet/sheet.types';
import { formatPrice } from '../../character.utils';
import { formatDamage, qualityLabel } from '../weapon.utils';
import { WeaponForm } from '../weapon-form/weapon-form';
import { Tooltip } from '@game/shared/tooltip';

/** Lower case, without accents: "Zweihänder" matches "zweihander". */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

/** Picks a weapon of the manual (copied to the character) or opens the form of a custom one. */
@Component({
  selector: 'app-weapon-add',
  imports: [InlineAddPanel, FormsModule, AutoFocus, WeaponForm, Tooltip],
  templateUrl: './weapon-add.html',
  styleUrl: './weapon-add.css',
})
export class WeaponAdd {
  catalogue = input<CatalogueWeapon[] | null>(null);
  qualityOptions = input<QualityOption[] | null>(null);
  isLoading = input(false);
  isAdding = input(false);

  /** Fired when the panel opens: the catalogue is loaded on demand. */
  catalogueRequest = output<void>();
  /** The catalogue weapon to copy. */
  weaponAdd = output<number>();
  customAdd = output<WeaponInput>();

  search = signal('');
  isCustom = signal(false);

  rows = computed(() => {
    const query = normalize(this.search().trim());
    return (this.catalogue() ?? [])
      .filter((w) => normalize(`${w.name} ${w.group}`).includes(query))
      .map((w) => ({
        id: w.id,
        name: w.name,
        group: w.twoHanded ? `${w.group} (2M)` : w.group,
        reachOrRange: w.kind === 'melee' ? (w.reach ?? 'Varia') : w.range,
        damage: formatDamage(w) ?? '–',
        qualities: w.qualities.map(qualityLabel).join(', '),
        price: formatPrice(w),
        notes: w.notes,
      }));
  });

  onOpened() {
    this.search.set('');
    this.isCustom.set(false);
    this.catalogueRequest.emit();
  }

  selectWeapon(id: number, panel: InlineAddPanel) {
    this.weaponAdd.emit(id);
    panel.close();
  }

  saveCustom(weapon: WeaponInput, panel: InlineAddPanel) {
    this.customAdd.emit(weapon);
    panel.close();
  }
}
