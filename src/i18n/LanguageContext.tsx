import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Globe, Check, ChevronDown } from 'lucide-react';
import {
  SiteLanguage,
  LanguageMetadata,
  SUPPORTED_LANGUAGES,
  isSupportedLanguage,
  getLanguageMeta,
} from './types';
import { CV_LABELS, CvDocumentLabels } from './cvTranslations';
import { UI_TRANSLATIONS, UiTranslations } from './uiTranslations';

const LANG_STORAGE_KEY = 'cvgratuit_lang_v1';

interface LanguageContextValue {
  lang: SiteLanguage;
  setLang: (next: SiteLanguage) => void;
  meta: LanguageMetadata;
  cv: CvDocumentLabels;
  ui: UiTranslations;
  isRtl: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'fr',
  setLang: () => {},
  meta: SUPPORTED_LANGUAGES[0],
  cv: CV_LABELS.fr,
  ui: UI_TRANSLATIONS.fr,
  isRtl: false,
});

function detectInitialLanguage(): SiteLanguage {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get('lang');
    if (isSupportedLanguage(urlLang)) {
      return urlLang;
    }
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (isSupportedLanguage(saved)) {
        return saved;
      }
    } catch {}
  }
  return 'fr';
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<SiteLanguage>(detectInitialLanguage);

  const setLang = (next: SiteLanguage) => {
    setLangState(next);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next);
    } catch {}

    if (typeof window !== 'undefined') {
      try {
        const url = new URL(window.location.href);
        if (next === 'fr') {
          url.searchParams.delete('lang');
        } else {
          url.searchParams.set('lang', next);
        }
        window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
      } catch {}
    }
  };

  const meta = getLanguageMeta(lang);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = meta.code;
      document.documentElement.dir = meta.dir;
    }
  }, [meta]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        meta,
        cv: CV_LABELS[lang] || CV_LABELS.fr,
        ui: UI_TRANSLATIONS[lang] || UI_TRANSLATIONS.fr,
        isRtl: meta.dir === 'rtl',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}

export const LanguageSwitcher: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { lang, setLang, meta } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={containerRef} className="relative inline-block text-left z-50">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label="Choisir la langue du site et du CV"
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-950 bg-slate-100 hover:bg-slate-200/80 px-2.5 py-1.5 rounded-lg border border-slate-200 transition cursor-pointer"
      >
        <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" />
        <span>{compact ? meta.shortCode : `${meta.shortCode} · ${meta.nativeName}`}</span>
        <ChevronDown className={`w-3 h-3 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 mt-1.5 w-60 bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 z-50 max-h-80 overflow-y-auto"
        >
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
            12 Languages · Full CV &amp; UI
          </div>
          {SUPPORTED_LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`w-full px-3 py-2 text-left text-xs flex items-center justify-between transition cursor-pointer ${
                  active ? 'bg-blue-50 text-blue-700 font-bold' : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="inline-flex items-center justify-center w-6 h-5 rounded bg-slate-100 text-[10px] font-mono font-bold text-slate-700 shrink-0">
                    {item.shortCode}
                  </span>
                  <span className="truncate">{item.nativeName}</span>
                </div>
                {active && <Check className="w-3.5 h-3.5 text-blue-600 shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
