import { damageTotal, formatDamage, qualityLabel, rangeTotal } from './weapon.utils';

describe('weapon utils', () => {
  it('formats the damage as in the manual', () => {
    expect(formatDamage({ damage: 4, damageAddsSb: true })).toBe('+BF+4');
    expect(formatDamage({ damage: 0, damageAddsSb: true })).toBe('+BF');
    expect(formatDamage({ damage: -1, damageAddsSb: true })).toBe('+BF-1');
    expect(formatDamage({ damage: 9, damageAddsSb: false })).toBe('+9');
    expect(formatDamage({ damage: null, damageAddsSb: false })).toBeNull();
  });

  it('adds the Strength Bonus only when the damage depends on it', () => {
    expect(damageTotal({ damage: 4, damageAddsSb: true }, 3)).toBe(7);
    expect(damageTotal({ damage: 9, damageAddsSb: false }, 3)).toBeNull();
    expect(damageTotal({ damage: null, damageAddsSb: true }, 3)).toBeNull();
  });

  it('adds the talent bonus, also to a fixed damage', () => {
    expect(damageTotal({ damage: 4, damageAddsSb: true }, 3, 2)).toBe(9);
    expect(damageTotal({ damage: 9, damageAddsSb: false }, 3, 2)).toBe(11);
    expect(damageTotal({ damage: null, damageAddsSb: false }, 3, 2)).toBeNull();
  });

  it('computes the ranges written with the Strength Bonus', () => {
    expect(rangeTotal('BF', 3)).toBe(3);
    expect(rangeTotal('BF×2', 3)).toBe(6);
    expect(rangeTotal('bf x 3', 4)).toBe(12);
    expect(rangeTotal('50', 3)).toBeNull();
    expect(rangeTotal(null, 3)).toBeNull();
  });

  it('labels a quality with its grade', () => {
    expect(qualityLabel({ name: 'Scudo', grade: 2 })).toBe('Scudo 2');
    expect(qualityLabel({ name: 'Difensiva', grade: null })).toBe('Difensiva');
  });
});
