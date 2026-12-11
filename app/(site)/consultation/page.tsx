import { ConsultationForm } from "@/components/consultation/consultation-form";
import { Container } from "@/components/ui/container";
import { contactLines, getSiteContent } from "@/lib/content";

export const metadata = {
  title: "Start a Conversation",
  description: "Contact DIXIT about bespoke design, collections, styling, and personal fashion enquiries.",
};

export default async function ConsultationPage({ searchParams }: { searchParams: Promise<{ interest?: string | string[] }> }) {
  const { interest } = await searchParams;
  return (
    <main>
      <section className="bg-kd-black py-14 text-kd-white md:py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.55fr_1.45fr]">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">Get in Touch</p>
            <div>
              <h1 className="font-display text-[clamp(3.25rem,8vw,6.5rem)] font-medium leading-[0.85] tracking-[-0.04em]">Book a <span className="italic text-kd-gold">consultation.</span></h1>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-kd-cream py-20 text-kd-black md:py-28">
        <Container className="grid gap-14 lg:grid-cols-[0.65fr_1.35fr] lg:gap-20">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">Your Enquiry</p>
            <p className="mt-6 max-w-sm text-sm leading-7 text-kd-gray">A few details and we’ll take it from there.</p>
          </aside>
          <ConsultationForm interest={typeof interest === "string" ? interest.slice(0, 200) : ""} minDate={new Date().toISOString().slice(0, 10)} whatsappNumbers={contactLines((await getSiteContent()).contact).filter((l) => l.whatsapp).map((l) => ({ label: l.label, number: l.phone, whatsapp: l.whatsapp }))} />
        </Container>
      </section>
    </main>
  );
}
