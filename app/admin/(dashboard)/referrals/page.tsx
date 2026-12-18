import Link from "next/link";
import { PageHeader, Panel, adminButtonOutline } from "@/components/admin/ui";
import { formatDate, requireStaff } from "@/lib/admin";
import { REFERRED_LEAD, STANDARD_LEAD, formatCedis } from "@/lib/referral";
import { loadReferrals, todayInAccra } from "@/lib/referrals-admin";
import { deleteEarning, payOutCode, setEarningPaid, setReferralCodeActive } from "./actions";
import { AddCodeForm, RecordOrderForm } from "./forms";

export const metadata = { title: "Referrals" };

export default async function ReferralsPage() {
  const { supabase, role } = await requireStaff();
  const isSuper = role === "super_admin";
  const [{ ok, codes, earnings }, enquiries] = await Promise.all([
    loadReferrals(supabase),
    supabase.from("consultation_requests").select("referral_code").not("referral_code", "is", null),
  ]);

  const enquiryCount = new Map<string, number>();
  for (const r of (enquiries.data ?? []) as { referral_code: string }[]) enquiryCount.set(r.referral_code, (enquiryCount.get(r.referral_code) ?? 0) + 1);

  const rows = codes.map((c) => {
    const mine = earnings.filter((e) => e.code_id === c.id);
    const owed = mine.filter((e) => !e.paid_out_at).reduce((s, e) => s + e.amount_ghs, 0);
    const paid = mine.filter((e) => e.paid_out_at).reduce((s, e) => s + e.amount_ghs, 0);
    return { ...c, orders: mine.length, owed, paid, enquiries: enquiryCount.get(c.code) ?? 0 };
  });
  const totalOwed = rows.reduce((s, r) => s + r.owed, 0);
  const codeById = new Map(codes.map((c) => [c.id, c]));

  return (
    <>
      <PageHeader eyebrow="Influencers" title="Referrals" />

      {!ok && (
        <p className="mb-6 border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-950" role="alert">
          Referrals need a quick database update before they can be used. Apply the latest migration, then refresh.
        </p>
      )}

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <Panel className="p-5"><p className="kd-label">Active codes</p><p className="font-display text-4xl">{codes.filter((c) => c.active).length}</p></Panel>
        <Panel className="p-5"><p className="kd-label">Paid orders from referrals</p><p className="font-display text-4xl">{earnings.length}</p></Panel>
        <Panel className="p-5"><p className="kd-label">Owed to influencers</p><p className="font-display text-4xl">{formatCedis(totalOwed)}</p></Panel>
      </div>

      <div className="grid gap-8 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-8">
          <Panel>
            <div className="border-b border-kd-black/10 px-6 py-4">
              <h2 className="font-display text-2xl">Codes</h2>
              <p className="mt-1 text-xs text-kd-gray">Clients pay the normal price. With a code their order is made in {REFERRED_LEAD} instead of {STANDARD_LEAD}, and the influencer earns each time that client pays.</p>
            </div>
            {rows.length ? (
              <ul className="divide-y divide-kd-black/10">
                {rows.map((r) => (
                  <li key={r.id} className="px-6 py-5">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="min-w-0">
                        <p className="font-medium">
                          <span className="mr-2 rounded bg-kd-warm-gold px-2 py-0.5 font-mono text-sm">{r.code}</span>
                          {r.influencer_name}
                          {!r.active && <span className="ml-2 rounded-full bg-neutral-200 px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-neutral-700">Off</span>}
                        </p>
                        <p className="mt-1 text-xs text-kd-gray">
                          {formatCedis(r.payout_ghs)} per paid order{r.contact && ` · ${r.contact}`} · link: <span className="select-all font-mono text-kd-black">dixitgh.com/?code={r.code}</span>
                        </p>
                      </div>
                      <div className="text-right text-sm">
                        <p><span className="text-kd-gray">Owed</span> <strong>{formatCedis(r.owed)}</strong></p>
                        <p className="text-xs text-kd-gray">Paid {formatCedis(r.paid)}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
                      <Link href={`/admin/enquiries?referral=${r.code}`} className="underline-offset-2 hover:underline">{r.enquiries} {r.enquiries === 1 ? "enquiry" : "enquiries"}</Link>
                      <span className="text-kd-gray">{r.orders} paid {r.orders === 1 ? "order" : "orders"}</span>
                      {isSuper && r.owed > 0 && (
                        <form action={payOutCode.bind(null, r.id)}><button className="font-semibold text-emerald-800 underline-offset-2 hover:underline">Mark {formatCedis(r.owed)} as paid out</button></form>
                      )}
                      {isSuper && (
                        <form action={setReferralCodeActive.bind(null, r.id, !r.active)}><button className="underline-offset-2 hover:underline">{r.active ? "Switch off" : "Switch on"}</button></form>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="px-6 py-6 text-sm text-kd-gray">No codes yet.{isSuper ? " Add the first one on the right." : " A super admin can add them."}</p>
            )}
          </Panel>

          <Panel>
            <div className="border-b border-kd-black/10 px-6 py-4">
              <h2 className="font-display text-2xl">Paid orders</h2>
              <p className="mt-1 text-xs text-kd-gray">Each one earns the influencer their payout. Record an order once the client has paid.</p>
            </div>
            {earnings.length ? (
              <ul className="divide-y divide-kd-black/10">
                {earnings.map((e) => {
                  const c = codeById.get(e.code_id);
                  return (
                    <li key={e.id} className="flex flex-wrap items-center gap-4 px-6 py-4">
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          {e.enquiry_id ? <Link href={`/admin/enquiries/${e.enquiry_id}`} className="underline-offset-2 hover:underline">{e.client_name}</Link> : e.client_name}
                          {e.order_note && <span className="font-normal text-kd-gray"> · {e.order_note}</span>}
                        </p>
                        <p className="text-xs text-kd-gray">{formatDate(e.ordered_on)} · {c?.code} · {formatCedis(e.amount_ghs)}</p>
                      </div>
                      <span className={`rounded-full px-2.5 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.08em] ${e.paid_out_at ? "bg-emerald-100 text-emerald-900" : "bg-amber-100 text-amber-900"}`}>
                        {e.paid_out_at ? `Paid out ${formatDate(e.paid_out_at)}` : "Owed"}
                      </span>
                      {isSuper && (
                        <div className="flex gap-3 text-xs">
                          <form action={setEarningPaid.bind(null, e.id, !e.paid_out_at)}><button className="underline-offset-2 hover:underline">{e.paid_out_at ? "Undo" : "Mark paid out"}</button></form>
                          {!e.paid_out_at && <form action={deleteEarning.bind(null, e.id)}><button className="text-red-700 underline-offset-2 hover:underline">Remove</button></form>}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="px-6 py-6 text-sm text-kd-gray">No paid orders recorded yet.</p>
            )}
          </Panel>
        </div>

        <div className="space-y-8">
          {isSuper && (
            <Panel className="p-6">
              <h2 className="font-display mb-4 text-2xl">Add an influencer</h2>
              <AddCodeForm />
            </Panel>
          )}
          {codes.length > 0 && (
            <Panel className="p-6">
              <h2 className="font-display mb-1 text-2xl">Record a paid order</h2>
              <p className="mb-4 text-xs text-kd-gray">For clients who came through WhatsApp or in person. If they sent an enquiry, record it from the enquiry instead so it’s linked.</p>
              <RecordOrderForm codes={codes.filter((c) => c.active)} today={todayInAccra()} />
            </Panel>
          )}
          <Panel className="p-6 text-sm leading-6 text-kd-gray">
            <h2 className="font-display text-xl text-kd-black">How it works</h2>
            <ol className="mt-2 list-decimal space-y-1.5 pl-5">
              <li>Add the influencer and give them their link.</li>
              <li>Visitors from the link see a banner with the code, and it’s filled in on the enquiry form and the WhatsApp message.</li>
              <li>When a referred client pays, record the order. Repeat orders count too.</li>
              <li>Pay the influencer, then mark it as paid out.</li>
            </ol>
            <Link href="/admin/enquiries" className={`${adminButtonOutline} mt-4`}>Go to enquiries</Link>
          </Panel>
        </div>
      </div>
    </>
  );
}
