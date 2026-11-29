import { Component, computed, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AutoFocus } from '@game/shared/auto-focus';
import { InlineAddPanel } from '@game/shared/inline-add-panel/inline-add-panel';
import { Tooltip } from '@game/shared/tooltip';
import { AvailableSpell } from '@game/warhammer/sheet/sheet.types';

/** Lower case, without accents: "Lancia d'Ambra" matches "ambra". */
const normalize = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

/** Where a spell comes from: its lore, or the arcane and petty spells. */
const groupOf = (spell: AvailableSpell) =>
  spell.lore ?? (spell.kind === 'arcane' ? 'Incantesimi Arcani' : 'Incantesimi Minori');

/** Picks a spell to memorize, grouped by where it comes from, showing what it costs (never spent). */
@Component({
  selector: 'app-spell-add',
  imports: [InlineAddPanel, FormsModule, AutoFocus, Tooltip],
  templateUrl: './spell-add.html',
  styleUrl: './spell-add.css',
})
export class SpellAdd {
  availableSpells = input<AvailableSpell[] | null>(null);
  isLoading = input(false);
  isAdding = input(false);

  /** Fired when the panel opens: the list is loaded on demand. */
  availableRequest = output<void>();
  /** The spell id to memorize. */
  spellAdd = output<number>();

  search = signal('');

  /** The lores first, then the arcane and petty spells, as on the sheet. */
  groups = computed(() => {
    const query = normalize(this.search().trim());
    const groups = new Map<string, AvailableSpell[]>();
    for (const spell of this.availableSpells() ?? []) {
      if (!normalize(spell.name).includes(query)) continue;
      const group = groupOf(spell);
      groups.set(group, [...(groups.get(group) ?? []), spell]);
    }
    const rank = (name: string) =>
      name === 'Incantesimi Arcani' ? 1 : name === 'Incantesimi Minori' ? 2 : 0;
    return [...groups.entries()]
      .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
      .map(([name, spells]) => ({ name, spells }));
  });

  /** "Gratuito" for the petty spells given by the talent; else "100 PE", "200 PE"... */
  costLabel(cost: number): string {
    return cost === 0 ? 'Gratuito' : `${cost} PE`;
  }

  onOpened() {
    this.search.set('');
    this.availableRequest.emit();
  }

  selectSpell(id: number, panel: InlineAddPanel) {
    this.spellAdd.emit(id);
    panel.close();
  }
}
