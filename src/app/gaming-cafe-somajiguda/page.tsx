import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin, Train, Navigation } from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  BUSINESS_ENTITY,
  buildFaqJsonLd,
  getRouteMetadata,
  type FaqItem,
} from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/gaming-cafe-somajiguda");

const NEIGHBORHOOD_ROUTES = [
  {
    area: "Banjara Hills (Rd No. 1 / GVK One)",
    route: "Direct approach via Banjara Hills Rd No. 1 → Panjagutta / Raj Bhavan Road into Central Plaza, Somajiguda.",
    transit: "Short cab/auto hop or Punjagutta / Irrum Manzil Red Line Metro.",
  },
  {
    area: "Panjagutta & Ameerpet",
    route: "Straight down NH65 / Panjagutta Flyover corridor turning onto Raj Bhavan Road toward Yashoda Hospital Somajiguda.",
    transit: "Red Line Metro from Ameerpet / Punjagutta to Irrum Manzil Metro Station (~1 km walk/auto).",
  },
  {
    area: "Begumpet & Secunderabad Corridor",
    route: "Direct connection via Greenlands Flyover → Raj Bhavan Road straight to Central Plaza, Somajiguda.",
    transit: "Blue Line to Ameerpet interchange → 1–2 stops to Punjagutta / Irrum Manzil.",
  },
  {
    area: "Khairatabad & Necklace Road",
    route: "Direct northbound run up Raj Bhavan Road past Raj Bhavan directly to Central Plaza.",
    transit: "1 stop on Red Line Metro from Khairatabad to Irrum Manzil.",
  },
  {
    area: "Jubilee Hills",
    route: "Connect via Jubilee Hills Checkpost → Banjara Hills Rd No. 2 / Rd No. 1 into Somajiguda.",
    transit: "Blue Line Metro to Ameerpet → Red Line to Punjagutta / Irrum Manzil.",
  },
];

const SOMAJIGUDA_FAQS: FaqItem[] = [
  {
    question: "What is the exact address of NRX DISTRICT in Somajiguda?",
    answer:
      "NRX DISTRICT is located at Central Plaza, Raj Bhavan Road, Durga Nagar Colony, Somajiguda, Hyderabad, Telangana 500082, near Yashoda Hospital Somajiguda.",
  },
  {
    question: "Which Hyderabad Metro station is closest to NRX DISTRICT Somajiguda?",
    answer:
      "Irrum Manzil Metro Station on the Hyderabad Metro Red Line is the closest station (approximately 1 km from Central Plaza), with Punjagutta Metro Station and Khairatabad Metro Station also nearby.",
  },
  {
    question: "What facilities are inside the Somajiguda venue?",
    answer:
      "The 6,250 sq. ft. Central Plaza venue houses high-end PC gaming stations, 7 PlayStation 5 console bays, sim racing cockpits, 5 private streamer cabins, 5 recovery sleeping pods, District Cafe featuring Monster Energy, and a separate designated smoking area.",
  },
];

