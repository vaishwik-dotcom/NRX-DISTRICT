import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  MapPin,
  Navigation,
  Phone,
  Mail,
  MessageSquare,
  Train,
} from "lucide-react";
import { Breadcrumbs } from "@/components/seo/Breadcrumbs";
import { BUSINESS_ENTITY, getRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = getRouteMetadata("/contact");

export default function ContactPage() {
  const hasPhone = Boolean(BUSINESS_ENTITY.telephone);
  const hasWhatsapp = Boolean(BUSINESS_ENTITY.whatsapp);
  const hasEmail = Boolean(BUSINESS_ENTITY.email);

  return (
    <div className="bg-[#111311] text-[#F1F0E8]">
      <Breadcrumbs items={[{ name: "LOCATION & CONTACT", path: "/contact" }]} />

      <section className="relative overflow-hidden border-b border-[#292D29] py-20 sm:py-28">
        <div className="pointer-events-none absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="font-mono text-xs font-bold uppercase tracking-[0.28em] text-[#B7F529]">
            SOMAJIGUDA · HYDERABAD · TELANGANA 500082
          </div>
          <h1 className="mt-5 max-w-5xl text-4xl sm:text-6xl lg:text-7xl font-extrabold uppercase tracking-[-0.02em] leading-[0.98]">
            LOCATION, DIRECTIONS &amp;{" "}
            <span className="text-[#B7F529]">ENQUIRIES.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#858B83]">
            Find NRX DISTRICT at Central Plaza on Raj Bhavan Road in Somajiguda, Hyderabad — or register directly on the Founding Access list for pre-launch booking invitations, creator cabin enquiries, and tournament partnerships.
          </p>
        </div>
      </section>

      <section className="border-b border-[#292D29] py-20 sm:py-28">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* NAP + Direct Action Channels */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#292D29] bg-[#141714] p-7">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>OFFICIAL DESTINATION ADDRESS</span>
                </div>
                <address className="mt-3 not-italic text-sm leading-relaxed text-[#F1F0E8]">
                  <strong className="text-base uppercase tracking-[0.06em]">
                    {BUSINESS_ENTITY.name}
                  </strong>
                  <br />
                  Central Plaza, Raj Bhavan Road, Durga Nagar Colony
                  <br />
                  Somajiguda, Hyderabad, Telangana 500082, India
                </address>
                <div className="mt-4 border-t border-[#292D29] pt-4 font-mono text-xs text-[#858B83]">
                  TOTAL VENUE AREA: 6,250 SQ. FT. · STATUS: PRE-LAUNCH PHASE
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={BUSINESS_ENTITY.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-track-event="directions_click"
                    data-track-label="contact_page_directions"
                    className="inline-flex items-center gap-2 bg-[#B7F529] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#111311] hover:bg-[#F1F0E8] clip-diagonal-btn"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>GET DIRECTIONS</span>
                  </a>

                  <Link
                    href="/access"
                    data-track-event="booking_enquiry_click"
                    data-track-label="contact_page_early_access"
                    className="inline-flex items-center gap-2 border border-[#292D29] bg-[#111311] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.18em] text-[#F1F0E8] hover:border-[#B7F529] hover:text-[#B7F529] clip-diagonal-btn"
                  >
                    <span>FOUNDING ACCESS</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Optional Direct Phone / WhatsApp / Email buttons when configured */}
              {(hasPhone || hasWhatsapp || hasEmail) && (
                <div className="space-y-3 border border-[#292D29] bg-[#141714] p-7">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                    DIRECT CONTACT CHANNELS
                  </div>
                  {hasPhone && (
                    <a
                      href={`tel:${BUSINESS_ENTITY.telephone}`}
                      data-track-event="phone_click"
                      className="flex items-center justify-between border border-[#292D29] bg-[#111311] px-4 py-3 text-xs font-bold uppercase text-[#F1F0E8] hover:border-[#B7F529]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Phone className="h-4 w-4 text-[#B7F529]" />
                        {BUSINESS_ENTITY.telephone}
                      </span>
                      <span>CALL →</span>
                    </a>
                  )}
                  {hasWhatsapp && (
                    <a
                      href={`https://wa.me/${BUSINESS_ENTITY.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track-event="whatsapp_click"
                      className="flex items-center justify-between border border-[#292D29] bg-[#111311] px-4 py-3 text-xs font-bold uppercase text-[#F1F0E8] hover:border-[#B7F529]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-[#B7F529]" />
                        WHATSAPP CONCIERGE
                      </span>
                      <span>MESSAGE →</span>
                    </a>
                  )}
                  {hasEmail && (
                    <a
                      href={`mailto:${BUSINESS_ENTITY.email}`}
                      data-track-event="contact_click"
                      className="flex items-center justify-between border border-[#292D29] bg-[#111311] px-4 py-3 text-xs font-bold text-[#F1F0E8] hover:border-[#B7F529]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Mail className="h-4 w-4 text-[#B7F529]" />
                        {BUSINESS_ENTITY.email}
                      </span>
                      <span>EMAIL →</span>
                    </a>
                  )}
                </div>
              )}

              <div className="border border-[#292D29] bg-[#141714] p-7">
                <div className="flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#B7F529]">
                  <Train className="h-3.5 w-3.5" />
                  <span>TRANSIT &amp; NEARBY LANDMARKS</span>
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#858B83]">
                  <li>• ~1 km from Irrum Manzil Metro Station (Red Line)</li>
                  <li>• Minutes from Punjagutta &amp; Khairatabad Metro Stations</li>
                  <li>• Near Yashoda Hospital Somajiguda on Raj Bhavan Road</li>
                  <li>• Easy road access from Banjara Hills, Begumpet &amp; Jubilee Hills</li>
                </ul>
              </div>
            </div>

            {/* Interactive Google Map */}
            <div className="lg:col-span-7">
              <div className="overflow-hidden border border-[#292D29] bg-[#141714]">
                <iframe
                  title="Google Map of NRX DISTRICT at Central Plaza, Raj Bhavan Road, Somajiguda, Hyderabad"
                  src={BUSINESS_ENTITY.googleMapsEmbedUrl}
                  width="100%"
                  height="520"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#292D29] bg-[#111311] px-5 py-3.5 font-mono text-[10px] uppercase tracking-[0.22em] text-[#858B83]">
                  <span>17.4250° N, 78.4570° E · CENTRAL PLAZA, SOMAJIGUDA</span>
                  <Link
                    href="/gaming-cafe-somajiguda"
                    className="font-bold text-[#B7F529] hover:text-[#F1F0E8]"
                  >
                    LOCAL NEIGHBORHOOD GUIDE →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
