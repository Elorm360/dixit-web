import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Marquee } from "@/components/ui/marquee";
import { Reveal } from "@/components/ui/reveal";
import { formatMoney, getVisitorMoney } from "@/lib/currency";
import { getSiteContent } from "@/lib/content";

export const metadata = {
  title: "Bespoke",
  description: "Made-to-measure menswear by DIXIT, Accra: consultation, measurements, craft and fitting — in Accra or remotely.",
};

// Neutral wording for now — swap in the founder's real timings and details when available.
const steps = [
  ["01", "Consult", "Tell us the occasion, the look you have in mind and when you need it — at the atelier or on a call."],
  ["02", "Measure", "We take your measurements in person, or guide you through it step by step from wherever you are."],
  ["03", "Craft", "Your piece is cut and made to your measurements, with the fabric and details you chose."],
  ["04", "Fit", "We check the fit and refine it until it’s right, then it’s ready for you."],
];

const included = ["A one-to-one consultation", "Fabric and style guidance", "Fittings and adjustments", "A clear quote before we begin"];

const faqs = [
  ["How do I start?", "Book a consultation online or message us on WhatsApp. We’ll talk through what you need and how long it will take."],
  ["I live outside Ghana — can I still order?", "Yes. Consultations can happen remotely, and we’ll guide you through taking your measurements."],
  ["Can I bring my own fabric or reference photos?", "Of course. Share fabric, sketches or photos and we’ll advise on what works best."],
  ["How is a bespoke piece priced?", "Each piece is quoted individually based on the design and fabric. You’ll know the price before anything begins."],
  ["What if something doesn’t fit perfectly?", "Fittings are part of the process — we adjust until it fits as it should."],
];

export default async function BespokePage() {
  const [{ pricing }, money] = await Promise.all([getSiteContent(), getVisitorMoney()]);
  return (
    <main>
      <section className="bg-kd-black pb-16 pt-16 text-kd-white md:pb-24 md:pt-24">
        <Container className="kd-hero-in grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">Bespoke</p>
            <h1 className="font-display mt-5 text-[clamp(3.5rem,9vw,7.5rem)] font-medium leading-[0.85] tracking-[-0.04em]">Made for <span className="italic text-kd-gold">you.</span></h1>
          </div>
          <div>
            <p className="max-w-md text-base leading-8 text-white/70">Bespoke means a piece made around you — your measurements, your fabric, your occasion. No guesswork, no compromise on fit.</p>
            <div className="mt-7 flex flex-wrap items-center gap-6">
              <Button href="/consultation">Book a consultation</Button>
              <Link href="/measurements" className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-white/70 underline-offset-4 hover:text-kd-gold hover:underline">How to measure</Link>
            </div>
          </div>
        </Container>
      </section>

      <Marquee words={steps.map(([, title]) => title)} speed={30} />

      <section className="bg-kd-cream py-20 text-kd-black md:py-28">
        <Container>
          <Reveal>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">How it works</p>
            <h2 className="font-display mt-4 text-4xl md:text-6xl">From conversation <span className="italic text-kd-gold-dark">to creation.</span></h2>
          </Reveal>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-12">
          <ol className="grid h-fit gap-px bg-kd-black/10 sm:grid-cols-2">
            {steps.map(([n, title, copy], i) => (
              <li key={n} className="bg-kd-cream">
                <Reveal delay={i * 130} className="h-full p-6 md:p-8">
                  <span className="text-xs tracking-[0.2em] text-kd-gold-dark">{n}</span>
                  <h3 className="font-display mt-4 text-3xl">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-kd-gray">{copy}</p>
                </Reveal>
              </li>
            ))}
          </ol>
          <Reveal delay={200}>
            <figure>
              <div className="kd-reveal-zoom relative aspect-[3/4] overflow-hidden bg-kd-warm-gold">
                <Image src="/brand/craft/cord-detail.jpg" alt="Red and navy cord being coiled into a round detail on grey fabric, with loose threads beside it" fill sizes="(min-width: 1024px) 34vw, 100vw" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-xs uppercase tracking-[0.2em] text-kd-gray">In the making — cord detail</figcaption>
            </figure>
          </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-kd-black py-20 text-kd-white md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">What’s included</p>
            <ul className="mt-6 space-y-4">
              {included.map((item) => (
                <li key={item} className="flex items-center gap-4 border-b border-white/10 pb-4 font-display text-2xl md:text-3xl">
                  <span className="text-sm text-kd-gold" aria-hidden="true">✦</span>{item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={180}>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">Price &amp; timing</p>
            <dl className="mt-6 grid grid-cols-2 gap-6">
              <div className="border border-white/15 p-5">
                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/50">Price</dt>
                <dd className="font-display mt-2 text-2xl md:text-3xl">{pricing.bespokeStartingFrom != null ? `From ${formatMoney(pricing.bespokeStartingFrom, money)}` : "Quoted per piece"}</dd>
              </div>
              <div className="border border-white/15 p-5">
                <dt className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white/50">Timing</dt>
                <dd className="font-display mt-2 text-2xl md:text-3xl">{pricing.bespokeLeadTime || "Agreed at consultation"}</dd>
              </div>
            </dl>
            <p className="mt-5 text-sm leading-7 text-white/60">Planning for an event? Get in touch early so there’s time for fittings.</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-kd-cream py-20 text-kd-black md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.6fr_1.4fr]">
          <Reveal><h2 className="font-display text-4xl md:text-5xl">Questions</h2></Reveal>
          <Reveal delay={120} className="border-t border-kd-black/15">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-kd-black/15 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-xl md:text-2xl">
                  {q}<span className="text-xl transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-kd-gray">{a}</p>
              </details>
            ))}
          </Reveal>
        </Container>
      </section>

      <section className="bg-kd-warm-gold py-16 text-kd-black md:py-20">
        <Container>
          <Reveal className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <h2 className="font-display text-4xl leading-none md:text-6xl">Your idea. <span className="block italic text-kd-gold-dark">Our craft.</span></h2>
            <Button href="/consultation">Book a consultation</Button>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
