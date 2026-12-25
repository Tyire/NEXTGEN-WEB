import { Container, Eyebrow, Arrow } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { site } from "@/lib/site";

/* Facts from the plans FAQ: survey, ONT placement, drop fibre, speed test with
   the customer, about 3 days after the survey. */
const steps = [
  {
    photo: "install-survey",
    position: "55% 35%",
    alt: "An engineer in a white helmet checking a wall with a level.",
    title: "We come and look",
    body: "An engineer visits, checks the route and agrees with you where the box goes.",
  },
  {
    photo: "install-cable",
    position: "45% 40%",
    alt: "A technician in an orange vest carrying a large coil of blue cable on his shoulder.",
    title: "We bring the fibre in",
    body: "One fibre line runs from the street to your wall. We fit the box and tidy the cable.",
  },
  {
    photo: "install-test",
    position: "60% 30%",
    alt: "A smiling technician in a yellow helmet and an orange vest.",
    title: "We test it with you",
    body: "The engineer checks the speed with you before leaving. Then you press play.",
  },
];

export function InstallSteps() {
  return (
    <section className="ins" aria-labelledby="install-title">
      <Container>
        <div className="ins-head">
          <div>
            <Eyebrow>How it starts</Eyebrow>
            <h2 id="install-title" className="display ins-title">From our street to your sofa in about 3 days.</h2>
          </div>
          <a href={site.selfcare.onboard} target="_blank" rel="noopener noreferrer" className="group btn ins-btn">
            Check coverage <Arrow />
          </a>
        </div>
        <ol className="ins-list">
          {steps.map((s, i) => (
            <li key={s.photo} className="ins-step">
              <div className="ins-photo">
                <Photo id={s.photo} alt={s.alt} position={s.position} sizes="(min-width:768px) 340px, 92vw" />
                <span className="ins-num display" aria-hidden="true">{i + 1}</span>
              </div>
              <h3 className="display">{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <p className="ins-note">Timing starts after a successful survey, in areas where our fibre is live.</p>
      </Container>
    </section>
  );
}
