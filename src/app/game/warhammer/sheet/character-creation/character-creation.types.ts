import { NamedRef } from '@game/warhammer/sheet/sheet.types';

export type CreationAbility = {
  /** ability specialization id */
  id: number;
  abilityId: number;
  name: string;
  specialization: string | null;
  /** the player picks the specialization ("qualsiasi") */
  anySpecialization: boolean;
  basic: boolean;
  characteristic: NamedRef;
};

export type CreationTalent = {
  /** talent specialization id */
  id: number;
  talentId: number;
  name: string;
  specialization: string | null;
  /** the player picks the specialization ("qualsiasi") */
  anySpecialization: boolean;
  description: string;
};

/** Alternatives ("X o Y"): one of the options. */
export type CreationChoice<T> = {
  id: number;
  options: T[];
};

export type RaceOption = {
  id: number;
  name: string;
  characteristics: (NamedRef & { modifier: number })[];
  woundsUseStrength: boolean;
  fate: number;
  resilience: number;
  extraPoints: number;
  movement: number;
  abilities: CreationAbility[];
  talents: CreationTalent[];
  talentChoices: CreationChoice<CreationTalent>[];
  randomTalents: number;
};

export type ClassOption = {
  id: number;
  name: string;
  careers: NamedRef[];
};

export type CareerLevel = {
  level: number;
  name: string;
  status: { tier: string; standing: number };
  characteristics: NamedRef[];
  abilities: CreationAbility[];
  abilityChoices: CreationChoice<CreationAbility>[];
  talents: CreationTalent[];
  talentChoices: CreationChoice<CreationTalent>[];
};

export type CareerOption = {
  id: number;
  name: string;
  class: NamedRef;
  levels: CareerLevel[];
};

export type CreateCharacterBody = {
  name: string;
  raceId: number;
  careerId: number;
};

export type Step = 'race' | 'class' | 'career' | 'name';
