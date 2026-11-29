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
  /** What the sheet computes for it (e.g. Forzuto), from the backend; null when applied by hand. */
  automatic: string | null;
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
  /** What the sheet computes for it (e.g. Forzuto); null when applied by hand. */
  automatic: string | null;
};

export type TalentAdvancementUpdate = { specializationId: number; advancement: number };

export type CharacterCharacteristic = NamedRef & {
  /** initial value (race + rolls) */
  value: number;
  /** +5 from talents such as Forzuto: computed by the backend, read only */
  talentBonus: number;
  /** the talent giving talentBonus (e.g. "Forzuto"), null without bonus */
  talentBonusSource: string | null;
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

export type WeaponKind = 'melee' | 'ranged';

/** Reach of melee weapons, shortest first (manual p. 297). */
export const WEAPON_REACHES = [
  'Personale',
  'Molto Corta',
  'Corta',
  'Media',
  'Lunga',
  'Molto Lunga',
  'Enorme',
] as const;
export type WeaponReach = (typeof WEAPON_REACHES)[number];

export type QualityKind = 'quality' | 'flaw';

/** A Quality or Flaw on a weapon or an armour, with its grade and the manual's text. */
export type ItemQuality = {
  /** item_qualities.id */
  id: number;
  name: string;
  kind: QualityKind;
  graded: boolean;
  grade: number | null;
  description: string;
};

/** A Quality or Flaw that can be put on a weapon or an armour. */
export type QualityOption = {
  id: number;
  name: string;
  kind: QualityKind;
  graded: boolean;
  appliesTo: 'weapon' | 'armour' | 'any';
  description: string;
};

/** The values of a weapon: melee ones have a reach, ranged ones a range. */
export type WeaponFields = {
  name: string;
  group: string;
  kind: WeaponKind;
  twoHanded: boolean;
  reach: WeaponReach | null;
  /** metres, or a formula like "BF×2" */
  range: string | null;
  /** null when the manual gives none or a special one (see notes) */
  damage: number | null;
  /** the damage is +BF+damage */
  damageAddsSb: boolean;
  notes: string | null;
} & ItemPrice;

/** A weapon of the manual, to pick from. */
export type CatalogueWeapon = { id: number } & WeaponFields & {
    encumbrance: number | null;
    availability: string | null;
    qualities: ItemQuality[];
  };

/** A weapon of the character: a copy of a catalogue one (weaponId) or a custom one. */
export type CharacterWeapon = {
  id: number;
  weaponId: number | null;
  /** in hand: only a wielded shield adds its Armour Points */
  wielded: boolean;
} & WeaponFields & {
    qualities: ItemQuality[];
  };

export type WeaponWieldedChange = { id: number; wielded: boolean };

export type WeaponQualityInput = { qualityId: number; grade: number | null };

/** A custom weapon, or the full new values of an edited one (qualities included). */
export type WeaponInput = WeaponFields & { qualities: WeaponQualityInput[] };

export type WeaponUpdate = { id: number; changes: WeaponInput };

/** The four locations of the manual armour table: Braccia and Gambe cover both sides. */
export type ArmourLocations = {
  coversHead: boolean;
  coversArms: boolean;
  coversBody: boolean;
  coversLegs: boolean;
};

/** The values of a piece of armour. */
export type ArmourFields = {
  name: string;
  /** the material, e.g. Maglia */
  group: string;
  /** Armour Points on each covered location */
  ap: number;
  /** e.g. "-10 Percepire" */
  penalty: string | null;
  notes: string | null;
} & ArmourLocations &
  ItemPrice;

/** A piece of armour of the manual, to pick from. */
export type CatalogueArmour = { id: number } & ArmourFields & {
    encumbrance: number | null;
    availability: string | null;
    qualities: ItemQuality[];
  };

/** A piece of armour of the character: a copy of a catalogue one (armourId) or a custom one. */
export type CharacterArmour = {
  id: number;
  armourId: number | null;
  /** only the pieces worn add their Armour Points */
  worn: boolean;
} & ArmourFields & { qualities: ItemQuality[] };

/** A custom piece, or the full new values of an edited one (qualities included). */
export type ArmourInput = ArmourFields & { qualities: WeaponQualityInput[] };

export type ArmourUpdate = { id: number; changes: ArmourInput };

export type ArmourWornChange = { id: number; worn: boolean };

/** A career of the character: the current one or one in its history. */
export type CharacterCareer = {
  id: number;
  name: string;
  class: NamedRef;
  level: number;
  /** name of the level reached (e.g. Recluta) */
  levelName: string;
};

/** The career to make current, at which level: an advance or a change of career. */
export type CareerChange = { careerId: number; level: number };

export type Character = {
  id: number;
  name: string;
  /** woundsUseStrength: false for races whose max wounds skip BF (e.g. Halfling) */
  race: NamedRef & { woundsUseStrength: boolean };
  career: CharacterCareer;
  /** the careers taken before the current one, the latest first */
  careerHistory: CharacterCareer[];
  tier: NamedRef;
  standing: number;
  characteristics: CharacterCharacteristic[];
  abilities: CharacterAbility[];
  talents: CharacterTalent[];
  movement: number;
  healthCurrent: number;
  /** computed by the backend from characteristics and talents: read only */
  healthMax: number;
  /** a single value, spent and awarded: no max */
  fate: number;
  fortuneCurrent: number;
  /** computed by the backend: fate + advances of Fortunato */
  fortuneMax: number;
  /** a single value, as fate */
  resilience: number;
  resolveCurrent: number;
  /** computed by the backend: resilience + advances of Risoluto */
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
  /** in insertion order */
  weapons: CharacterWeapon[];
  /** in insertion order */
  armour: CharacterArmour[];
  /** Sin Points: they matter only to the Blessed (Benedizione, Invocazione) */
  sin: number;
  /** null unless the character has Benedizione or Invocazione */
  faith: Faith | null;
  /** null unless the character has Magia Minore, Magia Arcana or Magia del Caos */
  magic: Magic | null;
};

/** A blessing or a miracle: range, targets and duration are text, often a formula. */
export type Prayer = {
  id: number;
  name: string;
  range: string;
  targets: string;
  duration: string;
  description: string;
};

/** What Benedizione and Invocazione give, each with the cult of its own specialization. */
export type Faith = {
  /** null without Benedizione; else all the blessings of its cult */
  blessing: { cult: NamedRef; blessings: Prayer[] } | null;
  /** null without Invocazione; else the miracles picked of its cult */
  invocation: { cult: NamedRef; miracles: Prayer[] } | null;
};

/** A miracle of the cult the character can add: the cost is shown, never spent. */
export type AvailableMiracle = Prayer & { cost: number };

/** A spell: the format of a prayer plus its Valore di Lancio. */
export type Spell = Prayer & { cn: number };

export type SpellKind = 'minor' | 'arcane' | 'lore';

/** A lore of the character, with the spells it memorized of it. */
export type CharacterLore = {
  id: number;
  name: string;
  /** the lore's own rule */
  description: string;
  ingredients: string | null;
  /** the Incanalare channelled (an ability specialization) and its Wind, null for the generic one */
  wind: { specializationId: number; name: string | null };
  spells: Spell[];
};

/** The spells memorized, grouped as Magia Minore, Arcana and del Caos give access to them. */
export type Magic = {
  /** null without Magia Minore */
  minor: Spell[] | null;
  /** null without a lore */
  arcane: Spell[] | null;
  lores: CharacterLore[];
};

/** A spell the character can memorize: the cost is shown, never spent. */
export type AvailableSpell = Spell & {
  kind: SpellKind;
  /** the name of its lore, null for petty and arcane spells */
  lore: string | null;
  cost: number;
};

/**
 * The numeric stats the user can set. The max of the pools is computed by the backend, which caps
 * their current value to it.
 */
export type CharacterStatField =
  | 'healthCurrent'
  | 'fate'
  | 'fortuneCurrent'
  | 'resilience'
  | 'resolveCurrent'
  | 'movement'
  | 'extraPoints'
  | 'expActual'
  | 'expSpent'
  | 'moneyGold'
  | 'moneySilver'
  | 'moneyCopper'
  | 'sin';

export type UpdateCharacterStatsBody = Partial<Pick<Character, CharacterStatField>>;
