import type { Metadata } from "next";
import { Arrow, Button, Container, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { PhotoPoints } from "@/components/sections/Points";
import { FaqSection } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { EstateForm } from "@/components/HelpForms";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fibre for Estates, Developers and Managed Buildings",
  description:
    "Plan one fibre network for every home in your estate or building. NextGen works with developers, estate managers and residents' associations.",
  alternates: { canonical: "/estates" },
};

const wa = waLink("Hi NextGen, I want to ask about fibre for an estate or building.");

const faqs = [
  { q: "When should a developer call you?", a: "Before the roads and walls are finished. Fibre ducts are easy to add at that stage and hard to add later." },
  { q: "Can you connect an estate that people already live in?", a: "Yes. We survey the estate first and plan a route that disturbs residents as little as possible." },
  { q: "Who pays, the estate or the residents?", a: "Residents choose and pay for their own plans. The build terms depend on the estate, so we agree them with you in writing after the survey." },
  { q: "Must every home join?", a: "No. Each home decides for itself." },
];

export default function EstatesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Estates and developers", href: "/estates" }]} />
      <FaqJsonLd faqs={faqs} />

      <PageHero
        eyebrow="Estates and developers"
        title={
          <>
            Fibre for every home,
            <br />
            <span className="text-flow">planned once.</span>
          </>
        }
        lede="For developers, estate managers and residents’ associations. One route, one team, and a line ready for each door."
        image="page-estates"
        imageAlt="An estate of matching white houses in neat rows, seen from above."
        imagePosition="50% 55%"
      >
        <Button variant="accent" href="#talk">
          Plan my estate <Arrow />
        </Button>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">WhatsApp us</a>
      </PageHero>

      <section className="py-14 md:py-24">
        <Container>
          <SectionHead eyebrow="Why estates choose fibre" title={<>Residents ask about it <span className="accent-word">first.</span></>} />
          <div className="mt-8 md:mt-14">
            <PhotoPoints
              photo="install-cable"
              alt="A technician in an orange vest carrying a large coil of blue cable on his shoulder."
              position="45% 40%"
              points={[
                { icon: "home", t: "Ready on moving day", d: "Homes that already have a fibre route can go online soon after the keys change hands." },
                { icon: "shield", t: "One network, tidy walls", d: "A planned route means fewer poles, fewer cables and less digging later." },
                { icon: "link", t: "More than home internet", d: "The same fibre can link the gatehouse, the site office and shared areas. Ask us to include them in the plan." },
              ]}
            />
          </div>
        </Container>
      </section>

      <section id="talk" className="paper relative overflow-hidden py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead eyebrow="How it works" title={<>From plan to <span className="accent-word">live.</span></>} />
            <NumberedSteps
              className="mt-8"
              steps={[
                { t: "Send the basics", d: "The location, the number of homes and a layout plan if you have one." },
                { t: "We survey the site", d: "We look at ducts, entry points and power, and design the route." },
                { t: "We agree the terms", d: "Scope, dates and costs in writing, before any work starts." },
                { t: "We build and connect", d: "We lay the fibre, then connect each resident who signs up." },
              ]}
            />
          </div>
          <div className="sr-pop grad-border rounded-[var(--radius)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-pop)] sm:p-8 md:p-10">
            <h2 className="display mb-7 text-2xl font-bold">Tell us about the estate</h2>
            <EstateForm />
          </div>
        </Container>
      </section>

      <FaqSection title={<>Estate <span className="accent-word">questions.</span></>} faqs={faqs} />

      <CtaBanner
        title={<>Live in an estate <span className="accent-word">already?</span></>}
        lede="Check if yours is on our list, or ask us to come."
        primaryHref="/coverage"
        primaryExternal={false}
        primaryLabel="See coverage"
        whatsappText="Hi NextGen, I live in an estate and want to ask about fibre."
      />
    </>
  );
}
