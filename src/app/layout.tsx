import type { Metadata } from "next";
import { DM_Sans, Syne } from "next/font/google";
import { Analytics } from "@/components/analytics";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { THEME_SCRIPT } from "@/lib/theme";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const display = Syne({ variable: "--font-syne", subsets: ["latin"], weight: ["700", "800"] });
const body = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["400", "600", "700", "800"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // "./" resolves to each page's own path, so every page names its address on the main domain.
  alternates: { canonical: "./" },
  title: { default: `${SITE_NAME}: where to eat in Jaipur`, template: `%s | ${SITE_NAME}` },
  description: "Jaipur's restaurants, street food and cafés, ranked by how many food guides and Reddit users recommend them.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} antialiased`} suppressHydrationWarning>
      <body className="flex min-h-dvh flex-col bg-paper font-sans text-[17px] leading-normal text-ink">
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
