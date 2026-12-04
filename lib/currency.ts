import { cookies, headers } from "next/headers";
import { CURRENCY_COOKIE, type CurrencyCode, type Money, USD_MONEY, currencyForCountry, isCurrencyCode } from "@/lib/money";

export * from "@/lib/money";

/**
 * Server-only: which currency to show this visitor, and today's rates.
 */

const CFA_PER_EURO = 655.957;

type Rates = Partial<Record<CurrencyCode, number>>;

/** Units of each currency per US dollar. Refreshed at most once a day; empty if the rate service is unreachable. */
export async function getRates(): Promise<Rates> {
  try {
    // Free, keyless rates by ExchangeRate-API (https://www.exchangerate-api.com), updated daily.
    const res = await fetch("https://open.er-api.com/v6/latest/USD", { next: { revalidate: 86400, tags: ["fx-rates"] } });
    if (!res.ok) return { USD: 1 };
    const data = (await res.json()) as { result?: string; rates?: Record<string, number> };
    if (data.result !== "success" || !data.rates) return { USD: 1 };
    const r = data.rates;
    const ok = (n: unknown) => (typeof n === "number" && Number.isFinite(n) && n > 0 ? n : undefined);
    const eur = ok(r.EUR);
    return { USD: 1, GHS: ok(r.GHS), NGN: ok(r.NGN), EUR: eur, XOF: eur ? eur * CFA_PER_EURO : ok(r.XOF) };
  } catch {
    return { USD: 1 };
  }
}

/** The currency to show this visitor: their own pick, else their country's, else US dollars. */
export async function getVisitorMoney(): Promise<Money> {
  const [jar, hdrs, rates] = await Promise.all([cookies(), headers(), getRates()]);
  const picked = jar.get(CURRENCY_COOKIE)?.value;
  const code: CurrencyCode = isCurrencyCode(picked) ? picked : currencyForCountry(hdrs.get("x-vercel-ip-country"));
  const rate = rates[code];
  return rate ? { code, rate } : USD_MONEY;
}
