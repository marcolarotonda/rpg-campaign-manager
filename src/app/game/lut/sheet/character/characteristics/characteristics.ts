import { Component, input } from '@angular/core';
import { CharacteristicValue } from '../../sheet.types';
import { Characteristic } from './characteristic/characteristic';

@Component({
  selector: 'app-characteristics',
  imports: [Characteristic],
  templateUrl: './characteristics.html',
  styleUrl: './characteristics.css',
})
export class Characteristics {
  characteristics = input.required<CharacteristicValue[]>();

}
