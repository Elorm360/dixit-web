import Link from "next/link";
import { Container } from "@/components/ui/container";
import { getSiteContent } from "@/lib/content";

export const metadata = {
  title: "Privacy",
  description: "How DIXIT handles the details you share through dixitgh.com, WhatsApp and email.",
};

const UPDATED = "11 December 2026";

export default async function PrivacyPage() {
  const { contact } = await getSiteContent();
  const email = contact.email || "hello@dixitgh.com";

  return (
    <main>
      <section className="bg-kd-black pb-14 pt-16 text-kd-white md:pb-20 md:pt-24">
        <Container className="kd-hero-in">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">Privacy</p>
          <h1 className="font-display mt-5 text-[clamp(3rem,8vw,6rem)] font-medium leading-[0.9] tracking-[-0.04em]">Your details, <span className="italic text-kd-gold">kept simply.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70">What we collect when you get in touch, why, and what you can ask us to do with it. Last updated {UPDATED}.</p>
        </Container>
      </section>

      <Container className="py-16 md:py-24">
        <div className="max-w-2xl space-y-12 text-[0.95rem] leading-8 text-kd-black/80 [&_h2]:font-display [&_h2]:text-3xl [&_h2]:font-medium [&_h2]:text-kd-black [&_h2]:mb-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
          <section>
            <h2>Who we are</h2>
            <p>DIXIT is a fashion house in {contact.city || "Accra, Ghana"}. We are responsible for the details you share with us through this website, WhatsApp, phone or email. Questions about your details go to <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a>.</p>
          </section>

          <section>
            <h2>What we collect</h2>
            <p>Only what you choose to send us:</p>
            <ul>
              <li><strong>Enquiry and consultation requests:</strong> your name, email, phone or WhatsApp number, location, the service you’re interested in, a preferred date and time, and anything you write about what you have in mind.</li>
              <li><strong>Measurements:</strong> body measurements, if you add them to an enquiry or send them to us. We use these only to make your pieces.</li>
              <li><strong>Messages:</strong> what you send us by WhatsApp, phone or email.</li>
            </ul>
            <p className="mt-4">Please don’t send payment card details or ID documents through the enquiry form.</p>
          </section>

          <section>
            <h2>How we use it</h2>
            <ul>
              <li>To reply to you and arrange your consultation or fitting.</li>
              <li>To make, alter and deliver your pieces.</li>
              <li>To keep a record of your orders and measurements, so repeat orders fit.</li>
            </ul>
            <p className="mt-4">We don’t sell your details, and we don’t send marketing messages unless you ask us to.</p>
          </section>

          <section>
            <h2>Who else handles it</h2>
            <p>We use a few trusted services to run the website. They store or carry your details on our behalf and may process them outside Ghana:</p>
            <ul>
              <li><strong>Vercel</strong> hosts the website.</li>
              <li><strong>Supabase</strong> stores enquiries in a secure database that only the DIXIT team can sign in to.</li>
              <li><strong>Resend</strong> and <strong>Zoho Mail</strong> deliver enquiry emails to our inbox.</li>
              <li><strong>WhatsApp</strong> (Meta) carries messages if you contact us there; its own privacy policy applies.</li>
            </ul>
          </section>

          <section>
            <h2>Cookies</h2>
            <p>The website doesn’t use advertising or tracking cookies. It sets one small cookie if you choose a currency, so prices stay in that currency on your next visit. It uses your approximate country, from your connection, only to show prices in your local currency; this isn’t stored.</p>
          </section>

          <section>
            <h2>How long we keep it</h2>
            <p>We keep enquiries and measurements for as long as you’re a client, or as long as we need them to follow up, then delete them. You can ask us to delete them sooner at any time.</p>
          </section>

          <section>
            <h2>Your choices</h2>
            <p>You can ask to see the details we hold about you, correct them, or have them deleted. Email <a href={`mailto:${email}`} className="underline underline-offset-4">{email}</a> and we’ll reply within a few working days. If you’re unhappy with how we’ve handled your details, you can also contact Ghana’s Data Protection Commission.</p>
          </section>

          <p className="border-t border-kd-black/15 pt-8 text-sm text-kd-gray">Ready to talk? <Link href="/consultation" className="underline underline-offset-4">Book a consultation</Link>.</p>
        </div>
      </Container>
    </main>
  );
}
