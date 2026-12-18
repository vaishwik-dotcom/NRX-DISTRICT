import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { ClientShell } from "@/components/layout/ClientShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { AnalyticsProvider } from "@/components/seo/AnalyticsProvider";
import {
  SITE_URL,
  buildGlobalGraphJsonLd,
  getRouteMetadata,
} from "@/lib/seo";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
  adjustFontFallback: true,
});

export const viewport: Viewport = {
  themeColor: "#111311",
  width: "device-width",
  initialScale: 1,
};

const baseMeta = getRouteMetadata("/");
const gscToken = process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim();
const bingToken = process.env.NEXT_PUBLIC_BING_VERIFICATION?.trim();

export const metadata: Metadata = {
  ...baseMeta,
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "NRX DISTRICT | Premium Gaming Cafe & Esports Lounge in Hyderabad",
    template: "%s | NRX DISTRICT",
  },
  applicationName: "NRX DISTRICT",
  category: "Gaming & Esports Entertainment",
  verification: {
    ...(gscToken ? { google: gscToken } : {}),
    ...(bingToken ? { other: { "msvalidate.01": bingToken } } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${sora.variable} dark`}>
      <body
        className={`${sora.className} bg-[#111311] text-[#F1F0E8] antialiased selection:bg-[#B7F529] selection:text-[#111311]`}
      >
        <JsonLd data={buildGlobalGraphJsonLd()} />
        <ClientShell>{children}</ClientShell>
        <AnalyticsProvider />
      </body>
    </html>
  );
}
