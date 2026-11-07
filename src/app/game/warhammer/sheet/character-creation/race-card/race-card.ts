import { Component, computed, input, output } from '@angular/core';
import { RaceOption } from '@game/warhammer/sheet/character-creation/character-creation.types';
import { displayName, displayNames } from '@game/warhammer/sheet/character-creation/display-name';
import { OrnateBox } from '@game/warhammer/sheet/ornate-box/ornate-box';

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

  stats = computed(() => {
    const race = this.race();
    return [
      { label: 'Fato', value: race.fate },
      { label: 'Resilienza', value: race.resilience },
      { label: 'Punti Extra', value: race.extraPoints },
      { label: 'Movimento', value: race.movement },
    ];
  });

  abilities = computed(() => this.race().abilities.map(displayName).join(', '));

  talents = computed(() => {
    const race = this.race();
    const talents = displayNames(race.talents, race.talentChoices);
    if (race.randomTalents > 0) {
      talents.push(`${race.randomTalents} casuali`);
    }
    return talents.join(', ');
  });
}
