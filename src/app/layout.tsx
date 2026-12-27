import type { Metadata } from "next";
import { DM_Sans, Space_Mono, Syne } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import "./globals.css";

const display = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["700", "800"] });
const body = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["400", "600", "700"] });
const mono = Space_Mono({ variable: "--font-space-mono", subsets: ["latin"], weight: ["400", "700"] });

export const metadata: Metadata = {
  title: { default: "Kachori Club: Jaipur food guide", template: "%s | Kachori Club" },
  description: "Must-try dishes, new openings and walkable food trails in Jaipur, picked from what food guides agree on.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-surface font-sans text-on-surface">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
