import type { Metadata } from "next";
import { Arrow, Button, Container, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { FaqSection } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CoverageChecker } from "@/components/CoverageChecker";
import { AreaRequestForm } from "@/components/HelpForms";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Coverage — Is NextGen Fibre on Your Street?",
  description:
    "Pick your estate to see the plans, prices and installation cost. Not on the list yet? Tell us where you are and we check the route to you.",
  alternates: { canonical: "/coverage" },
};

const faqs = [
  {
    q: "My estate is not on the list. Can I still get NextGen?",
    a: "Maybe. The list shows places where you can sign up today. Send us your address and we check how far our fibre is from you.",
  },
  {
    q: "Does it help if my neighbours ask too?",
    a: "Yes. One route can serve many homes, so tell us how many neighbours want it. Your estate manager can also talk to us directly.",
  },
  {
    q: "What does installation cost?",
    a: "It depends on the estate. The checker on this page shows the exact fee next to your estate, before you pay for anything.",
  },
  {
    q: "Can a business outside these estates get a line?",
    a: "Yes, talk to us. For offices we can survey and design a dedicated link to your building.",
  },
];

export default function CoveragePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Coverage", href: "/coverage" }]} />
      <FaqJsonLd faqs={faqs} />

      <PageHero
        eyebrow="Coverage"
        title={
          <>
            Is our fibre
            <br />
            <span className="text-flow">on your street?</span>
          </>
        }
        lede="Pick your estate and see what you can order today. If you are not on the list, tell us and we check the route."
        image="page-coverage"
        imageAlt="Rows of white houses and apartment blocks in Lagos, seen from above."
        imagePosition="50% 60%"
      >
        <Button variant="accent" href="#check">
          Find my estate <Arrow />
        </Button>
        <a href="#request" className="btn btn-ghost">Ask for my area</a>
      </PageHero>

      <section id="check" className="paper relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead
            eyebrow="Live today"
            title={<>Choose your <span className="accent-word">estate.</span></>}
            lede="You see the plans, the prices and the installation cost for that address."
          />
          <div className="sr-pop mt-8 md:mt-12">
            <CoverageChecker />
          </div>
        </Container>
      </section>

      <section id="request" className="relative overflow-hidden py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead eyebrow="Not on the list" title={<>Bring us to <span className="accent-word">your street.</span></>} />
            <NumberedSteps
              className="mt-8"
              steps={[
                { t: "Tell us where you are", d: "Your estate or street, and how many homes want fibre." },
                { t: "We check the route", d: "Our team looks at how far our fibre is and how it can reach you." },
                { t: "We give you an answer", d: "If we can connect you, we agree a survey date. If we cannot yet, we say so." },
              ]}
            />
          </div>
          <div className="sr-pop grad-border rounded-[var(--radius)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-pop)] sm:p-8 md:p-10">
            <h2 className="display mb-7 text-2xl font-bold">Ask for my area</h2>
            <AreaRequestForm />
          </div>
        </Container>
      </section>

      <FaqSection title={<>Coverage <span className="accent-word">questions.</span></>} faqs={faqs} />

      <CtaBanner
        title={<>Do you run <span className="accent-word">an estate?</span></>}
        lede="We can plan fibre for every home at once."
        primaryHref="/estates"
        primaryExternal={false}
        primaryLabel="Fibre for estates"
        whatsappText="Hi NextGen, I manage an estate and want to ask about fibre."
      />
    </>
  );
}
