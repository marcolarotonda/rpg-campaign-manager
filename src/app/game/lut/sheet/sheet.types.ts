export type CharacterHeader = {
  name: string;
  raceName: string;
  className: string;
};

export type CharacterStats = {
  armor: number;
  maxHealth: number;
  actualHealth: number;
  maxMana: number;
  actualMana: number;
};

export type AbilityType = 'Razza' | 'Ruolo';

type BaseAbility = {
  id: number;
  name: string;
  description: string;
};

type CharacterRaceAbility = BaseAbility;
type CharacterClassAbility = BaseAbility & { tag: string | null };
export type CharacterAbility = CharacterRaceAbility | CharacterClassAbility;

export type CharacterResources = {
  gold: number;
  exp: number;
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

export type CharacteristicValue = {
  id: number;
  characterId: number;
  characteristicId: number;
  modifier: number;
  dices: number;
  merit: boolean;
  characteristic: Characteristic;
};

export type Characteristic = {
  id: number;
  name: string;
  order: number;
};

export type ClassAbilities = {
  id: number;
  name: string;
  description: string;
  tag: string | null;
};

export type AddClassAbilityBody = {
  classAbilityId: number;
};

export type DeleteClassAbilityBody = {
  classAbilityId: number;
};

export type Item = {
  id: number;
  name: string;
  characterId: number;
  description: string | null;
  quantity: number;
  value: number | null;
};

export type NewItem = {
  name: string;
  description: string | null;
  quantity: number;
  value: number | null;
};

export type CreateItemBody = {
  name: string;
  characterId: number;
  description?: string;
  quantity?: number;
  value?: number;
};

export type InsertedItem = {
  itemId: number;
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

export type UpdateItemBody = Partial<{
  name: string;
  description: string;
  quantity: number;
  value: number;
}>;

export type UpdateCharacteristicValueBody = {
  characteristicId: number;
} & Partial<{
  modifier: number;
  dices: number;
  merit: boolean;
}>;

export type Message = {
  message: string;
};

export type RaceAbilityOption = {
  id: number;
  name: string;
  description: string;
};

export type RaceModifier = {
  modifier: number;
  characteristic: { id: number; name: string };
};

export type RaceOption = {
  id: number;
  name: string;
  health: number;
  mana: number;
  abilities: RaceAbilityOption[];
  modifiers: RaceModifier[];
};

export type ClassAbilityOption = {
  id: number;
  name: string;
  tag: string | null;
  description: string;
};

export type ClassOption = {
  id: number;
  name: string;
  healthModifier: number;
  manaModifier: number;
  doubleDices: Characteristic[];
  abilities: ClassAbilityOption[];
};

export type CreateCharacterBody = {
  name: string;
  raceId: number;
  classId: number;
};
