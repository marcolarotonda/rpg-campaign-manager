import {
  DIFFICULTIES,
  isDouble,
  RandomSource,
  rollD10,
  rollD100,
  rollModifier,
} from './dice-rules';

/** Returns the die faces given (1-10), in order. */
function dice(...faces: number[]): RandomSource {
  let i = 0;
  return () => (faces[i++]! - 1) / 10;
}

describe('rollD10', () => {
  it('goes from 1 to 10', () => {
    expect(rollD10(() => 0)).toBe(1);
    expect(rollD10(() => 0.999)).toBe(10);
  });
});

describe('rollD100', () => {
  it('reads the first die as tens and the second as units', () => {
    expect(rollD100(dice(1, 4))).toEqual({ value: 14, tens: 1, units: 4 });
    expect(rollD100(dice(4, 2)).value).toBe(42);
  });

  it('reads a 10 on a die as 0', () => {
    expect(rollD100(dice(10, 7)).value).toBe(7);
    expect(rollD100(dice(3, 10)).value).toBe(30);
  });

  it('reads a double 0 as 100', () => {
    expect(rollD100(dice(10, 10))).toEqual({ value: 100, tens: 0, units: 0 });
  });
});

describe('isDouble', () => {
  it('detects doubles, 00 included', () => {
    expect(isDouble(rollD100(dice(7, 7)))).toBe(true);
    expect(isDouble(rollD100(dice(10, 10)))).toBe(true);
    expect(isDouble(rollD100(dice(5, 8)))).toBe(false);
  });
});

describe('rollModifier', () => {
  it('turns the bonus to the skill into a penalty to the roll, and vice versa', () => {
    const modifiers = DIFFICULTIES.map(rollModifier);
    expect(modifiers).toEqual([-60, -40, -20, 0, 10, 20, 30]);
  });
});
