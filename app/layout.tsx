import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { business, homeMeta, siteUrl } from "@/content/site";
import { motionBoot } from "@/lib/motion-boot";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
  variable: "--font-display",
});
const body = Instrument_Sans({ subsets: ["latin"], display: "swap", variable: "--font-body" });

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: homeMeta.title, template: homeMeta.titleTemplate },
  description: homeMeta.description,
  openGraph: { type: "website", locale: "en_US", siteName: business.name },
};

export const viewport: Viewport = { themeColor: "#FFF6EA" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The boot script adds classes to <html> before React hydrates.
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionBoot }} />
      </head>
      {/* ScrollTrigger touches the style attribute on <body> as it loads. */}
      <body suppressHydrationWarning>
        <SmoothScroll>
          <Nav />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
