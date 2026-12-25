// NEXTGEN CLOUD — pre-launch service line (hosting, email, VPS, AI builder,
// SEO scan, "we build it", enterprise). Prices are PROPOSALS pending NextGen's
// own approval — see PRICING_STATUS. Do not invent figures beyond this file;
// every number here traces to the brief. No uptime %, no "cheapest", no
// customer counts, no competitor names, no certification claims anywhere.

/** Flip to "live" once NextGen confirms final prices and launch is public. */
export const PRICING_STATUS: "proposal" | "live" = "proposal";

/**
 * Owner decision (25 Dec 2026): every Cloud page is advertised as "coming soon"
 * until the service is built. Set to true to open sales on all Cloud pages.
 */
export const CLOUD_LIVE: boolean = false;

export type CloudTier = {
  name: string;
  priceNgn: number | null; // null = custom quote → "Talk to sales"
  priceFrom?: boolean; // true → render "from ₦X"
  unit: string; // "/ month", "one-off", "/ 1U / month"
  includes: string[];
};

export type CloudProduct = {
  slug: string;
  href: string;
  eyebrow: string;
  name: string;
  short: string;
  benefit: string;
  comingSoon?: boolean;
  tiers: CloudTier[];
};

const products: CloudProduct[] = [
  {
    slug: "hosting",
    href: "/cloud/hosting",
    eyebrow: "Web hosting",
    name: "Hosting",
    short: "Fast NVMe hosting on NextGen's own Lagos network — set up for you in about 48 hours.",
    benefit: "Firewall, malware scanning and daily offsite backup on every plan, not as an upsell.",
    tiers: [
      {
        name: "Starter",
        priceNgn: 2500,
        unit: "/ month",
        includes: [
          "1 website",
          "10 GB NVMe storage",
          "5 mailboxes included",
          "Daily offsite backup",
          "Malware scanning",
          "Free .com.ng on annual plans",
        ],
      },
      {
        name: "Business",
        priceNgn: 5000,
        unit: "/ month",
        includes: [
          "5 websites",
          "30 GB NVMe storage",
          "15 mailboxes included",
          "Firewall",
          "Staging site",
          "Daily offsite backup",
        ],
      },
    ],
  },
  {
    slug: "wordpress",
    // Not "/cloud/wordpress": the probe guard returns 404 for that segment.
    href: "/cloud/wordpress-hosting",
    eyebrow: "WordPress hosting",
    name: "WordPress",
    short: "WordPress installed, secured and backed up for you, on our own network in Lagos.",
    benefit: "It costs the same as web hosting. You get WordPress ready to log in to, and people you can call.",
    // Same prices as web hosting: it runs on the same plans.
    tiers: [
      { name: "WordPress Starter", priceNgn: 2500, unit: "/ month", includes: ["1 WordPress site", "10 GB NVMe storage", "5 mailboxes included", "WordPress installed for you", "Daily offsite backup", "Malware scanning"] },
      { name: "WordPress Business", priceNgn: 5000, unit: "/ month", includes: ["5 WordPress sites", "30 GB NVMe storage", "15 mailboxes included", "Staging site for safe changes", "Firewall", "Daily offsite backup"] },
    ],
  },
  {
    slug: "domains",
    href: "/cloud/domains",
    eyebrow: "Domain names",
    name: "Domains",
    short: "Your own name on the internet: .com.ng, .ng, .com and more, registered and looked after for you.",
    benefit: "We connect the name to your website and email, and we remind you before it needs renewal.",
    tiers: [
      { name: ".com.ng", priceNgn: null, unit: "", includes: ["The usual choice for a Nigerian business", "Free with a yearly hosting plan", "Website and email connected for you"] },
      { name: ".ng", priceNgn: null, unit: "", includes: ["Short and easy to remember", "Known across Nigeria", "Website and email connected for you"] },
      { name: ".com", priceNgn: null, unit: "", includes: ["Known all over the world", "Good if you sell abroad", "Website and email connected for you"] },
    ],
  },
  {
    slug: "email",
    href: "/cloud/email",
    eyebrow: "Business email",
    name: "Email",
    short: "Email that reaches the inbox — SPF, DKIM and DMARC set up automatically on every domain.",
    benefit: "Works in Outlook and on your phone. Free mailboxes come with any hosting plan.",
    // ₦600 per 10 GB mailbox (deck). Packs are that price × mailboxes; the
    // "Team" pack is the model's average account (~6 mailboxes ≈ ₦3,600).
    // Migration fee from the March 2026 mail-migration proposal (₦75,000 flat).
    tiers: [
      {
        name: "Solo",
        priceNgn: 600,
        unit: "/ month",
        includes: ["1 mailbox, 10 GB", "you@yourcompany.com", "Webmail, Outlook and phone apps", "SPF, DKIM and DMARC set up for you"],
      },
      {
        name: "Team",
        priceNgn: 3600,
        unit: "/ month",
        includes: ["6 mailboxes, 10 GB each", "Shared inboxes: info@, sales@, support@", "Aliases and group addresses", "Spam and phishing filtering", "Admin panel for your team"],
      },
      {
        name: "Business",
        priceNgn: 9000,
        unit: "/ month",
        includes: ["15 mailboxes, 10 GB each", "Everything in Team", "Priority support from our Lagos team", "Free mailboxes with any hosting plan"],
      },
      {
        name: "Move my email",
        priceNgn: 75000,
        priceFrom: true,
        unit: "one-off",
        includes: ["We move old mail, folders and contacts", "DNS cut-over with no lost mail", "Up to 30 mailboxes", "Done after hours"],
      },
    ],
  },
  {
    slug: "vps",
    href: "/cloud/vps",
    eyebrow: "Custom VPS",
    name: "VPS (Lagos)",
    short: "Your own private server in Lagos, billed in Naira.",
    benefit: "Data stays in Nigeria. Add managed support when you don't want to run the box yourself.",
    tiers: [
      { name: "2 GB", priceNgn: 14000, unit: "/ month", includes: ["1 vCPU", "40 GB disk", "Lagos, IXPN-peered"] },
      { name: "4 GB", priceNgn: 26000, unit: "/ month", includes: ["2 vCPU", "80 GB disk", "Lagos, IXPN-peered"] },
      { name: "8 GB", priceNgn: 48000, unit: "/ month", includes: ["4 vCPU", "160 GB disk", "Lagos, IXPN-peered"] },
      { name: "16 GB", priceNgn: 92000, unit: "/ month", includes: ["8 vCPU", "320 GB disk", "Lagos, IXPN-peered"] },
      { name: "Managed add-on", priceNgn: 15000, unit: "/ month, any size", includes: ["We patch, monitor and respond so you don't have to"] },
    ],
  },
  {
    slug: "build",
    href: "/cloud/build",
    eyebrow: "We build it",
    name: "We Build It",
    short: "A site, store or portal built for you — then kept running with a monthly care plan.",
    benefit: "Done for you over WhatsApp, not a DIY builder you have to learn.",
    tiers: [
      { name: "Starter site", priceNgn: 250000, unit: "one-off", includes: ["Small business site, done for you"] },
      { name: "Corporate site", priceNgn: 450000, priceFrom: true, unit: "– ₦900,000 one-off", includes: ["Larger, multi-page corporate site"] },
      { name: "Online store", priceNgn: 800000, priceFrom: true, unit: "one-off", includes: ["Paystack checkout built in"] },
      { name: "Web / school portal app", priceNgn: 2500000, priceFrom: true, unit: "one-off", includes: ["Custom application, not a template"] },
      { name: "Care plan", priceNgn: 25000, unit: "/ month", includes: ["Updates, fixes and a monthly report"] },
    ],
  },
  {
    slug: "enterprise",
    href: "/cloud/enterprise",
    eyebrow: "Enterprise",
    name: "Enterprise Cloud",
    short: "Colocation, disaster recovery and private cloud on NextGen's own Lagos infrastructure.",
    benefit: "Data residency for fintechs, schools, hospitals and government suppliers — NDPA in mind.",
    tiers: [
      { name: "Colocation", priceNgn: 120000, priceFrom: true, unit: "/ 1U / month", includes: ["NextGen rack space, power and bandwidth"] },
      { name: "Disaster recovery", priceNgn: 250000, priceFrom: true, unit: "/ month", includes: ["Live backup copy held in Lagos"] },
      { name: "Private cloud", priceNgn: 150000, priceFrom: true, unit: "/ month", includes: ["Dedicated servers + a data agreement"] },
    ],
  },
  {
    slug: "ai-builder",
    href: "/cloud/ai-builder",
    eyebrow: "AI website builder",
    name: "AI Site Builder",
    short: "Answer a few questions on WhatsApp and get a site built for you — free to build, pay to publish.",
    benefit: "No drag-and-drop editor to learn. You talk, it builds.",
    comingSoon: true,
    tiers: [{ name: "Publish", priceNgn: 4000, unit: "/ month, includes hosting", includes: ["Free to build via WhatsApp questions", "Pay only when you publish"] }],
  },
  {
    slug: "seo-scan",
    href: "/cloud/seo-scan",
    eyebrow: "SEO tool",
    name: "SEO Analyzer",
    short: "A free scan of your site, plus a plain-English list of what to fix.",
    benefit: "No jargon — just what's wrong and what to do about it.",
    comingSoon: true,
    tiers: [
      { name: "Free scan", priceNgn: 0, unit: "", includes: ["One-off scan of your site"] },
      { name: "Pro", priceNgn: 7500, unit: "/ month", includes: ["3 sites", "Weekly checks", "Plain-English fix list"] },
    ],
  },
];

