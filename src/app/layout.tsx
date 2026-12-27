import type { Metadata } from "next";
import { Mukta, Rozha_One } from "next/font/google";
import "./globals.css";

const body = Mukta({ variable: "--font-mukta", subsets: ["latin"], weight: ["400", "600"] });
const display = Rozha_One({ variable: "--font-rozha", subsets: ["latin"], weight: "400" });

export const metadata: Metadata = {
  title: "What to eat in Jaipur",
  description: "Must-try dishes and restaurants in Jaipur, scored from what people say online.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable} antialiased`}>
      <body className="min-h-dvh bg-white font-sans text-maroon">{children}</body>
    </html>
  );
}
