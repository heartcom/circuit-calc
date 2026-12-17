export type CalcErrorCode =
  | 'NOT_A_NUMBER'
  | 'NEGATIVE_FORWARD_VOLTAGE'
  | 'CURRENT_NOT_POSITIVE'
  | 'SUPPLY_NOT_ABOVE_FORWARD'
  | 'INVALID_RESISTANCE';

/** 계산 입력 오류. 화면 문구는 UI 에서 code 로 번역한다. */
export class CalcError extends RangeError {
  readonly code: CalcErrorCode;

  constructor(code: CalcErrorCode) {
    super(code);
    this.name = 'CalcError';
    this.code = code;
  }
}
