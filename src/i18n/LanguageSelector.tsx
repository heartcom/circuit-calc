import { LANGS, LANG_NAMES } from './messages';
import { useLanguage } from './LanguageContext';

/** 언어 선택 버튼 그룹 — 누른 언어로 화면 전체가 바뀐다 */
export default function LanguageSelector() {
  const { lang, setLang, t } = useLanguage();
  return (
    <div className="lang-selector" role="group" aria-label={t.languageLabel}>
      {LANGS.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          className={l === lang ? 'active' : undefined}
          aria-pressed={l === lang}
          onClick={() => setLang(l)}
        >
          {LANG_NAMES[l]}
        </button>
      ))}
    </div>
  );
}
