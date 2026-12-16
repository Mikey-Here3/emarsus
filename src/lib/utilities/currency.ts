export type SupportedCurrency = 'PLN' | 'EUR';

export function formatMoney(amountMinor: number, currency: SupportedCurrency): string {
  const major = amountMinor / 100;
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(major);
}
