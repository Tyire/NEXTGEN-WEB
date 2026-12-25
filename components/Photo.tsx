/**
 * Self-hosted responsive photo (avif + webp at 640/1024/1600).
 * `id` is a public/images/people basename; credits live in data/imagery.ts.
 * Pass alt="" for decoration.
 */
export function Photo({
  id,
  alt,
  sizes,
  position,
  className = "",
  priority = false,
}: {
  id: string;
  alt: string;
  sizes: string;
  /** CSS object-position, e.g. "50% 20%", to keep faces in frame. */
  position?: string;
  className?: string;
  /** Above the fold: load at once. */
  priority?: boolean;
}) {
  const set = (ext: string) => [640, 1024, 1600].map((w) => `/images/people/${id}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={set("webp")} sizes={sizes} />
      <img
        src={`/images/people/${id}-1024.webp`}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : undefined}
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
        style={position ? { objectPosition: position } : undefined}
      />
    </picture>
  );
}
