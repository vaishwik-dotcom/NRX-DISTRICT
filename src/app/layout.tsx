import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { ClientShell } from "@/components/layout/ClientShell";

const sora = Sora({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sora",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#111311",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://nrxdistrict.com"),
  title: {
    default: "NRX.DISTRICT — PLAY BEYOND THE GRID. | Hyderabad Gaming Destination",
    template: "%s | NRX.DISTRICT — Hyderabad",
  },
  description:
    "NRX.DISTRICT is an upcoming 6,250 sq. ft. premium urban gaming, esports, creator and lifestyle destination at Central Plaza, Somajiguda, Hyderabad. Powered by NOLAG. By NRX.",
  keywords: [
    "NRX.DISTRICT",
    "NRX District Hyderabad",
    "Gaming Destination Hyderabad",
    "Esports Somajiguda",
    "Streamer Cabins Hyderabad",
    "Sim Racing Hyderabad",
    "PS5 Gaming Lounge Hyderabad",
    "Powered by NOLAG",
    "NRX",
  ],
  openGraph: {
    title: "NRX.DISTRICT — PLAY BEYOND THE GRID.",
    description:
      "More Than A Café. A Gaming District. 6,250 sq. ft. at Central Plaza, Somajiguda, Hyderabad. High-end PCs, 7 PS5 consoles, Sim Racing, 5 Streamer Cabins, 5 Sleeping Pods.",
    url: "https://nrxdistrict.com",
    siteName: "NRX.DISTRICT",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/zones/pc-district.jpg",
        width: 1280,
        height: 720,
        alt: "NRX.DISTRICT — Play Beyond The Grid — Somajiguda, Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NRX.DISTRICT — PLAY BEYOND THE GRID.",
    description:
      "6,250 sq. ft. premium urban gaming, esports and creator destination coming to Central Plaza, Somajiguda, Hyderabad.",
    images: ["/images/zones/pc-district.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sora.variable} dark`}>
      <body className="bg-[#111311] text-[#F1F0E8] antialiased selection:bg-[#B7F529] selection:text-[#111311]">
        <ClientShell>{children}</ClientShell>
      </body>
    </html>
  );
}
