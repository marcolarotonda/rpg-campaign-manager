import { Component, computed, input, output, signal } from '@angular/core';
import { gameConfig } from '@game/game.config';
import { OrnateBox } from '@game/shared/ornate-box/ornate-box';
import { CharacterDelete } from '@game/shared/character-delete/character-delete';
import {
  AbilityAdvancementUpdate,
  ArmourInput,
  ArmourUpdate,
  ArmourWornChange,
  CareerChange,
  WeaponWieldedChange,
  CatalogueArmour,
  AvailableAbility,
  AvailableMiracle,
  AvailableSpell,
  AvailableTalent,
  CatalogueWeapon,
  Character,
  CharacterAbility,
  CharacteristicUpdate,
  ItemUpdate,
  NewItemBody,
  QualityOption,
  TalentAdvancementUpdate,
  UpdateCharacterStatsBody,
  WeaponInput,
  WeaponUpdate,
} from '@game/warhammer/sheet/sheet.types';
import {
  CareerOption,
  ClassOption,
} from '@game/warhammer/sheet/character-creation/character-creation.types';
import { Abilities } from './abilities/abilities';
import { Career } from './career/career';
import { Armour } from './armour/armour';
import { Characteristics } from './characteristics/characteristics';
import { Header } from './header/header';
import { Items } from './items/items';
import { Experience } from './experience/experience';
import { Money } from './money/money';
import { Movement } from './movement/movement';
import { SecondaryStats } from './secondary-stats/secondary-stats';
import { FaithBox } from './faith/faith';
import { MagicBox } from './magic/magic';
import { Talents } from './talents/talents';
import { Weapons } from './weapons/weapons';

@Component({
  selector: 'app-character',
  imports: [
    OrnateBox,
    Header,
    Career,
    Characteristics,
    Experience,
    SecondaryStats,
    Movement,
    Money,
    Abilities,
    Talents,
    FaithBox,
    MagicBox,
    Weapons,
    Armour,
    Items,
    CharacterDelete,
  ],
  templateUrl: './character.html',
  styleUrl: './character.css',
})
export class CharacterComponent {
  readonly gameConfig = gameConfig;
  /** whether the Statistiche box is folded: its name only shows then */
  statsCollapsed = signal(false);
  character = input.required<Character>();
  careerClasses = input<ClassOption[] | null>(null);
  careerDetails = input<CareerOption | null>(null);
  isSavingCareer = input(false);
  careerErrorMessage = input('');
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
  availableMiracles = input<AvailableMiracle[] | null>(null);
  isLoadingAvailableMiracles = input(false);
  isAddingMiracle = input(false);
  faithErrorMessage = input('');
  availableSpells = input<AvailableSpell[] | null>(null);
  isLoadingAvailableSpells = input(false);
  isAddingSpell = input(false);
  magicErrorMessage = input('');
  isDeletingCharacter = input(false);
  isAddingItem = input(false);
  itemErrorMessage = input('');
  weaponCatalogue = input<CatalogueWeapon[] | null>(null);
  weaponQualities = input<QualityOption[] | null>(null);
  isLoadingWeaponCatalogue = input(false);
  isSavingWeapon = input(false);
  weaponErrorMessage = input('');
  armourCatalogue = input<CatalogueArmour[] | null>(null);
  armourQualities = input<QualityOption[] | null>(null);
  isLoadingArmourCatalogue = input(false);
  isSavingArmour = input(false);
  armourErrorMessage = input('');

  careerClassesRequest = output<void>();
  careerDetailsRequest = output<number>();
  careerChange = output<CareerChange>();
  careerRemove = output<number>();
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
  sinUpdate = output<number>();
  availableMiraclesRequest = output<void>();
  miracleAdd = output<number>();
  miracleRemove = output<number>();
  availableSpellsRequest = output<void>();
  spellAdd = output<number>();
  spellRemove = output<number>();
  characterDelete = output<void>();
  itemAdd = output<NewItemBody>();
  itemUpdate = output<ItemUpdate>();
  itemRemove = output<number>();
  weaponCatalogueRequest = output<void>();
  weaponAdd = output<number>();
  customWeaponAdd = output<WeaponInput>();
  weaponUpdate = output<WeaponUpdate>();
  weaponRemove = output<number>();
  weaponWieldedChange = output<WeaponWieldedChange>();
  armourCatalogueRequest = output<void>();
  armourAdd = output<number>();
  customArmourAdd = output<ArmourInput>();
  armourUpdate = output<ArmourUpdate>();
  armourRemove = output<number>();
  armourWornChange = output<ArmourWornChange>();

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
