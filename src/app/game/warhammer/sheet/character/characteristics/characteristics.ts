import { Component, computed, input, output } from '@angular/core';
import { EditableNumber } from '@game/shared/editable-number/editable-number';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { CharacterCharacteristic, CharacteristicUpdate } from '@game/warhammer/sheet/sheet.types';
import { bonus, currentValue } from '../character.utils';

@Component({
  selector: 'app-characteristics',
  imports: [OrnateBox, EditableNumber],
  templateUrl: './characteristics.html',
  styleUrl: './characteristics.css',
})
export class Characteristics {
  characteristics = input.required<CharacterCharacteristic[]>();
  errorMessage = input('');

  characteristicUpdate = output<CharacteristicUpdate>();

  rows = computed(() =>
    this.characteristics().map((c) => ({
      id: c.id,
      name: c.name,
      initial: c.value,
      advancement: c.advancement,
      current: currentValue(c),
      bonus: bonus(c),
    })),
  );

  onValueUpdate(characteristicId: number, value: number) {
    this.characteristicUpdate.emit({ characteristicId, value });
  }

  onAdvancementUpdate(characteristicId: number, advancement: number) {
    this.characteristicUpdate.emit({ characteristicId, advancement });
  }
}
