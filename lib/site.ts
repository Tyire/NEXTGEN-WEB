// Central site config — single source of truth for NAP, nav, services, SEO.
// NOTE: phone/WhatsApp/Instagram confirmed 2026-07-02 from the selfcare portal.
// STILL PENDING: precise street address (current address is region-level only).

export const site = {
  name: "NextGen Telecoms",
  legalName: "NextGen Telecoms Ltd",
  shortName: "NextGen",
  domain: "nextgen.ng",
  url: "https://nextgen.ng",
  tagline: "Fibre that keeps up with you.",
  description:
    "GPON fibre broadband, business VoIP and Metro Ethernet for homes and enterprises across Lagos and Nigeria. Speeds from 2 Mbps to 2.5 Gbps, 99.9% uptime, 3-day install.",
  email: "info@nextgen.ng",
  phoneDisplay: "0201 640 0001",
  phoneDisplayAlt: "0201 640 0010",
  phoneHref: "+2342016400001", // 0201 640 0001, E.164
  phoneHrefAlt: "+2342016400010", // 0201 640 0010, E.164
  whatsapp: "+2349166405000", // +234 916 640 5000
  // Customer self-care: account login + estate/plan onboarding & checkout.
  selfcare: {
    login: "https://selfcare.nextgen.ng",
    onboard: "https://selfcare.nextgen.ng/onboard",
  },
  address: {
    street: "", // TODO: confirm precise street address (region-level only for now)
    city: "",
    region: "Lagos State",
    country: "NG",
  },
  geo: { lat: 6.5244, lng: 3.3792 }, // approx Lagos centroid — update when HQ street confirmed
  social: {
    twitter: "@nextgenng",
    linkedin: "https://www.linkedin.com/company/nextgen-ng",
    instagram: "https://www.instagram.com/nextgentelcom",
  },
} as const;

// Footer "Explore" column and sitemap. The header menu is lib/menu.ts.
export const nav = [
  { label: "About", href: "/about" },
  { label: "Fibre Internet", href: "/connectivity" },
  { label: "Voice", href: "/voice" },
  { label: "Enterprise", href: "/enterprise" },
  { label: "Cloud", href: "/cloud" },
  { label: "Plans", href: "/plans" },
  { label: "Contact", href: "/contact" },
] as const;

// NextGen Cloud subpages (the header menu lists them too, see lib/menu.ts);
// kept here so sitemap.ts has one place to read.
export const cloudRoutes = [
  "/cloud",
  "/cloud/hosting",
  "/cloud/wordpress-hosting",
  "/cloud/domains",
  "/cloud/email",
  "/cloud/vps",
  "/cloud/build",
  "/cloud/enterprise",
  "/cloud/ai-builder",
  "/cloud/seo-scan",
] as const;

/** wa.me deep link with prefilled, URL-encoded text. Shared by every WhatsApp CTA. */
export function waLink(text: string) {
  return `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`;
}

// Secondary links — footer and sitemap.
export const supportLinks = [
  { label: "Support", href: "/support" },
  { label: "Pay or renew", href: "/pay" },
  { label: "Speed test", href: "/speed-test" },
  { label: "Coverage", href: "/coverage" },
  { label: "Help and FAQ", href: "/faq" },
  { label: "Complaints", href: "/legal/complaints" },
] as const;

export const companyLinks = [
  { label: "Estates and developers", href: "/estates" },
  { label: "Partner with us", href: "/partner-with-us" },
  { label: "Careers", href: "/careers" },
] as const;

export const legalLinks = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Service", href: "/legal/terms" },
  { label: "Fair Usage Policy", href: "/legal/fair-usage" },
  { label: "Acceptable Use Policy", href: "/legal/acceptable-use" },
] as const;

