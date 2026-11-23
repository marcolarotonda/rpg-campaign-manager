import { ArmourLocations, CharacterWeapon } from '@game/warhammer/sheet/sheet.types';

type Location = 'head' | 'arms' | 'body' | 'legs';

const COVERS: Record<Location, keyof ArmourLocations> = {
  head: 'coversHead',
  arms: 'coversArms',
  body: 'coversBody',
  legs: 'coversLegs',
};

/** The hit locations of the sheet diagram, with the reversed hit roll (manual p. 159). */
export const HIT_LOCATIONS: { label: string; roll: string; location: Location }[] = [
  { label: 'Testa', roll: '01–09', location: 'head' },
  { label: 'Braccio Secondario', roll: '10–24', location: 'arms' },
  { label: 'Braccio Primario', roll: '25–44', location: 'arms' },
  { label: 'Torso', roll: '45–79', location: 'body' },
  { label: 'Gamba Sinistra', roll: '80–89', location: 'legs' },
  { label: 'Gamba Destra', roll: '90–00', location: 'legs' },
];

/** "Braccia, Torso", in the order of the body. */
export function locationsLabel(armour: ArmourLocations): string {
  const names: [keyof ArmourLocations, string][] = [
    ['coversHead', 'Testa'],
    ['coversArms', 'Braccia'],
    ['coversBody', 'Torso'],
    ['coversLegs', 'Gambe'],
  ];
  const covered = names.filter(([key]) => armour[key]).map(([, name]) => name);
  return covered.length === 4 ? 'Tutte' : covered.join(', ');
}

/**
 * The Armour Points of a location: the sum of the pieces worn covering it (worn layers stack;
 * pieces only carried add nothing).
 */
export function locationPoints(
  armour: (ArmourLocations & { ap: number; worn: boolean })[],
  location: Location,
): number {
  return armour
    .filter((piece) => piece.worn && piece[COVERS[location]])
    .reduce((sum, piece) => sum + piece.ap, 0);
}

/**
 * The Armour Points a shield adds to every location when used to block (Scudo quality,
 * manual p. 298): the best Scudo grade among the wielded weapons, 0 without a shield in hand.
 */
export function shieldPoints(weapons: CharacterWeapon[]): number {
  return Math.max(
    0,
    ...weapons
      .filter((w) => w.wielded)
      .flatMap((w) => w.qualities.filter((q) => q.name === 'Scudo').map((q) => q.grade ?? 0)),
  );
}
