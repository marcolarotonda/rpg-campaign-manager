import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/lut/sheet/editable-number/editable-number';
import { CharacteristicValue, UpdateCharacteristicValueBody } from '@game/lut/sheet/sheet.types';

type NumericCharacteristicValueField = keyof Pick<CharacteristicValue, 'dices' | 'modifier'>;

@Component({
  selector: 'li[app-characteristic]',
  imports: [EditableNumber],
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
