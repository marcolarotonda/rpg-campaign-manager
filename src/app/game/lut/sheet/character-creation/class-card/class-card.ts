import { Component, input, output } from '@angular/core';
import { ClassOption } from '@game/lut/sheet/sheet.types';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';
import { HealthIcon } from '@game/lut/sheet/icons/health-icon/health-icon';
import { ManaIcon } from '@game/lut/sheet/icons/mana-icon/mana-icon';
import { AbilityText } from '@game/lut/sheet/ability-text/ability-text';

@Component({
  selector: 'app-class-card',
  imports: [OrnateBox, HealthIcon, ManaIcon, AbilityText],
  templateUrl: './class-card.html',
  styleUrl: './class-card.css',
})
export class ClassCard {
  classOption = input.required<ClassOption>();
  selected = input(false);

  cardSelect = output<number>();
}
