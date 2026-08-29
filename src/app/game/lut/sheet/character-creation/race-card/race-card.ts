import { Component, input, output } from '@angular/core';
import { RaceOption } from '@game/lut/sheet/sheet.types';

@Component({
  selector: 'app-race-card',
  imports: [],
  templateUrl: './race-card.html',
  styleUrl: './race-card.css',
})
export class RaceCard {
  race = input.required<RaceOption>();
  selected = input(false);

  cardSelect = output<number>();
}
