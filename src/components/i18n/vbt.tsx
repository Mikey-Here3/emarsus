'use client';

import { useLanguage, type VisualBriefCopy } from '@/modules/i18n/language-context';

export function VBT({ k }: { k: keyof VisualBriefCopy }) {
  const { vb } = useLanguage();
  return <>{vb[k]}</>;
}
