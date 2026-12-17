import { CalcError } from './errors';

/** E12 표준저항 계열 (한 decade 당 12개 값, 1.0 ~ 8.2) */
export const E12_BASE = [1.0, 1.2, 1.5, 1.8, 2.2, 2.7, 3.3, 3.9, 4.7, 5.6, 6.8, 8.2] as const;

/** 부동소수점 오차 정리 (예: 4.7 * 100 = 470.00000000000006 → 470) */
function clean(value: number): number {
  return Number(value.toPrecision(12));
}

/**
 * 주어진 저항값(Ω)에 가장 가까운 E12 표준저항(Ω)을 반환한다.
 * 같은 decade 와 인접 decade 의 후보 중 절대 오차가 가장 작은 값을 고르며,
 * 오차가 같으면 더 큰 값(전류가 덜 흐르는 안전한 쪽)을 고른다.
 */
export function nearestE12(ohms: number): number {
  if (!Number.isFinite(ohms) || ohms <= 0) {
    throw new CalcError('INVALID_RESISTANCE');
  }

  const decade = Math.floor(Math.log10(ohms));
  let best = NaN;
  let bestDiff = Infinity;

  for (let d = decade - 1; d <= decade + 1; d++) {
    for (const base of E12_BASE) {
      const candidate = clean(base * 10 ** d);
      const diff = Math.abs(candidate - ohms);
      if (diff < bestDiff || (diff === bestDiff && candidate > best)) {
        best = candidate;
        bestDiff = diff;
      }
    }
  }
  return best;
}
