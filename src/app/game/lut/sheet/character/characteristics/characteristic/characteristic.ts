import { Component, input } from '@angular/core';
import { CharacteristicValue } from '@game/lut/sheet/sheet.types';

@Component({
  selector: 'li[app-characteristic]',
  imports: [],
  templateUrl: './characteristic.html',
  styleUrl: './characteristic.css',
})
export class Characteristic {
  characteristicValue = input.required<CharacteristicValue>();

  diceCount(cv: CharacteristicValue) {
    return cv.dices;
  }

  formatModifier(modifier: number) {
    return modifier > 0 ? `+${modifier}` : `${modifier}`;
  }
}
