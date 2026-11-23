import { CharacterWeapon } from '@game/warhammer/sheet/sheet.types';
import { locationPoints, locationsLabel, shieldPoints } from './armour.utils';

const piece = (covers: Partial<Record<string, boolean>>, ap: number, worn = true) => ({
  coversHead: false,
  coversArms: false,
  coversBody: false,
  coversLegs: false,
  ...covers,
  ap,
  worn,
});

describe('armour utils', () => {
  it('labels the covered locations', () => {
    expect(locationsLabel(piece({ coversArms: true, coversBody: true }, 2))).toBe('Braccia, Torso');
    expect(
      locationsLabel(
        piece({ coversHead: true, coversArms: true, coversBody: true, coversLegs: true }, 1),
      ),
    ).toBe('Tutte');
  });

  it('sums the Armour Points of the pieces covering a location', () => {
    const armour = [
      piece({ coversArms: true, coversBody: true }, 1),
      piece({ coversBody: true }, 2),
      piece({ coversHead: true }, 2),
    ];

    expect(locationPoints(armour, 'body')).toBe(3);
    expect(locationPoints(armour, 'arms')).toBe(1);
    expect(locationPoints(armour, 'head')).toBe(2);
    expect(locationPoints(armour, 'legs')).toBe(0);
  });

  it('ignores the pieces not worn', () => {
    const armour = [
      piece({ coversBody: true }, 2),
      piece({ coversBody: true }, 3, false),
      piece({ coversHead: true }, 2, false),
    ];

    expect(locationPoints(armour, 'body')).toBe(2);
    expect(locationPoints(armour, 'head')).toBe(0);
  });

  it('takes the best Scudo grade among the wielded weapons', () => {
    const weapon = (qualities: { name: string; grade: number | null }[], wielded = true) =>
      ({ qualities, wielded }) as unknown as CharacterWeapon;

    expect(shieldPoints([])).toBe(0);
    expect(
      shieldPoints([
        weapon([{ name: 'Difensiva', grade: null }]),
        weapon([{ name: 'Scudo', grade: 1 }]),
        weapon([{ name: 'Scudo', grade: 3 }]),
      ]),
    ).toBe(3);
    // a shield not in hand does not count
    expect(
      shieldPoints([
        weapon([{ name: 'Scudo', grade: 1 }]),
        weapon([{ name: 'Scudo', grade: 3 }], false),
      ]),
    ).toBe(1);
  });
});
