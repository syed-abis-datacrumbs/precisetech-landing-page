"use client";

import { useEffect, useState } from "react";

export interface PlanOption {
  id: string;
  name: string;
  badgeLeft: string;
  badgeRight: string;
  description: string;
  price: string;
  wasPrice: string;
  tags: string[];
  image: string;
  imageAlt: string;
}

export const PLANS: PlanOption[] = [
  {
    id: "300 Mbps",
    name: "300 Mbps",
    badgeLeft: "Up to 300 Mbps",
    badgeRight: "3-Yr Guarantee",
    description: "Reliable everyday fiber internet with router included and 3-year price lock.",
    price: "$30",
    wasPrice: "$40/mo",
    tags: ["2 months free", "Router included", "3-yr guarantee"],
    image: "/images/image_3.png",
    imageAlt: "Customer working comfortably at home with 300 Mbps fiber",
  },
  {
    id: "500 Mbps",
    name: "500 Mbps",
    badgeLeft: "Up to 500 Mbps",
    badgeRight: "3-Yr Guarantee",
    description: "Smooth 4K streaming, video calls, and multi-device connectivity with router included.",
    price: "$65",
    wasPrice: "$75/mo",
    tags: ["2 months free", "Router included", "3-yr guarantee"],
    image: "/images/image_4.png",
    imageAlt: "Woman smiling at laptop in modern home office with 500 Mbps fiber",
  },
  {
    id: "1 Gig",
    name: "1 Gig",
    badgeLeft: "Up to 940 Mbps",
    badgeRight: "Popular",
    description: "Router & Whole-Home Wi-Fi included, plus free router upgrade after 3 years ($50 value).",
    price: "$80",
    wasPrice: "$90/mo",
    tags: ["2 months free", "Whole-Home Wi-Fi", "5-yr guarantee"],
    image: "/images/image_5.png",
    imageAlt: "Friends cheering together at home with 1 Gig fiber",
  },
  {
    id: "2 Gig",
    name: "2 Gig",
    badgeLeft: "Up to 2.3 Gbps",
    badgeRight: "5-Yr Guarantee",
    description: "Whole-Home Wi-Fi, free router upgrade after 3 years, and Digital Secure Home Plus.",
    price: "$90",
    wasPrice: "$100/mo",
    tags: ["2 months free", "Digital Secure Home+", "5-yr guarantee"],
    image: "/images/image_3.png",
    imageAlt: "Ultra-fast 2 Gig home fiber setup",
  },
  {
    id: "5 Gig",
    name: "5 Gig",
    badgeLeft: "Up to 5.3 Gbps",
    badgeRight: "Max Speed",
    description: "Maximum speed with Router & Whole-Home Wi-Fi and Digital Secure Home Plus ($5.99/mo savings).",
    price: "$100",
    wasPrice: "$110/mo",
    tags: ["2 months free", "Digital Secure Home+", "5-yr guarantee"],
    image: "/images/image_4.png",
    imageAlt: "Maximum 5 Gig fiber internet for smart homes and creators",
  },
];

interface PlansSectionProps {
  onSelectPlan: (planName: string) => void;
}

