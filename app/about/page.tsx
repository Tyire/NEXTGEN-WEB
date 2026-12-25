import type { Metadata } from "next";
import { Container, Button, Arrow, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { IconGrid, PhotoPoints, type Point } from "@/components/sections/Points";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { site, trustStats, purpose } from "@/lib/site";

export const metadata: Metadata = {
  title: "About NextGen Telecoms — The NextGen Telecom Company",
  description:
    "We're changing the way leading brands and consumers communicate. GPON fibre, Metro Ethernet, VoIP — built and owned by NextGen across Lagos and Nigeria.",
  alternates: { canonical: "/about" },
};

const pillars: Point[] = [
  { icon: "link", t: "Built, not resold", d: "We run our own fibre and our own city network. Your connection stays on it from end to end, with no reseller in between." },
  { icon: "home", t: "Estates first", d: "We work with estate managers and business owners to bring fibre to the gate, then to every door. Whole communities upgrade at once." },
  { icon: "chat", t: "Engineers who pick up", d: "Support means an engineer on WhatsApp or on the phone who can read your line, not a script." },
];

const services: Point[] = [
  { icon: "phone", t: "Voice and data", d: "Clear calls on 01-640 numbers and unlimited data plans, for homes and for companies of every size." },
  { icon: "server", t: "Everything on one network", d: "Voice, internet, IPTV, Metro Ethernet and custom networks, all on equipment that we own and operate." },
  { icon: "team", t: "Shaped to your needs", d: "We bring your calls and data together, and we design a solution that fits how you work." },
  { icon: "shield", t: "Reliable by design", d: "Backup paths across the network and an experienced team on duty 24 hours a day, every day of the year." },
  { icon: "pin", t: "Built for Nigeria", d: "Prices in Naira, local support teams, and coverage in cities and estates that other providers pass by." },
  { icon: "bolt", t: "No limits", d: "Unlimited data, clear prices and no lock-in. We prefer customers who stay because they want to." },
];

export default function AboutPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />

      <PageHero
        eyebrow="About NextGen"
        title={
          <>
            The NextGen
            <br />
            <span className="text-flow">Telecom Company.</span>
          </>
        }
        lede="We build and run our own fibre network, and we answer when you call. Homes and businesses across Nigeria use it to work, learn and stay in touch."
        image="fiber"
        imageAlt="A family of five laughing together on their sofa."
        imagePosition="50% 30%"
      >
        <Button variant="accent" href="/contact">
          Work with us <Arrow />
        </Button>
        <a
          href="/careers"
          className="group btn btn-ghost"
        >
          Join our team <Arrow />
        </a>
      </PageHero>

      {/* ── WHO WE ARE ──────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead
            eyebrow="Who we are"
            title={<>Fibre that keeps up <span className="accent-word">with Nigeria.</span></>}
            lede="We serve households, businesses, schools, carriers, cloud providers and content companies. What our customers need decides what we build."
          />
          <div className="mt-8 md:mt-12">
            <PhotoPoints photo="banner-contact" alt="An engineer with a laptop beside server racks." position="78% 40%" points={pillars} />
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[var(--color-hairline)] pt-7 md:mt-14 md:gap-8 md:pt-10">
            {trustStats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end gap-2">
                <dt className="text-sm leading-snug text-[var(--color-fg-muted)]">{s.label}</dt>
                <dd data-count="" className="display text-[1.5rem] leading-none sm:text-4xl md:text-5xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ── MISSION & VISION ────────────────────────────────────── */}
      <section className="wash relative overflow-hidden py-14 md:py-24">
        <Container className="relative grid gap-4 md:grid-cols-2 md:gap-6">
          {/* Mission */}
          <div className="sr-pop edge-top rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-8 md:p-10">
            <span className="display block text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-brand-orange)]">
              Mission Statement
            </span>
            <h2 className="display mt-4 text-2xl font-extrabold md:text-3xl">
              {purpose.mission.headline}
            </h2>
            {purpose.mission.lines.map((line, i) => (
              <p key={i} className={`${i === 0 ? "mt-4" : "mt-3"} text-sm leading-relaxed text-[var(--color-fg-muted)]`}>
                {line}
              </p>
            ))}
          </div>

          {/* Vision */}
          <div className="sr-pop edge-top rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-8 md:p-10" style={{ animationDelay: "0.07s" }}>
            <span className="display block text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-brand-orange)]">
              Vision Statement
            </span>
            <h2 className="display mt-4 text-2xl font-extrabold md:text-3xl">
              {purpose.vision.headline}
            </h2>
            <ul className="mt-4 space-y-3">
              {purpose.vision.beliefs.map((b) => (
                <li key={b} className="flex gap-3 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                  <span aria-hidden="true" className="mt-1 shrink-0 text-[var(--color-brand-orange)]">→</span>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* ── BRAND MESSAGE ───────────────────────────────────────── */}
      <section className="relative overflow-hidden py-14 md:py-24">
        <Container className="relative">
          <SectionHead
            eyebrow="What we do"
            title={
              <>
                One network.{" "}
                <span className="text-[var(--color-brand-orange)]">Every need.</span>
              </>
            }
          />
          <div className="mt-8 md:mt-12">
            <IconGrid points={services} />
          </div>
        </Container>
      </section>

      <CtaBanner
        title={
          <>
            Bring us to
            <br />
            your estate.
          </>
        }
        lede="Estate managers and businesses: one conversation starts a survey."
      />
    </>
  );
}
