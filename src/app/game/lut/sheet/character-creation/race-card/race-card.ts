import { Component, computed, input, output } from '@angular/core';
import { RaceOption } from '@game/lut/sheet/character-creation/character-creation.types';
import { SelectableCard } from '@game/lut/sheet/character-creation/selectable-card/selectable-card';

@Component({
  selector: 'app-race-card',
  imports: [SelectableCard],
  templateUrl: './race-card.html',
  styleUrl: './race-card.css',
})
export class RaceCard {
  race = input.required<RaceOption>();
  selected = input(false);

  cardSelect = output<number>();

  badges = computed(() =>
    this.race().modifiers.map(
      (mod) => `${mod.characteristic.name} ${mod.modifier >= 0 ? '+' : ''}${mod.modifier}`,
    ),
  );
}
