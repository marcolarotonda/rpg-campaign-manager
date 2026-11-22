import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { MovementIcon } from '@game/shared/icons/movement-icon/movement-icon';
import { Character, UpdateCharacterStatsBody } from '@game/warhammer/sheet/sheet.types';
import { Tooltip } from '@game/shared/tooltip';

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

  /** Camminare and Correre follow from Movimento: only the latter is editable. */
  movement = computed(() => {
    const movement = this.character().movement;
    return [
      { label: 'Camminare', value: movement * 2, title: 'Movimento × 2' },
      { label: 'Correre', value: movement * 4, title: 'Movimento × 4' },
    ];
  });
}
