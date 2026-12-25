"use client";

// How many mailboxes? See the monthly and yearly Naira cost, then order.
import { useId, useState } from "react";
import { CLOUD_LIVE, MAILBOX_NGN } from "@/data/cloud-plans";
import { waLink } from "@/lib/site";

const ngn = (n: number) => `₦${new Intl.NumberFormat("en-NG").format(n)}`;

export function MailboxCalculator() {
  const id = useId();
  const [n, setN] = useState(6);
  const [domain, setDomain] = useState("");
  const monthly = n * MAILBOX_NGN;
  const d = domain.trim().replace(/^@/, "").toLowerCase().slice(0, 60);
  const msg = `Hi NextGen, I'd like ${n} business mailboxes${d ? ` for ${d}` : ""} (${ngn(monthly)}/month).`;

  return (
    <div className="grid overflow-hidden rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] lg:grid-cols-[1.3fr_1fr]">
      <div className="p-6 md:p-10">
        <label htmlFor={`${id}-n`} className="eyebrow">How many mailboxes?</label>
        <div className="mt-6 flex items-center gap-5">
          <input
            id={`${id}-n`}
            type="range"
            min={1}
            max={50}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="min-h-11 w-full accent-[var(--color-brand-orange)]"
          />
          <span className="display w-14 text-right text-3xl tabular-nums">{n}</span>
        </div>
        <label htmlFor={`${id}-d`} className="eyebrow mt-9 block">Your domain (optional)</label>
        <input
          id={`${id}-d`}
          type="text"
          inputMode="url"
          autoComplete="off"
          placeholder="yourcompany.com"
          value={domain}
          onChange={(e) => setDomain(e.target.value)}
          className="mt-3 min-h-12 w-full rounded-xl border border-[var(--color-hairline)] bg-transparent px-4 text-base outline-none focus-visible:border-[var(--color-brand-orange)]"
        />
        <p className="mt-6 text-sm text-[var(--color-fg-muted)]">
          Your addresses: <strong className="text-[var(--color-fg)]">info@{d || "yourcompany.com"}</strong>, <strong className="text-[var(--color-fg)]">sales@{d || "yourcompany.com"}</strong> and more.
          No domain yet? We register one for you.
        </p>
      </div>
      <div className="on-dark relative flex flex-col justify-end gap-6 bg-[var(--color-ink)] p-6 text-white md:p-10">
        <div aria-hidden="true" className="sun-glow" />
        <div aria-live="polite">
          <p className="eyebrow">Your cost</p>
          <p className="mt-5">
            <span className="display text-5xl tabular-nums leading-none">{ngn(monthly)}</span>
            <span className="ml-2 text-sm text-white/60">/ month</span>
          </p>
          <p className="mt-2 text-sm text-white/70">{ngn(monthly * 12)} a year · {n} × 10 GB · {ngn(MAILBOX_NGN)} per mailbox</p>
        </div>
        <p className="text-xs text-white/60">Naira billing, ex-VAT. Hosting plans include 5–15 mailboxes free. {CLOUD_LIVE ? "" : "Planned launch price. Not on sale yet."}</p>
        <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-accent w-full">
          {CLOUD_LIVE ? "Set up my email on WhatsApp" : "Tell me when it opens"}
        </a>
      </div>
    </div>
  );
}
