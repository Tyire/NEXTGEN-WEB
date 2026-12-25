import { Icon, type IconName } from "@/components/Icon";
import { Photo } from "@/components/Photo";

export type Point = { icon: IconName; t: string; d: string };

/** A tall photo beside a short list of points. `flip` puts the photo on the right. */
export function PhotoPoints({ photo, alt, position, points, flip }: { photo: string; alt: string; position?: string; points: Point[]; flip?: boolean }) {
  return (
    <div className={`fsplit ${flip ? "is-flipped" : ""}`}>
      <div className="fsplit-photo sr-pop">
        <Photo id={photo} alt={alt} position={position} sizes="(min-width:1024px) 520px, 92vw" />
      </div>
      <ul className="fsplit-list">
        {points.map((p) => (
          <li key={p.t} className="sr flex gap-4 py-6 md:gap-5 md:py-7">
            <span className="ico"><Icon name={p.icon} /></span>
            <div>
              <h3 className="display">{p.t}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--color-fg-muted)]">{p.d}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Points without boxes: icon beside the text on phones, above it from sm. */
export function IconGrid({ points, columns = 3 }: { points: Point[]; columns?: 2 | 3 }) {
  return (
    <ul className={`grid gap-x-12 gap-y-8 sm:grid-cols-2 md:gap-y-12 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {points.map((p) => (
        <li key={p.t} className="sr flex gap-4 sm:block">
          <span className="ico"><Icon name={p.icon} /></span>
          <div>
            <h3 className="display sm:mt-5">{p.t}</h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-[var(--color-fg-muted)]">{p.d}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Chips({ items, className = "" }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {items.map((a) => <li key={a} className="chip">{a}</li>)}
    </ul>
  );
}
