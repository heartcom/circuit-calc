import { describe, expect, it } from 'vitest';
import { calcLed, ledResistance } from './led';

describe('ledResistance', () => {
  it('R = (Vs - Vf) / I 를 계산한다', () => {
    expect(ledResistance(5, 2, 20)).toBeCloseTo(150);
    expect(ledResistance(12, 3.2, 20)).toBeCloseTo(440);
    expect(ledResistance(3.3, 1.8, 10)).toBeCloseTo(150);
  });

  it('잘못된 입력은 예외를 던진다', () => {
    expect(() => ledResistance(2, 2, 20)).toThrow(expect.objectContaining({ code: 'SUPPLY_NOT_ABOVE_FORWARD' }));
    expect(() => ledResistance(1.5, 2, 20)).toThrow(expect.objectContaining({ code: 'SUPPLY_NOT_ABOVE_FORWARD' }));
    expect(() => ledResistance(5, 2, 0)).toThrow(expect.objectContaining({ code: 'CURRENT_NOT_POSITIVE' }));
    expect(() => ledResistance(5, 2, -5)).toThrow(expect.objectContaining({ code: 'CURRENT_NOT_POSITIVE' }));
    expect(() => ledResistance(5, -1, 20)).toThrow(expect.objectContaining({ code: 'NEGATIVE_FORWARD_VOLTAGE' }));
    expect(() => ledResistance(NaN, 2, 20)).toThrow(RangeError);
  });
});

describe('calcLed', () => {
  it('5V, 빨간 LED 2V, 20mA → 150Ω (E12 150Ω)', () => {
    const r = calcLed({ supplyVoltage: 5, forwardVoltage: 2, currentMa: 20 });
    expect(r.resistance).toBeCloseTo(150);
    expect(r.e12Resistance).toBe(150);
    expect(r.e12CurrentMa).toBeCloseTo(20);
    expect(r.e12PowerW).toBeCloseTo(0.06);
  });

  it('12V, 흰색 LED 3.2V, 20mA → 440Ω (E12 470Ω)', () => {
    const r = calcLed({ supplyVoltage: 12, forwardVoltage: 3.2, currentMa: 20 });
    expect(r.resistance).toBeCloseTo(440);
    expect(r.e12Resistance).toBe(470);
    expect(r.e12CurrentMa).toBeCloseTo(8.8 / 470 * 1000);
  });

  it('9V, 2V, 15mA → 466.7Ω (E12 470Ω)', () => {
    const r = calcLed({ supplyVoltage: 9, forwardVoltage: 2, currentMa: 15 });
    expect(r.resistance).toBeCloseTo(466.667, 2);
    expect(r.e12Resistance).toBe(470);
  });
});
