import type { CalcErrorCode } from '../lib/errors';

export const LANGS = ['ko', 'en', 'ja', 'zh'] as const;
export type Lang = (typeof LANGS)[number];

/** 언어 선택 버튼에 표시할 각 언어의 자국어 이름 */
export const LANG_NAMES: Record<Lang, string> = {
  ko: '한국어',
  en: 'English',
  ja: '日本語',
  zh: '中文',
};

/** <html lang> 에 넣을 BCP 47 태그 */
export const HTML_LANG: Record<Lang, string> = {
  ko: 'ko',
  en: 'en',
  ja: 'ja',
  zh: 'zh-CN',
};

export interface Messages {
  pageTitle: string;
  /** <meta name="description"> 내용 */
  metaDescription: string;
  appTitle: string;
  languageLabel: string;
  ledTitle: string;
  supplyVoltage: string;
  forwardVoltage: string;
  current: string;
  calculatedResistance: string;
  nearestE12: string;
  e12Detail: (currentMa: string, powerMw: string) => string;
  emptyInput: string;
  formulaTitle: string;
  /** 공식 기호 설명 (Vs, Vf, I) */
  formulaLegend: [string, string, string];
  usageTitle: string;
  usageSteps: string[];
  errors: Record<CalcErrorCode, string>;
}

