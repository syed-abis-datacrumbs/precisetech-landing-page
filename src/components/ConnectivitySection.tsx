const ORBITAL_DEVICES = [
  { label: "Smart TV", icon: "tv", position: "top-[7%] left-1/2 -translate-x-1/2" },
  { label: "Phone", icon: "smartphone", position: "top-[20%] right-[11%]" },
  { label: "Home Office", icon: "work", position: "top-1/2 -translate-y-1/2 right-[2%]" },
  { label: "Gaming", icon: "sports_esports", position: "bottom-[20%] right-[11%]" },
  { label: "Cameras", icon: "videocam", position: "bottom-[7%] left-1/2 -translate-x-1/2" },
  { label: "Tablet", icon: "tablet_mac", position: "bottom-[20%] left-[11%]" },
  { label: "Notebook", icon: "laptop_mac", position: "top-1/2 -translate-y-1/2 left-[2%]" },
  { label: "Smart Home", icon: "home_iot_device", position: "top-[20%] left-[8%]" },
];

export function ConnectivitySection() {
  return (
    <section
      id="connectivity"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center py-4"
    >
      {/* Left Copy */}
      <div className="lg:col-span-5 flex flex-col items-start gap-gutter-lg">
        <div className="inline-flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-label text-label-sm uppercase text-light-outline">
            Why Choose PreciseTech
          </span>
        </div>

        <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface text-balance">
          Upgrade your home with ultra-fast fiber internet.
        </h2>

        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          Experience ultra-reliable symmetrical speeds and low latency across every room, with router equipment included and 24/7 local support.
        </p>

        <ul className="flex flex-col gap-3">
          <li className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
            <span className="font-body text-body-md text-light-on-surface-variant">
              <strong className="font-semibold text-light-on-surface">
                Free installation
              </strong>{" "}
              with router equipment included and zero annual contracts.
            </span>
          </li>
          <li className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
            <span className="font-body text-body-md text-light-on-surface-variant">
              <strong className="font-semibold text-light-on-surface">
                Symmetrical speeds
              </strong>{" "}
              up to 7 Gbps for 4K streaming, video calls, and gaming.
            </span>
          </li>
          <li className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
            <span className="font-body text-body-md text-light-on-surface-variant">
              <strong className="font-semibold text-light-on-surface">
                24/7 specialist support
              </strong>{" "}
              via call or text at (747) 307-3800.
            </span>
          </li>
        </ul>

        <a href="#contact-form" className="inline-flex items-center gap-3 pt-2 group">
          <span className="font-label text-label-lg text-light-on-surface group-hover:text-light-secondary transition-colors duration-state-change ease-state-change">
            Check your address
          </span>
          <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-primary text-light-on-primary">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              arrow_forward
            </span>
          </span>
        </a>
      </div>

      {/* Right Radial Orbital Network Diagram */}
      <div className="lg:col-span-7 flex items-center justify-center">
        <div className="relative w-full max-w-[520px] aspect-square flex items-center justify-center">
          {/* Concentric Rings & Spokes SVG */}
          <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
            <circle cx="200" cy="200" r="150" fill="none" stroke="#E4E4E7" strokeWidth="1.2" />
            <circle
              cx="200"
              cy="200"
              r="100"
              fill="none"
              stroke="#EFEFF1"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              className="animate-orbit-dash"
            />
            <line x1="200" y1="50" x2="200" y2="350" stroke="#E4E4E7" strokeWidth="1" />
            <line x1="50" y1="200" x2="350" y2="200" stroke="#E4E4E7" strokeWidth="1" />
            <line x1="94" y1="94" x2="306" y2="306" stroke="#E4E4E7" strokeWidth="1" />
            <line x1="306" y1="94" x2="94" y2="306" stroke="#E4E4E7" strokeWidth="1" />
            {/* Animated golden fiber signal pulses along spokes */}
            <line x1="200" y1="200" x2="200" y2="50" stroke="#F5B800" strokeWidth="1.5" className="animate-signal-pulse" />
            <line x1="200" y1="200" x2="350" y2="200" stroke="#F5B800" strokeWidth="1.5" className="animate-signal-pulse" style={{ animationDelay: "0.7s" }} />
            <line x1="200" y1="200" x2="200" y2="350" stroke="#F5B800" strokeWidth="1.5" className="animate-signal-pulse" style={{ animationDelay: "1.4s" }} />
            <line x1="200" y1="200" x2="50" y2="200" stroke="#F5B800" strokeWidth="1.5" className="animate-signal-pulse" style={{ animationDelay: "2.1s" }} />
          </svg>

          {/* Center PreciseTech Router Node */}
          <div className="absolute z-10 w-16 h-16 sm:w-24 sm:h-24 rounded-lg bg-dark-panel border border-dark-panel-border flex items-center justify-center">
            <img
              src="/images/logo.png"
              alt="PreciseTech"
              width={56}
              height={56}
              className="w-10 h-10 sm:w-14 sm:h-14 object-contain"
            />
          </div>

          {/* 8 Orbital Device Nodes */}
          {ORBITAL_DEVICES.map((device) => (
            <div
              key={device.label}
              className={`absolute ${device.position} inline-flex items-center gap-1 sm:gap-1.5 rounded-full bg-light-surface border border-light-outline-variant px-2 py-1 sm:px-3 sm:py-1.5 hover:scale-105 hover:border-accent transition-all duration-state-change ease-state-change`}
            >
              <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-accent text-on-accent inline-flex items-center justify-center">
                <span className="material-symbols-outlined text-[11px] sm:text-[13px]" aria-hidden="true">
                  {device.icon}
                </span>
              </span>
              <span className="font-label text-[11px] sm:text-label-md text-light-on-surface whitespace-nowrap">
                {device.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

