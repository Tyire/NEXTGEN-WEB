import type { Metadata } from "next";
import { Arrow, Button, Container, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { IconGrid } from "@/components/sections/Points";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PartnerForm } from "@/components/HelpForms";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Partner With NextGen — Agents, Installers and ISPs",
  description:
    "Work with NextGen Telecoms. We talk to sales agents, IT companies, installers, building managers, ISPs and carriers about working together.",
  alternates: { canonical: "/partner-with-us" },
};

export default function PartnerPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Partner with us", href: "/partner-with-us" }]} />

      <PageHero
        eyebrow="Partner with us"
        title={
          <>
            Good networks
            <br />
            <span className="text-flow">need good people.</span>
          </>
        }
        lede="You know the customers, the buildings or the routes. We have the fibre. Let us talk."
        image="page-partners"
        imageAlt="Four business people shaking hands in a Lagos café."
        imagePosition="60% 40%"
      >
        <Button variant="accent" href="#apply">
          Start the talk <Arrow />
        </Button>
        <a href="/estates" className="btn btn-ghost">I manage an estate</a>
      </PageHero>

      <section className="py-14 md:py-24">
        <Container>
          <SectionHead eyebrow="Who we look for" title={<>Is this <span className="accent-word">you?</span></>} />
          <div className="mt-9 md:mt-14">
            <IconGrid
              points={[
                { icon: "team", t: "Agents and resellers", d: "You sell to homes or small businesses, and people ask you which internet to buy." },
                { icon: "tools", t: "IT companies and installers", d: "You set up offices, cameras or Wi-Fi, and your customers need a strong line under it." },
                { icon: "server", t: "ISPs and carriers", d: "You need capacity or a route on our metro fibre, up to 2.5 Gbps." },
              ]}
            />
          </div>
        </Container>
      </section>

      <section id="apply" className="paper relative overflow-hidden py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead eyebrow="How it starts" title={<>Simple and <span className="accent-word">in writing.</span></>} />
            <NumberedSteps
              className="mt-8"
              steps={[
                { t: "Tell us what you do", d: "A few lines are enough. Tell us where you work and who your customers are." },
                { t: "We talk", d: "We see if our network and your customers fit together." },
                { t: "We agree the terms", d: "Everything goes in a written agreement before you start." },
              ]}
            />
          </div>
          <div className="sr-pop grad-border rounded-[var(--radius)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-pop)] sm:p-8 md:p-10">
            <h2 className="display mb-7 text-2xl font-bold">Introduce yourself</h2>
            <PartnerForm />
          </div>
        </Container>
      </section>

      <CtaBanner
        title={<>Looking for <span className="accent-word">a job?</span></>}
        lede="Our open roles are on the careers page."
        primaryHref="/careers"
        primaryExternal={false}
        primaryLabel="See careers"
        whatsappText="Hi NextGen, I want to talk about working together."
      />
    </>
  );
}
