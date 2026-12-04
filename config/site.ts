import { formatMoney } from "@/lib/money";

/**
 * Default contact details. Staff edit the live values in the dashboard
 * (Website content → Business details); these are used until then.
 * Empty values hide the matching buttons and links on the site.
 */
export const contact = {
  /** WhatsApp number in international format, digits only. e.g. "233241234567" */
  whatsapp: "",
  /** Public enquiries email shown on the site. e.g. "hello@dixit.com" */
  email: "",
  /** Phone number as it should be displayed. e.g. "+233 24 123 4567" */
  phone: "",
  /** Instagram handle without the @. e.g. "dixit.house" */
  instagram: "",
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
  url: "https://dixit-web.vercel.app",
  description:
    "DIXIT is a contemporary fashion house in Accra bringing together bespoke tailoring and ready-to-wear collections.",
  consultationHref: "/consultation",
} as const;

/** A price in US dollars, as the dashboard shows it. Visitor-facing pages use formatMoney with their currency. */
export function formatPrice(price: number | null | undefined) {
  return formatMoney(price);
}
