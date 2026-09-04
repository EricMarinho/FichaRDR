import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { dictionary, translateDomain, type Language, type TranslationKey } from "./dictionary";

const STORAGE_KEY = "ficha_lang";

function detectInitialLanguage(): Language {
  if (typeof window !== "undefined") {
    const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
    if (saved === "pt" || saved === "en") return saved;
    const nav = navigator.language?.toLowerCase() || "";
    if (nav.startsWith("pt")) return "pt";
  }
  return "en"; // default english as requested
}

type I18nContextValue = {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: TranslationKey) => string;
  td: (value: string) => string; // translate domain value
};

const I18nContext = createContext<I18nContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => detectInitialLanguage());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, language);
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => setLanguageState(lang);
  const toggleLanguage = () => setLanguageState((prev) => (prev === "en" ? "pt" : "en"));

  const t = (key: TranslationKey): string => {
    const dict = dictionary[language] as Record<string, string>;
    const fallback = dictionary.en as Record<string, string>;
    return dict[key] ?? fallback[key] ?? key;
  };

  const td = (value: string): string => translateDomain(value, language);

  const value = useMemo(() => ({ language, setLanguage, toggleLanguage, t, td }), [language]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useTranslation must be used within LanguageProvider");
  return ctx;
}

// Helper for error prefix
export function errorPrefix(language: Language): string {
  return language === "pt" ? "Erro" : "Error";
}
