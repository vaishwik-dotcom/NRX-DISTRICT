export const BRAND_COLORS = {
  acidGreen: "#B7F529",
  charcoalBlack: "#111311",
  cyberPurple: "#6425E8",
  districtGrey: "#292D29",
  offWhite: "#F1F0E8",
  steelGrey: "#858B83",
} as const;

export interface NavDistrictItem {
  index: string;
  code: string;
  label: string;
  shortLabel: string;
  href: string;
  tagline: string;
  accent: "green" | "purple";
}

export const DISTRICT_ROUTES: NavDistrictItem[] = [
  {
    index: "01",
    code: "DST-01",
    label: "THE DISTRICT",
    shortLabel: "THE DISTRICT",
    href: "/",
    tagline: "PLAY BEYOND THE GRID.",
    accent: "green",
  },
  {
    index: "02",
    code: "EXP-02",
    label: "EXPERIENCES",
    shortLabel: "EXPERIENCES",
    href: "/experiences",
    tagline: "ONE DISTRICT. INFINITE EXPERIENCES.",
    accent: "green",
  },
  {
    index: "03",
    code: "STP-03",
    label: "THE SETUP",
    shortLabel: "THE SETUP",
    href: "/the-setup",
    tagline: "ENGINEERED FOR THE GAME.",
    accent: "green",
  },
  {
    index: "04",
    code: "STR-04",
    label: "STREAMER DISTRICT",
    shortLabel: "STREAMERS",
    href: "/streamer-district",
    tagline: "YOUR STAGE. YOUR AUDIENCE. YOUR DISTRICT.",
    accent: "purple",
  },
  {
    index: "05",
    code: "LFS-05",
    label: "THE LIFESTYLE",
    shortLabel: "LIFESTYLE",
    href: "/lifestyle",
    tagline: "GAME HARD. RESET. REPEAT.",
    accent: "green",
  },
  {
    index: "06",
    code: "PRT-06",
    label: "PARTNERS",
    shortLabel: "PARTNERS",
    href: "/partners",
    tagline: "POWERED BY THE RIGHT ENERGY.",
    accent: "green",
  },
  {
    index: "07",
    code: "STR-07",
    label: "OUR STORY",
    shortLabel: "OUR STORY",
    href: "/story",
    tagline: "BUILT FOR PLAYERS. DRIVEN BY COMPETITION.",
    accent: "purple",
  },
  {
    index: "08",
    code: "ACC-08",
    label: "ACCESS",
    shortLabel: "ACCESS",
    href: "/access",
    tagline: "THE DISTRICT IS COMING.",
    accent: "green",
  },
];

export const VENUE_FACTS = {
  brandName: "NRX.DISTRICT",
  primaryTagline: "PLAY BEYOND THE GRID.",
  positioning: "PREMIUM URBAN GAMING DESTINATION",
  locationFull: "CENTRAL PLAZA, SOMAJIGUDA, HYDERABAD, TELANGANA, INDIA",
  locationShort: "SOMAJIGUDA · HYDERABAD · INDIA",
  venueAreaSqFt: 6250,
  venueAreaDisplay: "6,250 SQ. FT.",
  ps5ConsolesCount: 7,
  streamerCabinsCount: 5,
  sleepingPodsCount: 5,
  poweredBy: "POWERED BY NOLAG",
  masterBrand: "BY NRX",
  beveragePartner: "MONSTER ENERGY",
  internetPartner: "ACTIFIBER",
} as const;

export const BRAND_PERSONALITY = [
  "UNDERGROUND",
  "FUTURISTIC",
  "COMPETITIVE",
  "PREMIUM",
  "BOLD",
  "COMMUNITY-DRIVEN",
  "INNOVATIVE",
] as const;

export interface ExperienceZone {
  id: string;
  number: string;
  code: string;
  title: string;
  subtitle: string;
  directionArrow: string;
  headline: string;
  description: string;
  highlights: string[];
  statusNote: string;
  image: string;
  visualCaption: string;
  accent: "green" | "purple";
  ctaLabel: string;
  ctaHref: string;
}

