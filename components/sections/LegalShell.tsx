import { Container, Eyebrow } from "@/components/ui";

/** Shared frame for legal documents: warm title band and a readable prose column. */
export function LegalShell({ eyebrow, title, updated, children }: { eyebrow: string; title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <section data-light-hero="" className="warm pb-10 pt-28 md:pb-14 md:pt-36">
        <Container>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="display pgh-title">{title}</h1>
          <p className="mt-4 text-sm text-[var(--color-fg-muted)]">Last updated: {updated}</p>
        </Container>
      </section>
      <section className="py-10 md:py-16">
        <Container>
          <div className="legal-prose max-w-3xl">{children}</div>
        </Container>
      </section>
    </>
  );
}
