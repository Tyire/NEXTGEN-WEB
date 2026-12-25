import { Container, Button, Arrow, SectionHead } from "@/components/ui";
import { PeopleHero } from "@/components/sections/PeopleHero";
import { LifeOpener } from "@/components/sections/LifeOpener";
import { DayPanels } from "@/components/sections/DayPanels";
import { PhotoDrift } from "@/components/sections/PhotoDrift";
import { Photo } from "@/components/Photo";
import { PlansGrid } from "@/components/sections/PlansGrid";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatsBand } from "@/components/sections/StatsBand";
import { FiberVsWireless } from "@/components/sections/FiberVsWireless";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Testimonials } from "@/components/sections/Testimonials";
import { CoverageChecker } from "@/components/CoverageChecker";
import { purpose } from "@/lib/site";

// Audience split cards (from Kimi's design)
const audienceCards = [
  {
    tag: "For homes",
    title: "Unlimited fibre,",
    accent: "no contract.",
    body: "Unlimited fibre plans for streaming, remote work and smart homes — prepaid, pause any month.",
    action: "View home plans",
    href: "/plans",
    photo: "life-call",
    position: "60% 40%",
    alt: "A man on his sofa waving into a yellow phone on a video call.",
  },
  {
    tag: "For business",
    title: "Dedicated links,",
    accent: "SLA-backed.",
    body: "Dedicated connectivity, SLA-backed uptime and enterprise-grade support wherever you operate.",
    action: "Talk to enterprise sales",
    href: "/enterprise",
    photo: "life-team",
    position: "50% 35%",
    alt: "Two colleagues talking across a meeting table with a laptop open.",
  },
];

export default function Home() {
  return (
    <>
      <PeopleHero />

      {/* ── PEOPLE: photo opener, then a day in five panels ── */}
      <LifeOpener />
      <DayPanels />

      {/* ── WHO IT'S FOR — editorial split, routes homes vs business ─── */}
      <section className="border-y border-[var(--color-hairline)]">
        <div className="mx-auto grid max-w-6xl md:grid-cols-2">
          {audienceCards.map((c, i) => (
            <a
              key={c.tag}
              href={c.href}
              className={`group flex flex-col justify-between gap-10 px-5 py-12 transition-colors md:px-10 md:py-16 ${
                i === 0 ? "border-b border-[var(--color-hairline)] md:border-b-0 md:border-r" : ""
              } hover:bg-[var(--color-surface-2)]`}
            >
              <div>
                <div className="mb-8 aspect-[16/10] overflow-hidden rounded-[var(--radius)]">
                  <Photo id={c.photo} alt={c.alt} position={c.position} sizes="(min-width:768px) 500px, 92vw" className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]" />
                </div>
                <p className="eyebrow">{c.tag}</p>
                <h2 className="display mt-4 text-[2.4rem] leading-[1.02] md:text-[3.2rem]">
                  {c.title} <span className="accent-word">{c.accent}</span>
                </h2>
                <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-[var(--color-fg-muted)]">{c.body}</p>
              </div>
              <span className="link-cta self-start">
                {c.action} <Arrow />
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* ── SERVICES — Kimi-style asymmetric layout ──────────────────── */}
      <section className="relative overflow-hidden bg-[var(--color-ink)] py-20 md:py-28">
        <Container>
          <SectionHead
            eyebrow="What we offer"
            title={
              <>
                Solutions built for
                <br />
                <span className="text-[var(--color-brand-orange)]">every need.</span>
              </>
            }
            lede="Home fiber, business voice, and carrier-grade transport — all running on infrastructure we own and operate ourselves."
          />
          <div className="mt-12 md:mt-16">
            <ServicesGrid />
          </div>
        </Container>
      </section>

      {/* ── PLANS ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[var(--color-surface)] py-20 md:py-28" id="plans">
        <Container className="relative">
          <SectionHead
            eyebrow="Broadband plans"
            title={
              <>
                Choose your
                <br />
                <span className="text-[var(--color-brand-orange)]">speed.</span>
              </>
            }
            lede="Unlimited data. No hidden caps. Real prices from the onboarding portal — what you see is what you pay."
          />
          <div className="mt-12 md:mt-16">
            <PlansGrid carousel />
          </div>
          <p className="sr mt-8 text-sm text-[var(--color-fg-muted)]">
            Installation fees vary by estate —{" "}
            <a href="/plans#coverage" className="font-semibold text-[var(--color-brand-orange)] underline underline-offset-2 hover:text-[var(--color-brand-red)]">
              check your estate below
            </a>
            .
          </p>
        </Container>
      </section>

      {/* ── WHY NEXTGEN — carrier intro, then mission/vision and six proofs ── */}
      <section className="wash relative overflow-hidden py-20 md:py-28" aria-labelledby="why-title">
        <StatsBand />
        <Container className="relative mt-16 md:mt-24">
          <p className="eyebrow">Our driving force</p>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--color-fg-muted)] md:text-lg">
            Every plan, every install, every night-shift ticket ladders back to a single purpose.
          </p>

          <div className="mt-10 grid gap-6 md:mt-16 md:grid-cols-2 md:gap-8">
            {/* Mission */}
            <article className="sr-pop edge-top rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-8 md:p-10">
              <span className="display block text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-brand-orange)]">
                Mission Statement
              </span>
              <h3 className="display mt-4 text-2xl font-extrabold md:text-3xl">
                {purpose.mission.headline}
              </h3>
              {purpose.mission.lines.map((line, i) => (
                <p key={i} className={`${i === 0 ? "mt-4" : "mt-3"} text-sm leading-relaxed text-[var(--color-fg-muted)]`}>
                  {line}
                </p>
              ))}
            </article>

            {/* Vision */}
            <article className="sr-pop edge-top rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-8 md:p-10" style={{ animationDelay: "0.07s" }}>
              <span className="display block text-xs font-bold uppercase tracking-[0.22em] text-[var(--color-brand-orange)]">
                Vision Statement
              </span>
              <h3 className="display mt-4 text-2xl font-extrabold md:text-3xl">
                {purpose.vision.headline}
              </h3>
              <ul className="mt-4 space-y-3">
                {purpose.vision.beliefs.map((b) => (
                  <li key={b} className="flex gap-3 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                    <span aria-hidden="true" className="mt-1 shrink-0 text-[var(--color-brand-orange)]">→</span>
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <FiberVsWireless />
        </Container>
      </section>

      {/* ── COVERAGE ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[var(--color-surface)] py-20 md:py-28" id="coverage">
        <Container className="relative">
          <SectionHead
            eyebrow="Coverage"
            title={
              <>
                Already lit in{" "}
                <span className="text-[var(--color-brand-orange)]">your estate?</span>
              </>
            }
            lede="We build where our customers are — homes, estates, offices and branch sites. Pick your estate to see live plans and the exact installation cost, or ask us to build to you."
          />
          <div className="sr-pop mt-12 md:mt-16">
            <CoverageChecker />
          </div>

          <div className="sr edge-top relative mt-10 rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-8 md:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <h3 className="display text-2xl font-extrabold md:text-3xl">
                  Want NextGen in{" "}
                  <span className="text-[var(--color-brand-orange)]">your estate?</span>
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-fg-muted)] md:text-base">
                  Estate manager, resident committee, or a business that needs serious fiber — tell
                  us where you are and we&rsquo;ll survey your location for the next build.
                </p>
              </div>
              <a
                href="/contact"
                className="group btn btn-ink"
              >
                Reach out to us <Arrow />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <Testimonials />
      <CtaBanner media={<PhotoDrift />} />
    </>
  );
}