export const EXPERIENCE_ZONES: ExperienceZone[] = [
  {
    id: "pc-district",
    number: "01",
    code: "ZONE // PC-01",
    title: "NRX PC DISTRICT",
    subtitle: "HIGH-END COMPETITIVE PC STATIONS",
    directionArrow: "→",
    headline: "PRECISION STATIONS BUILT FOR COMPETITIVE PLAY.",
    description:
      "The core competitive floor of NRX.DISTRICT. Engineered around monolithic dark-steel battle stations, distraction-free sightlines, tournament-calibre ergonomics, and dedicated low-latency Actifiber connectivity.",
    highlights: [
      "High-end custom PC gaming stations",
      "Squad-ready competitive desk architecture",
      "Controlled acoustic & anti-glare lighting geometry",
      "Powered by Actifiber enterprise-grade connectivity",
    ],
    statusNote: "HARDWARE MANIFEST // REVEALING AT PRE-LAUNCH BRIEFING",
    image: "/images/zones/pc-district.jpg",
    visualCaption: "CONCEPTUAL ARCHITECTURAL RENDER — NRX PC DISTRICT",
    accent: "green",
    ctaLabel: "INSPECT INFRASTRUCTURE",
    ctaHref: "/the-setup",
  },
  {
    id: "console-district",
    number: "02",
    code: "ZONE // CNS-02",
    title: "CONSOLE DISTRICT",
    subtitle: "SEVEN DEDICATED PLAYSTATION 5 CONSOLES",
    directionArrow: "↑",
    headline: "SEVEN CONSOLES. ONE DISTRICT.",
    description:
      "Seven dedicated PlayStation 5 stations framed within sunken architectural lounge bays. Built for head-to-head rivalries, co-op marathons, and cinematic big-screen console immersion without compromise.",
    highlights: [
      "Seven dedicated PlayStation 5 console bays",
      "Architectural lounge seating & private sightlines",
      "Calibrated dark-room contrast environment",
      "Designed for solo runs, duos, and couch rivalries",
    ],
    statusNote: "07 CONFIRMED PS5 CONSOLE STATIONS",
    image: "/images/zones/console-district.jpg",
    visualCaption: "CONCEPTUAL ARCHITECTURAL RENDER — CONSOLE DISTRICT",
    accent: "purple",
    ctaLabel: "RESERVE EARLY ACCESS",
    ctaHref: "/access",
  },
  {
    id: "sim-racing",
    number: "03",
    code: "ZONE // SIM-03",
    title: "SIM RACING",
    subtitle: "DEDICATED MOTORSPORT SIMULATOR BAYS",
    directionArrow: "←",
    headline: "APEX PRECISION BEYOND THE ASPHALT.",
    description:
      "Dedicated sim racing cockpits housed inside a dark motorsport-inspired bay. Step into sculpted cockpit ergonomics built for time-attack battles, endurance stints, and pure mechanical immersion.",
    highlights: [
      "Dedicated sim racing cockpit installations",
      "Motorsport-inspired dark tunnel lighting blades",
      "Head-to-head grid challenges & leaderboard culture",
      "Cockpit specifications unlocking prior to launch",
    ],
    statusNote: "SIMULATOR RIG SPECIFICATIONS // COMING SOON",
    image: "/images/zones/sim-racing.jpg",
    visualCaption: "CONCEPTUAL ARCHITECTURAL RENDER — SIM RACING BAY",
    accent: "green",
    ctaLabel: "EXPLORE THE SETUP",
    ctaHref: "/the-setup",
  },
  {
    id: "district-social",
    number: "04",
    code: "ZONE // SOC-04",
    title: "DISTRICT SOCIAL",
    subtitle: "COMMUNITY, ARENA CULTURE & GATHERING SPACES",
    directionArrow: "↗",
    headline: "COMPETE. CONNECT. CONQUER.",
    description:
      "Gaming does not end when the match concludes. District Social brings together Hyderabad's players, creators, and esports followers inside a 6,250 sq. ft. cultural hub built for watch nights, community brackets, and real-world connection.",
    highlights: [
      "Expansive social & community gathering zones",
      "Watch-party & tournament viewing culture",
      "Designed to turn solo queues into lasting squads",
      "Unified dark industrial architectural language",
    ],
    statusNote: "COMMUNITY PROGRAMMING // ANNOUNCING PRE-LAUNCH",
    image: "/images/zones/district-social.jpg",
    visualCaption: "CONCEPTUAL ARCHITECTURAL RENDER — DISTRICT SOCIAL",
    accent: "purple",
    ctaLabel: "DISCOVER LIFESTYLE",
    ctaHref: "/lifestyle",
  },
  {
    id: "district-cafe",
    number: "05",
    code: "ZONE // CAF-05",
    title: "DISTRICT CAFÉ",
    subtitle: "GAMING CAFÉ & OFFICIAL MONSTER ENERGY BAR",
    directionArrow: "↓",
    headline: "FUEL ENGINEERED FOR LONG SESSIONS.",
    description:
      "An underground beverage and café counter anchored by our Official Beverage Partner, Monster Energy. Crafted for mid-series refuels, post-match debriefs, and late-night sessions.",
    highlights: [
      "Official Beverage Partner: Monster Energy",
      "Curated gaming café & refreshment experience",
      "Integrated social counter overlooking the District",
      "Menu reveal scheduled ahead of doors opening",
    ],
    statusNote: "FEATURING MONSTER ENERGY — OFFICIAL BEVERAGE PARTNER",
    image: "/images/zones/district-cafe.jpg",
    visualCaption: "CONCEPTUAL ARCHITECTURAL RENDER — DISTRICT CAFÉ",
    accent: "green",
    ctaLabel: "VIEW PARTNERSHIPS",
    ctaHref: "/partners",
  },
  {
    id: "reception-merch",
    number: "06",
    code: "ZONE // RCP-06",
    title: "RECEPTION & MERCHANDISE",
    subtitle: "THE THRESHOLD & LIMITED STREETWEAR DROPS",
    directionArrow: "↘",
    headline: "WELCOME TO THE DISTRICT.",
    description:
      "Your arrival threshold at Central Plaza, Somajiguda. Illuminated architectural signage, physical and digital District Membership check-in, and limited-run streetwear drops crafted with a luxury underground sensibility.",
    highlights: [
      "Illuminated NRX.DISTRICT arrival portal",
      "Physical & digital membership card check-in",
      "Hoodies, tees, caps, jerseys & tournament drops",
      "Minimal matte-black & acid-green streetwear identity",
    ],
    statusNote: "FOUNDING MEMBERSHIP LIST // NOW OPEN FOR REGISTRATION",
    image: "/images/zones/reception-merch.jpg",
    visualCaption: "CONCEPTUAL ARCHITECTURAL RENDER — RECEPTION & MERCHANDISE",
    accent: "green",
    ctaLabel: "GET ON THE LIST",
    ctaHref: "/access",
  },
];
