import { describe, expect, it } from 'vitest';
import { formatOhms } from './format';

describe('formatOhms', () => {
  it('단위를 붙여 표시한다', () => {
    expect(formatOhms(150)).toBe('150 Ω');
    expect(formatOhms(466.6666)).toBe('466.7 Ω');
    expect(formatOhms(4700)).toBe('4.7 kΩ');
    expect(formatOhms(2200000)).toBe('2.2 MΩ');
  });
});
