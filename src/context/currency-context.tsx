// contexts/currency-context.tsx
'use client';

import { createContext, useContext, useState } from 'react';

const CurrencyContext = createContext({
  currency: 'PKR',
  setCurrency: (currency: string) => {},
  conversionRates: {
    PKR: 1,
    USD: 0.0036,
    GBP: 0.0028
  }
});

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrency] = useState('PKR');
  
  const conversionRates = {
    PKR: 1,
    USD: 0.0036,
    GBP: 0.0028
  };

  return (
    <CurrencyContext.Provider value={{ currency, setCurrency, conversionRates }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}