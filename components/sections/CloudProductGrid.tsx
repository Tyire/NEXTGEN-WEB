import { cloudProducts } from "@/data/cloud-plans";
import { cloudPhotos } from "@/data/cloud-photos";
import { Photo } from "@/components/Photo";
import { Arrow } from "@/components/ui";

/** Product cards for the /cloud hub, in the same photo-card style as the home page. */
export function CloudProductGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
      {cloudProducts.map((p, i) => {
        const photo = cloudPhotos[p.slug];
        return (
          <li key={p.slug} className={`sr-pop ${i === 0 ? "sm:max-lg:col-span-2" : ""}`}>
            <a href={p.href} className="lift group flex h-full flex-col rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-3">
              {photo && (
                <div className="relative h-44 overflow-hidden rounded-[14px] md:h-52">
                  {p.comingSoon && <span className="absolute left-3 top-3 z-10 rounded-full bg-white px-3 py-1 text-[0.8125rem] font-bold text-black">Coming soon</span>}
                  <Photo id={photo.id} alt="" position={photo.position} sizes="(min-width:1024px) 500px, (min-width:640px) 45vw, 90vw" className="transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.04]" />
                </div>
              )}
              <div className="flex flex-1 flex-col px-3 pb-3 pt-5">
                <p className="eyebrow">{p.eyebrow}</p>
                <h3 className="display mt-2">{p.name}</h3>
                <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-[var(--color-fg-muted)]">{p.short}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[var(--accent-text)]">
                  {p.comingSoon ? "See the plan" : "See plans"} <Arrow />
                </span>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
