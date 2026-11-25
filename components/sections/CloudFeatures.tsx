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
    <section className="relative overflow-hidden py-20 md:py-28" id={id}>
      <Container>
        <SectionHead eyebrow={eyebrow} title={title} lede={lede} />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-hairline)] sm:grid-cols-2 lg:grid-cols-3 md:mt-16">
          {features.map((f, i) => (
            <li key={f.t} className="sr bg-[var(--color-surface)] p-7 md:p-8" style={{ animationDelay: `${i * 0.04}s` }}>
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
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead className="bg-[var(--color-surface-2)] text-xs uppercase tracking-[0.12em] text-[var(--color-fg-muted)]">
            <tr>
              {head.map((h) => (
                <th key={h} scope="col" className="px-5 py-4 font-semibold">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-[var(--color-hairline)]">
                {r.map((c, j) => (
                  <td key={j} className={`px-5 py-4 ${j === 1 ? "font-semibold text-[var(--color-fg)]" : "text-[var(--color-fg-muted)]"}`}>{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-[var(--color-fg-faint)]">{note}</p>
    </div>
  );
}
