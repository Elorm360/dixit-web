"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { WhatsAppMenu } from "@/components/ui/whatsapp-menu";
import { whatsappHref } from "@/lib/content";
import { ENQUIRY_SERVICES } from "@/lib/enquiry-status";
import { MEASUREMENTS, MEASUREMENT_UNITS } from "@/lib/measurements";
import { REFERRAL_PERK } from "@/lib/referral";
import { useReferral } from "@/components/referral/use-referral";

/** A WhatsApp number the visitor can message: label ("Ghana"), number as shown, digits. */
export type WhatsAppNumber = { label: string; number: string; whatsapp: string };

const serviceOptions = ENQUIRY_SERVICES;
const consultationOptions = ["Atelier", "Remote"] as const;

type SubmissionState = "idle" | "submitting" | "success" | "error";

function whatsappSummary(data: Record<string, string>) {
  const lines = [
    `Hello DIXIT, I just sent an enquiry on your website.`,
    `Name: ${data.full_name}`,
    `Service: ${data.service}`,
    data.interest && `Interested in: ${data.interest}`,
    `Occasion: ${data.occasion}`,
    data.event_date && `Event date: ${data.event_date}`,
    `Consultation: ${data.consultation_type}, ${data.preferred_date} at ${data.preferred_time}`,
    Object.keys(data).some((k) => k.startsWith("m_") && data[k]) && "My measurements are included in the enquiry.",
    data.referral_code && `Referral code: ${data.referral_code.toUpperCase()}`,
  ];
  return lines.filter(Boolean).join("\n");
}

