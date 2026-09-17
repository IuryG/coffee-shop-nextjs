import type { Metadata, Viewport } from "next";
import { Boldonse, Cabin_Condensed, Oswald } from "next/font/google";
import "./globals.css";

const boldonse = Boldonse({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-boldonse",
  display: "swap",
});

// Bayon has no accented Latin glyphs, so PT-BR text fell back mid-word.
// Oswald keeps the condensed all-caps voice and ships latin-ext + vietnamese.
const oswald = Oswald({
  weight: "500",
  subsets: ["latin", "latin-ext"],
  variable: "--font-ui",
  display: "swap",
});

const cabinCondensed = Cabin_Condensed({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cabin",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Coffee — Seu ritual diário de café",
  description:
    "Na Coffee, cada xícara nasce de grãos selecionados. Um bom café é mais que um momento para pausar, conversar e aproveitar a vida.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#49291c",
};

const fontVariables = [
  boldonse.variable,
  oswald.variable,
  cabinCondensed.variable,
].join(" ");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={fontVariables}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
