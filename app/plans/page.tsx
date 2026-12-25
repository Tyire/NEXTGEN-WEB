import type { Metadata } from "next";
import { Container, Button, Arrow, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { HouseBuilder } from "@/components/sections/HouseBuilder";
import { PlansGrid } from "@/components/sections/PlansGrid";
import { FaqSection } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CoverageChecker } from "@/components/CoverageChecker";
import { BreadcrumbJsonLd, PlansJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

/** Subset of FAQs relevant to plans — shown inline; full list lives at /faq */
const plansFaqs: { q: string; a: string }[] = [
  {
    q: "Are plans really unlimited?",
    a: "Yes — no data caps. Usage is subject to our Fair Usage Policy, which exists to stop abuse (like commercial resale on a home plan), not to throttle normal streaming, gaming or work.",
  },
  {
    q: "Is there a contract?",
    a: "No. Plans are prepaid month-to-month (or day-to-day on the daily plan). Pause, upgrade or downgrade from the selfcare portal any time.",
  },
  {
    q: "How do I pay?",
    a: "Through the selfcare portal — card or bank transfer. Your service renews automatically when your balance covers the next cycle.",
  },
  {
    q: "Can I change my plan mid-cycle?",
    a: "Upgrades apply immediately with a pro-rated top-up. Downgrades take effect from your next renewal date.",
  },
  {
    q: "Is there an installation fee?",
    a: "Installation pricing depends on your estate and plan — the exact fee is shown next to your estate in the coverage checker before you commit. No surprises on the day.",
  },
  {
    q: "How long does installation take?",
    a: "About 3 days after a successful survey in a lit estate. The engineer confirms your ONT placement, runs the drop fibre, and tests speeds with you before leaving.",
  },
];

export const metadata: Metadata = {
  title: "Plans & Pricing — Unlimited Fibre from ₦1,500/day",
  description:
    "Unlimited GPON fibre plans in Lagos: 25/35/50 Mbps prepaid monthly, ₦1,500/day unlimited, and dedicated business tiers. Real prices from the onboarding portal.",
  alternates: { canonical: "/plans" },
};

export default function PlansPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Plans", href: "/plans" }]} />
      <PlansJsonLd />
      <FaqJsonLd faqs={plansFaqs} />

      <PageHero
        eyebrow="Plans & pricing"
        title={
          <>
            Pick your
            <br />
            <span className="text-flow">speed.</span>
          </>
        }
        lede="Unlimited data on every plan. Pay by the day or by the month, with no contract. These are the same prices you see when you sign up."
        image="life-cheer"
        imageAlt="An older man on his sofa cheering with a phone in his hand."
        imagePosition="50% 35%"
        clip="banner-plans"
        ghost="PLANS"
      >
        <Button variant="accent" href={site.selfcare.onboard} external>
          Check coverage <Arrow />
        </Button>
        <a href="#plans-list" className="btn btn-ghost">See prices</a>
      </PageHero>

      <section className="relative overflow-hidden paper py-14 md:py-24" id="plans-list" aria-labelledby="plans-list-heading">
        <Container>
          {/* Screen-reader heading so the plan names (h3) follow an h2, not the h1. */}
          <h2 id="plans-list-heading" className="sr-only">Residential plans</h2>
          <PlansGrid />
          <p className="sr mt-8 text-sm text-[var(--color-fg-muted)]">
            All residential plans are prepaid and unlimited. Installation is free in several estates
            (some include your first month free) — select your estate below for the exact figure.
          </p>
        </Container>
      </section>

      <HouseBuilder />

      <section className="wash relative overflow-hidden py-14 md:py-24" id="coverage">
        <Container className="relative">
          <SectionHead
            eyebrow="Your estate"
            title={
              <>
                What&rsquo;s live <span className="text-[var(--color-brand-orange)]">where you live.</span>
              </>
            }
            lede="Exact plans, prices and installation cost for your estate — the same data the onboarding portal uses."
          />
          <div className="sr-pop mt-8 md:mt-12">
            <CoverageChecker />
          </div>
        </Container>
      </section>

      <FaqSection title={<>Plans <span className="accent-word">FAQ.</span></>} lede="The questions every new subscriber asks." faqs={plansFaqs}>
        <a href="/faq" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">
          See the full FAQ
        </a>
      </FaqSection>

      <CtaBanner
        title={
          <>
            Three days from
            <br />
            &ldquo;yes&rdquo; to streaming.
          </>
        }
        lede="Sign up online. We survey, connect your home and test the speed with you."
      />
    </>
  );
}
