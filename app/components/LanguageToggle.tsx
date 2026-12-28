"use client";

import { useLanguage } from "../i18n/LanguageContext";
import s from "../styles/language-toggle.module.css";

const options = [
  { code: "pt", label: "PT", name: "Português" },
  { code: "en", label: "EN", name: "English" },
] as const;

export default function LanguageToggle() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className={s.toggle} role="group" aria-label={t.languageSwitch}>
      {options.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          aria-label={option.name}
          aria-pressed={language === option.code}
          onClick={() => setLanguage(option.code)}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
