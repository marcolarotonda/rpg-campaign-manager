import { Component, computed, input, output } from '@angular/core';
import { Character, UpdateCharacterField } from './character.types';
import { CharacterAbility, ClassAbilities } from './abilities/abilities.types';
import { NewItem, UpdateItemBody } from './equipment/equipment.types';
import { UpdateCharacteristicValueBody } from './characteristics/characteristics.types';
import { Header } from './header/header';
import { Characteristics } from './characteristics/characteristics';
import { Stats } from './stats/stats';
import { Abilities } from './abilities/abilities';
import { Equipment } from './equipment/equipment';
import { CharacterDelete } from '@game/shared/character-delete/character-delete';
import { gameConfig } from '@game/game.config';

@Component({
  selector: 'app-character',
  imports: [Header, Characteristics, Stats, Abilities, Equipment, CharacterDelete],
  templateUrl: './character.html',
  styleUrl: './character.css',
})
export class CharacterComponent {
  readonly gameConfig = gameConfig;
  character = input.required<Character>();
  availableClassAbilities = input<ClassAbilities[] | null>(null);
  isLoadingClassAbilities = input(false);
  isDeletingCharacter = input(false);

  characterHeader = computed(() => ({
    name: this.character().name,
    raceName: this.character().race.name,
    className: this.character().class.name,
  }));

  sortedCharacteristics = computed(() =>
    [...(this.character()?.characteristicValues ?? [])].sort(
      (a, b) => a.characteristic.order - b.characteristic.order,
    ),
  );

  characterStats = computed(() => ({
    armor: this.character().armor,
    maxHealth: this.character().maxHealth,
    actualHealth: this.character().actualHealth,
    maxMana: this.character().maxMana,
    actualMana: this.character().actualMana,
  }));

  raceAbilities = computed(() =>
    this.character().race.abilities.map((ability) => mapAbility(ability)),
  );

  classAbilities = computed(() =>
    this.character().classAbilities.map((ability) => mapAbility(ability)),
  );

  resources = computed(() => ({
    gold: this.character().gold,
    exp: this.character().exp,
  }));

  equipment = computed(() => this.character().items);

  fieldUpdate = output<UpdateCharacterField>();
  itemAdd = output<NewItem>();
  itemUpdate = output<{ id: number; changes: UpdateItemBody }>();
  itemDelete = output<number>();

  onNameChange(name: string) {
    this.fieldUpdate.emit({ name });
  }

  onStatUpdate(update: UpdateCharacterField) {
    this.fieldUpdate.emit(update);
  }

  onItemAdd(item: NewItem) {
    this.itemAdd.emit(item);
  }

  onItemUpdate(update: { id: number; changes: UpdateItemBody }) {
    this.itemUpdate.emit(update);
  }

  onItemDelete(id: number) {
    this.itemDelete.emit(id);
  }

  characteristicValueUpdate = output<UpdateCharacteristicValueBody>();
  onCharacteristicValueUpdate(event: UpdateCharacteristicValueBody) {
    this.characteristicValueUpdate.emit(event);
  }

  classAbilitiesRequest = output<void>();
  classAbilityAdd = output<number>();
  classAbilityDelete = output<number>();

  onClassAbilitiesRequest() {
    this.classAbilitiesRequest.emit();
  }

  onClassAbilityAdd(classAbilityId: number) {
    this.classAbilityAdd.emit(classAbilityId);
  }

  onClassAbilityDelete(classAbilityId: number) {
    this.classAbilityDelete.emit(classAbilityId);
  }

  characterDelete = output<void>();
  onCharacterDelete() {
    this.characterDelete.emit();
  }
}

function mapAbility(ability: CharacterAbility) {
  if ('tag' in ability) {
    return {
      id: ability.id,
      name: ability.name,
      description: ability.description,
      tag: ability.tag,
    };
  }
  return {
    id: ability.id,
    name: ability.name,
    description: ability.description,
  };
}
