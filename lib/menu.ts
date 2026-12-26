import type { IconName } from "@/components/Icon";

// The one menu list. The desktop dropdowns (Header) and the phone menu
// (MenuMorph) both read it, so a page added here appears in both.
export type MenuLink = { label: string; href: string; note: string; icon: IconName };
export type MenuItem =
  | { label: string; href: string }
  | { label: string; key: string; links: MenuLink[]; small?: { label: string; href: string }[] };

export const menu: MenuItem[] = [
  {
    label: "About",
    key: "about",
    links: [
      { label: "About NextGen", href: "/about", note: "Who we are and what we believe", icon: "team" },
      { label: "Careers", href: "/careers", note: "Come and work with us", icon: "grow" },
      { label: "Partner with us", href: "/partner-with-us", note: "Agents, installers and other ISPs", icon: "link" },
    ],
  },
  {
    label: "Internet",
    key: "internet",
    links: [
      { label: "Fibre Internet", href: "/connectivity", note: "How our fibre works at home and at work", icon: "bolt" },
      { label: "Coverage", href: "/coverage", note: "See if we are on your street", icon: "pin" },
      { label: "Speed test", href: "/speed-test", note: "Check the speed you get now", icon: "gauge" },
    ],
  },
  {
    label: "Business",
    key: "business",
    links: [
      { label: "Enterprise networks", href: "/enterprise", note: "Join your offices on one private network", icon: "route" },
      { label: "Voice", href: "/voice", note: "Clear calls over your fibre line", icon: "phone" },
      { label: "Estates and developers", href: "/estates", note: "Fibre planned for the whole estate", icon: "home" },
    ],
  },
  {
    label: "Cloud",
    key: "cloud",
    links: [
      { label: "Cloud overview", href: "/cloud", note: "Everything in one place", icon: "grow" },
      { label: "Web hosting", href: "/cloud/hosting", note: "A home for your website", icon: "server" },
      { label: "WordPress hosting", href: "/cloud/wordpress-hosting", note: "Set up and kept safe for you", icon: "shield" },
      { label: "Domain names", href: "/cloud/domains", note: ".com.ng, .ng and .com", icon: "link" },
      { label: "Business email", href: "/cloud/email", note: "you@yourbusiness.com.ng", icon: "mail" },
      { label: "VPS", href: "/cloud/vps", note: "Your own server in Lagos", icon: "server" },
      { label: "AI website builder", href: "/cloud/ai-builder", note: "Say what you do, get a website", icon: "bolt" },
      { label: "We build it for you", href: "/cloud/build", note: "Websites, stores and portals", icon: "tools" },
      { label: "Enterprise cloud", href: "/cloud/enterprise", note: "Rack space and private cloud", icon: "team" },
      { label: "SEO check", href: "/cloud/seo-scan", note: "Find what to fix on your website", icon: "gauge" },
    ],
  },
  { label: "Plans", href: "/plans" },
  {
    label: "Support",
    key: "support",
    links: [
      { label: "Get help", href: "/support", note: "Fix a problem with your line", icon: "tools" },
      { label: "Pay or renew", href: "/pay", note: "Ways to pay, and how to stay safe", icon: "naira" },
      { label: "Help and FAQ", href: "/faq", note: "Quick answers", icon: "chat" },
      { label: "Complaints", href: "/legal/complaints", note: "Tell us when we get it wrong", icon: "bill" },
    ],
    small: [
      { label: "Privacy", href: "/legal/privacy" },
      { label: "Terms", href: "/legal/terms" },
      { label: "Fair usage", href: "/legal/fair-usage" },
      { label: "Acceptable use", href: "/legal/acceptable-use" },
    ],
  },
  { label: "Contact", href: "/contact" },
];
