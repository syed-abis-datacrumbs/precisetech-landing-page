const SERVICES = [
  { name: "Netflix", highlighted: true },
  { name: "Disney+", highlighted: false },
  { name: "YouTube 4K", highlighted: false },
  { name: "Hulu", highlighted: false },
  { name: "ESPN+", highlighted: false },
  { name: "Zoom", highlighted: false },
  { name: "PlayStation", highlighted: false },
  { name: "Xbox", highlighted: false },
];

export function CitiesStrip() {
  return (
    <section
      id="coverage"
      className="flex flex-col items-center gap-gutter-md py-2 border-b border-light-outline-variant pb-10 overflow-hidden"
    >
      <p className="font-label text-label-sm uppercase text-light-outline text-center">
        Built for Buffer-Free Streaming, Gaming &amp; Work
      </p>

      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <div className="animate-marquee">
          {[0, 1, 2, 3].map((dupIndex) => (
            <ul
              key={dupIndex}
              aria-hidden={dupIndex > 0}
              className="flex items-center gap-x-12 pr-12 shrink-0"
            >
              {SERVICES.map((service) => (
                <li
                  key={`${dupIndex}-${service.name}`}
                  className={`font-headline text-title-md whitespace-nowrap ${
                    service.highlighted
                      ? "text-light-on-surface"
                      : "text-light-on-surface-variant"
                  }`}
                >
                  {service.name}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
