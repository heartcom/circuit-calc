import { describe, expect, it } from 'vitest';
import { nearestE12 } from './e12';

describe('nearestE12', () => {
  it('표준값은 그대로 반환한다', () => {
    expect(nearestE12(470)).toBe(470);
    expect(nearestE12(1000)).toBe(1000);
    expect(nearestE12(8.2)).toBe(8.2);
    expect(nearestE12(330000)).toBe(330000);
  });

  it('가장 가까운 값으로 반올림한다', () => {
    expect(nearestE12(150)).toBe(150);
    expect(nearestE12(160)).toBe(150);
    expect(nearestE12(170)).toBe(180);
    expect(nearestE12(500)).toBe(470);
    expect(nearestE12(620)).toBe(680);
  });

  it('decade 경계를 넘어 다음 decade 의 값을 고를 수 있다', () => {
    expect(nearestE12(950)).toBe(1000); // 820 보다 1000 이 가까움
    expect(nearestE12(9.9)).toBe(10);
    expect(nearestE12(0.95)).toBe(1);
  });

  it('오차가 같으면 더 큰 값을 고른다', () => {
    expect(nearestE12(135)).toBe(150); // 120 과 150 의 중간
  });

  it('부동소수점 오차 없이 깔끔한 값을 반환한다', () => {
    expect(nearestE12(4700)).toBe(4700);
    expect(nearestE12(0.47)).toBe(0.47);
  });

  it('잘못된 입력은 예외를 던진다', () => {
    expect(() => nearestE12(0)).toThrow(RangeError);
    expect(() => nearestE12(-10)).toThrow(RangeError);
    expect(() => nearestE12(NaN)).toThrow(RangeError);
    expect(() => nearestE12(Infinity)).toThrow(RangeError);
  });
});
