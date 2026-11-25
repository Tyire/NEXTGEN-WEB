import { Container, Button, Arrow, SectionHead } from "@/components/ui";
import { HeroStory } from "@/components/sections/HeroStory";
import { BackboneGlobe } from "@/components/sections/BackboneGlobe";
import { backboneLandings } from "@/data/backbone";
import { PlansGrid } from "@/components/sections/PlansGrid";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatsBand } from "@/components/sections/StatsBand";
import { FiberVsWireless } from "@/components/sections/FiberVsWireless";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Testimonials } from "@/components/sections/Testimonials";
import { CoverageChecker } from "@/components/CoverageChecker";
import { site, purpose } from "@/lib/site";

// Hero proof points (from Kimi's design)
const proofPoints = [
  { value: "99.9%", label: "Network uptime" },
  { value: "3 days", label: "Survey to online" },
  { value: "24/7", label: "NOC support" },
];

// Scroll-story captions (scenes 1-3). Cable names from data/backbone.ts.
const storySteps = [
  {
    eyebrow: "01 · Landfall",
    title: "Nigeria, wired",
    accent: "to the world.",
    body: "Equiano, MainOne, SAT-3 and WACS bring the world's traffic ashore. NextGen connects to them with automated failover, so one cut does not take you offline.",
  },
  {
    eyebrow: "02 · The metro ring",
    title: "Our own fibre ring.",
    accent: "No shared air.",
    body: "Glass, not radio. A NextGen-owned metro core carries your traffic across the city, on a ring that can route around a break.",
  },
  {
    eyebrow: "03 · Your door",
    title: "Fibre to your door",
    accent: "in about 3 days.",
    body: "From survey to online in about three days. Unlimited, symmetrical, and backed by a 24/7 operations team.",
  },
];

// Audience split cards (from Kimi's design)
const audienceCards = [
  {
    tag: "For homes",
    title: "Unlimited fibre,",
    accent: "no contract.",
    body: "Unlimited fibre plans for streaming, remote work and smart homes — prepaid, pause any month.",
    action: "View home plans",
    href: "/plans",
  },
  {
    tag: "For business",
    title: "Dedicated links,",
    accent: "SLA-backed.",
    body: "Dedicated connectivity, SLA-backed uptime and enterprise-grade support wherever you operate.",
    action: "Talk to enterprise sales",
    href: "/enterprise",
  },
];

