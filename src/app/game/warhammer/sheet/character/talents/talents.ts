import { Component, computed, input, output } from '@angular/core';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import {
  AvailableTalent,
  CharacterCharacteristic,
  CharacterTalent,
  TalentAdvancementUpdate,
} from '@game/warhammer/sheet/sheet.types';
import { bonus, talentMaxDescription, talentName } from '../character.utils';
import { TalentAdd } from './talent-add/talent-add';
import { Tooltip } from '@game/shared/tooltip';

@Component({
  selector: 'app-talents',
  imports: [OrnateBox, TalentAdd, ConfirmDelete, EditableNumber, Tooltip],
  templateUrl: './talents.html',
  styleUrl: './talents.css',
})
export class Talents {
  talents = input.required<CharacterTalent[]>();
  /** Needed to resolve maxima expressed as a characteristic bonus. */
  characteristics = input.required<CharacterCharacteristic[]>();
  availableTalents = input<AvailableTalent[] | null>(null);
  isLoadingAvailableTalents = input(false);
  isAddingTalent = input(false);
  errorMessage = input('');

  availableRequest = output<void>();
  /** The talent specialization id to add. */
  talentAdd = output<number>();
  /** The talent specialization id to remove. */
  talentRemove = output<number>();
  /** At least 1: a talent goes away only when removed. The max is shown, not enforced. */
  talentAdvancementUpdate = output<TalentAdvancementUpdate>();

  rows = computed(() =>
    this.talents().map((t) => ({
      id: t.id,
      name: talentName(t),
      advancement: t.advancement,
      max: this.maxLabel(t),
      maxDescription: talentMaxDescription(t.max),
      tests: t.tests,
      description: t.description,
      automatic: t.automatic,
    })),
  );

  /** e.g. "3", "∞", "speciale": a characteristic bonus is resolved to its current value. */
  private maxLabel({ max }: CharacterTalent): string {
    if (max.type !== 'characteristic_bonus') return talentMaxDescription(max);
    const characteristic = this.characteristics().find((c) => c.id === max.characteristic?.id);
    return characteristic ? String(bonus(characteristic)) : '?';
  }
}