export default function GamingCafeSomajigudaPage() {
  return (
    <div className="bg-[#111311] text-[#F1F0E8]">
      <JsonLd data={buildFaqJsonLd(SOMAJIGUDA_FAQS)} />

      <Breadcrumbs
        items={[
          { name: "GAMING CAFE HYDERABAD", path: "/gaming-cafe-hyderabad" },
          { name: "SOMAJIGUDA", path: "/gaming-cafe-somajiguda" },
        ]}
      />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="inline-flex items-center gap-2 border border-[#B7F529]/50 bg-[#B7F529]/10 px-4 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.26em] text-[#B7F529]">
            <MapPin className="h-3.5 w-3.5" />
            <span>CENTRAL PLAZA · RAJ BHAVAN ROAD · SOMAJIGUDA 500082</span>
          </div>

          <h1 className="mt-6 max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.98]">
            GAMING CAFE &amp; ESPORTS LOUNGE IN{" "}
            <span className="text-[#B7F529]">SOMAJIGUDA, HYDERABAD.</span>
          </h1>

          <p className="mt-6 max-w-3xl text-base sm:text-lg leading-relaxed text-[#858B83]">
            Anchored at <strong className="text-[#F1F0E8]">Central Plaza on Raj Bhavan Road</strong>, NRX DISTRICT places 6,250 sq. ft. of competitive PC stations, seven PS5 lounges, sim racing rigs, five private streamer cabins, and five sleeping pods right at the junction of{" "}
            <strong className="text-[#F1F0E8]">
              Somajiguda, Banjara Hills, Panjagutta, Begumpet, and Khairatabad
            </strong>
            .
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/access"
              className="inline-flex items-center gap-3 bg-[#B7F529] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#111311] hover:bg-[#F1F0E8] clip-diagonal-btn"
            >
              <span>GET FOUNDING EARLY ACCESS</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a
              href={BUSINESS_ENTITY.googleMapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-track-event="directions_click"
              data-track-label="somajiguda_hero_directions"
              className="inline-flex items-center gap-3 border border-[#292D29] bg-[#141714] px-7 py-4 text-xs font-extrabold uppercase tracking-[0.2em] text-[#F1F0E8] hover:border-[#B7F529] hover:text-[#B7F529] clip-diagonal-btn"
            >
              <Navigation className="h-4 w-4 text-[#B7F529]" />
              <span>OPEN IN GOOGLE MAPS</span>
            </a>
          </div>
        </div>
      </section>

      {/* Embedded Map + Verified Landmarks & Metro Transit */}
      <section className="border-b border-[#292D29] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
                01 / VERIFIED ADDRESS & LANDMARKS
              </div>
              <h2 className="text-3xl font-extrabold uppercase">
                CENTRAL PLAZA, SOMAJIGUDA.
              </h2>

              <div className="border border-[#292D29] bg-[#141714] p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B7F529]">
                  OFFICIAL VENUE ADDRESS (NAP)
                </div>
                <address className="mt-2 not-italic text-sm leading-relaxed text-[#F1F0E8]">
                  <strong>NRX DISTRICT</strong>
                  <br />
                  Central Plaza, Raj Bhavan Road, Durga Nagar Colony
                  <br />
                  Somajiguda, Hyderabad, Telangana 500082, India
                </address>
                <div className="mt-3 font-mono text-xs text-[#858B83]">
                  GPS: 17.4250° N, 78.4570° E · 6,250 SQ. FT.
                </div>
              </div>

              <div className="border border-[#292D29] bg-[#141714] p-6">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#B7F529]">
                  <Train className="h-3.5 w-3.5" />
                  <span>METRO & NEARBY LANDMARKS</span>
                </div>
                <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#858B83]">
                  <li>
                    • <strong className="text-[#F1F0E8]">Nearest Metro:</strong>{" "}
                    {BUSINESS_ENTITY.nearestMetro}
                  </li>
                  <li>
                    • <strong className="text-[#F1F0E8]">Raj Bhavan Road:</strong>{" "}
                    Adjacent to Yashoda Hospital Somajiguda &amp; Raj Bhavan corridor
                  </li>
                  <li>
                    • <strong className="text-[#F1F0E8]">Banjara Hills Border:</strong>{" "}
                    Quick link from GVK One Mall &amp; Panjagutta Circle
                  </li>
                </ul>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#292D29] bg-[#141714]">
                <iframe
                  title="NRX DISTRICT Location Map — Central Plaza, Raj Bhavan Road, Somajiguda, Hyderabad"
                  src={BUSINESS_ENTITY.googleMapsEmbedUrl}
                  width="100%"
                  height="440"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#292D29] bg-[#111311] px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#858B83]">
                  <span>CENTRAL PLAZA · RAJ BHAVAN ROAD · SOMAJIGUDA</span>
                  <a
                    href={BUSINESS_ENTITY.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-event="directions_click"
                    data-track-label="somajiguda_map_footer"
                    className="text-[#B7F529] hover:text-[#F1F0E8]"
                  >
                    GET TURN-BY-TURN DIRECTIONS →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Surrounding Corridors Guide (Zero Doorway Pages — Consolidated Useful Local Guide) */}
      <section className="border-b border-[#292D29] bg-[#131613] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="max-w-3xl">
            <div className="font-mono text-xs font-bold uppercase tracking-[0.26em] text-[#B7F529]">
              02 / REACHING SOMAJIGUDA FROM NEARBY AREAS
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold uppercase">
              SERVING BANJARA HILLS, PANJAGUTTA, BEGUMPET, AMEERPET &amp; JUBILEE HILLS.
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {NEIGHBORHOOD_ROUTES.map((item) => (
              <article
                key={item.area}
                className="flex flex-col justify-between border border-[#292D29] bg-[#111311] p-6"
              >
                <div>
                  <h3 className="text-lg font-extrabold uppercase text-[#B7F529]">
                    {item.area}
                  </h3>
                  <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#F1F0E8]">
                    {item.route}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#292D29] pt-3 font-mono text-[11px] text-[#858B83]">
                  TRANSIT: {item.transit}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <h2 className="text-3xl font-extrabold uppercase">
            SOMAJIGUDA VENUE &amp; TRANSIT FAQS
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SOMAJIGUDA_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="border border-[#292D29] bg-[#141714] p-6"
              >
                <h3 className="text-base font-extrabold uppercase text-[#F1F0E8]">
                  {faq.question}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#858B83]">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
