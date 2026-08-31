import { CharacteristicValue } from '@game/lut/sheet/character/characteristics/characteristics.types';
import { ClassAbilities } from '@game/lut/sheet/character/abilities/abilities.types';
import { Item } from '@game/lut/sheet/character/equipment/equipment.types';

export type Race = {
  id: number;
  name: string;
  health: number;
  mana: number;
  abilities: RaceAbility[];
};

export type RaceAbility = {
  id: number;
  name: string;
  raceId: number;
  description: string;
};

export type Class = {
  id: number;
  name: string;
  healthModifier: number;
  manaModifier: number;
};

export type Character = {
  id: number;
  name: string;
  armor: number;
  maxHealth: number;
  actualHealth: number;
  maxMana: number;
  actualMana: number;
  gold: number;
  exp: number;
  race: Race;
  class: Class;
  characteristicValues: CharacteristicValue[];
  classAbilities: ClassAbilities[];
  items: Item[];
};

export type UpdateCharacterField = Partial<{
  name: string;
  armor: number;
  actualHealth: number;
  maxHealth: number;
  actualMana: number;
  maxMana: number;
  exp: number;
  gold: number;
}>;
