import { Component, computed, input } from '@angular/core';
import { CareerOption } from '@game/warhammer/sheet/character-creation/character-creation.types';
import { displayNames } from '@game/warhammer/sheet/character-creation/display-name';

/** What a level of a career gives: status, characteristics, abilities and talents. */
@Component({
  selector: 'app-career-level',
  templateUrl: './career-level.html',
})
export class CareerLevelDetails {
  career = input.required<CareerOption>();
  level = input(1);
  /** e.g. "Livello iniziale" */
  label = input('Livello');

  details = computed(() => {
    const level = this.career().levels.find((l) => l.level === this.level());
    if (!level) return null;
    return {
      name: level.name,
      status: `${level.status.tier} ${level.status.standing}`,
      characteristics: level.characteristics.map((c) => c.name).join(', ') || '–',
      abilities: displayNames(level.abilities, level.abilityChoices).join(', ') || '–',
      talents: displayNames(level.talents, level.talentChoices).join(', ') || '–',
    };
  });
}
