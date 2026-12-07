import type { Metadata, Viewport } from "next";
import "./globals.css";
import "@/styles/tempo-base.css";
import "@/styles/tempo.css";
import "@/styles/tempo-pages.css";
import "@/styles/tempo-mobile.css";
import "lenis/dist/lenis.css";
import { Footer } from "@/components/modules/Layout/Footer";
import { SiteShell } from "@/components/modules/Layout/SiteShell";
import { brand, display, labelMono, mono, sans } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Tempo Cold Brew · Slow coffee for fast days", template: "%s · Tempo Cold Brew" },
  description: "Arabica steeped in cold water for 18 hours, never heated and canned the same day. Six flavors, three tempos, shipped cold across the US.",
  openGraph: { type: "website", siteName: "Tempo Cold Brew", images: ["/images/media/lineup.jpg"] },
};

export const viewport: Viewport = { themeColor: "#0e0e0e" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={[sans.variable, mono.variable, display.variable, brand.variable, labelMono.variable].join(" ")}>
      <body>
        <SiteShell footer={<Footer />}>{children}</SiteShell>
      </body>
    </html>
  );
}
