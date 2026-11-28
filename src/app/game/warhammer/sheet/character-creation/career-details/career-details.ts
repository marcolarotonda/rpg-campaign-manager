import { Component, computed, input } from '@angular/core';
import { CareerOption } from '@game/warhammer/sheet/character-creation/character-creation.types';
import { CareerLevelDetails } from '@game/warhammer/sheet/character-creation/career-level/career-level';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';

/** The career path and the details of its first level, the one the character starts at. */
@Component({
  selector: 'app-career-details',
  imports: [OrnateBox, CareerLevelDetails],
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
}
