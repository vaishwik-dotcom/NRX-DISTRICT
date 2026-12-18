import type { Metadata } from "next";

/**
 * Canonical Production Origin
 * Note: On Vercel, apex https://nrxdistrict.com 308-redirects to https://www.nrxdistrict.com
 * (external Squarespace DNS Anycast CNAME architecture). Using the exact HTTP-200 destination
 * eliminates Canonical-to-308-Redirect conflicts in Google Search Console.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.nrxdistrict.com"
).replace(/\/+$/, "");

export const BUSINESS_ENTITY = {
  name: "NRX DISTRICT",
  brandMark: "NRX.DISTRICT",
  legalParent: "NRX",
  operationalPartner: "NoLag",
  beveragePartner: "Monster Energy",
  internetPartner: "ACT Fibernet (Actifiber)",
  tagline: "PLAY BEYOND THE GRID.",
  description:
    "NRX DISTRICT is a 6,250 sq. ft. premium gaming cafe, esports arena, PS5 lounge, sim racing hub, and creator destination at Central Plaza, Somajiguda, Hyderabad.",
  venueAreaSqFt: 6250,
  ps5Count: 7,
  streamerCabinsCount: 5,
  sleepingPodsCount: 5,
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  telephone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  address: {
    venueName: "Central Plaza",
    streetAddress:
      "Central Plaza, Raj Bhavan Road, Durga Nagar Colony, Somajiguda",
    locality: "Somajiguda",
    city: "Hyderabad",
    region: "Telangana",
    postalCode: "500082",
    countryCode: "IN",
    countryName: "India",
    formatted:
      "Central Plaza, Raj Bhavan Road, Somajiguda, Hyderabad, Telangana 500082, India",
  },
  geo: {
    latitude: 17.425,
    longitude: 78.457,
  },
  nearestMetro: "Irrum Manzil Metro Station (Red Line, ~1 km) & Punjagutta Metro Station",
  nearbyLandmarks: [
    "Yashoda Hospital Somajiguda",
    "Raj Bhavan Road",
    "Irrum Manzil Metro Station",
    "Panjagutta Circle",
    "GVK One Mall (Banjara Hills Rd No. 1)",
    "Begumpet",
  ],
  neighborhoodsServed: [
    "Somajiguda",
    "Banjara Hills",
    "Panjagutta",
    "Begumpet",
    "Jubilee Hills",
    "Khairatabad",
    "Ameerpet",
    "Necklace Road",
  ],
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=Central+Plaza,+Raj+Bhavan+Road,+Somajiguda,+Hyderabad,+Telangana+500082&output=embed",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Central+Plaza,+Raj+Bhavan+Road,+Somajiguda,+Hyderabad,+Telangana+500082",
  socialProfiles: [
    process.env.NEXT_PUBLIC_INSTAGRAM_URL,
    process.env.NEXT_PUBLIC_YOUTUBE_URL,
    process.env.NEXT_PUBLIC_X_URL,
    process.env.NEXT_PUBLIC_DISCORD_URL,
  ].filter((u): u is string => Boolean(u && u.trim().length > 0)),
} as const;

export interface SeoRouteEntry {
  path: string;
  label: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  intent: "Commercial" | "Local" | "Transactional" | "Informational" | "Brand";
  priority: number;
  changeFrequency: "daily" | "weekly" | "monthly";
  title: string;
  description: string;
  ogImage: string;
}

/**
 * Master Anti-Cannibalization Keyword-to-Page Mapping Registry
 * Every indexable URL owns exactly ONE primary search intent cluster.
 */