export function ConsultationForm({ interest = "", minDate, whatsappNumbers }: { interest?: string; minDate: string; whatsappNumbers: WhatsAppNumber[] }) {
  const suggestedService = serviceOptions.find((o) => interest.toLowerCase().includes(o.toLowerCase()));
  const [submissionState, setSubmissionState] = useState<SubmissionState>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [sent, setSent] = useState<Record<string, string>>({});
  const measurementsRef = useRef<HTMLDetailsElement>(null);
  const referral = useReferral();

  // Arriving from the measurement guide (/consultation#measurements): open that section.
  useEffect(() => {
    if (window.location.hash === "#measurements" && measurementsRef.current) {
      measurementsRef.current.open = true;
      measurementsRef.current.scrollIntoView({ block: "start" });
    }
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmissionState("submitting");
    setErrorMessage("");

    const form = event.currentTarget;
    const payload = Object.fromEntries(
      [...new FormData(form)].map(([k, v]) => [k, String(v).trim()]),
    );

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We could not send your enquiry just now. Please try again.");

      setSent(payload);
      setSubmissionState("success");
      form.reset();
    } catch (error) {
      setSubmissionState("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again in a moment.");
    }
  }

  const links = (message: string) => whatsappNumbers.map((n) => ({ label: n.label, number: n.number, href: whatsappHref(n.whatsapp, message)! }));
  const successWhatsapp = links(whatsappSummary(sent));
  const errorWhatsapp = whatsappHref(whatsappNumbers[0]?.whatsapp ?? "", "Hello DIXIT, I'd like to make an enquiry.");

  if (submissionState === "success") {
    return (
      <div className="border border-kd-black/15 bg-kd-white p-8 md:p-12" role="status" aria-live="polite">
        <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-kd-gold-dark">Enquiry received</p>
        <h2 className="font-display mt-5 text-4xl font-medium md:text-5xl">Thank you for reaching out.</h2>
        <p className="mt-6 max-w-xl text-sm leading-7 text-kd-gray">Your enquiry has been sent to the DIXIT team. We will be in touch to discuss the next step.</p>
        {successWhatsapp.length > 0 && (
          <div className="mt-8">
            <p className="mb-4 text-sm text-kd-gray">Prefer to talk now? Send the same details to us on WhatsApp.</p>
            <WhatsAppMenu links={successWhatsapp} label="Continue on WhatsApp" />
          </div>
        )}
        <button type="button" onClick={() => setSubmissionState("idle")} className="mt-8 border-b border-kd-black pb-1 text-[0.68rem] font-semibold uppercase tracking-[0.2em]">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-12">
      <fieldset>
        <legend className="font-display text-3xl md:text-4xl">What brings you to DIXIT?</legend>
        <p className="mt-2 text-sm text-kd-gray">Choose the closest starting point.</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {serviceOptions.map((option) => (
            <label key={option} className="cursor-pointer">
              <input className="peer sr-only" type="radio" name="service" value={option} required defaultChecked={option === suggestedService} />
              <span className="flex min-h-14 items-center border border-kd-black/15 px-5 text-sm transition-colors peer-checked:border-kd-gold-dark peer-checked:bg-kd-warm-gold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-kd-gold-dark">{option}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="grid gap-6 md:grid-cols-2">
        <legend className="font-display mb-6 text-3xl md:text-4xl">Tell us a little more.</legend>
        {interest && (
          <label className="block md:col-span-2"><span className="kd-label">Interested in</span><input className="kd-input" name="interest" maxLength={200} defaultValue={interest} /></label>
        )}
        <label className="block"><span className="kd-label">Occasion or requirement</span><input className="kd-input" name="occasion" maxLength={200} placeholder="What do you have in mind?" required /></label>
        <label className="block"><span className="kd-label">Event date (if applicable)</span><input className="kd-input" type="date" name="event_date" min={minDate} /></label>
      </fieldset>

      <fieldset>
        <legend className="font-display text-3xl md:text-4xl">How would you like to connect?</legend>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {consultationOptions.map((option) => (
            <label key={option} className="cursor-pointer">
              <input className="peer sr-only" type="radio" name="consultation_type" value={option} required />
              <span className="flex min-h-14 items-center border border-kd-black/15 px-5 text-sm transition-colors peer-checked:border-kd-gold-dark peer-checked:bg-kd-warm-gold peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-kd-gold-dark">{option}</span>
            </label>
          ))}
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <label className="block"><span className="kd-label">Preferred date</span><input className="kd-input" type="date" name="preferred_date" min={minDate} required /></label>
          <label className="block"><span className="kd-label">Preferred time</span><input className="kd-input" type="time" name="preferred_time" required /></label>
        </div>
      </fieldset>

      <fieldset>
        <legend className="font-display text-3xl md:text-4xl">Your details.</legend>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <label className="block"><span className="kd-label">Full name</span><input className="kd-input" name="full_name" autoComplete="name" maxLength={120} required /></label>
          <label className="block"><span className="kd-label">Email</span><input className="kd-input" type="email" name="email" autoComplete="email" maxLength={254} required /></label>
          <label className="block"><span className="kd-label">Telephone / WhatsApp</span><input className="kd-input" type="tel" name="phone" autoComplete="tel" maxLength={40} required /></label>
          <label className="block"><span className="kd-label">Country / location</span><input className="kd-input" name="location" autoComplete="country-name" maxLength={120} required /></label>
          <label className="block md:col-span-2">
            <span className="kd-label">Referral code (optional)</span>
            <input key={referral ?? "none"} className="kd-input uppercase placeholder:normal-case sm:max-w-xs" name="referral_code" defaultValue={referral ?? ""} maxLength={20} autoComplete="off" autoCapitalize="characters" spellCheck={false} placeholder="From the person who recommended us" />
            <span className="mt-2 block text-xs text-kd-gray">Recommended by someone? Enter their code. {REFERRAL_PERK}</span>
          </label>
        </div>
      </fieldset>

      <details ref={measurementsRef} id="measurements" className="group scroll-mt-28 border border-kd-black/15 bg-kd-white/60">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 [&::-webkit-details-marker]:hidden">
          <span>
            <span className="font-display block text-2xl md:text-3xl">Add your measurements</span>
            <span className="mt-1 block text-sm text-kd-gray">Optional. Fill in what you can, or we’ll measure you at the consultation.</span>
          </span>
          <span className="text-2xl text-kd-gold-dark transition-transform group-open:rotate-45" aria-hidden="true">+</span>
        </summary>
        <div className="border-t border-kd-black/10 px-5 pb-6 pt-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <fieldset className="flex gap-2">
              <legend className="sr-only">Unit</legend>
              {MEASUREMENT_UNITS.map((u) => (
                <label key={u.value} className="cursor-pointer">
                  <input className="peer sr-only" type="radio" name="measure_unit" value={u.value} defaultChecked={u.value === "in"} />
                  <span className="flex min-h-10 items-center border border-kd-black/15 px-4 text-xs uppercase tracking-[0.16em] transition-colors peer-checked:border-kd-gold-dark peer-checked:bg-kd-warm-gold peer-focus-visible:outline-2 peer-focus-visible:outline-kd-gold-dark">{u.label}</span>
                </label>
              ))}
            </fieldset>
            <a href="/measurements" target="_blank" rel="noopener noreferrer" className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] underline underline-offset-4 hover:text-kd-gold-dark">How to measure ↗</a>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-4 sm:grid-cols-3">
            {MEASUREMENTS.map((m, i) => (
              <label key={m.key} className="block">
                <span className="kd-label">{i + 1}. {m.label}</span>
                <input className="kd-input" name={`m_${m.key}`} type="number" inputMode="decimal" step="0.1" min="0" max="300" />
              </label>
            ))}
          </div>
        </div>
      </details>

      <label className="block">
        <span className="font-display text-3xl md:text-4xl">Anything else we should know?</span>
        <textarea className="kd-input mt-6 min-h-36 resize-y" name="details" maxLength={3000} placeholder="Share your ideas, style preferences, or any useful context." />
      </label>

      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>Leave this field empty<input name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="border-t border-kd-black/15 pt-8">
        <Button type="submit" disabled={submissionState === "submitting"}>
          {submissionState === "submitting" ? "Sending enquiry…" : "Send your enquiry"}
        </Button>
        {submissionState === "error" && (
          <p className="mt-4 text-sm text-red-700" role="alert">
            {errorMessage}
            {errorWhatsapp && <> <a href={errorWhatsapp} className="underline">Message us on WhatsApp</a>.</>}
          </p>
        )}
        <p className="mt-4 max-w-lg text-xs leading-6 text-kd-gray">Your details are used only to respond to this enquiry and make your pieces. Please do not include payment information. <a href="/privacy" className="underline underline-offset-2">Privacy</a></p>
      </div>
    </form>
  );
}
