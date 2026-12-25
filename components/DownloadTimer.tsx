"use client";

import { useState } from "react";

const SPEEDS = [25, 35, 50, 100, 1000];
const THINGS = [
  { name: "A music album", gb: 0.1 },
  { name: "A film in HD", gb: 4 },
  { name: "A film in 4K", gb: 15 },
  { name: "A big console game", gb: 100 },
];

function time(gb: number, mbps: number) {
  const s = (gb * 8000) / mbps;
  if (s < 60) return `${Math.max(1, Math.round(s))} sec`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return m % 60 ? `${h} hr ${m % 60} min` : `${h} hr`;
}

/** Best-case download times: file size in bits divided by the line speed. */
export function DownloadTimer() {
  const [mbps, setMbps] = useState(35);
  return (
    <div className="grad-border rounded-[var(--radius)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-pop)] sm:p-8 md:p-10">
      <div role="group" aria-label="Speed" className="flex flex-wrap gap-2.5">
        {SPEEDS.map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={s === mbps}
            onClick={() => setMbps(s)}
            className={`min-h-11 cursor-pointer rounded-full border px-5 text-[0.95rem] font-semibold transition-colors ${
              s === mbps
                ? "border-transparent bg-[var(--color-fg)] text-[var(--color-ink)]"
                : "border-[var(--color-hairline)] text-[var(--color-fg)] hover:border-[var(--color-brand-orange)]"
            }`}
          >
            {s === 1000 ? "1 Gbps" : `${s} Mbps`}
          </button>
        ))}
      </div>
      <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
        {THINGS.map((t) => (
          <div key={t.name}>
            <dt className="text-[0.95rem] text-[var(--color-fg-muted)]">
              {t.name} <span className="whitespace-nowrap">({t.gb < 1 ? `${t.gb * 1000} MB` : `${t.gb} GB`})</span>
            </dt>
            <dd className="display mt-1 text-3xl font-semibold tabular-nums">{time(t.gb, mbps)}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-7 text-sm text-[var(--color-fg-muted)]">
        Typical file sizes, one download at a time, on a cable. The website that you download from can also be the slow part.
      </p>
    </div>
  );
}
