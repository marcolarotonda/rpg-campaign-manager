import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import {
  CharacteristicValue,
  UpdateCharacteristicValueBody,
} from '@game/lut/sheet/character/characteristics/characteristics.types';
import { NumericCharacteristicValueField } from './characteristic.types';
import { Tooltip } from '@game/shared/tooltip';

@Component({
  selector: 'li[app-characteristic]',
  imports: [EditableNumber, Tooltip],
  templateUrl: './characteristic.html',
  styleUrl: './characteristic.css',
})
export class Characteristic {
  characteristicValue = input.required<CharacteristicValue>();

  characteristicValueUpdate = output<UpdateCharacteristicValueBody>();

  modifierText = computed(() => {
    const modifier = this.characteristicValue().modifier;
    return modifier > 0 ? `+${modifier}` : `${modifier}`;
  });

  onFieldUpdate(field: NumericCharacteristicValueField, value: number) {
    this.characteristicValueUpdate.emit({
      characteristicId: this.characteristicValue().characteristicId,
      [field]: value,
    });
  }

  toggleMerit() {
    this.characteristicValueUpdate.emit({
      characteristicId: this.characteristicValue().characteristicId,
      merit: !this.characteristicValue().merit,
    });
  }
}