export const SEO_ROUTE_MANIFEST: SeoRouteEntry[] = [
  {
    path: "/",
    label: "NRX DISTRICT Home",
    primaryKeyword: "premium gaming destination hyderabad",
    secondaryKeywords: [
      "NRX District Hyderabad",
      "gaming lounge Hyderabad",
      "esports arena Hyderabad",
    ],
    intent: "Brand",
    priority: 1.0,
    changeFrequency: "weekly",
    title: "NRX DISTRICT | Premium Gaming Cafe & Esports Lounge in Hyderabad",
    description:
      "Enter NRX DISTRICT at Central Plaza, Somajiguda — Hyderabad's 6,250 sq. ft. gaming lounge with high-end PCs, 7 PS5 bays, sim racing & 5 streamer cabins.",
    ogImage: "/images/zones/pc-district.jpg",
  },
  {
    path: "/gaming-cafe-hyderabad",
    label: "Gaming Cafe in Hyderabad",
    primaryKeyword: "gaming cafe in hyderabad",
    secondaryKeywords: [
      "best gaming cafe in hyderabad",
      "gaming zone in hyderabad",
      "gaming lounge hyderabad",
      "gaming entertainment centre hyderabad",
    ],
    intent: "Commercial",
    priority: 0.95,
    changeFrequency: "weekly",
    title: "Premium Gaming Cafe in Hyderabad | 6,250 Sq. Ft. Lounge — NRX DISTRICT",
    description:
      "Searching for the best gaming cafe in Hyderabad? Visit NRX DISTRICT in Somajiguda: 6,250 sq. ft. of competitive PCs, 7 PS5 bays, sim racing & streamer cabins.",
    ogImage: "/images/zones/district-social.jpg",
  },
  {
    path: "/gaming-cafe-somajiguda",
    label: "Gaming Cafe Somajiguda",
    primaryKeyword: "gaming cafe somajiguda",
    secondaryKeywords: [
      "gaming cafe near central plaza hyderabad",
      "gaming cafe near panjagutta",
      "gaming cafe near banjara hills",
      "gaming cafe near begumpet",
      "gaming cafe near ameerpet",
      "gaming cafe near khairatabad",
      "gaming cafe near jubilee hills",
    ],
    intent: "Local",
    priority: 0.95,
    changeFrequency: "weekly",
    title: "Gaming Cafe in Somajiguda, Hyderabad | Central Plaza — NRX DISTRICT",
    description:
      "Located at Central Plaza, Raj Bhavan Rd, Somajiguda — near Banjara Hills, Panjagutta, Begumpet & Irrum Manzil Metro. Explore Hyderabad's 6,250 sq. ft. lounge.",
    ogImage: "/images/zones/reception-merch.jpg",
  },
  {
    path: "/pc-gaming",
    label: "PC Gaming Hyderabad",
    primaryKeyword: "pc gaming cafe hyderabad",
    secondaryKeywords: [
      "high end gaming pc cafe hyderabad",
      "esports gaming cafe hyderabad",
      "multiplayer pc gaming hyderabad",
      "lan gaming arena hyderabad",
    ],
    intent: "Commercial",
    priority: 0.9,
    changeFrequency: "weekly",
    title: "PC Gaming Cafe & Esports Arena in Hyderabad | NRX PC DISTRICT",
    description:
      "Competitive multiplayer PC gaming at NRX DISTRICT Somajiguda, Hyderabad. Tournament battle stations, anti-glare lighting, ACT Fibernet & Powered by NoLag.",
    ogImage: "/images/zones/pc-district.jpg",
  },
  {
    path: "/ps5-gaming",
    label: "PS5 Gaming Hyderabad",
    primaryKeyword: "ps5 gaming cafe hyderabad",
    secondaryKeywords: [
      "playstation gaming lounge hyderabad",
      "console gaming cafe hyderabad",
      "ps5 gaming zone hyderabad",
    ],
    intent: "Commercial",
    priority: 0.9,
    changeFrequency: "weekly",
    title: "PS5 Gaming Cafe & PlayStation 5 Lounge in Hyderabad | NRX DISTRICT",
    description:
      "Play on 7 dedicated PlayStation 5 console bays inside sunken dark-room architectural lounges at NRX DISTRICT, Somajiguda, Hyderabad. Built for solo, co-op & couch rivalries.",
    ogImage: "/images/zones/console-district.jpg",
  },
  {
    path: "/racing-simulators",
    label: "Racing Simulators Hyderabad",
    primaryKeyword: "racing simulator hyderabad",
    secondaryKeywords: [
      "sim racing experience hyderabad",
      "car racing simulator hyderabad",
      "driving simulator gaming hyderabad",
    ],
    intent: "Commercial",
    priority: 0.9,
    changeFrequency: "weekly",
    title: "Racing Simulator & Sim Racing Experience in Hyderabad | NRX DISTRICT",
    description:
      "Step into sculpted motorsport sim racing cockpits at NRX DISTRICT in Somajiguda, Hyderabad. Time-attack leaderboards, head-to-head racing bays & immersive cockpit ergonomics.",
    ogImage: "/images/zones/sim-racing.jpg",
  },
  {
    path: "/streamer-district",
    label: "Streamer Cabins Hyderabad",
    primaryKeyword: "gaming cafe with streamer rooms hyderabad",
    secondaryKeywords: [
      "streamer cabins hyderabad",
      "gaming content creation studio hyderabad",
      "private streaming rooms hyderabad",
    ],
    intent: "Commercial",
    priority: 0.9,
    changeFrequency: "weekly",
    title: "5 Private Streamer Cabins & Creator Studios in Hyderabad | NRX DISTRICT",
    description:
      "Broadcast from 5 enclosed private streamer cabins at NRX DISTRICT, Somajiguda, Hyderabad. Sound-isolated dark studio design, key lighting & ACT Fibernet.",
    ogImage: "/images/zones/streamer-cabin.jpg",
  },
  {
    path: "/experiences",
    label: "All Gaming Experiences",
    primaryKeyword: "gaming experiences hyderabad",
    secondaryKeywords: [
      "premium gaming experience hyderabad",
      "gaming zones somajiguda",
    ],
    intent: "Commercial",
    priority: 0.85,
    changeFrequency: "weekly",
    title: "6 Signature Gaming Zones & Cafe Experiences in Hyderabad | NRX DISTRICT",
    description:
      "Tour all 6 signature zones inside NRX DISTRICT's 6,250 sq. ft. Somajiguda venue: PC District, 7 PS5 consoles, Sim Racing, District Social, Monster Energy Cafe & Merch Gallery.",
    ogImage: "/images/zones/district-social.jpg",
  },
  {
    path: "/the-setup",
    label: "Gaming Infrastructure & Setup",
    primaryKeyword: "esports infrastructure hyderabad",
    secondaryKeywords: [
      "low latency gaming cafe hyderabad",
      "gaming peripherals setup hyderabad",
    ],
    intent: "Informational",
    priority: 0.8,
    changeFrequency: "monthly",
    title: "Gaming Infrastructure, Setup & ACT Fibernet Backbone | NRX DISTRICT",
    description:
      "Inspect NRX DISTRICT Hyderabad's technical setup: competitive PC array, 7 PS5 bays, sim racing cockpits, 5 creator studios & enterprise ACT Fibernet.",
    ogImage: "/images/zones/pc-district.jpg",
  },
  {
    path: "/lifestyle",
    label: "Sleeping Pods & Gaming Lifestyle",
    primaryKeyword: "gaming lounge with sleeping pods hyderabad",
    secondaryKeywords: [
      "luxury gaming lounge hyderabad",
      "gaming lounge with private pods",
    ],
    intent: "Commercial",
    priority: 0.85,
    changeFrequency: "monthly",
    title: "Gaming Lounge with 5 Sleeping Pods | NRX DISTRICT Hyderabad",
    description:
      "Reset between marathons inside 5 dedicated recovery sleeping pods, connect in the District Social atrium, and refuel at District Cafe in Somajiguda, Hyderabad.",
    ogImage: "/images/zones/sleeping-pods.jpg",
  },
  {
    path: "/partners",
    label: "Official Partners",
    primaryKeyword: "nrx district partners monster energy actifiber nolag",
    secondaryKeywords: [
      "powered by nolag hyderabad",
      "monster energy gaming lounge hyderabad",
    ],
    intent: "Brand",
    priority: 0.75,
    changeFrequency: "monthly",
    title: "Official Partners: Monster Energy, ACT Fibernet & NoLag | NRX DISTRICT",
    description:
      "NRX DISTRICT Hyderabad is powered by NoLag, fuelled by Official Beverage Partner Monster Energy, and connected by Official Internet Partner ACT Fibernet.",
    ogImage: "/images/zones/district-cafe.jpg",
  },
  {
    path: "/story",
    label: "About NRX DISTRICT",
    primaryKeyword: "about nrx district hyderabad",
    secondaryKeywords: [
      "nrx esports community hyderabad",
      "urban gaming culture hyderabad",
    ],
    intent: "Brand",
    priority: 0.75,
    changeFrequency: "monthly",
    title: "Our Story, Vision & Urban Esports Culture in Hyderabad | NRX DISTRICT",
    description:
      "Learn how NRX DISTRICT is building Hyderabad's flagship 6,250 sq. ft. urban gaming, esports, streetwear and creator community landmark at Central Plaza, Somajiguda.",
    ogImage: "/images/zones/reception-merch.jpg",
  },
  {
    path: "/contact",
    label: "Location, Map & Contact",
    primaryKeyword: "nrx district somajiguda address directions",
    secondaryKeywords: [
      "central plaza somajiguda gaming cafe",
      "directions to nrx district hyderabad",
    ],
    intent: "Local",
    priority: 0.88,
    changeFrequency: "monthly",
    title: "Location, Map & Directions — Somajiguda | NRX DISTRICT",
    description:
      "Find NRX DISTRICT at Central Plaza, Raj Bhavan Road, Somajiguda, Hyderabad 500082. View Google Maps, Irrum Manzil Metro directions, nearby landmarks & enquiry options.",
    ogImage: "/images/zones/reception-merch.jpg",
  },
  {
    path: "/access",
    label: "Founding Early Access",
    primaryKeyword: "nrx district early access registration",
    secondaryKeywords: [
      "book gaming lounge hyderabad",
      "founding membership nrx district",
    ],
    intent: "Transactional",
    priority: 0.92,
    changeFrequency: "weekly",
    title: "Get Founding Early Access & Priority Booking | NRX DISTRICT Hyderabad",
    description:
      "Register on the official NRX DISTRICT Founding Access list for priority entry, creator cabin reservations, hardware reveal briefings & launch invites in Somajiguda, Hyderabad.",
    ogImage: "/images/zones/pc-district.jpg",
  },
  {
    path: "/blog",
    label: "Hyderabad Gaming & Esports Guides",
    primaryKeyword: "hyderabad gaming esports blog guides",
    secondaryKeywords: [
      "gaming culture hyderabad articles",
      "sim racing and esports guides india",
    ],
    intent: "Informational",
    priority: 0.85,
    changeFrequency: "weekly",
    title: "Hyderabad Gaming, Sim Racing & Esports Guides | NRX DISTRICT Editorial",
    description:
      "In-depth guides on Hyderabad gaming cafes, sim racing for beginners, PS5 multiplayer sessions, streamer cabin setups, and India's competitive LAN esports culture.",
    ogImage: "/images/zones/district-social.jpg",
  },
];

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = "/images/zones/pc-district.jpg",
  keywords = [],
  type = "website",
  publishedTime,
  modifiedTime,
  noIndex = false,
}: {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
  keywords?: string[];
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  noIndex?: boolean;
}): Metadata {
  const cleanPath = path === "/" ? "" : path.replace(/\/+$/, "");
  const canonicalUrl = `${SITE_URL}${cleanPath}`;
  const absoluteImage = ogImage.startsWith("http")
    ? ogImage
    : `${SITE_URL}${ogImage}`;

  return {
    title: {
      absolute: title,
    },
    description,
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: "NRX DISTRICT",
      locale: "en_IN",
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: absoluteImage,
          width: 1280,
          height: 720,
          alt: `${title} — Central Plaza, Somajiguda, Hyderabad`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteImage],
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

export function getRouteMetadata(path: string): Metadata {
  const entry =
    SEO_ROUTE_MANIFEST.find((r) => r.path === path) || SEO_ROUTE_MANIFEST[0];
  return buildPageMetadata({
    title: entry.title,
    description: entry.description,
    path: entry.path,
    ogImage: entry.ogImage,
    keywords: [entry.primaryKeyword, ...entry.secondaryKeywords],
  });
}

/**
 * Global Organization + EntertainmentBusiness/LocalBusiness + WebSite JSON-LD @graph
 * Zero fabricated ratings, zero fake pricing, zero fake opening hours.
 */
export function buildGlobalGraphJsonLd() {
  const orgId = `${SITE_URL}/#organization`;
  const venueId = `${SITE_URL}/#localbusiness`;
  const websiteId = `${SITE_URL}/#website`;

  const localBusiness: Record<string, unknown> = {
    "@type": ["EntertainmentBusiness", "LocalBusiness"],
    "@id": venueId,
    name: BUSINESS_ENTITY.name,
    alternateName: [BUSINESS_ENTITY.brandMark, "NRX Gaming District Hyderabad"],
    description: BUSINESS_ENTITY.description,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/icon.svg`,
    image: [
      `${SITE_URL}/images/zones/pc-district.jpg`,
      `${SITE_URL}/images/zones/console-district.jpg`,
      `${SITE_URL}/images/zones/sim-racing.jpg`,
      `${SITE_URL}/images/zones/streamer-cabin.jpg`,
    ],
    parentOrganization: { "@id": orgId },
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_ENTITY.address.streetAddress,
      addressLocality: BUSINESS_ENTITY.address.city,
      addressRegion: BUSINESS_ENTITY.address.region,
      postalCode: BUSINESS_ENTITY.address.postalCode,
      addressCountry: BUSINESS_ENTITY.address.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BUSINESS_ENTITY.geo.latitude,
      longitude: BUSINESS_ENTITY.geo.longitude,
    },
    hasMap: BUSINESS_ENTITY.googleMapsDirectionsUrl,
    areaServed: BUSINESS_ENTITY.neighborhoodsServed.map((area) => ({
      "@type": "Place",
      name: `${area}, Hyderabad`,
    })),
    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "High-End PC Gaming Stations",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Dedicated PlayStation 5 Console Bays",
        value: 7,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Motorsport Sim Racing Cockpits",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Private Streamer & Creator Cabins",
        value: 5,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Private Recovery Sleeping Pods",
        value: 5,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "District Cafe featuring Monster Energy",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Separate Designated Smoking Enclosure",
        value: true,
      },
    ],
    knowsAbout: [
      "PC Gaming",
      "Esports Tournaments",
      "PlayStation 5 Console Gaming",
      "Sim Racing Simulators",
      "Livestreaming & Content Creation Studios",
    ],
  };

  if (BUSINESS_ENTITY.telephone) {
    localBusiness.telephone = BUSINESS_ENTITY.telephone;
  }
  if (BUSINESS_ENTITY.email) {
    localBusiness.email = BUSINESS_ENTITY.email;
  }
  if (BUSINESS_ENTITY.socialProfiles.length > 0) {
    localBusiness.sameAs = BUSINESS_ENTITY.socialProfiles;
  }

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": orgId,
    name: BUSINESS_ENTITY.name,
    alternateName: BUSINESS_ENTITY.brandMark,
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icon.svg`,
    },
    location: { "@id": venueId },
  };
  if (BUSINESS_ENTITY.socialProfiles.length > 0) {
    organization.sameAs = BUSINESS_ENTITY.socialProfiles;
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      organization,
      localBusiness,
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: BUSINESS_ENTITY.name,
        alternateName: BUSINESS_ENTITY.brandMark,
        description: BUSINESS_ENTITY.description,
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
      },
    ],
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === "/" ? "/" : item.path}`,
    })),
  };
}

export function buildServiceJsonLd({
  name,
  serviceType,
  description,
  path,
  image,
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  image: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}${path}#service`,
    name,
    serviceType,
    description,
    url: `${SITE_URL}${path}`,
    image: image.startsWith("http") ? image : `${SITE_URL}${image}`,
    provider: {
      "@id": `${SITE_URL}/#localbusiness`,
    },
    areaServed: {
      "@type": "City",
      name: "Hyderabad",
    },
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildFaqJsonLd(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildBlogPostingJsonLd({
  headline,
  description,
  slug,
  image,
  datePublished,
  dateModified,
  authorName = "NRX DISTRICT Editorial Team",
  keywords = [],
}: {
  headline: string;
  description: string;
  slug: string;
  image: string;
  datePublished: string;
  dateModified: string;
  authorName?: string;
  keywords?: string[];
}) {
  const url = `${SITE_URL}/blog/${slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline,
    description,
    image: [image.startsWith("http") ? image : `${SITE_URL}${image}`],
    datePublished,
    dateModified,
    author: {
      "@type": "Organization",
      name: authorName,
      url: `${SITE_URL}/`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
    inLanguage: "en-IN",
    ...(keywords.length > 0 ? { keywords: keywords.join(", ") } : {}),
  };
}
