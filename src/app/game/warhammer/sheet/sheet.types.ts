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
  /** A group (e.g. "Arte"): its advances go to a specialization, never to the generic row. */
  group: boolean;
  characteristic: NamedRef;
  advancement: number;
  value: number;
};

/** An ability specialization the character can add to its sheet. */
export type AvailableAbility = {
  /** ability specialization id */
  id: number;
  abilityId: number;
  name: string;
  specialization: string | null;
  basic: boolean;
  group: boolean;
  characteristic: NamedRef;
};

export type TalentMaxType = 'fixed' | 'characteristic_bonus' | 'unlimited' | 'special';

/** How many times a talent can be taken: shown only, never enforced. */
export type TalentMax = {
  type: TalentMaxType;
  value: number | null;
  /** set for 'characteristic_bonus': the max is this characteristic's bonus */
  characteristic: NamedRef | null;
};

export type CharacterTalent = {
  /** talent specialization id */
  id: number;
  talentId: number;
  name: string;
  specialization: string | null;
  /** A group (e.g. "Etichetta (Gruppo)"): always taken with a specialization. */
  group: boolean;
  description: string;
  tests: string | null;
  /** How many times it is taken, at least 1. */
  advancement: number;
  max: TalentMax;
};

/** A talent specialization the character can add to its sheet. */
export type AvailableTalent = {
  /** talent specialization id */
  id: number;
  talentId: number;
  name: string;
  specialization: string | null;
  group: boolean;
  tests: string | null;
  max: TalentMax;
};

export type TalentAdvancementUpdate = { specializationId: number; advancement: number };

export type CharacterCharacteristic = NamedRef & {
  /** initial value (race + rolls) */
  value: number;
  advancement: number;
};

export type AbilityAdvancementUpdate = { specializationId: number; advancement: number };

/** At least one of the two fields. */
export type UpdateCharacteristicBody = {
  value?: number;
  advancement?: number;
};

export type CharacteristicUpdate = UpdateCharacteristicBody & { characteristicId: number };

/** A price in Corone, Scellini and Penny; a null part is not set. */
export type ItemPrice = {
  priceGold: number | null;
  priceSilver: number | null;
  priceCopper: number | null;
};

/** A generic item the character carries (weapons and armour are not items). */
export type CharacterItem = { id: number; name: string; quantity: number } & ItemPrice;

export type NewItemBody = { name: string; quantity: number } & ItemPrice;

/** A null price part clears it. */
export type ItemChanges = Partial<NewItemBody>;

export type ItemUpdate = { id: number; changes: ItemChanges };

export type Character = {
  id: number;
  name: string;
  race: NamedRef;
  career: { id: number; name: string; class: NamedRef; level: number; levelName: string };
  tier: NamedRef;
  standing: number;
  characteristics: CharacterCharacteristic[];
  abilities: CharacterAbility[];
  talents: CharacterTalent[];
  movement: number;
  healthCurrent: number;
  healthMax: number;
  fateCurrent: number;
  fateMax: number;
  fortuneCurrent: number;
  fortuneMax: number;
  resilienceCurrent: number;
  resilienceMax: number;
  resolveCurrent: number;
  resolveMax: number;
  extraPoints: number;
  /** not spent yet; the total is expActual + expSpent */
  expActual: number;
  expSpent: number;
  moneyGold: number;
  moneySilver: number;
  moneyCopper: number;
  /** in insertion order */
  items: CharacterItem[];
};

/** The numeric stats the user can set freely, each one independent of the others. */
export type CharacterStatField =
  | 'healthCurrent'
  | 'healthMax'
  | 'fateCurrent'
  | 'fateMax'
  | 'fortuneCurrent'
  | 'fortuneMax'
  | 'resilienceCurrent'
  | 'resilienceMax'
  | 'resolveCurrent'
  | 'resolveMax'
  | 'movement'
  | 'extraPoints'
  | 'expActual'
  | 'expSpent'
  | 'moneyGold'
  | 'moneySilver'
  | 'moneyCopper';

export type UpdateCharacterStatsBody = Partial<Pick<Character, CharacterStatField>>;
