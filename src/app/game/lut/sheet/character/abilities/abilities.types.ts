export type AbilityType = 'Razza' | 'Ruolo';

type BaseAbility = {
  id: number;
  name: string;
  description: string;
};

type CharacterRaceAbility = BaseAbility;
type CharacterClassAbility = BaseAbility & { tag: string | null };
export type CharacterAbility = CharacterRaceAbility | CharacterClassAbility;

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
