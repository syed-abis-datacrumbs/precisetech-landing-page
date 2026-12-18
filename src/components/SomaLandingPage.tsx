"use client";

import { useState, useRef, useEffect } from "react";
import { HeroSection } from "./HeroSection";
import { CitiesStrip } from "./CitiesStrip";
import { AboutSection } from "./AboutSection";
import { PlansSection } from "./PlansSection";
import { ConnectivitySection } from "./ConnectivitySection";
import { InstallFormSection } from "./InstallFormSection";
import { FooterSection } from "./FooterSection";

export function SomaLandingPage() {
  const [selectedPlan, setSelectedPlan] = useState("1 Gig");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function showToast(msg: string) {
    setToastMessage(msg);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  }

  function handleSelectPlan(planName: string) {
    setSelectedPlan(planName);
    showToast(`${planName} selected — scroll down to check availability.`);
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      <main className="w-full flex flex-col gap-12 md:gap-section">
        <HeroSection onShowToast={showToast} />
        <div className="w-full max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-12 md:gap-section">
          <CitiesStrip />
          <AboutSection />
        </div>
        <PlansSection onSelectPlan={handleSelectPlan} />
        <div className="w-full max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-12 md:gap-section">
          <ConnectivitySection />
          <InstallFormSection
            selectedPlan={selectedPlan}
            onChangePlan={setSelectedPlan}
            onShowToast={showToast}
          />
        </div>
        <FooterSection />
      </main>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-dark-panel border border-dark-panel-border px-5 py-2.5 flex items-center gap-2.5 shadow-lg animate-toast-enter"
        >
          <span className="w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-label text-label-md text-on-dark-panel">
            {toastMessage}
          </span>
        </div>
      )}
    </div>
  );
}

