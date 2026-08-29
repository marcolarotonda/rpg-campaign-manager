import { Component, input, output } from '@angular/core';
import { ClassOption } from '@game/lut/sheet/sheet.types';

@Component({
  selector: 'app-class-card',
  imports: [],
  templateUrl: './class-card.html',
  styleUrl: './class-card.css',
})
export class ClassCard {
  classOption = input.required<ClassOption>();
  selected = input(false);

  cardSelect = output<number>();
}
