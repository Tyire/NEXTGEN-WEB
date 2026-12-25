import { Container, Eyebrow } from "@/components/ui";
import { BlobVideo } from "@/components/BlobVideo";
import { Photo } from "@/components/Photo";

/**
 * Inner-page hero, in the same warm family as the home hero (app/inner.css).
 * `image` is a public/images/people basename. `clip` is a basename that exists
 * both as a photo and as /videos/<clip>.vid: the photo shows first, the film
 * fades in over it. `data-light-hero` keeps the header in its normal ink.
 */
export function PageHero({
  eyebrow,
  title,
  lede,
  image,
  imageAlt,
  imagePosition,
  clip,
  ghost,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede: string;
  image: string;
  imageAlt: string;
  /** CSS object-position, to keep faces in frame. */
  imagePosition?: string;
  clip?: string;
  /** Optional outline watermark. Owner rule (Nov 2026): Plans and Cloud heroes only. */
  ghost?: string;
  children?: React.ReactNode;
}) {
  return (
    <section data-light-hero="" className="warm">
      <Container className="pgh-in relative">
        {ghost && <span aria-hidden="true" className="ghost pgh-ghost">{ghost}</span>}
        <div className="relative">
          <Eyebrow className="rise">{eyebrow}</Eyebrow>
          <h1 className="display pgh-title rise-slide">{title}</h1>
          <p className="rise mt-4 max-w-xl text-base leading-relaxed text-[var(--color-fg-muted)] md:text-[1.05rem]" style={{ animationDelay: "0.1s" }}>
            {lede}
          </p>
          {children && (
            <div className="rise cta-pair mt-7 max-w-md sm:max-w-none" style={{ animationDelay: "0.18s" }}>
              {children}
            </div>
          )}
        </div>
        <div className={`pgh-media ${clip ? "has-clip" : ""}`}>
          <div className="pgh-photo">
            <Photo id={image} alt={imageAlt} position={imagePosition} priority sizes="(min-width:1024px) 520px, 92vw" />
          </div>
          {clip && (
            <div className="pgh-clip">
              <Photo id={clip} alt="" sizes="(min-width:1024px) 190px, 34vw" />
              <BlobVideo src={`/videos/${clip}.vid`} className="absolute inset-0 h-full w-full object-cover" grade={false} />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
