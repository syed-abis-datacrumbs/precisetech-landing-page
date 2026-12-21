"use client";

import { useState, FormEvent } from "react";
import { trackMetaLead } from "@/components/MetaPixel";

interface InstallFormSectionProps {
  selectedPlan: string;
  onChangePlan: (plan: string) => void;
  onShowToast: (message: string) => void;
}

export function InstallFormSection({
  selectedPlan,
  onChangePlan,
  onShowToast,
}: InstallFormSectionProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [cep, setCep] = useState("");
  const [address, setAddress] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setFeedback("");
    setIsError(false);

    try {
      const res = await fetch("/api/submit-lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          zip: cep,
          plan: selectedPlan,
          address,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setIsError(true);
        setFeedback(data.error || "Something went wrong. Please call (747) 307-3800.");
        onShowToast("Failed to submit availability check. Please try again.");
        return;
      }

      setFeedback(
        `Request received for ${selectedPlan}. A PreciseTech specialist will contact you shortly or call (747) 307-3800.`
      );
      trackMetaLead(selectedPlan);
      onShowToast(`Availability check submitted for ${selectedPlan}.`);
      setName("");
      setPhone("");
      setCep("");
      setAddress("");
    } catch {
      setIsError(true);
      setFeedback("Network error while submitting. Please try again or call (747) 307-3800.");
      onShowToast("Network error submitting form.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id="contact-form"
      className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 sm:p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg md:gap-gutter-xl items-start"
    >
      {/* Left Context */}
      <div className="lg:col-span-5 flex flex-col items-start gap-gutter-md">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-label text-label-sm uppercase text-light-outline">
            Check Availability
          </span>
        </div>

        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
          Ready for faster, more reliable fiber internet?
        </h2>

        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          Send your address and preferred plan. Our local team verifies live fiber availability in your area and schedules your free installation.
        </p>

        <div className="hidden md:flex flex-col gap-3 pt-2">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-accent text-on-accent shrink-0">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                call
              </span>
            </span>
            <span className="font-body text-body-md text-light-on-surface tabular-nums">
              Call or Text: +1 (747) 307-3800
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-[8px] bg-light-primary text-light-on-primary shrink-0">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                schedule
              </span>
            </span>
            <span className="font-body text-body-md text-light-on-surface-variant">
              24/7 Support · support@theprecisetech.us
            </span>
          </div>
        </div>
      </div>

      {/* Right Form Card */}
      <div className="lg:col-span-7 rounded-lg bg-light-surface border border-light-outline-variant p-5 sm:p-6 md:p-8">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Full name
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Sarah Albert"
                className="w-full rounded-[8px] bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Phone number
              </span>
              <input
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(747) 307-3800"
                className="w-full rounded-[8px] bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                ZIP code
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined text-[18px] text-light-outline absolute left-3"
                  aria-hidden="true"
                >
                  location_on
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  required
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="20794"
                  className="w-full rounded-[8px] bg-light-surface-container-low border border-light-outline-variant pl-9 pr-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
                />
              </div>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface">
                Preferred plan
              </span>
              <select
                value={selectedPlan}
                onChange={(e) => onChangePlan(e.target.value)}
                className="w-full rounded-[8px] bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
              >
                <option value="300 Mbps">300 Mbps — $30/mo* (was $40)</option>
                <option value="500 Mbps">500 Mbps — $65/mo* (was $75)</option>
                <option value="1 Gig">1 Gig — $80/mo* (was $90)</option>
                <option value="2 Gig">2 Gig — $90/mo* (was $100)</option>
                <option value="5 Gig">5 Gig — $100/mo* (was $110)</option>
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-on-surface">
              Street address
            </span>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="2427 Sommers CT, Jessup, MD 20794"
              className="w-full rounded-[8px] bg-light-surface-container-low border border-light-outline-variant px-3.5 py-2.5 font-body text-body-md text-light-on-surface placeholder:text-light-outline focus:border-light-primary focus:outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-2">
            <span className="font-body text-body-sm text-light-on-surface-variant">
              2 months free · Free installation · No annual contracts
            </span>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent hover:bg-accent-hover px-6 py-3 font-label text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span>{isSubmitting ? "Submitting..." : "Check Availability"}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          {feedback && (
            <p
              className={`rounded-[8px] px-4 py-3 font-body text-body-sm animate-toast-enter ${
                isError
                  ? "bg-red-50 text-red-700 border border-red-200"
                  : "bg-light-secondary-container text-light-on-secondary-container"
              }`}
            >
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

