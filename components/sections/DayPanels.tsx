import { Arrow, Container, SectionHead } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { DayPanelsAuto } from "@/components/sections/DayPanelsAuto";
import { plans, formatNaira } from "@/data/plans";

type Panel = { id: string; photo: string; position: string; alt: string; when: string; title: string; body: string; planId: string };

const panels: Panel[] = [
  {
    id: "work", photo: "life-work", position: "50% 30%", when: "8am", title: "Work from home", planId: "prepaid-35",
    alt: "A man in an orange sweater working on a laptop with a mug beside him.",
    body: "Calls hold and large files leave quickly, because upload is as fast as download.",
  },
  {
    id: "learn", photo: "life-study", position: "45% 35%", when: "3pm", title: "Homework hour", planId: "prepaid-25",
    alt: "A young girl writing in her notebook in front of a tablet.",
    body: "Live classes and lesson videos play while the rest of the house stays online.",
  },
  {
    id: "trade", photo: "life-shop", position: "50% 25%", when: "5pm", title: "Run the shop", planId: "business",
    alt: "A smiling trader in a white hijab at her fruit stall.",
    body: "Card payments, orders and stock on a line built for business, with priority support.",
  },
  {
    id: "match", photo: "life-cheer", position: "50% 40%", when: "8pm", title: "Match night", planId: "prepaid-50",
    alt: "An older man on his sofa raising both arms in celebration.",
    body: "The match in 4K on the big screen, with room left for every phone in the house.",
  },
  {
    id: "play", photo: "life-game", position: "30% 30%", when: "11pm", title: "One more game", planId: "prepaid-50",
    alt: "A gamer in a headset leaning in, focused on his screen.",
    body: "Fibre keeps latency low at the hour when everyone else is online too.",
  },
];

/**
 * "A day on NextGen": elastic photo panels. Radios + :has() in app/life.css
 * do the work, so it opens on tap, click and arrow keys with no JavaScript.
 * DayPanelsAuto only adds the slow auto-advance and its pause button.
 */
export function DayPanels() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24" aria-labelledby="day-title">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="A day on NextGen"
            title={<span id="day-title">From first call to <span className="accent-word">last game.</span></span>}
          />
          <DayPanelsAuto target="day-panels" />
        </div>

        <fieldset id="day-panels" className="day-panels mt-10 md:mt-12">
          <legend className="sr-only">Choose a time of day</legend>
          {panels.map((p, i) => {
            const plan = plans.find((x) => x.id === p.planId)!;
            const business = plan.priceNgn == null;
            return (
              <div key={p.id} className="day-panel on-dark">
                <input type="radio" name="day-panel" id={`day-${p.id}`} defaultChecked={i === 0} className="day-radio" />
                <div className="day-photo">
                  <Photo id={p.photo} alt={p.alt} sizes="(min-width:768px) 620px, 92vw" position={p.position} />
                </div>
                <label htmlFor={`day-${p.id}`} className="day-label">
                  <span className="day-when">{p.when}</span>
                  <span className="day-name">{p.title}</span>
                </label>
                <div className="day-detail">
                  <p>{p.body}</p>
                  <a href={business ? "/enterprise" : "/plans"} className="group day-link">
                    <span>
                      {business ? "Business fibre" : `${plan.speed} · ${formatNaira(plan.priceNgn)}/${plan.cycle}`}
                    </span>
                    <Arrow />
                  </a>
                </div>
              </div>
            );
          })}
        </fieldset>
      </Container>
    </section>
  );
}
