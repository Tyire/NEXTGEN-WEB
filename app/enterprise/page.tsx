import type { Metadata } from "next";
import { Container, Button, Arrow, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { BackboneSection } from "@/components/sections/BackboneSection";
import { Chips, PhotoPoints, type Point } from "@/components/sections/Points";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/JsonLd";
import { services } from "@/lib/site";

const svc = services.find((s) => s.slug === "enterprise")!;

export const metadata: Metadata = {
  title: "Enterprise — Metro Ethernet & Custom Networks",
  description: svc.short,
  alternates: { canonical: "/enterprise" },
};

const offers: Point[] = [
  { icon: "link", t: "Links between your sites", d: "Private IP/MPLS links join your head office, branches and data centres. Performance stays predictable because the public internet is not in the path." },
  { icon: "gauge", t: "Internet that is only yours", d: "Dedicated bandwidth with a written service agreement. If you buy 100 Mbps, you get 100 Mbps at 2am and at 2pm." },
  { icon: "route", t: "Designed around your network", d: "We plan backup routes and separate building entries to fit the network that you already have." },
];

export default function EnterprisePage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Enterprise", href: "/enterprise" }]} />
      <ServiceJsonLd slug="enterprise" />

      <PageHero
        eyebrow={svc.eyebrow}
        title={
          <>
            Carrier-grade.
            <br />
            <span className="text-flow">Custom-built.</span>
          </>
        }
        lede="Private links between your offices and dedicated internet for your business, with a 99.9% uptime agreement and engineers who answer at 2am."
        image="life-engineer"
        imageAlt="A network engineer checking a server rack with a laptop."
        imagePosition="65% 30%"
        clip="banner-enterprise"
      >
        <Button variant="accent" href="/contact">
          Talk to sales <Arrow />
        </Button>
        <a href="#backbone" className="btn btn-ghost">See the backbone</a>
      </PageHero>

      <section className="relative overflow-hidden py-14 md:py-24">
        <Container className="relative">
          <SectionHead
            eyebrow="What we build"
            title={
              <>
                Networks with a <span className="text-[var(--color-brand-orange)]">pulse.</span>
              </>
            }
            lede="For multi-site enterprise, banks and fintech, government, ISPs and carriers."
          />
          <div className="mt-8 md:mt-12">
            <PhotoPoints photo="life-team" alt="Two colleagues talking across a meeting table with a laptop open." position="50% 35%" points={offers} flip />
          </div>
          <h3 className="display mt-10 md:mt-14">Who uses it</h3>
          <Chips items={svc.audience} className="mt-4" />
        </Container>
      </section>

      <div id="backbone">
        <BackboneSection />
      </div>

      <CtaBanner
        primaryHref="/contact"
        primaryLabel="Talk to sales"
        primaryExternal={false}
        whatsappText="Hi NextGen, I'd like a quote for my business."
        title={
          <>
            Let&rsquo;s scope
            <br />
            your link.
          </>
        }
        lede="Site survey, design and quote — usually inside a week."
      />
    </>
  );
}
