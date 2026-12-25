import { Container, Arrow } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { purpose } from "@/lib/site";

/** One sentence over one photograph. The full mission and vision live on /about. */
export function MissionBand() {
  return (
    <section className="mis on-dark" aria-labelledby="mission-title">
      <div className="mis-photo">
        <Photo id="mission-lagos" alt="" sizes="100vw" position="50% 45%" />
      </div>
      <Container className="relative">
        <p className="mis-kicker">Why we build</p>
        <h2 id="mission-title" className="display mis-title">{purpose.mission.headline}.</h2>
        <a href="/about" className="group btn btn-white mt-8">
          About NextGen <Arrow />
        </a>
      </Container>
    </section>
  );
}
