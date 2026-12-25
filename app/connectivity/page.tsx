import type { Metadata } from "next";
import { Container, Button, Arrow, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { InstallSteps } from "@/components/sections/InstallSteps";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { NetworkStory } from "@/components/sections/NetworkStory";
import { LightSpeed } from "@/components/sections/LightSpeed";
import { BreadcrumbJsonLd, ServiceJsonLd } from "@/components/JsonLd";
import { site, speedTiers, services } from "@/lib/site";

const svc = services.find((s) => s.slug === "connectivity")!;

export const metadata: Metadata = {
  title: "Fibre Internet — GPON Broadband in Lagos",
  description: svc.short,
  alternates: { canonical: "/connectivity" },
};

export default function ConnectivityPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Fibre Internet", href: "/connectivity" }]} />
      <ServiceJsonLd slug="connectivity" />

      <PageHero
        eyebrow={svc.eyebrow}
        title={
          <>
            Fibre that hits
            <br />
            <span className="text-flow">different.</span>
          </>
        }
        lede="Real fibre to your door. Upload as fast as you download, with speed that holds at 9pm. From 2 Mbps for one home to 2.5 Gbps for a carrier."
        image="life-movie"
        imageAlt="A family of four watching a film together on their sofa."
        imagePosition="50% 35%"
        clip="banner-connectivity"
      >
        <Button variant="accent" href={site.selfcare.onboard} external>
          Check coverage <Arrow />
        </Button>
        <a href="/plans" className="group btn btn-ghost">
          See plans <Arrow />
        </a>
      </PageHero>

      {/* Speed tiers */}
      <section className="relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead
            eyebrow="Speed tiers"
            title={
              <>
                From starter to <span className="text-[var(--color-brand-orange)]">STM-16.</span>
              </>
            }
            lede="One network, every scale — the same fibre that feeds a studio apartment can feed a data centre."
          />
          <ul className="mt-8 grid gap-4 md:mt-12">
            {speedTiers.map((t, i) => (
              <li key={t.name} className="sr" style={{ animationDelay: `${i * 0.04}s` }}>
                {/* Native <details>: expands with zero JS, keyboard-accessible out of the box. */}
                <details
                  className={`group lift rounded-[var(--radius)] border ${
                    "featured" in t && t.featured
                      ? "grad-border bg-[var(--color-surface)]"
                      : "border-[var(--color-hairline)] bg-[var(--color-surface)]"
                  }`}
                >
                  <summary className="flex cursor-pointer list-none flex-wrap items-center justify-between gap-4 p-6 md:p-7 [&::-webkit-details-marker]:hidden">
                    <div className="flex items-center gap-5">
                      <span aria-hidden="true" className="display text-[var(--color-brand-orange)] w-14 shrink-0 text-3xl font-extrabold leading-none">
                        0{i + 1}
                      </span>
                      <div>
                        <h3 className="display text-lg font-bold">{t.name}</h3>
                        <p className="mt-1 text-sm text-[var(--color-fg-muted)]">{t.use}</p>
                      </div>
                    </div>
                    <div className="flex w-full items-center justify-between gap-4 pl-[4.75rem] sm:w-auto sm:pl-0">
                      <span className="display whitespace-nowrap text-lg sm:text-xl md:text-2xl">{t.speed}</span>
                      <span className="chip capitalize max-sm:!hidden">
                        {t.tier}
                      </span>
                      <svg
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-[var(--color-fg-faint)] transition-transform duration-300 ease-[var(--ease-out)] group-open:rotate-180"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m3 6 5 5 5-5" />
                      </svg>
                    </div>
                  </summary>
                  <div className="rise border-t border-[var(--color-hairline)] px-6 pb-6 pt-5 md:px-7 md:pb-7" style={{ animationDuration: "0.45s" }}>
                    <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-fg-muted)]">{t.detail}</p>
                    <ul className="mt-4 grid gap-2 text-sm text-[var(--color-fg-muted)] sm:grid-cols-3 sm:gap-4">
                      {t.points.map((pt) => (
                        <li key={pt} className="flex gap-2">
                          <svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M2.5 8.5 6 12l7.5-8" />
                          </svg>
                          {pt}
                        </li>
                      ))}
                    </ul>
                    {t.tier === "business" ? (
                      <a
                        href="/contact"
                        className="group btn btn-ghost mt-6"
                      >
                        Talk to sales <Arrow />
                      </a>
                    ) : (
                      <a
                        href={site.selfcare.onboard}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group btn btn-ink mt-6"
                      >
                        Subscribe to {t.name} <Arrow />
                      </a>
                    )}
                  </div>
                </details>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Why GPON */}
      <section className="wash relative overflow-hidden py-14 md:py-24">
        <Container className="relative grid items-center gap-12 lg:grid-cols-2">
          <div className="sr-pop relative order-2 lg:order-1">
            <picture>
              <source type="image/avif" srcSet="/images/people/fiber-640.avif 640w, /images/people/fiber-1024.avif 1024w" sizes="(min-width:1024px) 45vw, 92vw" />
              <source type="image/webp" srcSet="/images/people/fiber-640.webp 640w, /images/people/fiber-1024.webp 1024w" sizes="(min-width:1024px) 45vw, 92vw" />
              <img
                src="/images/people/fiber-1024.webp"
                alt="A family of five laughing together on their sofa."
                loading="lazy"
                className="aspect-[4/3] w-full rounded-[var(--radius)] border border-[var(--color-hairline)] object-cover shadow-[var(--shadow-pop)]"
              />
            </picture>
          </div>
          <div className="sr order-1 lg:order-2">
            <SectionHead
              eyebrow="Why it’s different"
              title={
                <>
                  Glass to your door, <span className="text-[var(--color-brand-orange)]">not copper.</span>
                </>
              }
            />
            <ul className="mt-8 grid gap-5 text-base leading-relaxed text-[var(--color-fg-muted)]">
              <li><strong className="text-[var(--color-fg)]">Symmetrical up and down.</strong> Uploads matter — video calls, cloud backups, content. GPON gives you both directions at full speed.</li>
              <li><strong className="text-[var(--color-fg)]">Low latency, steady at peak.</strong> Our own core network, engineered headroom — no evening congestion collapse.</li>
              <li><strong className="text-[var(--color-fg)]">For {svc.audience.join(", ").toLowerCase()}.</strong> {svc.benefit}</li>
            </ul>
          </div>
        </Container>
      </section>

      {/* Light speed — the one line this page exists to say. */}
      <section data-theme="dark" className="relative isolate overflow-hidden bg-black">
        <div className="absolute inset-0 -z-10">
          <LightSpeed speed={2.2} particleCount={380} />
        </div>
        <Container className="relative flex min-h-[40svh] flex-col items-center justify-center py-20 text-center md:py-28">
          <p className="eyebrow mb-4 text-white/70">GPON fibre</p>
          <h2 className="display text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">
            Speed isn&rsquo;t a feature.
            <br />
            <span className="text-flow">It&rsquo;s the whole network.</span>
          </h2>
        </Container>
      </section>

      <NetworkStory />

      <div id="after-story" />
      <InstallSteps />

      <CtaBanner
        title={
          <>
            Your estate
            <br />
            could be next.
          </>
        }
        lede="Check coverage now — if we’re lit in your estate, you’re 3 days from full-speed fibre."
      />
    </>
  );
}
