'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { formatMoney } from '@/lib/utilities/currency';

export type DisplayCurrency = 'PLN' | 'EUR';

const EUR_TO_PLN = 4.3;

interface CurrencyContextValue {
  currency: DisplayCurrency;
  setCurrency: (c: DisplayCurrency) => void;
  formatConverted: (amountMinor: number, sourceCurrency: 'PLN' | 'EUR') => {
    primary: string;
    secondary: string;
  };
}

const CurrencyContext = createContext<CurrencyContextValue>({
  currency: 'PLN',
  setCurrency: () => {},
  formatConverted: (amountMinor, sourceCurrency) => ({
    primary: formatMoney(amountMinor, sourceCurrency),
    secondary: '',
  }),
});

export function convertMinor(
  amountMinor: number,
  from: 'PLN' | 'EUR',
  to: DisplayCurrency,
): number {
  if (from === to) return amountMinor;
  if (from === 'EUR' && to === 'PLN') {
    return Math.round((amountMinor * EUR_TO_PLN) / 500) * 500;
  }
  return Math.round(amountMinor / EUR_TO_PLN / 100) * 100;
}

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<DisplayCurrency>('PLN');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('kwartier_currency');
      if (saved === 'PLN' || saved === 'EUR') {
        setCurrencyState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  function setCurrency(next: DisplayCurrency) {
    setCurrencyState(next);
    try {
      window.localStorage.setItem('kwartier_currency', next);
    } catch {
      // Ignore storage access errors
    }
  }

  function formatConverted(amountMinor: number, sourceCurrency: 'PLN' | 'EUR') {
    const primaryMinor = convertMinor(amountMinor, sourceCurrency, currency);
    const otherCurrency: DisplayCurrency = currency === 'PLN' ? 'EUR' : 'PLN';
    const secondaryMinor = convertMinor(amountMinor, sourceCurrency, otherCurrency);
    return {
      primary: formatMoney(primaryMinor, currency),
      secondary: `≈ ${formatMoney(secondaryMinor, otherCurrency)}`,
    };
  }

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, formatConverted }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
