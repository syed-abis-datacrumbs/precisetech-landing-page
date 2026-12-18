"use client";

import { useEffect, useRef, useState } from "react";
import { RevealOnScroll } from "./RevealOnScroll";

interface FeatureCardData {
  number: string;
  icon: string;
  title: string;
  description: string;
  iconBg: string;
  dark: boolean;
}

const FEATURE_CARDS: FeatureCardData[] = [
  {
    number: "01",
    icon: "bolt",
    title: "Fiber Broadband",
    description:
      "Dedicated fiber-optic lines delivering consistent bandwidth with 99.9% uptime.",
    iconBg: "bg-accent text-on-accent",
    dark: false,
  },
  {
    number: "02",
    icon: "speed",
    title: "Ultra-Fast Speeds",
    description:
      "Symmetrical speeds from 200 Mbps up to 7 Gbps for 4K streaming, calls, and gaming.",
    iconBg: "bg-light-primary text-light-on-primary",
    dark: false,
  },
  {
    number: "03",
    icon: "router",
    title: "Free Installation",
    description:
      "Professional setup with zero hassle, router included, and no annual contracts.",
    iconBg: "bg-accent text-on-accent",
    dark: false,
  },
  {
    number: "04",
    icon: "support_agent",
    title: "24/7 Support",
    description:
      "Call or text +1 (747) 307-3800 anytime, day or night, for real specialist help.",
    iconBg: "bg-accent text-on-accent",
    dark: true,
  },
];

interface AnimatedStatProps {
  target: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  active: boolean;
}

function AnimatedStat({
  target,
  decimals = 0,
  prefix = "",
  suffix = "",
  active,
}: AnimatedStatProps) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = prefersReduced ? 0 : 900;
    const start = performance.now();
    let rafId = 0;

    function tick(now: number) {
      const progress = duration === 0 ? 1 : Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <>
      {prefix}
      {value.toFixed(decimals)}
      {suffix}
    </>
  );
}

function FeatureCard({ card }: { card: FeatureCardData }) {
  return (
    <article
      className={
        card.dark
          ? "h-full flex flex-col justify-between gap-6 rounded-lg bg-dark-panel border border-dark-panel-border p-6 hover:-translate-y-0.5 hover:border-accent/60 transition-all duration-state-change ease-state-change"
          : "h-full flex flex-col justify-between gap-6 rounded-lg bg-light-surface-container-low border border-light-outline-variant p-6 hover:-translate-y-0.5 hover:border-light-outline transition-all duration-state-change ease-state-change"
      }
    >
      <div className="flex items-start justify-between">
        <span
          className={`inline-flex items-center justify-center w-9 h-9 rounded-[8px] ${card.iconBg}`}
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            {card.icon}
          </span>
        </span>
        <span
          className={`font-label text-label-sm tabular-nums ${
            card.dark ? "text-on-dark-panel-muted" : "text-light-outline"
          }`}
        >
          {card.number}
        </span>
      </div>
      <header>
        <h3
          className={`font-headline text-title-lg mb-2 ${
            card.dark ? "text-on-dark-panel" : "text-light-on-surface"
          }`}
        >
          {card.title}
        </h3>
        <p
          className={`font-body text-body-sm ${
            card.dark
              ? "text-on-dark-panel-muted text-balance"
              : "text-light-on-surface-variant"
          }`}
        >
          {card.description}
        </p>
      </header>
    </article>
  );
}

export function AboutSection() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [mobileIndex, setMobileIndex] = useState(0);
  const [mobilePaused, setMobilePaused] = useState(false);

  useEffect(() => {
    if (mobilePaused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = setInterval(() => {
      setMobileIndex((prev) => (prev + 1) % FEATURE_CARDS.length);
    }, 3500);

    return () => clearInterval(timer);
  }, [mobilePaused]);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="flex flex-col gap-10">
      {/* 2-Column Intro Header */}
      <RevealOnScroll>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-end">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <div className="inline-flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-label text-label-sm uppercase text-light-outline">
                About Us · D.C., Maryland &amp; Virginia
              </span>
            </div>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
              Providing ultra-fast fiber internet across the DMV.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:pl-8">
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Precise Tech LLC eliminates buffering, hidden fees, and surprise rate hikes—helping homes and businesses across D.C., Maryland, and Virginia lock in multi-year pricing and get connected fast.
            </p>
          </div>
        </div>
      </RevealOnScroll>

      {/* Mobile Auto-Loop Carousel (< 640px) */}
      <div
        className="sm:hidden flex flex-col gap-4"
        onTouchStart={() => setMobilePaused(true)}
        onTouchEnd={() => setMobilePaused(false)}
        onMouseEnter={() => setMobilePaused(true)}
        onMouseLeave={() => setMobilePaused(false)}
      >
        <div className="overflow-hidden">
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${mobileIndex * 100}%)` }}
          >
            {FEATURE_CARDS.map((card) => (
              <div key={card.number} className="w-full shrink-0">
                <FeatureCard card={card} />
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center gap-2">
          {FEATURE_CARDS.map((card, index) => (
            <button
              key={card.number}
              type="button"
              onClick={() => setMobileIndex(index)}
              aria-label={`Show ${card.title}`}
              className={`h-1.5 rounded-full transition-all duration-state-change ease-state-change cursor-pointer ${
                mobileIndex === index ? "w-6 bg-accent" : "w-1.5 bg-light-outline-variant"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Desktop / Tablet 4-Column Feature Cards */}
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch">
        {FEATURE_CARDS.map((card, index) => (
          <RevealOnScroll key={card.number} delayMs={index * 70} className="h-full">
            <FeatureCard card={card} />
          </RevealOnScroll>
        ))}
      </div>

      {/* 4-Column Stats Row */}
      <div
        ref={statsRef}
        className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg pt-4 border-t border-light-outline-variant"
      >
        <div className="flex flex-col gap-1">
          <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
            <AnimatedStat target={99.9} decimals={1} suffix="%" active={statsVisible} />
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Fiber network uptime
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
            <AnimatedStat target={5.3} decimals={1} suffix=" Gbps" active={statsVisible} />
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Maximum fiber speed
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
            <AnimatedStat target={30} decimals={0} prefix="$" suffix="/mo" active={statsVisible} />
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Plans starting at
          </span>
        </div>

        <div className="flex flex-col gap-1">
          <div className="inline-flex items-center gap-1.5">
            <span className="font-headline text-headline-md text-light-on-surface tabular-nums">
              24/7
            </span>
            <span
              className="material-symbols-outlined text-[20px] text-accent"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              star
            </span>
          </div>
          <span className="font-body text-body-sm text-light-on-surface-variant">
            Dedicated specialist support
          </span>
        </div>
      </div>
    </section>
  );
}
