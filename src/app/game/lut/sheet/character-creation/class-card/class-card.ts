import { Component, input, output } from '@angular/core';
import { ClassOption } from '@game/lut/sheet/sheet.types';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';

@Component({
  selector: 'app-class-card',
  imports: [OrnateBox],
  templateUrl: './class-card.html',
  styleUrl: './class-card.css',
})
export class ClassCard {
  classOption = input.required<ClassOption>();
  selected = input(false);

  cardSelect = output<number>();
}
