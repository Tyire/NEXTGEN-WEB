/** Plain numbered steps: big number, title, one line. */
export function NumberedSteps({ steps, className = "" }: { steps: { t: string; d: string }[]; className?: string }) {
  return (
    <ol className={`grid gap-6 md:gap-7 ${className}`}>
      {steps.map((s, i) => (
        <li key={s.t} className="sr flex gap-4 md:gap-5">
          <span aria-hidden="true" className="ico display text-lg font-semibold">{i + 1}</span>
          <div>
            <h3 className="display">{s.t}</h3>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-[var(--color-fg-muted)]">{s.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
