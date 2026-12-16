'use client';

import { useLanguage } from '@/modules/i18n/language-context';
import type { TranslationKey } from '@/modules/i18n/dictionary';

/**
 * Tiny client text node so Server Components translate reactively across all 7 languages.
 */
export function T({ k }: { k: TranslationKey }) {
  const { t } = useLanguage();
  return <>{t[k]}</>;
}