/** VPS sizes for the configurator (same numbers as the vps tiers above). */
export const vpsSizes = [
  { ram: 2, vcpu: 1, disk: 40, price: 14000, fits: "A small site, a bot or a staging server" },
  { ram: 4, vcpu: 2, disk: 80, price: 26000, fits: "A busy WordPress site or a small app with its database" },
  { ram: 8, vcpu: 4, disk: 160, price: 48000, fits: "A production app, an ERP or several client sites" },
  { ram: 16, vcpu: 8, disk: 320, price: 92000, fits: "Heavy databases, fintech back ends, many workloads" },
] as const;
export const VPS_MANAGED_NGN = 15000;
export const MAILBOX_NGN = 600;

/**
 * Market comparison, from the business model's "Market Prices" sheet
 * (collected Oct 2026, ex-VAT, ≈₦1,380/$). Generic labels only — no
 * competitor names on the site.
 */
export const vpsMarket = [
  { size: "1 vCPU · 2 GB · 40 GB", ours: 14000, lagos: 21950 },
  { size: "2 vCPU · 4 GB · 80 GB", ours: 26000, lagos: 42400 },
  { size: "4 vCPU · 8 GB · 160 GB", ours: 48000, lagos: 83300 },
  { size: "8 vCPU · 16 GB · 320 GB", ours: 92000, lagos: 165100 },
] as const;

