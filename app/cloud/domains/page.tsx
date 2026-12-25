import type { Metadata } from "next";
import { CloudProductPage } from "@/components/sections/CloudProductPage";
import { CloudFeatures } from "@/components/sections/CloudFeatures";

export const metadata: Metadata = {
  title: "Domain Names in Nigeria (.com.ng, .ng, .com) — Coming Soon",
  description:
    "Register your .com.ng, .ng or .com name with NextGen. We connect it to your website and email and remind you before it renews. Coming soon. Join the list.",
  alternates: { canonical: "/cloud/domains" },
};

const features = [
  { t: "The name is yours", d: "We register it in your name or your company's name, not in ours." },
  { t: "Connected for you", d: "We point the name to your website and email. You do not touch any settings." },
  { t: "No lost names", d: "We remind you on WhatsApp and email before the renewal date." },
  { t: "One bill", d: "Your name, website, email and internet can sit on one Naira bill." },
  { t: "Bring your old name", d: "Do you have a name with another company? We help you to move it." },
  { t: "Free to leave", d: "If you want to move your name away, we give you what you need to do it." },
];

export default function CloudDomainsPage() {
  return (
    <CloudProductPage
      slug="domains"
      heroTitle={<>Get the name <span className="text-flow">before someone else.</span></>}
      benefitTitle={<>Your address <span className="text-[var(--color-brand-orange)]">online.</span></>}
      whoFor={["New businesses", "Online shops", "Schools", "Personal brands"]}
      detail="A domain is the name that people type to find you, such as yourbusiness.com.ng. It also goes after the @ in your email address. You register it once, then renew it."
      extra={<CloudFeatures eyebrow="What you get" title={<>A name, <span className="accent-word">looked after.</span></>} features={features} />}
      faqs={[
        { q: "Should I choose .com.ng, .ng or .com?", a: "Choose .com.ng or .ng if your customers are in Nigeria. Choose .com if you also sell abroad. Some businesses keep more than one, so nobody else can use the name." },
        { q: "How much will a name cost?", a: "We will show each price at launch, with the renewal price beside it." },
        { q: "Can I check now if my name is free?", a: "Yes. Send us the name on WhatsApp and we check it for you." },
        { q: "When does it open?", a: "We have not set a public date. Join the list and we will tell you when it opens." },
      ]}
      ctaTitle={<>What will you call it?</>}
      ctaLede="Send us the name you want, and we will tell you when we open."
    />
  );
}
