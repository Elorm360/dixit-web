import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { formatPrice } from "@/config/site";
import { getSiteContent } from "@/lib/content";

export const metadata = {
  title: "Bespoke",
  description: "Made-to-measure menswear by DIXIT, Accra: consultation, measurements, craft and fitting.",
};

const steps = [
  ["01", "Consult", "Tell us the occasion and the look."],
  ["02", "Measure", "At the atelier or remotely."],
  ["03", "Craft", "Cut and finished by hand."],
  ["04", "Fit", "Refined until it’s right."],
];

const faqs = [
  ["I’m outside Ghana — can I order?", "Yes. We guide you through measurements remotely and ship to you."],
  ["Can I bring my own fabric or ideas?", "Of course. Share fabric, sketches or reference photos at your consultation."],
  ["How is it priced?", "Each piece is quoted before anything begins, based on design and fabric."],
];

export default async function BespokePage() {
  const { pricing } = await getSiteContent();
  return (
    <main>
      <section className="bg-kd-black py-16 text-kd-white md:py-24">
        <Container>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">Bespoke</p>
          <h1 className="font-display mt-5 text-[clamp(3.5rem,9vw,7.5rem)] font-medium leading-[0.85] tracking-[-0.04em]">Made for <span className="italic text-kd-gold">you.</span></h1>
          <div className="mt-8"><Button href="/consultation">Book a consultation</Button></div>
        </Container>
      </section>

      <section className="bg-kd-cream py-14 text-kd-black md:py-20">
        <Container>
          <ol className="grid grid-cols-2 gap-px bg-kd-black/10 lg:grid-cols-4">
            {steps.map(([n, title, copy]) => (
              <li key={n} className="bg-kd-cream p-5 md:p-7">
                <span className="text-xs tracking-[0.2em] text-kd-gold-dark">{n}</span>
                <h2 className="font-display mt-3 text-2xl md:text-3xl">{title}</h2>
                <p className="mt-2 text-sm text-kd-gray">{copy}</p>
              </li>
            ))}
          </ol>

          <dl className="mt-10 grid grid-cols-2 gap-5 border-t border-kd-black/15 pt-8 md:max-w-2xl">
            <div><dt className="kd-label">Price</dt><dd className="font-display text-2xl md:text-3xl">{pricing.bespokeStartingFrom != null ? `From ${formatPrice(pricing.bespokeStartingFrom)}` : "Quoted per piece"}</dd></div>
            <div><dt className="kd-label">Timing</dt><dd className="font-display text-2xl md:text-3xl">{pricing.bespokeLeadTime || "Agreed at consultation"}</dd></div>
          </dl>

          <div className="mt-12 max-w-2xl border-t border-kd-black/15">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-kd-black/15 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl md:text-2xl">
                  {q}<span className="text-xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-sm leading-7 text-kd-gray">{a}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </main>
  );
}
