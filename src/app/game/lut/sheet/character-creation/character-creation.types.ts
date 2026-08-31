import { Characteristic } from '@game/lut/sheet/character/characteristics/characteristics.types';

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

export type Step = 'race' | 'class' | 'name';
