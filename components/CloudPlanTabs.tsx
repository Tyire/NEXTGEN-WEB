"use client";

import { useState } from "react";
import { Arrow } from "@/components/ui";
import { cloudProducts, formatCloudPrice } from "@/data/cloud-plans";
import { waLink } from "@/lib/site";

const TABS = [
  { slug: "hosting", tab: "Web hosting", line: "For a website that you already have, or one that we move for you." },
  { slug: "wordpress", tab: "WordPress", line: "The same price as web hosting, with WordPress ready to use." },
  { slug: "ai-builder", tab: "AI website builder", line: "No website yet? Describe your business and it builds one." },
  { slug: "email", tab: "Email", line: "you@yourbusiness.com, for one person or a full team." },
  { slug: "vps", tab: "VPS", line: "Your own private server, for developers and growing apps." },
] as const;

/** Hostinger-style plan picker for the /cloud hub. Prices come from data/cloud-plans.ts. */
export function CloudPlanTabs() {
  const [slug, setSlug] = useState<(typeof TABS)[number]["slug"]>("hosting");
  const tab = TABS.find((t) => t.slug === slug)!;
  const product = cloudProducts.find((p) => p.slug === slug)!;
  const tiers = product.tiers.filter((t) => t.unit.includes("month") && !t.name.includes("add-on"));
  const pick = tiers.length > 1 ? 1 : 0;

  return (
    <div>
      <div className="cpt-tabs" role="group" aria-label="Choose a product">
        {TABS.map((t) => (
          <button key={t.slug} type="button" aria-pressed={t.slug === slug} onClick={() => setSlug(t.slug)}>
            {t.tab}
          </button>
        ))}
      </div>
      <p className="mt-6 text-center text-base text-[var(--color-fg-muted)]" aria-live="polite">{tab.line}</p>

      <ul key={slug} className={`cpt-cards n${tiers.length}`}>
        {tiers.map((t, i) => (
          <li key={t.name} className={i === pick ? "is-pick" : ""}>
            {i === pick && tiers.length > 1 && <span className="cpt-flag">Our pick</span>}
            <h3 className="display">{t.name}</h3>
            <p className="mt-4">
              <span className="display text-[2.4rem] leading-none tabular-nums">{formatCloudPrice(t)}</span>{" "}
              <span className="text-sm text-[var(--color-fg-muted)]">{t.unit}</span>
            </p>
            <p className="mt-2 text-sm font-semibold text-[var(--accent-text)]">The same price when you renew</p>
            <ul className="cpt-list">
              {t.includes.map((x) => (
                <li key={x}>
                  <svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 8.500 3.200 3.200L13 4.800" /></svg>
                  {x}
                </li>
              ))}
            </ul>
            <a
              href={waLink(`Hi NextGen, please tell me when ${product.name} (${t.name}) opens.`)}
              target="_blank"
              rel="noopener noreferrer"
              className={`group btn w-full ${i === pick ? "btn-accent" : "btn-ghost"}`}
            >
              Tell me when it opens <Arrow />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-6 text-center text-sm text-[var(--color-fg-muted)]">
        Planned launch prices, without VAT. Nothing is on sale yet.{" "}
        <a href={product.href} className="inline-flex min-h-11 items-center font-semibold text-[var(--accent-text)] underline underline-offset-4">
          More about {tab.tab}
        </a>
      </p>
    </div>
  );
}
