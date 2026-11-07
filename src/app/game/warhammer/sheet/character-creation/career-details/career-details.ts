import { Component, computed, input } from '@angular/core';
import { CareerOption } from '@game/warhammer/sheet/character-creation/character-creation.types';
import { displayNames } from '@game/warhammer/sheet/character-creation/display-name';
import { OrnateBox } from '@game/warhammer/sheet/ornate-box/ornate-box';

/** The career path and the details of its first level, the one the character starts at. */
@Component({
  selector: 'app-career-details',
  imports: [OrnateBox],
  templateUrl: './career-details.html',
  styleUrl: './career-details.css',
})
export class CareerDetails {
  career = input.required<CareerOption>();

  path = computed(() =>
    this.career()
      .levels.map((level) => level.name)
      .join(' → '),
  );

  firstLevel = computed(() => {
    const level = this.career().levels.find((l) => l.level === 1);
    if (!level) return null;
    return {
      name: level.name,
      status: `${level.status.tier} ${level.status.standing}`,
      characteristics: level.characteristics.map((c) => c.name).join(', '),
      abilities: displayNames(level.abilities, level.abilityChoices).join(', '),
      talents: displayNames(level.talents, level.talentChoices).join(', '),
    };
  });
}
