import { Container, SectionHead } from "@/components/ui";

/** Feature grid + optional market comparison for a Cloud product page. */
export function CloudFeatures({
  eyebrow,
  title,
  lede,
  features,
  children,
  id,
}: {
  eyebrow: string;
  title: React.ReactNode;
  lede?: string;
  features: { t: string; d: string }[];
  children?: React.ReactNode;
  id?: string;
}) {
  return (
    <section className="relative overflow-hidden py-14 md:py-24" id={id}>
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} lede={lede} />
        <ul className="mt-8 grid gap-px overflow-hidden rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-hairline)] sm:grid-cols-2 lg:grid-cols-3 md:mt-12">
          {features.map((f, i) => (
            <li key={f.t} className="sr bg-[var(--color-surface)] p-6 md:p-8" style={{ animationDelay: `${i * 0.04}s` }}>
              <span className="mark-yes inline-grid h-8 w-8 place-items-center rounded-full text-sm font-bold" aria-hidden="true">✓</span>
              <h3 className="display mt-5 text-lg font-bold">{f.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-fg-muted)]">{f.d}</p>
            </li>
          ))}
        </ul>
        {children}
      </Container>
    </section>
  );
}

/** Simple, honest price table against market ranges (no competitor names). */
export function MarketTable({
  caption,
  head,
  rows,
  note,
}: {
  caption: string;
  head: string[];
  rows: (string | React.ReactNode)[][];
  note: string;
}) {
  return (
    <div className="sr mt-16">
      <h3 className="display text-2xl font-bold md:text-3xl">{caption}</h3>
      <div className="mt-6 overflow-x-auto rounded-[var(--radius)] border border-[var(--color-hairline)]">
        <table className="w-full text-left text-[0.8125rem] sm:text-sm">
          <thead className="bg-[var(--color-surface-2)] text-xs text-[var(--color-fg-muted)]">
            <tr>
              {head.map((h, i) => (
                <th key={h} scope="col" className={`${i > 3 ? "max-sm:hidden" : ""} px-2.5 py-3 align-bottom font-semibold sm:px-5 sm:py-4`}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-[var(--color-hairline)]">
                {r.map((c, j) => (
                  <td key={j} className={`${j > 3 ? "max-sm:hidden" : ""} px-2.5 py-3.5 sm:px-5 sm:py-4 ${j === 1 ? "font-semibold text-[var(--color-fg)]" : "text-[var(--color-fg-muted)]"}`}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[0.8125rem] leading-relaxed text-[var(--color-fg-muted)]">{note}</p>
    </div>
  );
}
