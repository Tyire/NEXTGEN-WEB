import { Container } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { plans, formatNaira } from "@/data/plans";

const entry = plans.find((p) => p.id === "prepaid-25")!;

/**
 * First thing after the scroll story: people. Small photos sit inside the
 * headline, then one wide photo opens to full width as it scrolls in (CSS
 * scroll timeline in app/life.css; browsers without it show the open state).
 */
export function LifeOpener() {
  return (
    <section id="after-hero" className="relative scroll-mt-20 overflow-hidden pb-16 pt-20 md:pb-24 md:pt-28" aria-labelledby="life-title">
      <Container className="text-center">
        <h2 id="life-title" className="display life-title mx-auto max-w-4xl">
          One line for{" "}
          <span aria-hidden="true" className="life-pill">
            <Photo id="life-call" alt="" sizes="160px" position="70% 35%" />
          </span>{" "}
          everyone{" "}
          <span aria-hidden="true" className="life-pill">
            <Photo id="life-study" alt="" sizes="160px" position="45% 30%" />
          </span>{" "}
          <span className="accent-word">in the house.</span>
        </h2>
        <p className="sr mx-auto mt-6 max-w-xl text-base leading-relaxed text-[var(--color-fg-muted)] md:text-lg">
          The film, the homework, the late meeting and the match all run at once. Unlimited data, no
          contract, from {formatNaira(entry.priceNgn)} a month.
        </p>
      </Container>

      <div className="mx-auto mt-10 w-full max-w-[86rem] px-4 md:mt-14 md:px-8">
        <div className="life-frame relative aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/10]">
          <div className="life-shot absolute inset-0 overflow-hidden">
            <Photo
              id="life-movie"
              alt="A family of four laughing together on the sofa while the father holds the TV remote."
              sizes="(min-width:1400px) 1312px, 94vw"
              position="42% 40%"
            />
          </div>
          <ul className="life-chips" aria-label="What runs at the same time">
            <li className="life-chip life-chip-a">
              <span className="live-dot" aria-hidden="true" />
              <span><strong>Film night</strong> 4K on the big screen</span>
            </li>
            <li className="life-chip life-chip-b">
              <span className="live-dot" aria-hidden="true" />
              <span><strong>Homework</strong> Uploaded</span>
            </li>
            <li className="life-chip life-chip-c">
              <span className="live-dot" aria-hidden="true" />
              <span><strong>Video call</strong> Aunty in Manchester</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
