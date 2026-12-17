import { useState } from 'react';
import { calcLed, type LedResult } from './lib/led';
import { CalcError } from './lib/errors';
import { formatOhms } from './lib/format';
import { useLanguage } from './i18n/LanguageContext';
import type { Messages } from './i18n/messages';

type Field = 'supplyVoltage' | 'forwardVoltage' | 'currentMa';

const FIELDS: { key: Field; label: keyof Messages; unit: string; step: string }[] = [
  { key: 'supplyVoltage', label: 'supplyVoltage', unit: 'V', step: '0.1' },
  { key: 'forwardVoltage', label: 'forwardVoltage', unit: 'V', step: '0.1' },
  { key: 'currentMa', label: 'current', unit: 'mA', step: '1' },
];

export default function LedCalculator() {
  const { t } = useLanguage();
  const [values, setValues] = useState<Record<Field, string>>({
    supplyVoltage: '5',
    forwardVoltage: '2',
    currentMa: '20',
  });

  let result: LedResult | null = null;
  let error: string | null = null;
  if (Object.values(values).some((v) => v.trim() === '')) {
    error = t.emptyInput;
  } else {
    try {
      result = calcLed({
        supplyVoltage: parseFloat(values.supplyVoltage),
        forwardVoltage: parseFloat(values.forwardVoltage),
        currentMa: parseFloat(values.currentMa),
      });
    } catch (e) {
      error = e instanceof CalcError ? t.errors[e.code] : String(e);
    }
  }

  return (
    <section className="card">
      <h2>{t.ledTitle}</h2>
      <div className="guide">
        <div>
          <h3>{t.formulaTitle}</h3>
          <p className="formula">R = (V<sub>s</sub> − V<sub>f</sub>) / I</p>
          <ul className="legend">
            {t.formulaLegend.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
        <div>
          <h3>{t.usageTitle}</h3>
          <ol className="usage">
            {t.usageSteps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
        </div>
      </div>

      <div className="inputs">
        {FIELDS.map((f) => (
          <label key={f.key}>
            <span>{t[f.label] as string}</span>
            <div className="input-unit">
              <input
                type="number"
                inputMode="decimal"
                step={f.step}
                value={values[f.key]}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
              />
              <em>{f.unit}</em>
            </div>
          </label>
        ))}
      </div>

      {error ? (
        <p className="error" role="alert">{error}</p>
      ) : (
        result && (
          <div className="results">
            <div className="result">
              <span>{t.calculatedResistance}</span>
              <strong>{formatOhms(result.resistance)}</strong>
            </div>
            <div className="result highlight">
              <span>{t.nearestE12}</span>
              <strong>{formatOhms(result.e12Resistance)}</strong>
              <small>
                {t.e12Detail(result.e12CurrentMa.toFixed(2), (result.e12PowerW * 1000).toFixed(1))}
              </small>
            </div>
          </div>
        )
      )}
    </section>
  );
}
