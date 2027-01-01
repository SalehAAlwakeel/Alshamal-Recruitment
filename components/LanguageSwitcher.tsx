"use client";

import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const next = language === "en" ? "ar" : "en";

  return (
    <button
      type="button"
      onClick={() => setLanguage(next)}
      lang={next}
      className="ms-1 rounded-full border border-primary-200 px-4 py-2 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50"
    >
      {next === "ar" ? "العربية" : "English"}
    </button>
  );
}
