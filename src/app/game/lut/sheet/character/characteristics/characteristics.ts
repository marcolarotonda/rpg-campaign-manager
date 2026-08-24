import { Component, input, output } from '@angular/core';
import { CharacteristicValue, UpdateCharacteristicValueBody } from '../../sheet.types';
import { Characteristic } from './characteristic/characteristic';

@Component({
  selector: 'app-characteristics',
  imports: [Characteristic],
  templateUrl: './characteristics.html',
  styleUrl: './characteristics.css',
})
export class Characteristics {
  characteristics = input.required<CharacteristicValue[]>();
  characteristicValueUpdate = output<UpdateCharacteristicValueBody>();
  onCharacteristicValueUpdate(event: UpdateCharacteristicValueBody) {
    this.characteristicValueUpdate.emit(event);
  }
}
