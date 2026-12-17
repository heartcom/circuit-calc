import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { HTML_LANG, MESSAGES, pickLang, type Lang, type Messages } from './messages';

const STORAGE_KEY = 'circuit-calc.lang';

interface LanguageState {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Messages;
}

const LanguageContext = createContext<LanguageState | null>(null);

/** <meta name="description"> 를 현재 언어로 바꾼다 (없으면 만든다) */
function setMetaDescription(content: string) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'description';
    document.head.appendChild(meta);
  }
  meta.content = content;
}

function initialLang(): Lang {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // localStorage 를 쓸 수 없는 환경이면 무시
  }
  return pickLang(saved, navigator.languages ?? [navigator.language]);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const t = MESSAGES[lang];

  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
    document.title = t.pageTitle;
    setMetaDescription(t.metaDescription);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // 저장 실패는 무시
    }
  }, [lang, t]);

  return <LanguageContext.Provider value={{ lang, setLang, t }}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageState {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
