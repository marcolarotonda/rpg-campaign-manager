import { Component, computed, input, output } from '@angular/core';
import { AbilityType, CharacterAbility, ClassAbilities } from './abilities.types';
import { Ability } from './ability/ability';
import { AbilityAdd } from './ability-add/ability-add';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';

@Component({
  selector: 'app-abilities',
  imports: [Ability, AbilityAdd, OrnateBox],
  templateUrl: './abilities.html',
  styleUrl: './abilities.css',
})
export class Abilities {
  abilitiesType = input.required<AbilityType>();
  abilities = input.required<CharacterAbility[]>();

  isLoadingAvailableAbilities = input(false);
  availableAbilities = input<ClassAbilities[] | null>(null);

  abilityAdd = output<number>();
  abilityDelete = output<number>();
  availableRequest = output<void>();

  canEditAbility = computed(() => this.abilitiesType() === 'Ruolo');

  onAbilityAdd(classAbilityId: number) {
    this.abilityAdd.emit(classAbilityId);
  }

  onAbilityDelete(classAbilityId: number) {
    this.abilityDelete.emit(classAbilityId);
  }

  onToggleSelection() {
    this.availableRequest.emit();
  }
}
