export type Characteristic = {
  id: number;
  name: string;
  order: number;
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

export type UpdateCharacteristicValueBody = {
  characteristicId: number;
} & Partial<{
  modifier: number;
  dices: number;
  merit: boolean;
}>;
