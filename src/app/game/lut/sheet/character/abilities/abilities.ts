import { Component, input } from '@angular/core';
import { AbilityType, CharacterAbility } from '../../sheet.types';

@Component({
  selector: 'app-abilities',
  imports: [],
  templateUrl: './abilities.html',
  styleUrl: './abilities.css',
})
export class Abilities {
  abilitiesType = input.required<AbilityType>();
  abilities = input.required<CharacterAbility[]>();
}
