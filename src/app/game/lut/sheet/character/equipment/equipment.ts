import { Component, input } from '@angular/core';
import { Item } from '../../sheet.types';

@Component({
  selector: 'app-equipment',
  imports: [],
  templateUrl: './equipment.html',
  styleUrl: './equipment.css',
})
export class Equipment {
  equipment = input.required<Item[]>();
}
