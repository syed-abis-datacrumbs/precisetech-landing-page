"use client";

import { useState } from "react";
import { SomaLogo } from "./SomaLogo";

interface HeroSectionProps {
  onShowToast: (message: string) => void;
}

const NAV_LINKS = [
  { label: "Home", href: "#", active: true },
  { label: "Services", href: "#coverage", active: false },
  { label: "About", href: "#about", active: false },
  { label: "Plans", href: "#plans", active: false },
  { label: "Benefits", href: "#connectivity", active: false },
  { label: "Contact", href: "#contact-form", active: false },
];

export function HeroSection({ onShowToast }: HeroSectionProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section className="relative w-full bg-dark-panel border-b border-dark-panel-border overflow-hidden">
      <div className="relative max-w-[1280px] mx-auto px-gutter-md md:px-page-margin pt-gutter-lg pb-gutter-xl">
        {/* Subtle warm ambient glow top-right */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-accent/10 blur-3xl"
          aria-hidden="true"
        />

      {/* Top Navigation Bar */}
      <header className="relative z-10 flex flex-wrap items-center justify-between gap-gutter-md pb-10">
        <SomaLogo size={64} />

        {/* Center Nav Pill */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-1 rounded-full bg-dark-panel-elevated border border-dark-panel-border p-1"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={
                item.active
                  ? "rounded-full bg-on-dark-panel text-dark-panel px-4 py-1.5 font-label text-label-md transition-colors duration-state-change ease-state-change"
                  : "rounded-full px-4 py-1.5 font-label text-label-md text-on-dark-panel-muted hover:text-on-dark-panel transition-colors duration-state-change ease-state-change"
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#contact-form"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-dark-panel-border bg-dark-panel-elevated hover:border-accent text-on-dark-panel px-4 py-1.5 font-label text-label-md transition-colors duration-state-change ease-state-change"
          >
            <span>Check Availability</span>
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_forward
            </span>
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-full border border-dark-panel-border bg-dark-panel-elevated text-on-dark-panel hover:border-accent transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {mobileMenuOpen ? "close" : "menu"}
            </span>
          </button>
        </div>

        {/* Mobile Nav Dropdown */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="lg:hidden w-full flex flex-wrap items-center gap-1.5 rounded-lg bg-dark-panel-elevated border border-dark-panel-border p-2 animate-toast-enter"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={
                  item.active
                    ? "rounded-full bg-on-dark-panel text-dark-panel px-3.5 py-1.5 font-label text-label-md"
                    : "rounded-full px-3.5 py-1.5 font-label text-label-md text-on-dark-panel-muted hover:text-on-dark-panel"
                }
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero 2-Column Content */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center pb-12">
        {/* Left Copy */}
        <div className="lg:col-span-7 flex flex-col items-start gap-gutter-lg">
          <div className="hidden md:inline-flex items-center gap-2 animate-fade-up">
            <span className="relative flex h-2 w-2" role="status" aria-label="100% Fiber Optic">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
            </span>
            <span className="font-label text-label-sm uppercase text-on-dark-panel-muted">
              Ultra-Fast Pure Fiber Internet · D.C., Maryland &amp; Virginia
            </span>
          </div>

          <h1
            className="font-headline text-display-lg-mobile md:text-display-lg text-on-dark-panel text-balance animate-fade-up"
            style={{ animationDelay: "70ms" }}
          >
            Connect your whole home at <span className="text-accent">gigabit</span> speed—without a single drop.
          </h1>

          <p
            className="font-body text-body-lg text-on-dark-panel-muted max-w-prose text-pretty animate-fade-up"
            style={{ animationDelay: "140ms" }}
          >
            Plans from 300 Mbps to 5 Gig starting at $30/mo — with 2 months free, router included, and 24/7 local support.
          </p>

          <div
            className="flex flex-wrap items-center gap-gutter-md pt-1 animate-fade-up"
            style={{ animationDelay: "210ms" }}
          >
            <a
              href="#plans"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent text-on-accent hover:bg-accent-hover hover:-translate-y-0.5 px-6 py-3 font-label text-label-lg transition-all duration-state-change ease-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>View Fiber Plans</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </a>

            <button
              type="button"
              onClick={() => onShowToast("Call or text (747) 307-3800 — 24/7 PreciseTech support.")}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-dark-panel-border bg-dark-panel-elevated text-on-dark-panel hover:border-accent hover:-translate-y-0.5 px-5 py-3 font-label text-label-lg transition-all duration-state-change ease-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px] text-accent" aria-hidden="true">
                call
              </span>
              <span>Call (747) 307-3800</span>
            </button>
          </div>
        </div>

        {/* Right Photo Card */}
        <div className="lg:col-span-5 animate-fade-up" style={{ animationDelay: "160ms" }}>
          <div className="relative rounded-lg overflow-hidden border border-dark-panel-border bg-dark-panel-elevated aspect-[16/10] lg:aspect-[4/5] max-h-[460px] w-full">
            <img
              src="/images/image_1.png"
              alt="Modern residential building connected to PreciseTech pure fiber network"
              className="w-full h-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-dark-panel via-dark-panel/25 to-transparent"
              aria-hidden="true"
            />

            {/* Top-left Location Pill */}
            <div className="absolute top-4 left-4">
              <span
                role="status"
                className="inline-flex items-center gap-2 rounded-full bg-dark-panel/90 border border-dark-panel-border px-3 py-1 font-label text-label-md text-on-dark-panel"
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                </span>
                <span>DMV Local · 24/7 Team</span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 3-Column Feature Strip */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-gutter-lg pt-4 border-t border-dark-panel-border">
        <a
          href="#plans"
          className="block border-t-2 border-accent pt-4 pr-4 hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change ease-state-change"
        >
          <header>
            <h2 className="font-headline text-title-lg text-on-dark-panel tabular-nums mb-1">
              $30/mo
            </h2>
            <p className="font-body text-body-sm text-on-dark-panel-muted">
              300 Mbps plan with router included and 3-year price guarantee.
            </p>
          </header>
        </a>

        <a
          href="#about"
          className="block border-t border-dark-panel-border pt-4 pr-4 hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change ease-state-change"
        >
          <header>
            <h2 className="font-headline text-title-lg text-on-dark-panel mb-1">
              Up to 5.3 Gbps
            </h2>
            <p className="font-body text-body-sm text-on-dark-panel-muted">
              Pure fiber speeds with Whole-Home Wi-Fi &amp; 5-year price guarantee.
            </p>
          </header>
        </a>

        <a
          href="#contact-form"
          className="block border-t border-dark-panel-border pt-4 pr-4 hover:opacity-90 hover:-translate-y-0.5 transition-all duration-state-change ease-state-change"
        >
          <header>
            <h2 className="font-headline text-title-lg text-on-dark-panel mb-1">
              24/7 Support
            </h2>
            <p className="font-body text-body-sm text-on-dark-panel-muted">
              Real specialists available around the clock at (747) 307-3800.
            </p>
          </header>
        </a>
      </div>
      </div>
    </section>
  );
}

