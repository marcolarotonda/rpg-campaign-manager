import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { MovementIcon } from '@game/shared/icons/movement-icon/movement-icon';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { Character, UpdateCharacterStatsBody } from '@game/warhammer/sheet/sheet.types';

@Component({
  selector: 'app-movement',
  imports: [OrnateBox, EditableNumber, MovementIcon],
  templateUrl: './movement.html',
  styleUrl: './movement.css',
})
export class Movement {
  character = input.required<Character>();

  statsUpdate = output<UpdateCharacterStatsBody>();

  /** Camminare and Correre follow from Movimento: only the latter is editable. */
  movement = computed(() => {
    const movement = this.character().movement;
    return [
      { label: 'Camminare', value: movement * 2 },
      { label: 'Correre', value: movement * 4 },
    ];
  });
}
