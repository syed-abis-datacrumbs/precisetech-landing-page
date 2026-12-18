interface SomaLogoProps {
  size?: number;
}

export function SomaLogo({ size = 64 }: SomaLogoProps) {
  return (
    <a href="#" className="inline-flex items-center w-fit">
      <img
        src="/images/logo-new.png"
        alt="PreciseTech"
        className="w-auto object-contain shrink-0"
        style={{ height: size }}
      />
    </a>
  );
}
