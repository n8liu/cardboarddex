"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type SupportedCurrency = "USD" | "JPY" | "EUR" | "GBP";

export const SUPPORTED_CURRENCIES: {
  code: SupportedCurrency;
  symbol: string;
  label: string;
}[] = [
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
  { code: "JPY", symbol: "¥", label: "JPY (¥)" },
  { code: "GBP", symbol: "£", label: "GBP (£)" },
];

/** Date the static exchange rates below were committed; converted prices are approximate. */
export const EXCHANGE_RATES_AS_OF = "2026-09-14";

const formatterCache = new Map<string, Intl.NumberFormat>();

function currencyFormatter(currency: SupportedCurrency, fractionDigits: number): Intl.NumberFormat {
  const key = `${currency}:${fractionDigits}`;
  let formatter = formatterCache.get(key);
  if (!formatter) {
    formatter = new Intl.NumberFormat(currency === "JPY" ? "ja-JP" : "en-US", {
      style: "currency",
      currency,
      maximumFractionDigits: fractionDigits,
      minimumFractionDigits: fractionDigits,
    });
    formatterCache.set(key, formatter);
  }
  return formatter;
}

const EXCHANGE_RATES: Record<SupportedCurrency, number> = {
  USD: 1.0,
  EUR: 0.92,
  JPY: 155.0,
  GBP: 0.79,
};

interface CurrencyContextType {
  currency: SupportedCurrency;
  setCurrency: (currency: SupportedCurrency) => void;
  rate: number;
  symbol: string;
  convertPrice: (usdValue: number | null | undefined) => number | null;
  formatPrice: (
    usdValue: number | null | undefined,
    options?: { showPending?: boolean; digits?: number }
  ) => string;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: "USD",
  setCurrency: () => {},
  rate: 1.0,
  symbol: "$",
  convertPrice: (v) => v ?? null,
  formatPrice: (v) => (v != null ? `$${v.toFixed(2)}` : "—"),
});

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<SupportedCurrency>("USD");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("cardboarddex_currency") as SupportedCurrency;
      if (saved && ["USD", "JPY", "EUR", "GBP"].includes(saved)) {
        setCurrencyState(saved);
      }
    } catch (err) {
      console.warn("[CurrencyContext] Reading saved currency failed:", err);
    }
  }, []);

  const setCurrency = (c: SupportedCurrency) => {
    setCurrencyState(c);
    try {
      localStorage.setItem("cardboarddex_currency", c);
    } catch (err) {
      console.warn("[CurrencyContext] Saving currency failed:", err);
    }
  };

  const rate = EXCHANGE_RATES[currency] || 1.0;
  const currDef = SUPPORTED_CURRENCIES.find((item) => item.code === currency);
  const symbol = currDef?.symbol || "$";

  const convertPrice = (usdValue: number | null | undefined): number | null => {
    if (usdValue === null || usdValue === undefined || isNaN(usdValue)) return null;
    return usdValue * rate;
  };

  const formatPrice = (
    usdValue: number | null | undefined,
    options: { showPending?: boolean; digits?: number } = {}
  ): string => {
    const { showPending = false, digits } = options;
    if (usdValue === null || usdValue === undefined || isNaN(usdValue)) {
      return showPending ? "Price pending" : "—";
    }

    const converted = usdValue * rate;
    const fractionDigits = digits !== undefined ? digits : currency === "JPY" ? 0 : 2;

    const formatted = currencyFormatter(currency, fractionDigits).format(converted);
    return currency === "USD" ? formatted : `≈ ${formatted}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        rate,
        symbol,
        convertPrice,
        formatPrice,
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextType {
  return useContext(CurrencyContext);
}
