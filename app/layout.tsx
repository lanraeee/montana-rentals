import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Montana Rentals — Private Helicopters, Jets, Superyachts & Prestige Cars",
  description:
    "Montana Rentals offers bespoke private helicopter, jet, superyacht and prestige car charters for the discerning few. Explore our exclusive membership tiers.",
  keywords: "private aviation, helicopter charter, private jet, superyacht, prestige car rental, luxury travel, Montana Rentals",
  openGraph: {
    title: "Montana Rentals — Above & Beyond",
    description: "Curated private aviation, superyachts and prestige cars for the discerning few.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
