import { CharacteristicValue } from '@game/lut/sheet/character/characteristics/characteristics.types';

export type NumericCharacteristicValueField = keyof Pick<CharacteristicValue, 'dices' | 'modifier'>;
