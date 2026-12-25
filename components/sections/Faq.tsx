import { Container, SectionHead } from "@/components/ui";

type QA = { q: string; a: string };

/** Native <details>: works with no JavaScript and with the keyboard. */
export function FaqList({ faqs }: { faqs: QA[] }) {
  return (
    <ul className="grid gap-3">
      {faqs.map((f) => (
        <li key={f.q} className="sr">
          <details className="group rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 md:px-6 [&::-webkit-details-marker]:hidden">
              <span className="text-base font-semibold leading-snug">{f.q}</span>
              <svg viewBox="0 0 16 16" aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-fg-faint)] transition-transform duration-300 ease-[var(--ease-out)] group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m3 6 5 5 5-5" />
              </svg>
            </summary>
            <p className="border-t border-[var(--color-hairline)] px-5 pb-6 pt-4 text-[0.95rem] leading-relaxed text-[var(--color-fg-muted)] md:px-6">{f.a}</p>
          </details>
        </li>
      ))}
    </ul>
  );
}

/** FAQ section: heading on the left, questions on the right (stacked on phones). */
export function FaqSection({ title, lede, faqs, children }: { title: React.ReactNode; lede?: string; faqs: QA[]; children?: React.ReactNode }) {
  return (
    <section className="wash relative overflow-hidden py-14 md:py-24" id="faq">
      <Container className="grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
        <SectionHead eyebrow="Common questions" title={title} lede={lede} />
        <div>
          <FaqList faqs={faqs} />
          {children}
        </div>
      </Container>
    </section>
  );
}
