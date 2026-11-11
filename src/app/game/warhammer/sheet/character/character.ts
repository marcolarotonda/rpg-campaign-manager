import { Component, computed, input, output } from '@angular/core';
import { gameConfig } from '@game/game.config';
import { CharacterDelete } from '@game/shared/character-delete/character-delete';
import {
  AbilityAdvancementUpdate,
  AvailableAbility,
  AvailableTalent,
  Character,
  CharacterAbility,
  CharacteristicUpdate,
  ItemUpdate,
  NewItemBody,
  TalentAdvancementUpdate,
  UpdateCharacterStatsBody,
} from '@game/warhammer/sheet/sheet.types';
import { Abilities } from './abilities/abilities';
import { Characteristics } from './characteristics/characteristics';
import { Header } from './header/header';
import { Items } from './items/items';
import { Experience } from './experience/experience';
import { Money } from './money/money';
import { Movement } from './movement/movement';
import { SecondaryStats } from './secondary-stats/secondary-stats';
import { Talents } from './talents/talents';

@Component({
  selector: 'app-character',
  imports: [
    Header,
    Characteristics,
    Experience,
    SecondaryStats,
    Movement,
    Money,
    Abilities,
    Talents,
    Items,
    CharacterDelete,
  ],
  templateUrl: './character.html',
  styleUrl: './character.css',
})
export class CharacterComponent {
  readonly gameConfig = gameConfig;
  character = input.required<Character>();
  availableAbilities = input<AvailableAbility[] | null>(null);
  isLoadingAvailableAbilities = input(false);
  isAddingAbility = input(false);
  abilityErrorMessage = input('');
  characteristicErrorMessage = input('');
  statsErrorMessage = input('');
  availableTalents = input<AvailableTalent[] | null>(null);
  isLoadingAvailableTalents = input(false);
  isAddingTalent = input(false);
  talentErrorMessage = input('');
  isDeletingCharacter = input(false);
  isAddingItem = input(false);
  itemErrorMessage = input('');

  availableAbilitiesRequest = output<void>();
  abilityAdd = output<number>();
  abilityRemove = output<number>();
  abilityAdvancementUpdate = output<AbilityAdvancementUpdate>();
  characteristicUpdate = output<CharacteristicUpdate>();
  statsUpdate = output<UpdateCharacterStatsBody>();
  availableTalentsRequest = output<void>();
  talentAdd = output<number>();
  talentRemove = output<number>();
  talentAdvancementUpdate = output<TalentAdvancementUpdate>();
  characterDelete = output<void>();
  itemAdd = output<NewItemBody>();
  itemUpdate = output<ItemUpdate>();
  itemRemove = output<number>();

  /**
   * Split as on the official sheet: basic abilities in their generic form on one side; advanced
   * abilities and every specialization (basic grouped ones included, e.g. "Mischia (Scherma)")
   * on the other.
   */
  private abilityGroups = computed(() => {
    const isBasic = (a: CharacterAbility) => a.basic && a.specialization === null;
    const abilities = this.character().abilities;
    return {
      basic: abilities.filter(isBasic),
      advanced: abilities.filter((a) => !isBasic(a)),
    };
  });
  basicAbilities = computed(() => this.abilityGroups().basic);
  advancedAbilities = computed(() => this.abilityGroups().advanced);
}
