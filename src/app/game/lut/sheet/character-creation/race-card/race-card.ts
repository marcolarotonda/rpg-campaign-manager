import { Component, input, output } from '@angular/core';
import { RaceOption } from '@game/lut/sheet/sheet.types';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';

@Component({
  selector: 'app-race-card',
  imports: [OrnateBox],
  templateUrl: './race-card.html',
  styleUrl: './race-card.css',
})
export class RaceCard {
  race = input.required<RaceOption>();
  selected = input(false);

  cardSelect = output<number>();
}