export const MESSAGES: Record<Lang, Messages> = {
  ko: {
    pageTitle: '전자회로 계산기 · LED 직렬 저항',
    metaDescription:
      '전원전압, LED 순방향전압, 전류를 입력하면 LED 직렬 저항값과 가장 가까운 E12 표준저항을 계산합니다.',
    appTitle: '전자회로 계산기',
    languageLabel: '언어',
    ledTitle: 'LED 직렬 저항 계산기',
    supplyVoltage: '전원전압',
    forwardVoltage: 'LED 순방향전압',
    current: '전류',
    calculatedResistance: '계산 저항값',
    nearestE12: '가장 가까운 E12 표준저항',
    e12Detail: (i, p) => `실제 전류 ${i} mA · 저항 소비전력 ${p} mW`,
    emptyInput: '모든 값을 입력하세요.',
    formulaTitle: '공식',
    formulaLegend: ['Vs: 전원전압', 'Vf: LED 순방향전압', 'I: LED 전류'],
    usageTitle: '사용법',
    usageSteps: [
      '전원전압을 입력합니다. (예: 5V, 12V)',
      'LED 순방향전압을 입력합니다. 데이터시트 값을 쓰고, 모르면 빨강 약 2V, 파랑·흰색 약 3V를 씁니다.',
      'LED에 흘릴 전류를 mA 단위로 입력합니다. 일반 LED는 보통 10~20mA입니다.',
      '계산 저항값과 가장 가까운 E12 표준저항이 바로 표시됩니다. 표준저항을 쓸 때의 실제 전류와 저항 소비전력도 함께 확인하세요.',
    ],
    errors: {
      NOT_A_NUMBER: '모든 입력값은 숫자여야 합니다.',
      NEGATIVE_FORWARD_VOLTAGE: 'LED 순방향전압은 0 이상이어야 합니다.',
      CURRENT_NOT_POSITIVE: '전류는 0보다 커야 합니다.',
      SUPPLY_NOT_ABOVE_FORWARD: '전원전압은 LED 순방향전압보다 커야 합니다.',
      INVALID_RESISTANCE: '저항값은 0보다 큰 유한한 수여야 합니다.',
    },
  },
  en: {
    pageTitle: 'Circuit Calculator · LED Series Resistor',
    metaDescription:
      'Enter the supply voltage, LED forward voltage and current to calculate the LED series resistor and the nearest E12 standard value.',
    appTitle: 'Circuit Calculator',
    languageLabel: 'Language',
    ledTitle: 'LED Series Resistor Calculator',
    supplyVoltage: 'Supply voltage',
    forwardVoltage: 'LED forward voltage',
    current: 'Current',
    calculatedResistance: 'Calculated resistance',
    nearestE12: 'Nearest E12 standard resistor',
    e12Detail: (i, p) => `Actual current ${i} mA · Resistor power ${p} mW`,
    emptyInput: 'Please fill in all values.',
    formulaTitle: 'Formula',
    formulaLegend: ['Vs: supply voltage', 'Vf: LED forward voltage', 'I: LED current'],
    usageTitle: 'How to use',
    usageSteps: [
      'Enter the supply voltage (e.g. 5V, 12V).',
      'Enter the LED forward voltage from its datasheet. If unknown, use about 2V for red and about 3V for blue or white.',
      'Enter the LED current in mA. Typical LEDs use 10–20mA.',
      'The calculated resistance and the nearest E12 standard resistor appear immediately. Also check the actual current and resistor power with the standard value.',
    ],
    errors: {
      NOT_A_NUMBER: 'All inputs must be numbers.',
      NEGATIVE_FORWARD_VOLTAGE: 'LED forward voltage must be 0 or greater.',
      CURRENT_NOT_POSITIVE: 'Current must be greater than 0.',
      SUPPLY_NOT_ABOVE_FORWARD: 'Supply voltage must be greater than the LED forward voltage.',
      INVALID_RESISTANCE: 'Resistance must be a finite number greater than 0.',
    },
  },
  ja: {
    pageTitle: '電子回路計算機 · LED 直列抵抗',
    metaDescription:
      '電源電圧、LED 順方向電圧、電流を入力すると、LED 直列抵抗値と最も近い E12 標準抵抗を計算します。',
    appTitle: '電子回路計算機',
    languageLabel: '言語',
    ledTitle: 'LED 直列抵抗計算機',
    supplyVoltage: '電源電圧',
    forwardVoltage: 'LED 順方向電圧',
    current: '電流',
    calculatedResistance: '計算抵抗値',
    nearestE12: '最も近い E12 標準抵抗',
    e12Detail: (i, p) => `実際の電流 ${i} mA · 抵抗の消費電力 ${p} mW`,
    emptyInput: 'すべての値を入力してください。',
    formulaTitle: '計算式',
    formulaLegend: ['Vs: 電源電圧', 'Vf: LED 順方向電圧', 'I: LED 電流'],
    usageTitle: '使い方',
    usageSteps: [
      '電源電圧を入力します。(例: 5V、12V)',
      'LED 順方向電圧を入力します。データシートの値を使い、不明な場合は赤で約 2V、青・白で約 3V を目安にします。',
      'LED に流す電流を mA 単位で入力します。一般的な LED は 10〜20mA です。',
      '計算抵抗値と最も近い E12 標準抵抗がすぐに表示されます。標準抵抗を使った場合の実際の電流と抵抗の消費電力も確認してください。',
    ],
    errors: {
      NOT_A_NUMBER: 'すべての入力値は数値である必要があります。',
      NEGATIVE_FORWARD_VOLTAGE: 'LED 順方向電圧は 0 以上である必要があります。',
      CURRENT_NOT_POSITIVE: '電流は 0 より大きい必要があります。',
      SUPPLY_NOT_ABOVE_FORWARD: '電源電圧は LED 順方向電圧より大きい必要があります。',
      INVALID_RESISTANCE: '抵抗値は 0 より大きい有限の数である必要があります。',
    },
  },
  zh: {
    pageTitle: '电子电路计算器 · LED 串联电阻',
    metaDescription: '输入电源电压、LED 正向电压和电流，即可计算 LED 串联电阻值以及最接近的 E12 标准电阻。',
    appTitle: '电子电路计算器',
    languageLabel: '语言',
    ledTitle: 'LED 串联电阻计算器',
    supplyVoltage: '电源电压',
    forwardVoltage: 'LED 正向电压',
    current: '电流',
    calculatedResistance: '计算电阻值',
    nearestE12: '最接近的 E12 标准电阻',
    e12Detail: (i, p) => `实际电流 ${i} mA · 电阻功耗 ${p} mW`,
    emptyInput: '请输入所有数值。',
    formulaTitle: '公式',
    formulaLegend: ['Vs：电源电压', 'Vf：LED 正向电压', 'I：LED 电流'],
    usageTitle: '使用方法',
    usageSteps: [
      '输入电源电压（例如 5V、12V）。',
      '输入 LED 正向电压，请参考数据手册；如不确定，红色约 2V，蓝色和白色约 3V。',
      '以 mA 为单位输入 LED 电流。普通 LED 通常为 10–20mA。',
      '计算电阻值和最接近的 E12 标准电阻会立即显示。同时请查看使用标准电阻时的实际电流和电阻功耗。',
    ],
    errors: {
      NOT_A_NUMBER: '所有输入值必须为数字。',
      NEGATIVE_FORWARD_VOLTAGE: 'LED 正向电压必须大于或等于 0。',
      CURRENT_NOT_POSITIVE: '电流必须大于 0。',
      SUPPLY_NOT_ABOVE_FORWARD: '电源电压必须大于 LED 正向电压。',
      INVALID_RESISTANCE: '电阻值必须是大于 0 的有限数。',
    },
  },
};

/** 'ko-KR', 'zh-TW' 같은 브라우저 언어 태그에서 지원 언어를 고른다. 없으면 null. */
export function matchLang(tag: string | null | undefined): Lang | null {
  if (!tag) return null;
  const primary = tag.toLowerCase().split(/[-_]/)[0];
  return (LANGS as readonly string[]).includes(primary) ? (primary as Lang) : null;
}

/** 저장된 선택 → 브라우저 선호 언어 순으로 고르고, 없으면 영어 */
export function pickLang(saved: string | null, browserLangs: readonly string[]): Lang {
  const fromSaved = matchLang(saved);
  if (fromSaved && saved === fromSaved) return fromSaved;
  for (const tag of browserLangs) {
    const m = matchLang(tag);
    if (m) return m;
  }
  return 'en';
}
