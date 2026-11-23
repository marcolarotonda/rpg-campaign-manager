import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import { InlineAddPanel } from '@game/shared/inline-add-panel/inline-add-panel';
import { AvailableTalent } from '@game/warhammer/sheet/sheet.types';
import { talentMaxDescription, talentName } from '../../character.utils';
import { Tooltip } from '@game/shared/tooltip';

/** Lower case, without accents: "Abilità" matches "abilita". */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

@Component({
  selector: 'app-talent-add',
  imports: [InlineAddPanel, FormsModule, AutoFocus, Tooltip],
  templateUrl: './talent-add.html',
  styleUrl: './talent-add.css',
})
export class TalentAdd {
  availableTalents = input<AvailableTalent[] | null>(null);
  isLoading = input(false);
  isAdding = input(false);

  /** Fired when the panel opens: the list is loaded on demand. */
  availableRequest = output<void>();
  /** The talent specialization id to add. */
  talentAdd = output<number>();

  search = signal('');

  rows = computed(() => {
    const query = normalize(this.search().trim());
    return (this.availableTalents() ?? [])
      .map((t) => ({
        id: t.id,
        name: talentName(t),
        max: talentMaxDescription(t.max),
        automatic: t.automatic,
        tooltip:
          [t.automatic && `Automatico: ${t.automatic}`, t.tests && `Prove: ${t.tests}`]
            .filter(Boolean)
            .join(' · ') || null,
      }))
      .filter((row) => normalize(row.name).includes(query));
  });

  onOpened() {
    this.search.set('');
    this.availableRequest.emit();
  }

  selectTalent(specializationId: number, panel: InlineAddPanel) {
    this.talentAdd.emit(specializationId);
    panel.close();
  }
}
