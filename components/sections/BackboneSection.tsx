import { Container } from "@/components/ui";
import { BackboneGlobe } from "@/components/sections/BackboneGlobe";
import { backboneLandings } from "@/data/backbone";

/** The backbone globe and cable landings. Moved here from the home page, where the scroll story now tells it. */
export function BackboneSection() {
  return (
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
  );
}
