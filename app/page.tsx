import { Container, Arrow, SectionHead } from "@/components/ui";
import { PeopleHero } from "@/components/sections/PeopleHero";
import { LifeOpener } from "@/components/sections/LifeOpener";
import { DayPanels } from "@/components/sections/DayPanels";
import { PhotoDrift } from "@/components/sections/PhotoDrift";
import { HouseBuilder } from "@/components/sections/HouseBuilder";
import { InstallSteps } from "@/components/sections/InstallSteps";
import { MissionBand } from "@/components/sections/MissionBand";
import { PlansGrid } from "@/components/sections/PlansGrid";
import { ServicesGrid } from "@/components/sections/ServicesGrid";
import { StatsBand } from "@/components/sections/StatsBand";
import { FiberVsWireless } from "@/components/sections/FiberVsWireless";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CoverageChecker } from "@/components/CoverageChecker";

export default function Home() {
  return (
    <>
      <PeopleHero />

      {/* ── PEOPLE: photo opener, then a day in five panels ── */}
      <LifeOpener />
      <HouseBuilder />
      <DayPanels />

      {/* ── PLANS ────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden paper py-14 md:py-24" id="plans">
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
          <div className="mt-8 md:mt-12">
            <PlansGrid carousel />
          </div>
          <p className="sr mt-8 text-sm text-[var(--color-fg-muted)]">
            Installation fees vary by estate —{" "}
            <a href="#coverage" className="font-semibold text-[var(--color-brand-orange)] underline underline-offset-2 hover:text-[var(--color-brand-red)]">
              check your estate below
            </a>
            .
          </p>
        </Container>
      </section>

      <InstallSteps />

      {/* ── SERVICES — Kimi-style asymmetric layout ──────────────────── */}
      <section className="relative overflow-hidden bg-[var(--color-ink)] py-14 md:py-24">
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
            lede="Home fibre, business voice, and carrier-grade transport — all running on infrastructure we own and operate ourselves."
          />
          <div className="mt-8 md:mt-12">
            <ServicesGrid />
          </div>
        </Container>
      </section>

      {/* ── WHY NEXTGEN — carrier intro, then six proofs ── */}
      <section className="wash relative overflow-hidden py-14 md:py-24" aria-labelledby="why-title">
        <StatsBand />
        <Container className="relative">
          <FiberVsWireless />
        </Container>
      </section>

      <MissionBand />

      {/* ── COVERAGE ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-[var(--color-surface)] py-14 md:py-24" id="coverage">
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
          <div className="sr-pop mt-8 md:mt-12">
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
                  Estate manager, resident committee, or a business that needs serious fibre — tell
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

      <CtaBanner media={<PhotoDrift />} />
    </>
  );
}
