import { Container, Button, Arrow } from "@/components/ui";
import { HeroStory } from "@/components/sections/HeroStory";
import { site } from "@/lib/site";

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

/**
 * "Sea to your door", the 3D globe scroll story. It was the home hero until
 * 25 Dec 2026; it now explains the network on /connectivity.
 */
export function NetworkStory() {
  return (
      <HeroStory
        hero={
          <Container className="relative pb-28 pt-28 md:pb-24">
            <p className="eyebrow eyebrow-rule">How it reaches you</p>
            <h2 className="display mt-6 max-w-[34rem] text-[2.8rem] leading-[1] text-white sm:text-6xl lg:text-7xl">
              From the sea <span className="accent-word">to your sofa.</span>
            </h2>
            <p className="mt-6 max-w-[30rem] text-[1.05rem] leading-relaxed text-white/75 md:text-xl">
              Scroll to follow one beam of light: ashore in Lagos, around our own fibre ring, and
              through your front door.
            </p>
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
  );
}