export const emailMarket = [
  { who: "NextGen Business Email", price: "₦600", storage: "10 GB", naira: true, note: "Set up for you, local support" },
  { who: "Typical Naira email host", price: "₦650 – ₦3,141", storage: "5 – 30 GB", naira: true, note: "Often limited accounts on entry plans" },
  { who: "Global office suites", price: "₦1,650 – ₦11,550", storage: "5 – 30 GB", naira: false, note: "Price can move with the exchange rate" },
] as const;

/** All products, with "coming soon" forced on until CLOUD_LIVE. */
export const cloudProducts: CloudProduct[] = products.map((p) => ({ ...p, comingSoon: !CLOUD_LIVE || p.comingSoon }));

export const cloudProductsLive = cloudProducts.filter((p) => !p.comingSoon);
export const cloudProductsComingSoon = cloudProducts.filter((p) => p.comingSoon);

export const cloudReasons = [
  {
    t: "Done for you, not DIY.",
    d: "Setup happens over WhatsApp. Your site, email and Google Business Profile go live in about 48 hours.",
  },
  {
    t: "Hosted in Lagos, on our network.",
    d: "Your site and mailboxes are stored in Nigeria, close to your customers. You pay in Naira.",
  },
  {
    t: "Security as standard.",
    d: "Firewall, malware scanning, daily offsite backups and 2FA on every plan, not an upsell.",
  },
  {
    t: "Email that reaches the inbox.",
    d: "SPF, DKIM and DMARC are set up automatically on every domain we host.",
  },
  {
    t: "One bill with your internet.",
    d: "Bundle NextGen Cloud with your existing NextGen business connectivity plan.",
  },
  {
    t: "Honest renewal pricing.",
    d: "No intro price that triples in year two. What you see is what you keep paying.",
  },
] as const;

export const cloudHowItWorks = [
  { t: "Tell us on WhatsApp", d: "Say what you need — a site, email, a server. No forms to fight through." },
  { t: "We set it up", d: "Our team configures hosting, email, DNS and security on our Lagos network." },
  { t: "You're online", d: "Live in about 48 hours, with a human to call if anything needs changing." },
] as const;

/** Add-ons that exist as a roadmap item only — never show a price or a date. */
export const cloudComingSoonAddOns = [
  "WhatsApp business chatbot",
  "Office backup",
  "School portal subscription",
  "Reseller programme",
] as const;

export function formatCloudPrice(t: CloudTier): string {
  if (t.priceNgn === 0) return "Free";
  if (t.priceNgn == null) return "At launch";
  const amt = new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(t.priceNgn);
  return `${t.priceFrom ? "from " : ""}₦${amt}`;
}