export function PlansSection({ onSelectPlan }: PlansSectionProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [step, setStep] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const totalSteps = isMobile ? PLANS.length : PLANS.length - 2;
  const safeStep = Math.min(step, totalSteps);
  const slidePercent = isMobile ? 100 : 100 / 3;

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      setStep((prev) => (Math.min(prev, totalSteps) % totalSteps) + 1);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused, totalSteps, safeStep]);

  function updateStep(delta: number) {
    setStep((prev) => ((Math.min(prev, totalSteps) - 1 + delta + totalSteps) % totalSteps) + 1);
  }

  return (
    <section
      id="plans"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative w-full bg-dark-panel border-y border-dark-panel-border overflow-hidden py-12"
    >
      <div className="relative max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-10">
        {/* Subtle warm ambient glow */}
        <div
          className="pointer-events-none absolute -top-20 right-1/4 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
          aria-hidden="true"
        />

        {/* Header Row */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-on-dark-panel-muted">
                Home Internet Plans
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-dark-panel text-balance">
              Choose your perfect <span className="text-accent">fiber</span> plan.
            </h2>
          </div>

          <div className="lg:col-span-6 flex flex-col items-start lg:items-end gap-4">
            <p className="font-body text-body-md text-on-dark-panel-muted max-w-md lg:text-right text-pretty">
              Fast, reliable fiber internet from 300 Mbps to 5 Gig — get 2 months free, router included, and a multi-year price guarantee.
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => updateStep(-1)}
                aria-label="Previous plan"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-panel-border bg-dark-panel-elevated text-on-dark-panel hover:border-accent transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chevron_left
                </span>
              </button>
              <button
                type="button"
                onClick={() => updateStep(1)}
                aria-label="Next plan"
                className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-panel-border bg-dark-panel-elevated text-on-dark-panel hover:border-accent transition-colors duration-state-change ease-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  chevron_right
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* 3-Column Sliding Carousel Track (keeps all images mounted to prevent flash) */}
        <div className="relative z-10 overflow-hidden -mx-3">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${(safeStep - 1) * slidePercent}%)` }}
          >
            {PLANS.map((plan) => (
              <div key={plan.id} className="w-full md:w-1/3 shrink-0 px-3">
                <article className="group relative h-full min-h-[460px] rounded-lg border border-dark-panel-border overflow-hidden flex flex-col justify-between p-5 transition-all duration-state-change ease-state-change hover:border-accent/60 hover:-translate-y-0.5">
                  <img
                    src={plan.image}
                    alt={plan.imageAlt}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-panel via-dark-panel/80 to-dark-panel/25"
                    aria-hidden="true"
                  />

                  <header className="relative z-10 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-dark-panel/85 border border-dark-panel-border px-3 py-1 font-label text-label-md text-on-dark-panel">
                      {plan.badgeLeft}
                    </span>
                    <span className="rounded-full bg-dark-panel/85 border border-dark-panel-border px-3 py-1 font-label text-label-md text-on-dark-panel-muted">
                      {plan.badgeRight}
                    </span>
                  </header>

                  <div className="relative z-10 flex flex-col gap-4 mt-auto pt-32">
                    <div>
                      <h3 className="font-headline text-headline-sm text-on-dark-panel mb-1">
                        {plan.name}
                      </h3>
                      <p className="font-body text-body-sm text-on-dark-panel-muted">
                        {plan.description}
                      </p>
                    </div>
                    <div className="flex items-baseline gap-2.5">
                      <p className="font-headline text-headline-md text-on-dark-panel tabular-nums">
                        {plan.price}
                        <span className="font-body text-body-sm text-on-dark-panel-muted">/mo*</span>
                      </p>
                      <span className="font-body text-body-sm text-on-dark-panel-muted line-through tabular-nums">
                        was {plan.wasPrice}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {plan.tags.map((tag, idx) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-2.5 py-1 font-label text-label-sm ${
                            idx === 0
                              ? "bg-accent/15 border-accent/40 text-accent"
                              : "bg-dark-panel-elevated border-dark-panel-border text-on-dark-panel-muted"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <footer>
                      <button
                        type="button"
                        onClick={() => onSelectPlan(plan.name)}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent hover:bg-accent-hover px-5 py-2.5 font-label text-label-lg transition-colors duration-state-change ease-state-change cursor-pointer"
                      >
                        <span>Choose plan</span>
                        <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                          arrow_forward
                        </span>
                      </button>
                    </footer>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="relative z-10 flex items-center justify-between gap-gutter-md pt-2">
          <div className="flex items-center gap-3">
            <span className="font-label text-label-sm text-on-dark-panel-muted tabular-nums">
              0{safeStep} / 0{totalSteps}
            </span>
            <div className="w-24 h-1 rounded-full bg-dark-panel-border overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-state-change ease-state-change"
                style={{ width: `${(safeStep / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          <a href="#contact-form" className="inline-flex items-center gap-3 group">
            <span className="font-label text-label-md text-on-dark-panel group-hover:text-accent transition-colors duration-state-change ease-state-change">
              Compare all plans
            </span>
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent text-on-accent group-hover:bg-accent-hover transition-colors duration-state-change ease-state-change">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                arrow_forward
              </span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
