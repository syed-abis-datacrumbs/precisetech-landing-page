import { SomaLogo } from "./SomaLogo";

export function FooterSection() {
  return (
    <footer className="w-full bg-dark-panel border-t border-dark-panel-border py-12">
      <div className="max-w-[1280px] mx-auto px-gutter-md md:px-page-margin flex flex-col gap-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-gutter-xl">
        {/* Brand Column */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <SomaLogo size={56} />
          <p className="font-body text-body-sm text-on-dark-panel-muted max-w-xs text-pretty">
            Ultra-fast pure fiber internet across Washington D.C., Maryland, and Virginia—with 24/7 support and locked-in multi-year pricing.
          </p>
        </div>

        {/* Plans Links */}
        <div className="lg:col-span-2 flex flex-col gap-3">
          <h3 className="font-label text-label-sm uppercase text-on-dark-panel-muted">
            Plans
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <a
                href="#plans"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                300 Mbps ($30/mo)
              </a>
            </li>
            <li>
              <a
                href="#plans"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                500 Mbps ($65/mo)
              </a>
            </li>
            <li>
              <a
                href="#plans"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                1 Gig ($80/mo)
              </a>
            </li>
            <li>
              <a
                href="#plans"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                2 Gig &amp; 5 Gig
              </a>
            </li>
          </ul>
        </div>

        {/* Coverage Links */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h3 className="font-label text-label-sm uppercase text-on-dark-panel-muted">
            Service Area
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <a
                href="#coverage"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                Washington D.C.
              </a>
            </li>
            <li>
              <a
                href="#coverage"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                Maryland &amp; Virginia
              </a>
            </li>
            <li>
              <a
                href="#coverage"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                Northern Virginia
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                2427 Sommers CT, Jessup, MD
              </a>
            </li>
          </ul>
        </div>

        {/* Support Links */}
        <div className="lg:col-span-3 flex flex-col gap-3">
          <h3 className="font-label text-label-sm uppercase text-on-dark-panel-muted">
            Support
          </h3>
          <ul className="flex flex-col gap-2">
            <li>
              <a
                href="#contact-form"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                Check Availability
              </a>
            </li>
            <li>
              <a
                href="tel:+17473073800"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                Call or Text (747) 307-3800
              </a>
            </li>
            <li>
              <a
                href="mailto:support@theprecisetech.us"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                support@theprecisetech.us
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="font-body text-body-sm text-on-dark-panel hover:text-accent transition-colors duration-state-change ease-state-change"
              >
                About Precise Tech LLC
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-dark-panel-border pt-6 flex flex-wrap items-center justify-between gap-4">
        <span className="font-body text-body-sm text-on-dark-panel-muted">
          © 2026 Precise Tech LLC. All rights reserved.
        </span>
        <span className="font-body text-body-sm text-on-dark-panel-muted">
          Jessup, MD · D.C., Maryland &amp; Virginia
        </span>
      </div>
      </div>
    </footer>
  );
}

