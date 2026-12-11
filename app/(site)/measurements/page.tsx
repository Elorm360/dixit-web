import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { WhatsAppMenu } from "@/components/ui/whatsapp-menu";
import { MeasurementChart } from "@/components/measurements/measurement-chart";
import { getSiteContent, whatsappLinks } from "@/lib/content";
import { MEASUREMENTS } from "@/lib/measurements";

export const metadata = {
  title: "How to measure",
  description: "DIXIT measurement guide: how to take your own measurements for a bespoke piece, with a numbered chart.",
};

const tips = [
  "Use a soft tape measure, not a metal one.",
  "Measure over a light shirt or close-fitting clothes.",
  "Keep the tape snug but not tight, and level all round.",
  "Stand relaxed and breathe normally. A second pair of hands helps.",
  "Inches or centimetres are both fine. Just tell us which.",
];

const groups = [
  { title: "Top / Kaftan", part: "top" },
  { title: "Trousers", part: "trousers" },
] as const;

export default async function MeasurementsPage() {
  const { contact } = await getSiteContent();
  const whatsapp = whatsappLinks(contact, "Hello DIXIT, here are my measurements:");

  return (
    <main>
      <section className="bg-kd-black pb-16 pt-16 text-kd-white md:pb-24 md:pt-24">
        <Container className="kd-hero-in grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">Measurement guide</p>
            <h1 className="font-display mt-5 text-[clamp(3.5rem,9vw,7.5rem)] font-medium leading-[0.85] tracking-[-0.04em]">How to <span className="italic text-kd-gold">measure.</span></h1>
          </div>
          <p className="max-w-md text-base leading-8 text-white/70">Every DIXIT piece is cut to your body. Take these at home and send them with your enquiry, or we’ll measure you at the consultation.</p>
        </Container>
      </section>

      <section className="bg-kd-cream py-16 text-kd-black md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <div className="border border-kd-black/10 bg-kd-white p-4 md:p-8">
                <MeasurementChart className="h-auto w-full" />
              </div>
            </Reveal>
            <div className="mt-8 border-l-2 border-kd-gold pl-6">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">Before you start</p>
              <ul className="mt-4 space-y-2 text-sm leading-7 text-kd-gray">
                {tips.map((t) => <li key={t}>— {t}</li>)}
              </ul>
            </div>
          </div>

          <div className="space-y-12">
            {groups.map((g) => (
              <div key={g.part}>
                <h2 className="font-display text-3xl md:text-4xl">{g.title}</h2>
                <ol className="mt-6 divide-y divide-kd-black/10 border-y border-kd-black/10">
                  {MEASUREMENTS.map((m, i) => m.part === g.part && (
                    <li key={m.key} className="flex gap-5 py-5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-kd-gold text-xs font-semibold">{i + 1}</span>
                      <div>
                        <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">{m.label}</h3>
                        <p className="mt-1.5 text-sm leading-7 text-kd-gray">{m.how}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}

            <div className="bg-kd-black p-8 text-kd-white md:p-10">
              <h2 className="font-display text-3xl md:text-4xl">Send us your <span className="italic text-kd-gold">measurements.</span></h2>
              <p className="mt-4 text-sm leading-7 text-white/65">Add them to your enquiry, or message them to us. Not sure about one? Leave it blank and we’ll take it together.</p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button href="/consultation#measurements">Add to an enquiry</Button>
                <WhatsAppMenu links={whatsapp} label="Send on WhatsApp" tone="outline" />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
