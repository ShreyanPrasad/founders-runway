"use client";

import React from 'react';
import { ChevronDown } from "lucide-react";
import { useCurrency, CURRENCIES } from '../CurrencyContext';

export function CurrencySelector() {
  const { activeCurrency, setActiveCurrency } = useCurrency();

  const toggleCurrency = () => {
    setActiveCurrency(activeCurrency.name === 'Indian Rupee' ? CURRENCIES.USD : CURRENCIES.INR);
  };

  return (
    <button 
      onClick={toggleCurrency}
      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-neutral-300 hover:bg-white/10 hover:text-white transition-all shadow-sm"
    >
       <span>{activeCurrency.symbol} {activeCurrency.name === 'Indian Rupee' ? 'INR' : 'USD'}</span>
       <ChevronDown size={14} className="text-neutral-500" />
    </button>
  );
}
