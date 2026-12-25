"use client";

// Pick a VPS size and the managed add-on, see the monthly Naira total, then
// order over WhatsApp with the spec already written. Prices come from
// data/cloud-plans.ts (proposal pricing until PRICING_STATUS is "live").
import { useState } from "react";
import { CLOUD_LIVE, vpsSizes, VPS_MANAGED_NGN } from "@/data/cloud-plans";
import { waLink } from "@/lib/site";

const ngn = (n: number) => `₦${new Intl.NumberFormat("en-NG").format(n)}`;
const OS = ["Ubuntu 24.04", "Debian 12", "AlmaLinux 9", "Rocky Linux 9"] as const;

export function VpsConfigurator() {
  const [i, setI] = useState(1);
  const [managed, setManaged] = useState(false);
  const [os, setOs] = useState<(typeof OS)[number]>(OS[0]);
  const s = vpsSizes[i];
  const total = s.price + (managed ? VPS_MANAGED_NGN : 0);
  const msg = `Hi NextGen, I'd like a Lagos VPS: ${s.vcpu} vCPU, ${s.ram} GB RAM, ${s.disk} GB disk, ${os}${managed ? ", managed" : ""} (${ngn(total)}/month).`;

  return (
    <div className="grid overflow-hidden rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] lg:grid-cols-[1.3fr_1fr]">
      <div className="p-6 md:p-10">
        <p className="eyebrow">1 · Size</p>
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4" role="radiogroup" aria-label="Server size">
          {vpsSizes.map((v, k) => (
            <button
              key={v.ram}
              type="button"
              role="radio"
              aria-checked={k === i}
              onClick={() => setI(k)}
              className={`min-h-[4.5rem] rounded-xl border px-3 py-3 text-left transition-colors ${
                k === i
                  ? "border-[var(--color-brand-orange)] bg-[color-mix(in_srgb,var(--color-brand-orange)_8%,transparent)]"
                  : "border-[var(--color-hairline)] hover:border-[var(--color-fg-faint)]"
              }`}
            >
              <span className="display block text-xl leading-none">{v.ram} GB</span>
              <span className="mt-1.5 block text-xs text-[var(--color-fg-muted)]">{v.vcpu} vCPU · {v.disk} GB</span>
            </button>
          ))}
        </div>
        <p className="mt-4 text-sm text-[var(--color-fg-muted)]">Good for: {s.fits}.</p>

        <p className="eyebrow mt-9">2 · Operating system</p>
        <div className="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Operating system">
          {OS.map((o) => (
            <button
              key={o}
              type="button"
              role="radio"
              aria-checked={o === os}
              onClick={() => setOs(o)}
              className={`min-h-11 rounded-full border px-4 text-sm transition-colors ${
                o === os ? "border-[var(--color-fg)] bg-[var(--color-fg)] text-[var(--color-surface)]" : "border-[var(--color-hairline)] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]"
              }`}
            >
              {o}
            </button>
          ))}
        </div>

        <p className="eyebrow mt-9">3 · Support</p>
        <label className="mt-4 flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border border-[var(--color-hairline)] p-4">
          <input type="checkbox" checked={managed} onChange={(e) => setManaged(e.target.checked)} className="mt-1 h-5 w-5 accent-[var(--color-brand-orange)]" />
          <span>
            <span className="block font-semibold">Managed by NextGen · +{ngn(VPS_MANAGED_NGN)}/month</span>
            <span className="mt-1 block text-sm text-[var(--color-fg-muted)]">We patch, monitor and respond to incidents. You keep root access.</span>
          </span>
        </label>
      </div>

      <div className="on-dark relative flex flex-col justify-between gap-8 bg-[var(--color-ink)] p-6 text-white md:p-10">
        <div aria-hidden="true" className="sun-glow" />
        <div>
          <p className="eyebrow">Your server</p>
          <dl className="mt-6 grid gap-3 text-sm">
            {[
              ["CPU", `${s.vcpu} vCPU`],
              ["Memory", `${s.ram} GB`],
              ["Disk", `${s.disk} GB SSD`],
              ["System", os],
              ["Location", "Lagos, IXPN-peered"],
              ["Access", "Full root over SSH"],
              ["Support", managed ? "Managed by NextGen" : "Self-managed"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-white/10 pb-3">
                <dt className="text-white/60">{k}</dt>
                <dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div>
          <p aria-live="polite">
            <span className="display text-5xl tabular-nums leading-none">{ngn(total)}</span>
            <span className="ml-2 text-sm text-white/60">/ month</span>
          </p>
          <p className="mt-2 text-xs text-white/60">Billed in Naira, ex-VAT. No contract. {CLOUD_LIVE ? "" : "Planned launch price. Not on sale yet."}</p>
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-6 w-full">
            {CLOUD_LIVE ? "Order this server on WhatsApp" : "Tell me when it opens"}
          </a>
        </div>
      </div>
    </div>
  );
}
