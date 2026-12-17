/** 저항값을 Ω / kΩ / MΩ 단위로 보기 좋게 표시 */
export function formatOhms(ohms: number): string {
  const fmt = (n: number) => String(Number(n.toPrecision(4)));
  if (ohms >= 1e6) return `${fmt(ohms / 1e6)} MΩ`;
  if (ohms >= 1e3) return `${fmt(ohms / 1e3)} kΩ`;
  return `${fmt(ohms)} Ω`;
}
