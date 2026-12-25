import { Container, Button, Arrow } from "@/components/ui";
import { site, waLink } from "@/lib/site";

/**
 * Closing banner in the warm family (app/inner.css). The black footer follows
 * it, so each page ends with one clear action.
 */
export function CtaBanner({
  title = (
    <>
      Ready when <span className="accent-word">you are.</span>
    </>
  ),
  lede = "Check your estate, pick a plan and stream in about 3 days.",
  primaryHref = site.selfcare.onboard,
  primaryLabel = "Check coverage",
  primaryExternal = true,
  whatsappText = "Hi NextGen, I'd like to get connected.",
  media,
}: {
  /** Optional decoration above the headline (home page: PhotoDrift). */
  media?: React.ReactNode;
  title?: React.ReactNode;
  lede?: string;
  primaryHref?: string;
  primaryLabel?: React.ReactNode;
  primaryExternal?: boolean;
  whatsappText?: string;
}) {
  return (
    <section className="warm">
      {media}
      <Container className="relative py-14 text-center md:py-24">
        <h2 className="display cta-title sr mx-auto max-w-3xl">{title}</h2>
        <p className="sr mx-auto mt-4 max-w-md text-base leading-relaxed text-[var(--color-fg-muted)] md:text-lg">{lede}</p>
        <div className="sr cta-pair mx-auto mt-8 max-w-md justify-center sm:max-w-none">
          <Button href={primaryHref} external={primaryExternal} variant="accent" magnetic>
            {primaryLabel} <Arrow />
          </Button>
          <a href={waLink(whatsappText)} target="_blank" rel="noopener noreferrer" className="group btn btn-ghost">
            WhatsApp us <Arrow />
          </a>
        </div>
        <p className="sr mt-4 text-sm text-[var(--color-fg-muted)]">
          Or call{" "}
          <a href={`tel:${site.phoneHref}`} className="inline-flex min-h-11 items-center font-semibold text-[var(--color-fg)] underline underline-offset-4">
            {site.phoneDisplay}
          </a>
        </p>
      </Container>
    </section>
  );
}
