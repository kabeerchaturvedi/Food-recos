import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import "./globals.css";

const display = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["700", "800"] });
const body = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["400", "600", "700"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: { default: "Kachori Club: where to eat in Jaipur", template: "%s | Kachori Club" },
  description: "Jaipur's restaurants, street food and cafés, ranked by how many food guides and Reddit users recommend them.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-white font-sans text-base text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
