import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { en } from "./en";
import type { Dictionary, Locale } from "./types";
import { vi } from "./vi";

const STORAGE_KEY = "lang";

const dictionaries: Record<Locale, Dictionary> = { vi, en };

function isLocale(value: string | null | undefined): value is Locale {
  return value === "vi" || value === "en";
}

function getInitialLocale(): Locale {
  if (typeof window === "undefined") return "vi";
  try {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (isLocale(param)) return param;
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return "vi";
}

type I18nContextValue = {
  locale: Locale;
  t: Dictionary;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
};

const I18nContext = createContext<I18nContextValue | null>(null);

function setMeta(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.setAttribute("content", content);
}

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(getInitialLocale);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore storage errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === "vi" ? "en" : "vi";
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage errors
      }
      return next;
    });
  }, []);

  const t = dictionaries[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = t.meta.title;
    setMeta('meta[name="description"]', t.meta.description);
    setMeta('meta[property="og:title"]', t.meta.ogTitle);
    setMeta('meta[property="og:description"]', t.meta.ogDescription);
    setMeta('meta[property="og:locale"]', t.meta.ogLocale);
    setMeta('meta[name="twitter:title"]', t.meta.ogTitle);
    setMeta('meta[name="twitter:description"]', t.meta.ogDescription);
  }, [locale, t]);

  const value = useMemo(
    () => ({ locale, t, setLocale, toggleLocale }),
    [locale, t, setLocale, toggleLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within an I18nProvider");
  return ctx;
}

export type { Dictionary, Locale } from "./types";
