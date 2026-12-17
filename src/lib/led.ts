import { nearestE12 } from './e12';
import { CalcError } from './errors';

export interface LedInput {
  /** 전원전압 (V) */
  supplyVoltage: number;
  /** LED 순방향전압 (V) */
  forwardVoltage: number;
  /** 목표 전류 (mA) */
  currentMa: number;
}

export interface LedResult {
  /** 이론 저항값 (Ω) */
  resistance: number;
  /** 가장 가까운 E12 표준저항 (Ω) */
  e12Resistance: number;
  /** E12 저항 사용 시 실제 전류 (mA) */
  e12CurrentMa: number;
  /** E12 저항 소비전력 (W) */
  e12PowerW: number;
}

/** R = (Vs − Vf) / I */
export function ledResistance(supplyVoltage: number, forwardVoltage: number, currentMa: number): number {
  if (![supplyVoltage, forwardVoltage, currentMa].every(Number.isFinite)) {
    throw new CalcError('NOT_A_NUMBER');
  }
  if (forwardVoltage < 0) {
    throw new CalcError('NEGATIVE_FORWARD_VOLTAGE');
  }
  if (currentMa <= 0) {
    throw new CalcError('CURRENT_NOT_POSITIVE');
  }
  if (supplyVoltage <= forwardVoltage) {
    throw new CalcError('SUPPLY_NOT_ABOVE_FORWARD');
  }
  return (supplyVoltage - forwardVoltage) / (currentMa / 1000);
}

export function calcLed({ supplyVoltage, forwardVoltage, currentMa }: LedInput): LedResult {
  const resistance = ledResistance(supplyVoltage, forwardVoltage, currentMa);
  const e12Resistance = nearestE12(resistance);
  const dropV = supplyVoltage - forwardVoltage;
  const e12CurrentA = dropV / e12Resistance;
  return {
    resistance,
    e12Resistance,
    e12CurrentMa: e12CurrentA * 1000,
    e12PowerW: dropV * e12CurrentA,
  };
}
