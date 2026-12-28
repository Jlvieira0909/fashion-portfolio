"use client";

import {
  createContext,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { htmlLang, type Language, type Localized } from "./languages";
import { translations } from "./translations";

const STORAGE_KEY = "portfolio-language";
const listeners = new Set<() => void>();
let selected: Language | null = null;

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readLanguage(): Language {
  if (selected) return selected;
  try {
    return localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

function setLanguage(language: Language) {
  selected = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // storage blocked: the choice lasts until the page is closed
  }
  listeners.forEach((listener) => listener());
}

const LanguageContext = createContext<Language>("pt");

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // the server always renders Portuguese; the saved choice applies after hydration
  const language = useSyncExternalStore(
    subscribe,
    readLanguage,
    (): Language => "pt",
  );

  useEffect(() => {
    document.documentElement.lang = htmlLang[language];
    document.title = translations[language].documentTitle;
  }, [language]);

  return <LanguageContext value={language}>{children}</LanguageContext>;
}

export function useLanguage() {
  const language = useContext(LanguageContext);

  return {
    language,
    setLanguage,
    t: translations[language],
    localize: (text: Localized) => text[language],
  };
}
