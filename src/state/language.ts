import { Store } from "../lib/store";
import { translations, type Language, type Translation } from "../i18n/translations";

const STORAGE_KEY = "lang";

function detectLanguage(): Language {
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "de" || param === "en") return param;
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "de" || stored === "en") return stored;
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith("de") ? "de" : "en";
}

function setMeta(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute("content", content);
}

function applyToDocument(lang: Language) {
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.title = t.meta.title;
  setMeta('meta[name="description"]', t.meta.description);
  setMeta('meta[property="og:title"]', t.meta.title);
  setMeta('meta[property="og:description"]', t.meta.description);
  setMeta('meta[property="og:locale"]', lang === "de" ? "de_DE" : "en_US");
  setMeta('meta[name="twitter:title"]', t.meta.title);
  setMeta('meta[name="twitter:description"]', t.meta.description);
}

export const language = new Store<Language>(detectLanguage());
language.subscribe(() => applyToDocument(language.value));
applyToDocument(language.value);

export function setLanguage(next: Language) {
  language.set(next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    /* storage unavailable */
  }
}

/** Translations for the current language. */
export function t(): Translation {
  return translations[language.value];
}
