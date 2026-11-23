import { booleanAttribute, Component, computed, input, output } from '@angular/core';
import { ConfirmDelete } from '@game/shared/confirm-delete/confirm-delete';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { Tooltip } from '@game/shared/tooltip';
import {
  AbilityAdvancementUpdate,
  AvailableAbility,
  CharacterAbility,
} from '@game/warhammer/sheet/sheet.types';
import { AbilityAdd } from './ability-add/ability-add';
import { entryName } from '../character.utils';

@Component({
  selector: 'app-abilities',
  imports: [OrnateBox, AbilityAdd, ConfirmDelete, EditableNumber, Tooltip],
  templateUrl: './abilities.html',
  styleUrl: './abilities.css',
})
export class Abilities {
  heading = input.required<string>();
  abilities = input.required<CharacterAbility[]>();

  /**
   * Lets the user add abilities (panel fed by the inputs below) and remove them (a trash
   * button per row): only for the box of advanced abilities and specializations.
   */
  canEdit = input(false, { transform: booleanAttribute });
  availableAbilities = input<AvailableAbility[] | null>(null);
  isLoadingAvailableAbilities = input(false);
  isAddingAbility = input(false);

  availableRequest = output<void>();
  abilityAdd = output<number>();
  /** The ability specialization id to remove. */
  abilityRemove = output<number>();
  /** Advances are editable in every box, basic abilities included. */
  abilityAdvancementUpdate = output<AbilityAdvancementUpdate>();

  rows = computed(() =>
    this.abilities().map((a) => ({
      id: a.id,
      name: entryName(a),
      characteristic: a.characteristic.name,
      /** The generic row of a group ("Arte"): no advances of its own, shown as a dash. */
      groupGeneric: a.group && a.specialization === null,
      advancement: a.advancement,
      value: a.value,
    })),
  );

  /**
   * The rows split in two columns, filled top to bottom (first half on the left): the list
   * reads in order going down the left column and then the right one. On narrow screens the
   * two columns stack back into a single list.
   */
  columns = computed(() => {
    const rows = this.rows();
    const half = Math.ceil(rows.length / 2);
    return [rows.slice(0, half), rows.slice(half)].filter((column) => column.length > 0);
  });
}
