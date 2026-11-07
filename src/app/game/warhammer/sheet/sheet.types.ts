export type NamedRef = {
  id: number;
  name: string;
};

export type Message = {
  message: string;
};

export type CharacterAbility = {
  /** ability specialization id */
  id: number;
  abilityId: number;
  name: string;
  specialization: string | null;
  basic: boolean;
  characteristic: NamedRef;
  advancement: number;
  value: number;
};

export type CharacterTalent = {
  /** talent specialization id */
  id: number;
  talentId: number;
  name: string;
  specialization: string | null;
  description: string;
  tests: string | null;
  advancement: number;
  max: { type: string; value: number | null; characteristic: NamedRef | null };
};

export type Character = {
  id: number;
  name: string;
  race: NamedRef;
  career: { id: number; name: string; class: NamedRef; level: number; levelName: string };
  tier: NamedRef;
  standing: number;
  characteristics: (NamedRef & { value: number; advancement: number })[];
  abilities: CharacterAbility[];
  talents: CharacterTalent[];
  movement: number;
  healthCurrent: number;
  healthMax: number;
  fateCurrent: number;
  fateMax: number;
  fortune: number;
  resilienceCurrent: number;
  resilienceMax: number;
  resolve: number;
  extraPoints: number;
  expActual: number;
  expSpent: number;
  expTotal: number;
  moneyGold: number;
  moneySilver: number;
  moneyCopper: number;
};
