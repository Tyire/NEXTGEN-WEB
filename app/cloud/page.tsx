import type { Metadata } from "next";
import "./cloud.css";
import { Container, SectionHead } from "@/components/ui";
import { CloudHero } from "@/components/CloudHero";
import { CloudPlanTabs } from "@/components/CloudPlanTabs";
import { SiteBuilderDemo } from "@/components/SiteBuilderDemo";
import { CloudSoon } from "@/components/sections/CloudSoon";
import { CloudProductGrid } from "@/components/sections/CloudProductGrid";
import { CloudReasons } from "@/components/sections/CloudReasons";
import { CloudHowItWorks } from "@/components/sections/CloudHowItWorks";
import { FaqSection } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CloudWaitlistForm } from "@/components/CloudWaitlistForm";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { CLOUD_LIVE, cloudComingSoonAddOns } from "@/data/cloud-plans";

const cloudFaqs: { q: string; a: string }[] = [
  { q: "Can I buy NextGen Cloud today?", a: "Not yet. We are still building it. Join the list and we will tell you on WhatsApp when it opens." },
  { q: "I have no website. Where do I start?", a: "Start with the AI website builder, or ask us to build the site for you. Both come with hosting, and we help you to choose a name." },
  { q: "Where will my website and email be stored?", a: "On NextGen's own servers and network in Nigeria." },
  { q: "Can I put it on one bill with my internet?", a: "Yes, that is the plan. One company for your internet, your website and your email." },
  { q: "How will I pay?", a: "In Naira, by card or bank transfer." },
];

export const metadata: Metadata = {
  title: "NextGen Cloud — Domains, Hosting, WordPress, Email & VPS (Coming Soon)",
  description:
    "Domains, web hosting, WordPress, an AI website builder, business email and VPS, hosted in Nigeria on NextGen's own network and billed in Naira. Coming soon.",
  alternates: { canonical: "/cloud" },
};

export default function CloudPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Cloud", href: "/cloud" }]} />
      <FaqJsonLd faqs={cloudFaqs} />

      <CloudHero />
      {!CLOUD_LIVE && <CloudSoon />}

      <section className="relative py-14 md:py-24" id="plans">
        <Container>
          <SectionHead className="mx-auto text-center [&_.eyebrow]:justify-center [&_p]:mx-auto" eyebrow="Planned prices" title={<>Pick what your business needs.</>} />
          <div className="mt-8 md:mt-10">
            <CloudPlanTabs />
          </div>
        </Container>
      </section>

      <section className="sbd-band on-dark relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead eyebrow="AI website builder" title={<>Say what you do. <span className="accent-word">Get a website.</span></>} />
          <div className="mt-8 md:mt-12">
            <SiteBuilderDemo />
          </div>
        </Container>
      </section>

      <section className="wash relative overflow-hidden py-14 md:py-24" id="products">
        <Container>
          <SectionHead eyebrow="All products" title={<>Nine ways we can help.</>} lede="Open one to see the plan, the features and the answers to common questions." />
          <div className="mt-8 md:mt-12">
            <CloudProductGrid />
          </div>
          <p className="sr mt-8 text-sm text-[var(--color-fg-muted)]">Later: {cloudComingSoonAddOns.join(" · ")}.</p>
        </Container>
      </section>

      <section className="relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead eyebrow="Why NextGen" title={<>We already run <span className="accent-word">the network.</span></>} lede="Your internet, your website and your email can come from one company, with one bill and one number to call." />
          <div className="mt-8 md:mt-12">
            <CloudReasons />
          </div>
        </Container>
      </section>

      <section className="wash relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead eyebrow="How it will work" title={<>Three steps. No dashboards to learn.</>} />
          <div className="mt-8 md:mt-12">
            <CloudHowItWorks />
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden py-14 md:py-24" id="waitlist">
        <Container className="max-w-2xl">
          <SectionHead eyebrow="Join the list" title={<>Be first when it opens.</>} lede="Tell us what you need. We will write to you when NextGen Cloud opens." />
          <div className="sr-pop mt-8 md:mt-12">
            <CloudWaitlistForm />
          </div>
        </Container>
      </section>

      <FaqSection title={<>Cloud <span className="accent-word">questions.</span></>} faqs={cloudFaqs} />

      <CtaBanner
        title={<>Your business, online soon.</>}
        lede="Join the list and we will tell you when NextGen Cloud opens."
        primaryHref="/cloud#waitlist"
        primaryLabel="Join the list"
        primaryExternal={false}
        whatsappText="Hi NextGen, please tell me when NextGen Cloud opens."
      />
    </>
  );
}
