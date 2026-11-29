export type SiteLanguage =
  | 'fr'
  | 'en'
  | 'de'
  | 'es'
  | 'it'
  | 'pt'
  | 'nl'
  | 'pl'
  | 'ar'
  | 'tr'
  | 'ru'
  | 'ja';

export interface LanguageMetadata {
  code: SiteLanguage;
  shortCode: string;
  nativeName: string;
  frenchName: string;
  countryName: string;
  hreflang: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageMetadata[] = [
  { code: 'fr', shortCode: 'FR', nativeName: 'Français', frenchName: 'Français', countryName: 'France', hreflang: 'fr-FR', dir: 'ltr' },
  { code: 'en', shortCode: 'EN', nativeName: 'English', frenchName: 'Anglais', countryName: 'United Kingdom / USA', hreflang: 'en', dir: 'ltr' },
  { code: 'de', shortCode: 'DE', nativeName: 'Deutsch', frenchName: 'Allemand', countryName: 'Deutschland', hreflang: 'de-DE', dir: 'ltr' },
  { code: 'es', shortCode: 'ES', nativeName: 'Español', frenchName: 'Espagnol', countryName: 'España', hreflang: 'es-ES', dir: 'ltr' },
  { code: 'it', shortCode: 'IT', nativeName: 'Italiano', frenchName: 'Italien', countryName: 'Italia', hreflang: 'it-IT', dir: 'ltr' },
  { code: 'pt', shortCode: 'PT', nativeName: 'Português', frenchName: 'Portugais', countryName: 'Portugal / Brasil', hreflang: 'pt', dir: 'ltr' },
  { code: 'nl', shortCode: 'NL', nativeName: 'Nederlands', frenchName: 'Néerlandais', countryName: 'Nederland', hreflang: 'nl-NL', dir: 'ltr' },
  { code: 'pl', shortCode: 'PL', nativeName: 'Polski', frenchName: 'Polonais', countryName: 'Polska', hreflang: 'pl-PL', dir: 'ltr' },
  { code: 'ar', shortCode: 'AR', nativeName: 'العربية', frenchName: 'Arabe', countryName: 'العالم العربي', hreflang: 'ar', dir: 'rtl' },
  { code: 'tr', shortCode: 'TR', nativeName: 'Türkçe', frenchName: 'Turc', countryName: 'Türkiye', hreflang: 'tr-TR', dir: 'ltr' },
  { code: 'ru', shortCode: 'RU', nativeName: 'Русский', frenchName: 'Russe', countryName: 'Россия / Европа', hreflang: 'ru', dir: 'ltr' },
  { code: 'ja', shortCode: 'JA', nativeName: '日本語', frenchName: 'Japonais', countryName: '日本', hreflang: 'ja-JP', dir: 'ltr' },
];

export function isSupportedLanguage(code: string | null | undefined): code is SiteLanguage {
  if (!code) return false;
  return SUPPORTED_LANGUAGES.some((l) => l.code === code.toLowerCase());
}

export function getLanguageMeta(code: SiteLanguage): LanguageMetadata {
  return SUPPORTED_LANGUAGES.find((l) => l.code === code) || SUPPORTED_LANGUAGES[0];
}
