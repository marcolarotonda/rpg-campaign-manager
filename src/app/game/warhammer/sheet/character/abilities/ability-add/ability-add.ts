import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import { InlineAddPanel } from '@game/shared/inline-add-panel/inline-add-panel';
import { AvailableAbility } from '@game/warhammer/sheet/sheet.types';
import { entryName } from '../../character.utils';

/** Lower case, without accents: "Abilità" matches "abilita". */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

@Component({
  selector: 'app-ability-add',
  imports: [InlineAddPanel, FormsModule, AutoFocus],
  templateUrl: './ability-add.html',
  styleUrl: './ability-add.css',
})
export class AbilityAdd {
  availableAbilities = input<AvailableAbility[] | null>(null);
  isLoading = input(false);
  isAdding = input(false);

  /** Fired when the panel opens: the list is loaded on demand. */
  availableRequest = output<void>();
  /** The ability specialization id to add. */
  abilityAdd = output<number>();

  search = signal('');

  rows = computed(() => {
    const query = normalize(this.search().trim());
    return (this.availableAbilities() ?? [])
      .map((a) => ({
        id: a.id,
        name: entryName(a),
        characteristic: a.characteristic.name,
      }))
      .filter((row) => normalize(row.name).includes(query));
  });

  onOpened() {
    this.search.set('');
    this.availableRequest.emit();
  }

  selectAbility(specializationId: number, panel: InlineAddPanel) {
    this.abilityAdd.emit(specializationId);
    panel.close();
  }
}
