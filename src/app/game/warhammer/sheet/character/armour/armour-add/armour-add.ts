import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import { InlineAddPanel } from '@game/shared/inline-add-panel/inline-add-panel';
import { ArmourInput, CatalogueArmour, QualityOption } from '@game/warhammer/sheet/sheet.types';
import { formatPrice } from '../../character.utils';
import { qualityLabel } from '../../weapons/weapon.utils';
import { ArmourForm } from '../armour-form/armour-form';
import { locationsLabel } from '../armour.utils';
import { Tooltip } from '@game/shared/tooltip';

/** Lower case, without accents. */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

/** Picks a piece of armour of the manual (copied to the character) or opens the custom form. */
@Component({
  selector: 'app-armour-add',
  imports: [InlineAddPanel, FormsModule, AutoFocus, ArmourForm, Tooltip],
  templateUrl: './armour-add.html',
  styleUrl: './armour-add.css',
})
export class ArmourAdd {
  catalogue = input<CatalogueArmour[] | null>(null);
  qualityOptions = input<QualityOption[] | null>(null);
  isLoading = input(false);
  isAdding = input(false);

  /** Fired when the panel opens: the catalogue is loaded on demand. */
  catalogueRequest = output<void>();
  /** The catalogue armour to copy. */
  armourAdd = output<number>();
  customAdd = output<ArmourInput>();

  search = signal('');
  isCustom = signal(false);

  rows = computed(() => {
    const query = normalize(this.search().trim());
    return (this.catalogue() ?? [])
      .filter((a) => normalize(`${a.name} ${a.group}`).includes(query))
      .map((a) => ({
        id: a.id,
        name: a.name,
        group: a.group,
        locations: locationsLabel(a),
        ap: a.ap,
        penalty: a.penalty,
        qualities: a.qualities.map(qualityLabel).join(', '),
        price: formatPrice(a),
        notes: a.notes,
      }));
  });

  onOpened() {
    this.search.set('');
    this.isCustom.set(false);
    this.catalogueRequest.emit();
  }

  selectArmour(id: number, panel: InlineAddPanel) {
    this.armourAdd.emit(id);
    panel.close();
  }

  saveCustom(armour: ArmourInput, panel: InlineAddPanel) {
    this.customAdd.emit(armour);
    panel.close();
  }
}
