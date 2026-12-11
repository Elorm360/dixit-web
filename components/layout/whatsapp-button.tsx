import { WhatsAppMenu } from "@/components/ui/whatsapp-menu";
import type { WhatsAppLink } from "@/lib/content";

/** The floating WhatsApp button. With two numbers it asks which one to message. */
export function WhatsAppButton({ links }: { links: WhatsAppLink[] }) {
  return <WhatsAppMenu links={links} variant="fab" />;
}
