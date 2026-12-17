import LedCalculator from './LedCalculator';
import LanguageSelector from './i18n/LanguageSelector';
import { useLanguage } from './i18n/LanguageContext';

export default function App() {
  const { t } = useLanguage();
  return (
    <div className="page">
      <header>
        <h1>{t.appTitle}</h1>
        <LanguageSelector />
      </header>
      <main>
        <LedCalculator />
      </main>
    </div>
  );
}
