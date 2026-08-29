import { Component, computed, input, output } from '@angular/core';
import { AbilityType, CharacterAbility, ClassAbilities } from '../../sheet.types';
import { Ability } from './ability/ability';
import { AbilityAdd } from './ability-add/ability-add';

@Component({
  selector: 'app-abilities',
  imports: [Ability, AbilityAdd],
  templateUrl: './abilities.html',
  styleUrl: './abilities.css',
})
export class Abilities {
  abilitiesType = input.required<AbilityType>();
  abilities = input.required<CharacterAbility[]>();

  isLoadingAvailableAbilities = input(false);
  availableAbilities = input<ClassAbilities[] | null>(null);

  abilityAdd = output<number>();
  availableRequest = output<void>();

  canAddAbility = computed(() => this.abilitiesType() === 'Ruolo');

  onAbilityAdd(classAbilityId: number) {
    this.abilityAdd.emit(classAbilityId);
  }

  onToggleSelection() {
    this.availableRequest.emit();
  }
}
