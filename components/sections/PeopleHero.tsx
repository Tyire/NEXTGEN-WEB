import { Container, Button, Arrow } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { BlobVideo } from "@/components/BlobVideo";
import { LiveNow } from "@/components/LiveNow";
import { site } from "@/lib/site";

const proofPoints = [
  { value: "99.9%", label: "Network uptime" },
  { value: "3 days", label: "Survey to online" },
  { value: "24/7", label: "NOC support" },
];

/**
 * Home hero (25 Dec 2026): people first. Bright and warm in the light theme,
 * true black in the dark one. The mosaic is one live clip and three photos
 * taken in Nigeria; its two columns part gently on scroll (app/people-hero.css).
 * `data-light-hero` keeps the header in its normal ink at the top of the page.
 */
export function PeopleHero() {
  return (
    <section data-light-hero="" className="ph" aria-labelledby="home-title">
      <Container className="ph-in relative">
        <div>
          <p className="rise eyebrow eyebrow-rule">
            <span className="sm:hidden">Fibre, voice and cloud</span>
            <span className="hidden sm:inline">Fibre · Voice · Metro Ethernet · Cloud</span>
          </p>
          <h1 id="home-title" className="display ph-title rise-slide mt-5" style={{ animationDelay: "0.06s" }}>
            Fibre that <span className="accent-word whitespace-nowrap">feels like home.</span>
          </h1>
          <p className="rise mt-5 max-w-[31rem] text-[1.05rem] leading-relaxed text-[var(--color-fg-muted)] md:mt-6 md:text-xl md:leading-relaxed" style={{ animationDelay: "0.14s" }}>
            Unlimited internet for your house, dedicated links for your business, and a team that
            picks up day and night.
          </p>
          <p className="rise mt-5 text-[0.95rem]" style={{ animationDelay: "0.2s" }}>
            From <strong className="display text-xl">₦1,500</strong> a day. No contract.
          </p>
          <div className="rise cta-pair mt-6 max-w-md sm:max-w-none" style={{ animationDelay: "0.26s" }}>
            <Button href={site.selfcare.onboard} external variant="accent" magnetic>
              Check coverage <Arrow />
            </Button>
            <Button href="/enterprise" variant="ghost">
              For business
            </Button>
          </div>
          <ul className="ph-proof rise" style={{ animationDelay: "0.34s" }} aria-label="Network highlights">
            {proofPoints.map((p) => (
              <li key={p.label}>
                <p className="display text-2xl leading-none md:text-3xl">{p.value}</p>
                <p className="mt-2 text-[0.8rem] text-[var(--color-fg-muted)]">{p.label}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="ph-mosaic">
          <div className="ph-col ph-col-a">
            <div className="ph-tile ph-couple rise">
              <Photo id="home-couple" alt="A couple laughing together at a laptop on an orange sofa." sizes="(min-width:1024px) 330px, 92vw" position="36% 50%" priority />
              <BlobVideo src="/videos/home-couple.vid" grade={false} className="ph-clip" />
              <LiveNow />
            </div>
            <div className="ph-tile ph-friends rise" style={{ animationDelay: "0.2s" }}>
              <Photo id="home-friends" alt="Two friends laughing at a phone on a football pitch." sizes="(min-width:1024px) 330px, 46vw" position="42% 40%" />
            </div>
          </div>
          <div className="ph-col ph-col-b">
            <div className="ph-tile ph-lagos rise" style={{ animationDelay: "0.1s" }}>
              <Photo id="home-lagos" alt="A woman in Lagos smiling at her phone." sizes="(min-width:1024px) 270px, 46vw" position="52% 40%" priority />
            </div>
            <div className="ph-tile ph-family rise" style={{ animationDelay: "0.3s" }}>
              <Photo id="home-family" alt="A Nigerian family in matching orange agbada laughing together." sizes="(min-width:1024px) 270px, 46vw" position="30% 50%" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