export default function Home() {
  return (
    <>
      {/* ── HERO: "Sea to your door" scroll story (HeroStory.tsx) ── */}
      <HeroStory
        hero={
            <Container className="relative pb-28 pt-32 md:pb-24 md:pt-40 lg:pb-24">
              <p className="rise eyebrow eyebrow-rule">
                <span className="live-dot" aria-hidden="true" />
                <span className="sm:hidden">GPON fibre · Homes &amp; business</span>
                <span className="hidden sm:inline">GPON fibre · Voice · Metro Ethernet · Cloud</span>
              </p>

              <h1
                className="display rise-slide mt-6 max-w-[900px] text-[3.15rem] leading-[0.96] text-white sm:text-7xl lg:text-[6.4rem]"
                style={{ animationDelay: "0.08s" }}
              >
                Fibre for homes.
                <br />
                Resilient connectivity
                <br />
                <span className="accent-word">for business.</span>
              </h1>

              <p className="rise mt-7 max-w-[34rem] text-[1.05rem] leading-relaxed text-white/70 md:text-xl" style={{ animationDelay: "0.18s" }}>
                Truly unlimited fibre broadband, dedicated enterprise links, voice and data
                infrastructure that goes where you are — backed by a 24/7 operations team.
              </p>

              <p className="rise mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-white/80" style={{ animationDelay: "0.24s" }}>
                <span style={{ background: "var(--grad-sunset)" }} className="rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-black">No contract</span>
                <span>
                  Unlimited fibre from <strong className="display text-lg text-white">₦1,500</strong>/day
                </span>
              </p>

              <div className="rise cta-pair mt-6 max-w-md sm:max-w-none" style={{ animationDelay: "0.28s" }}>
                <Button href={site.selfcare.onboard} external variant="accent" magnetic>
                  Check coverage <Arrow />
                </Button>
                <Button href="/enterprise" variant="ghost-light">
                  For business
                </Button>
              </div>

              {/* Stats row — serif figures, tracked labels, one hairline above. */}
              <ul className="rise mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/15 pt-6 md:mt-16" style={{ animationDelay: "0.36s" }} aria-label="Network highlights">
                {proofPoints.map((p) => (
                  <li key={p.label}>
                    <p className="display text-[2rem] leading-none text-white md:text-5xl">{p.value}</p>
                    <p className="mt-2 text-[0.62rem] font-medium uppercase tracking-[0.16em] text-white/55 md:text-[0.68rem]">{p.label}</p>
                  </li>
                ))}
              </ul>
            </Container>
        }
        steps={
          <>
            {storySteps.map((s, i) => (
              <div key={s.title} className={`hs-cap hs-cap-${i + 1}`}>
                <div className="hs-cap-in">
                  <div className="max-w-[34rem]">
                    <p className="eyebrow eyebrow-rule">{s.eyebrow}</p>
                    <h2 className="display mt-5 text-[2.3rem] leading-[1] text-white sm:text-5xl md:text-6xl">
                      {s.title} <span className="accent-word">{s.accent}</span>
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-white/75 md:text-lg">{s.body}</p>
                    {i === 2 && (
                      <>
                        <p className="mt-6 flex items-baseline gap-2 text-white">
                          <span data-hs-count="" className="display text-6xl leading-none md:text-7xl">1000</span>
                          <span className="text-lg text-white/70">Mbps to your door</span>
                        </p>
                        <div className="cta-pair mt-7 max-w-md sm:max-w-none">
                          <Button href={site.selfcare.onboard} external variant="accent" magnetic>
                            Check coverage <Arrow />
                          </Button>
                          <Button href="/plans" variant="ghost-light">
                            See home plans
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </>
        }
      />

      {/* ── WHO IT'S FOR — editorial split, routes homes vs business ─── */}
      <section id="after-hero" className="scroll-mt-20 border-b border-[var(--color-hairline)]">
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

      {/* ── BACKBONE — Lagos to the transatlantic cables (cobe globe) ── */}
      <section className="on-dark relative isolate overflow-hidden py-20 md:py-28" aria-labelledby="backbone-title">
        <div aria-hidden="true" className="sun-glow" />
        <Container className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-6">
          <div className="sr">
            <p className="eyebrow eyebrow-rule mb-5">The backbone</p>
            <h2 id="backbone-title" className="display text-[2.6rem] leading-[1.02] text-white sm:text-6xl md:text-7xl">
              Nigeria, wired <span className="accent-word">to the world.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65 md:text-lg">
              Redundant links into the transatlantic submarine cables with automated failover, a
              nationwide IP/MPLS core, and fibre into Nigeria&rsquo;s major data centres. If one path
              goes quiet, your traffic doesn&rsquo;t.
            </p>
            <ul className="mt-10 border-t border-white/12">
              {backboneLandings.map((l) => (
                <li key={l.cable} className="flex items-baseline justify-between gap-4 border-b border-white/12 py-4">
                  <span className="flex items-center gap-3">
                    <span className="live-dot" aria-hidden="true" />
                    <span className="display text-2xl text-white">{l.cable}</span>
                  </span>
                  <span className="text-right text-xs uppercase tracking-[0.14em] text-white/65">{l.place}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[11px] text-white/65">Illustrative: arcs mark where each cable system lands, not exact routes.</p>
          </div>
          <div className="sr-pop relative mx-auto w-full max-w-[560px]">
            <BackboneGlobe />
            <p className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-white/30">
              Drag to spin
            </p>
          </div>
        </Container>
      </section>

      <Testimonials />
      <CtaBanner />
    </>
  );
}
