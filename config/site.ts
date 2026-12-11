import { formatMoney } from "@/lib/money";

/**
 * Default contact details. Staff edit the live values in the dashboard
 * (Website content → Business details); these are used until then.
 * Empty values hide the matching buttons and links on the site.
 */
export const contact = {
  /** Main WhatsApp number in international format, digits only. e.g. "233241234567" */
  whatsapp: "233544221667",
  /** Optional second WhatsApp number (e.g. abroad), digits only. Empty to hide. */
  whatsapp2: "13477127633",
  /** Public enquiries email shown on the site. */
  email: "hello@dixitgh.com",
  /** Main phone number as it should be displayed. */
  phone: "+233 54 422 1667",
  /** Optional second phone number as displayed. Empty to hide. */
  phone2: "+1 (347) 712-7633",
  /** Instagram handle without the @. e.g. "dixit.house" */
  instagram: "dixit_gh",
  /** Atelier address lines. Leave empty to show "Accra, Ghana" only. */
  address: [] as string[],
  city: "Accra, Ghana",
  /** e.g. "Mon – Sat · 10:00 – 18:00 · By appointment" */
  hours: "",
};

/**
 * Pricing defaults. All prices are in US dollars; visitors see them converted
 * to their own currency (lib/currency.ts). Pieces without a price show "Price on request".
 */
export const pricing = {
  /** Bespoke "starting from" price shown on the Bespoke page, or null to hide. */
  bespokeStartingFrom: null as number | null,
  /** Typical bespoke turnaround, e.g. "3 – 4 weeks". Empty to hide. */
  bespokeLeadTime: "",
};

export const siteConfig = {
  name: "DIXIT",
  url: "https://dixitgh.com",
  description:
    "DIXIT is a contemporary fashion house in Accra, making bespoke pieces to measure.",
  consultationHref: "/consultation",
} as const;

/** A price in US dollars, as the dashboard shows it. Visitor-facing pages use formatMoney with their currency. */
export function formatPrice(price: number | null | undefined) {
  return formatMoney(price);
}