export type Service = {
  slug: string;
  href: string;
  eyebrow: string;
  name: string;
  short: string;
  benefit: string;
  stat: { value: string; label: string };
  audience: string[];
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "connectivity",
    href: "/connectivity",
    eyebrow: "GPON / FTTx",
    name: "Fibre Internet",
    short: "Dedicated fibre broadband built on GPON — symmetrical, low-latency, and steady at peak hours.",
    benefit: "True fibre to the home and premises, not shared cabinet copper.",
    stat: { value: "2.5 Gbps", label: "top tier (STM-16)" },
    audience: ["Homes", "Enterprise", "Education", "Carriers", "Cloud & content"],
    keywords: ["GPON internet Nigeria", "GPON fibre Lagos", "fibre broadband Lagos", "1Gbps internet Nigeria price"],
  },
  {
    slug: "voice",
    href: "/voice",
    eyebrow: "VoIP",
    name: "Voice",
    short: "Crystal-clear calling over fibre for home and business, on the 01-640xxxx Lagos number range.",
    benefit: "HD voice that rides your fibre line — no separate copper, no dropouts.",
    stat: { value: "01-640", label: "Lagos number range" },
    audience: ["Homes", "SMEs", "Call centres", "Corporate PBX"],
    keywords: ["business VoIP Nigeria", "VoIP Lagos", "hosted PBX Nigeria"],
  },
  {
    slug: "enterprise",
    href: "/enterprise",
    eyebrow: "Metro Ethernet",
    name: "Custom Network Solutions",
    short: "IP/MPLS Metro Ethernet for HQ-to-branch data transport and tailor-made enterprise connectivity.",
    benefit: "Carrier-grade transport with SLAs, engineered to your topology.",
    stat: { value: "99.9%", label: "uptime SLA" },
    audience: ["Multi-site enterprise", "Banks & fintech", "Government", "ISPs & carriers"],
    keywords: ["Metro Ethernet Nigeria", "IP MPLS Nigeria", "enterprise connectivity Lagos"],
  },
];

export const trustStats = [
  { value: "99.9%", label: "Network uptime" },
  { value: "2.5 Gbps", label: "Top fibre tier" },
  { value: "3-day", label: "Install after survey" },
] as const;

// Fibre speed tiers — 2 Mbps up to STM-16 (2.5 Gbps).
// `detail` + `points` power the expandable cards on /connectivity.
export const speedTiers = [
  {
    name: "Starter",
    speed: "2 – 10 Mbps",
    use: "Light browsing, email, single home",
    tier: "home",
    detail:
      "An affordable true-fibre line for a single household that mostly browses, emails and streams music. Same GPON glass as every other tier — you upgrade with a plan change, not a re-install.",
    points: ["Unlimited data, no caps", "Symmetrical upload and download", "Installed in about 3 days in lit estates"],
  },
  {
    name: "Home Pro",
    speed: "25 – 100 Mbps",
    use: "Streaming, WFH, smart homes",
    tier: "home",
    featured: true,
    detail:
      "The sweet spot for most Lagos homes: 4K streaming on several screens, video calls that hold, smart-home gear and cloud backups — all at the same time, without the 9pm slowdown.",
    points: ["Handles multiple 4K streams + video calls at once", "Low latency held steady at evening peak", "Prepaid, no contract — pause or change any month"],
  },
  {
    name: "Gigabit",
    speed: "200 Mbps – 1 Gbps",
    use: "Creators, heavy households, small offices",
    tier: "home",
    detail:
      "For creators pushing large uploads, busy compounds and small offices. Gigabit-class GPON with symmetrical speeds, so a 20 GB video export leaves your desk as fast as it would arrive.",
    points: ["Symmetrical gigabit-class up/down", "Great for NAS, cloud work and game downloads", "Same-day support from real engineers"],
  },
  {
    name: "Business",
    speed: "100 Mbps – 1 Gbps",
    use: "Dedicated, symmetrical, SLA-backed",
    tier: "business",
    detail:
      "Dedicated capacity for offices that can't afford a bad day: SLA-backed uptime, symmetrical dedicated bandwidth, and priority support with an engineer on the line — not a queue.",
    points: ["SLA-backed uptime commitments", "Dedicated (not shared) symmetrical bandwidth", "Priority business support line"],
  },
  {
    name: "Carrier STM",
    speed: "Up to 2.5 Gbps",
    use: "Carriers, data centres, large campuses",
    tier: "business",
    detail:
      "Carrier-grade transport for ISPs, data centres and large campuses — STM-16 capacity delivered over our own metro core, engineered with headroom and monitored around the clock.",
    points: ["Up to 2.5 Gbps over our own metro core", "24/7 NOC monitoring", "Custom engineering and redundant paths on request"],
  },
] as const;

// Company purpose — the driving-force copy shown on / and /about. Kept here
// so a wording change lands in every surface at once.
export const purpose = {
  mission: {
    headline: "To connect every Nigerian",
    lines: [
      "To establish a revolutionary realm of limitless high-speed data connectivity and associated services for the people of Nigeria.",
      "To become the foremost and most dependable provider of top-tier broadband services throughout Nigeria, setting the standard for excellence.",
    ],
  },
  vision: {
    headline: "Our core beliefs",
    beliefs: [
      "Unrestricted internet accessibility at all times and in any location, without limitations or constraints.",
      "Step into a fresh era of high-speed data connectivity and exceptional voice communication quality.",
    ],
  },
} as const;

// Real lit coverage — the estates/areas live on the selfcare onboarding portal
// (confirmed 2026-07-02). Broad areas first, then the specific estates.
