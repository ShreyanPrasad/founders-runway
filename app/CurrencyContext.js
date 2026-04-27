"use client";

import React, { createContext, useContext, useState } from 'react';

export const CURRENCIES = {
  INR: { symbol: '₹', name: 'Indian Rupee', locale: 'en-IN', lakhFormat: true },
  USD: { symbol: '$', name: 'US Dollar', locale: 'en-US', lakhFormat: false },
};

export function formatCurrency(amount, currency = CURRENCIES.INR) {
  if (!amount || isNaN(amount)) return `${currency.symbol}0`;
  if (currency.lakhFormat) {
    if (amount >= 10000000) return `${currency.symbol}${(amount / 10000000).toFixed(2)} Cr`;
    if (amount >= 100000) return `${currency.symbol}${(amount / 100000).toFixed(2)} L`;
    return `${currency.symbol}${amount.toLocaleString('en-IN')}`;
  }
  return `${currency.symbol}${amount.toLocaleString(currency.locale)}`;
}

const CurrencyContext = createContext();

export const CurrencyProvider = ({ children }) => {
  const [activeCurrency, setActiveCurrency] = useState(CURRENCIES.INR);

  return (
    <CurrencyContext.Provider value={{ activeCurrency, setActiveCurrency }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => useContext(CurrencyContext);
