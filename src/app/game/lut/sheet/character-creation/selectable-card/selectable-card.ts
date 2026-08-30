import { Component, input, output } from '@angular/core';
import { OrnateBox } from '@game/lut/sheet/ornate-box/ornate-box';
import { HealthIcon } from '@game/lut/sheet/icons/health-icon/health-icon';
import { ManaIcon } from '@game/lut/sheet/icons/mana-icon/mana-icon';
import { AbilityText } from '@game/lut/sheet/ability-text/ability-text';

export type SelectableCardAbility = {
  id: number;
  name: string;
  description: string;
};

@Component({
  selector: 'app-selectable-card',
  imports: [OrnateBox, HealthIcon, ManaIcon, AbilityText],
  templateUrl: './selectable-card.html',
  styleUrl: './selectable-card.css',
})
export class SelectableCard {
  id = input.required<number>();
  title = input.required<string>();
  selected = input(false);

  /** Already-formatted, e.g. race shows a raw value while class shows a signed modifier. */
  healthText = input.required<string | number>();
  manaText = input.required<string | number>();

  /** Already-formatted badge labels (characteristic modifiers for races, double dice for classes). */
  badges = input<string[]>([]);
  abilities = input.required<SelectableCardAbility[]>();

  cardSelect = output<number>();
}
