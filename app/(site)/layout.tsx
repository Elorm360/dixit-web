import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { WhatsAppButton } from "@/components/layout/whatsapp-button";
import { ReferralCapture } from "@/components/referral/referral-capture";
import { getJournalPosts, getNavigation, getSiteContent, whatsappLinks } from "@/lib/content";
import { getVisitorMoney } from "@/lib/currency";

export default async function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const [{ contact }, posts, money] = await Promise.all([getSiteContent(), getJournalPosts(), getVisitorMoney()]);
  const navigation = getNavigation(posts.length > 0);

  return (
    <>
      <div className="flex min-h-screen flex-col">
        <ReferralCapture />
        <SiteHeader navigation={navigation} currency={money.code} />
        <div className="flex-1">{children}</div>
        <SiteFooter navigation={navigation} contact={contact} />
      </div>
      <WhatsAppButton links={whatsappLinks(contact, "Hello DIXIT, I’d like to make an enquiry.")} />
    </>
  );
}
