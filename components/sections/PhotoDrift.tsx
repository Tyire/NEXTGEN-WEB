import { Photo } from "@/components/Photo";

const row = [
  { id: "life-owner", pos: "50% 25%" },
  { id: "life-game", pos: "30% 30%" },
  { id: "life-call", pos: "60% 40%" },
  { id: "life-support", pos: "50% 40%" },
  { id: "life-cheer", pos: "50% 40%" },
  { id: "life-shop", pos: "50% 25%" },
  { id: "life-work", pos: "50% 30%" },
];

/** Decorative photo row that slides with the scroll (no autoplay; see app/life.css). */
export function PhotoDrift() {
  return (
    <div aria-hidden="true" className="photo-drift">
      <div className="photo-drift-row">
        {row.map((p, i) => (
          <div key={p.id} className={`photo-drift-item ${i % 2 ? "is-low" : ""}`}>
            <Photo id={p.id} alt="" sizes="(min-width:768px) 260px, 170px" position={p.pos} />
          </div>
        ))}
      </div>
    </div>
  );
}
