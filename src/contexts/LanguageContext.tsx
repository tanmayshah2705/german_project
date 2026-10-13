import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { strings } from '../strings';
import type { Lang, Localized } from '../types';

const STORAGE_KEY = 'kulturbruecke.lang';

interface LanguageValue {
  lang: Lang;
  setLang: (next: Lang) => void;
  /** Reads a UI string from the central dictionary. */
  t: (key: string) => string;
  /** Selects one side of a bilingual content field. */
  pick: (text: Localized) => string;
}

const LanguageContext = createContext<LanguageValue | null>(null);

function readStoredLang(): Lang {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'de' || stored === 'en') return stored;
  } catch {
    /* storage unavailable — fall through to default */
  }
  return 'de';
}

/**
 * Single source of truth for the interface language.
 * German-learning content is intentionally never passed through t()/pick() —
 * it always renders as authored German regardless of the chosen language.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* persistence is optional */
    }
  }, []);

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      setLang,
      t: (key) => strings[key]?.[lang] ?? key,
      pick: (text) => text[lang],
    }),
    [lang, setLang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside <LanguageProvider>');
  return ctx;
}
