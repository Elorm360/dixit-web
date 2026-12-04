"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setCurrency } from "@/app/actions/currency";
import { CURRENCIES, CURRENCY_CODES, type CurrencyCode } from "@/lib/money";

/** Lets visitors switch the currency prices are shown in. Remembered on their device. */
export function CurrencyPicker({ current, tone = "dark", className = "" }: { current: CurrencyCode; tone?: "dark" | "light"; className?: string }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <label className={`relative inline-flex items-center ${className}`}>
      <span className="sr-only">Currency</span>
      <select
        value={current}
        disabled={pending}
        onChange={(e) => {
          const code = e.target.value;
          startTransition(async () => {
            await setCurrency(code);
            router.refresh();
          });
        }}
        className={`cursor-pointer appearance-none bg-transparent py-2 pl-3 pr-7 text-[0.68rem] font-medium uppercase tracking-[0.16em] outline-none transition-colors disabled:opacity-50 ${
          tone === "dark" ? "border border-white/20 text-white/80 hover:border-kd-gold hover:text-kd-gold" : "border border-kd-black/20 text-kd-black hover:border-kd-black"
        }`}
      >
        {CURRENCY_CODES.map((c) => (
          <option key={c} value={c} className="text-kd-black">
            {CURRENCIES[c].short}
          </option>
        ))}
      </select>
      <span className={`pointer-events-none absolute right-2.5 text-[0.55rem] ${tone === "dark" ? "text-white/60" : "text-kd-gray"}`} aria-hidden="true">▾</span>
    </label>
  );
}
