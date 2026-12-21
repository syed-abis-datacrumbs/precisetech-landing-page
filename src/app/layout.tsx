import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Sans, Red_Hat_Mono } from "next/font/google";
import "./globals.css";
import { MetaPixel } from "@/components/MetaPixel";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "600"],
});

const redHatMono = Red_Hat_Mono({
  variable: "--font-red-hat-mono",
  subsets: ["latin"],
  weight: ["600"],
});

export const metadata: Metadata = {
  title: "PreciseTech — Ultra-Fast Pure Fiber Internet",
  description:
    "Experience blazing-fast, symmetrical fiber internet across D.C., Maryland & Virginia starting at $30/mo. Free installation, no annual contracts, and 24/7 support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${instrumentSans.variable} ${redHatMono.variable}`}
    >
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-light-background text-light-on-background font-body antialiased">
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
