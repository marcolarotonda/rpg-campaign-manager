import { Component, input, output } from '@angular/core';
import { RaceOption } from '@game/lut/sheet/sheet.types';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';
import { HealthIcon } from '@game/lut/sheet/icons/health-icon/health-icon';
import { ManaIcon } from '@game/lut/sheet/icons/mana-icon/mana-icon';
import { AbilityText } from '@game/lut/sheet/ability-text/ability-text';

@Component({
  selector: 'app-race-card',
  imports: [OrnateBox, HealthIcon, ManaIcon, AbilityText],
  templateUrl: './race-card.html',
  styleUrl: './race-card.css',
})
export class RaceCard {
  race = input.required<RaceOption>();
  selected = input(false);

  cardSelect = output<number>();
}
