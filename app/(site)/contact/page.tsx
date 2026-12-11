import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { WhatsAppMenu } from "@/components/ui/whatsapp-menu";
import { contactLines, getSiteContent, whatsappHref, whatsappLinks } from "@/lib/content";

export const metadata = {
  title: "Contact",
  description: "Get in touch with DIXIT in Accra for bespoke, styling and fashion enquiries.",
};

const GREETING = "Hello DIXIT, I’d like to make an enquiry.";

export default async function ContactPage() {
  const { contact } = await getSiteContent();
  const lines = contactLines(contact);
  const whatsapp = whatsappLinks(contact, GREETING);
  const others = [
    contact.email && { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.instagram && { label: "Instagram", value: `@${contact.instagram}`, href: `https://instagram.com/${contact.instagram}` },
  ].filter(Boolean) as { label: string; value: string; href: string }[];
  const hasChannels = lines.length + others.length > 0;
  const linkClass = "text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-kd-gold-dark underline-offset-4 hover:underline";

  return (
    <main>
      <section className="bg-kd-black py-16 text-kd-white md:py-24">
        <Container>
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold">Contact DIXIT</p>
          <h1 className="font-display mt-5 text-[clamp(3.5rem,9vw,7.5rem)] font-medium leading-[0.85] tracking-[-0.04em]">Let’s <span className="italic text-kd-gold">talk.</span></h1>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/consultation">Send an enquiry</Button>
            <WhatsAppMenu links={whatsapp} label="Chat on WhatsApp" tone="outline" />
          </div>
        </Container>
      </section>
      <section className="bg-kd-cream py-14 text-kd-black md:py-20">
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">The Atelier</p>
            <h2 className="font-display mt-6 text-4xl md:text-5xl">{contact.city}.</h2>
            {contact.address.length > 0 && (
              <address className="mt-5 text-sm not-italic leading-7">{contact.address.map((l) => <span key={l} className="block">{l}</span>)}</address>
            )}
            <p className="mt-5 max-w-md text-sm leading-7 text-kd-gray">Consultations are by appointment, at the atelier or remotely.</p>
            {contact.hours && <p className="mt-3 text-sm leading-7">{contact.hours}</p>}
          </div>
          <div className="border-t border-kd-black/15 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">Reach Us</p>
            {hasChannels ? (
              <dl className="mt-6 divide-y divide-kd-black/15 border-y border-kd-black/15">
                {lines.map((l) => (
                  <div key={l.tel} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5">
                    <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-kd-gray">{l.label || "Telephone"}</dt>
                    <dd className="text-right">
                      <a href={`tel:${l.tel}`} className="font-display text-2xl hover:text-kd-gold-dark">{l.phone}</a>
                      <span className="mt-1 flex justify-end gap-4">
                        <a href={`tel:${l.tel}`} className={linkClass}>Call</a>
                        {l.whatsapp && <a href={whatsappHref(l.whatsapp, GREETING)!} target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp</a>}
                      </span>
                    </dd>
                  </div>
                ))}
                {others.map((c) => (
                  <div key={c.label} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 py-5">
                    <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-kd-gray">{c.label}</dt>
                    <dd><a href={c.href} className="font-display text-2xl hover:text-kd-gold-dark" {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{c.value}</a></dd>
                  </div>
                ))}
              </dl>
            ) : (
              <>
                <h2 className="font-display mt-6 text-4xl md:text-5xl">Tell us what you need.</h2>
                <p className="mt-5 max-w-md text-sm leading-7 text-kd-gray">Share your details, preferred meeting format and what you are looking for, and we will respond personally.</p>
                <Button href="/consultation" className="mt-8">Open consultation form</Button>
              </>
            )}
          </div>
        </Container>
      </section>
    </main>
  );
}
