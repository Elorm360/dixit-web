/**
 * Currency formatting shared by the server and the browser.
 * Prices are stored in US dollars; see lib/currency.ts for detection and rates.
 */

export const BASE_CURRENCY = "USD";
export const CURRENCY_COOKIE = "dixit-currency";

export const CURRENCIES = {
  USD: { label: "US Dollar", short: "USD", step: 1, format: (n: string) => `$${n}` },
  GHS: { label: "Ghana Cedi", short: "GHS", step: 10, format: (n: string) => `GH₵ ${n}` },
  NGN: { label: "Nigerian Naira", short: "NGN", step: 1000, format: (n: string) => `₦${n}` },
  XOF: { label: "CFA Franc", short: "CFA", step: 1000, format: (n: string) => `${n} FCFA` },
  EUR: { label: "Euro", short: "EUR", step: 5, format: (n: string) => `€${n}` },
} as const;

export type CurrencyCode = keyof typeof CURRENCIES;
export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];

export function isCurrencyCode(v: unknown): v is CurrencyCode {
  return typeof v === "string" && v in CURRENCIES;
}

// West (XOF) and Central (XAF) African CFA francs are both pegged at 655.957 per euro, so one price serves both.
const CFA_COUNTRIES = ["BJ", "BF", "CI", "GW", "ML", "NE", "SN", "TG", "CM", "CF", "TD", "CG", "GQ", "GA"];
const EURO_COUNTRIES = ["AT", "BE", "HR", "CY", "EE", "FI", "FR", "DE", "GR", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PT", "SK", "SI", "ES", "AD", "MC", "SM", "VA", "ME", "XK"];

export function currencyForCountry(country: string | null | undefined): CurrencyCode {
  const c = (country ?? "").toUpperCase();
  if (c === "GH") return "GHS";
  if (c === "NG") return "NGN";
  if (CFA_COUNTRIES.includes(c)) return "XOF";
  if (EURO_COUNTRIES.includes(c)) return "EUR";
  return "USD";
}

export type Money = { code: CurrencyCode; rate: number };

export const USD_MONEY: Money = { code: "USD", rate: 1 };

/** "$400", "GH₵ 6,050", "₦620,000", "245,000 FCFA", "€370" — or "Price on request". */
export function formatMoney(usd: number | null | undefined, money: Money = USD_MONEY) {
  if (usd == null) return "Price on request";
  const meta = CURRENCIES[money.code];
  const converted = usd * money.rate;
  const rounded = money.code === "USD" ? Math.round(converted * 100) / 100 : Math.round(converted / meta.step) * meta.step;
  const digits = money.code === "USD" && !Number.isInteger(rounded) ? 2 : 0;
  return meta.format(rounded.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits }));
}
