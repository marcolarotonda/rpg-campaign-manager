import { Component, input } from '@angular/core';
import { AbilityType, CharacterAbility } from '../../sheet.types';
import { Ability } from './ability/ability';

@Component({
  selector: 'app-abilities',
  imports: [Ability],
  templateUrl: './abilities.html',
  styleUrl: './abilities.css',
})
export class Abilities {
  abilitiesType = input.required<AbilityType>();
  abilities = input.required<CharacterAbility[]>();
}
