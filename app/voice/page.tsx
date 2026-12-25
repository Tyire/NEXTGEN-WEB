import type { Metadata } from "next";
import { Container, Button, Arrow, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { Chips, PhotoPoints, type Point } from "@/components/sections/Points";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/JsonLd";
import { site, services } from "@/lib/site";

const svc = services.find((s) => s.slug === "voice")!;

export const metadata: Metadata = {
  title: "Voice — Business & Home VoIP over Fibre",
  description: svc.short,
  alternates: { canonical: "/voice" },
};

const features: Point[] = [
  { icon: "wave", t: "Clear calls, no copper", d: "Calls travel on your fibre line from end to end. No crackle and no dropouts from old copper wires." },
  { icon: "phone", t: "A real 01 number", d: "You get a number in the 01-640 range. Customers can call it from any network." },
  { icon: "team", t: "One line or a full call centre", d: "Start with one home line. Grow to an office switchboard or hundreds of calls at once on the same system." },
];

export default function VoicePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Voice", href: "/voice" }]} />
      <ServiceJsonLd slug="voice" />

      <PageHero
        eyebrow={svc.eyebrow}
        title={
          <>
            Loud &amp; clear.
            <br />
            <span className="text-flow">Every call.</span>
          </>
        }
        lede="Clear calls on your fibre line, for homes, offices and call centres. Every line comes with a real 01-640 number."
        image="home-lagos"
        imageAlt="A woman laughing at a message on her phone."
        imagePosition="50% 28%"
        clip="banner-voice"
      >
        <Button variant="accent" href="/contact">
          Get a number <Arrow />
        </Button>
        <a href={`tel:${site.phoneHref}`} className="group btn btn-ghost">
          Call {site.phoneDisplay}
        </a>
      </PageHero>

      <section className="relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead
            eyebrow="Why fibre voice"
            title={
              <>
                Your number, on <span className="text-[var(--color-brand-orange)]">01-640.</span>
              </>
            }
            lede="Voice built into the network itself — not an app fighting your bandwidth."
          />
          <div className="mt-8 md:mt-12">
            <PhotoPoints photo="life-support" alt="A smiling support agent wearing a headset." position="60% 35%" points={features} />
          </div>
          <h3 className="display mt-10 md:mt-14">Who uses it</h3>
          <Chips items={svc.audience} className="mt-4" />
        </Container>
      </section>

      <CtaBanner
        primaryHref="/contact"
        primaryLabel="Get a number"
        primaryExternal={false}
        whatsappText="Hi NextGen, I'd like a phone line."
        title={
          <>
            Say it
            <br />
            in HD.
          </>
        }
        lede="Tell us how many lines you need — we’ll have you talking on fibre this week."
      />
    </>
  );
}
