import { Component, input } from '@angular/core';
import { CharacteristicValues } from '../../sheet.types';

@Component({
  selector: 'app-characteristics',
  imports: [],
  templateUrl: './characteristics.html',
  styleUrl: './characteristics.css',
})
export class Characteristics {
  characteristics = input.required<CharacteristicValues[]>();
}
