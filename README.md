# DIXIT — website

Next.js + Supabase site for DIXIT, a menswear house in Accra. Live at https://dixitgh.com (deployed by Vercel from `main`; the old dixit-web.vercel.app address forwards there).

```bash
npm ci
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

> Security check before any `npm` command: `postcss.config.mjs` must be the short Tailwind config (94 bytes). It was once infected with hidden code; if it grows, stop and investigate.

## Where to update things

Almost everything is edited in the **studio dashboard** at `/admin` — no code or deploy needed.

| What | Where |
|---|---|
| Products: photos, names, prices, order, live/hidden, featured | Dashboard → **Pieces** (bulk upload for many photos) |
| WhatsApp, email, phone, Instagram, address, hours | Dashboard → **Website content → Business details** |
| Homepage headline, intro and hero photo | Dashboard → **Website content → Homepage** |
| Founder story and portrait | Dashboard → **Website content → The House** |
| Bespoke "from" price and timing | Dashboard → **Website content → Bespoke pricing** |
| Testimonials, journal posts | Dashboard → **Website content** |
| Who can use the dashboard | Dashboard → **Team** (super admins) |
| Catalogue categories (Menswear: Kaftans, Casual, Suits, Gym Wear; Womenswear; Accessories) | `data/collections.ts` (+ a database migration) |
| Category tile photos | `public/brand/covers/` + `categoryCovers` in `data/collections.ts` |
| Products added as files (legacy) | `public/photos/<category>/` + `data/pieces.ts` (read-only in the dashboard) |

A section with no products shows "Coming soon"; anything left empty stays hidden — no broken links or blank sections.

## Prices and currencies

Prices are entered once, in **US dollars**. Visitors see **GH₵, ₦, FCFA, € or $** depending on their country (Vercel's geo header), and can switch with the picker in the header (remembered on their device).
Rates refresh daily from [ExchangeRate-API](https://www.exchangerate-api.com) (credited in the footer); the CFA franc uses its fixed euro peg. If rates can't be fetched, prices show in US dollars. Converted prices are rounded to clean figures. Code: `lib/money.ts` (formatting), `lib/currency.ts` (detection and rates).

## Enquiries

The consultation form posts to `/api/enquiry`, which saves the enquiry to Supabase (it appears under Dashboard → **Enquiries**) and, if configured, **emails** it via [Resend](https://resend.com):

1. Create a Resend account → **API Keys** → create a key.
2. In Vercel → **Settings → Environment Variables**, set `RESEND_API_KEY` and `ENQUIRY_EMAIL_TO`, then redeploy.
3. Until a domain is verified in Resend, the sender `onboarding@resend.dev` only delivers to the Resend account's own address. After verifying the domain, set `ENQUIRY_EMAIL_FROM` (e.g. `DIXIT <enquiries@yourdomain.com>`).

## Studio dashboard (`/admin`)

Overview · Enquiries (status, notes, reply templates, client history, CSV export) · Calendar · Insights · Pieces (grid, drag-to-reorder, ★ feature, bulk upload) · Website content · Team · Getting started · My account.

### Setup notes
- Migrations live in `supabase/migrations/` and are applied to the production project (`jomykqytajmytehjdslg`). Apply new ones with `npx supabase db push` (or the SQL editor), and keep the migration history in sync.
- New team member: create their login in Supabase → **Authentication → Users** (temporary password, auto confirm), then a super admin gives access under **Team**. They change the password under **My account**, or use **Forgot password?** on the sign-in page.
- For password-reset emails, Supabase → **Authentication → URL Configuration** must list the site URL and allow `https://<site>/admin/reset`.
- Vercel needs `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` and `NEXT_PUBLIC_SITE_URL`.

Security: row-level security lets only staff read or change enquiries, pieces and site content; the public can submit enquiries and read published content. Team changes go through functions that check the caller is a super admin.
