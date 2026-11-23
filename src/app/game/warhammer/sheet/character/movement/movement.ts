import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { MovementIcon } from '@game/shared/icons/movement-icon/movement-icon';
import { Character, UpdateCharacterStatsBody } from '@game/warhammer/sheet/sheet.types';
import { Tooltip } from '@game/shared/tooltip';

const FLEET_FOOTED = 'Piè Veloce';

@Component({
  selector: 'app-movement',
  imports: [Tooltip, EditableNumber, MovementIcon],
  templateUrl: './movement.html',
  // a section of the Statistiche box: no box of its own
  host: { class: 'block' },
  styleUrl: './movement.css',
})
export class Movement {
  character = input.required<Character>();

  statsUpdate = output<UpdateCharacterStatsBody>();

  /** Piè Veloce: +1 Movimento (taken at most once, summed anyway). */
  fleetFooted = computed(() =>
    this.character()
      .talents.filter((t) => t.name === FLEET_FOOTED)
      .reduce((sum, t) => sum + t.advancement, 0),
  );

  /** The stored Movimento is the base; the talent adds to it. */
  total = computed(() => this.character().movement + this.fleetFooted());

  /** Camminare and Correre follow from Movimento: only the base is editable. */
  movement = computed(() => {
    const movement = this.total();
    return [
      { label: 'Camminare', value: movement * 2, title: 'Movimento × 2' },
      { label: 'Correre', value: movement * 4, title: 'Movimento × 4' },
    ];
  });
}
