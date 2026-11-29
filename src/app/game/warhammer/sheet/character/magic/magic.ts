import { Component, computed, input, output } from '@angular/core';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { Tooltip } from '@game/shared/tooltip';
import { AvailableSpell, CharacterAbility, Magic } from '@game/warhammer/sheet/sheet.types';
import { PowerList } from '../power-list/power-list';
import { SpellAdd } from './spell-add/spell-add';

/**
 * What Magia Minore, Magia Arcana and Magia del Caos give: the lores, with the Incanalare of their
 * Wind, and the spells memorized. Shown only to who has one of these talents.
 */
@Component({
  selector: 'app-magic',
  imports: [OrnateBox, Tooltip, PowerList, SpellAdd],
  templateUrl: './magic.html',
  styleUrl: './magic.css',
})
export class MagicBox {
  magic = input.required<Magic>();
  /** The abilities of the sheet: the values of Linguaggio (Magico) and Incanalare come from them. */
  abilities = input.required<CharacterAbility[]>();
  availableSpells = input<AvailableSpell[] | null>(null);
  isLoadingAvailableSpells = input(false);
  isAddingSpell = input(false);
  errorMessage = input('');

  availableSpellsRequest = output<void>();
  /** The spell id to memorize. */
  spellAdd = output<number>();
  /** The spell id to remove. */
  spellRemove = output<number>();

  /** The casting skill: null when the character has no advance in it (it cannot cast then). */
  languageMagick = computed(
    () =>
      this.abilities().find((a) => a.name === 'Linguaggio' && a.specialization === 'Magico')
        ?.value ?? null,
  );

  lores = computed(() =>
    this.magic().lores.map((lore) => ({
      ...lore,
      channellingLabel: lore.wind.name ? `Incanalare (${lore.wind.name})` : 'Incanalare',
      channelling: this.abilities().find((a) => a.id === lore.wind.specializationId)?.value ?? null,
    })),
  );
}
