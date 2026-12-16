export type LanguageCode = 'pl' | 'en' | 'de' | 'es' | 'fr' | 'it' | 'pt';

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  short: string;
}

export const LANGUAGES: readonly LanguageOption[] = [
  { code: 'pl', label: 'Polski', short: 'PL' },
  { code: 'en', label: 'English', short: 'EN' },
  { code: 'de', label: 'Deutsch', short: 'DE' },
  { code: 'es', label: 'Español', short: 'ES' },
  { code: 'fr', label: 'Français', short: 'FR' },
  { code: 'it', label: 'Italiano', short: 'IT' },
  { code: 'pt', label: 'Português', short: 'PT' },
];
