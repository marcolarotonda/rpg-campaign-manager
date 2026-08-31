import { UpdateCharacterField } from '../character.types';

export type CharacterStats = {
  armor: number;
  maxHealth: number;
  actualHealth: number;
  maxMana: number;
  actualMana: number;
};

export type CharacterResources = {
  gold: number;
  exp: number;
};

export type StatField = Exclude<keyof UpdateCharacterField, 'name'>;
