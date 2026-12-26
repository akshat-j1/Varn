import type { Metadata } from "next";
import { Mukta, Rozha_One } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const rozhaOne = Rozha_One({
  weight: "400",
  subsets: ["latin", "devanagari"],
  variable: "--font-rozha-one",
  display: "swap",
});

const mukta = Mukta({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "devanagari"],
  variable: "--font-mukta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Varn — Gehna Catalogue",
  description:
    "Asli gold jewellery ki saaf tasveerein, wajan, purity aur HUID details ek hi jagah.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${rozhaOne.variable} ${mukta.variable}`}>
      <body className="min-h-dvh bg-ivory font-sans text-ink antialiased flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
