"use client";

import { useState } from "react";
import { site, waLink } from "@/lib/site";
import { BotTrap } from "@/components/BotTrap";
import { Arrow } from "@/components/ui";

const label = (key: string) => {
  const s = key.replace(/_/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
};

/**
 * The site is static, so forms have no server. The answers become a WhatsApp
 * message (works on every phone) or an email. The visitor sees the message and
 * sends it. Without JavaScript the browser falls back to a plain mailto form.
 */
export function LeadForm({ intro, subject, children, note }: { intro: string; subject: string; children: React.ReactNode; note?: React.ReactNode }) {
  const [status, setStatus] = useState("");

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    if (e.defaultPrevented) return; // BotTrap refused it
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines: string[] = [];
    for (const key of new Set(data.keys())) {
      const value = data.getAll(key).map(String).map((v) => v.trim()).filter(Boolean).join(", ");
      if (value) lines.push(`${label(key)}: ${value}`);
    }
    const via = (e.nativeEvent as SubmitEvent).submitter?.getAttribute("data-via");
    const body = lines.join("\n");
    if (via === "email") {
      window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setStatus(`Your email app should open with the message ready. If it does not, write to ${site.email}.`);
    } else {
      window.open(waLink(`${intro}\n\n${body}`), "_blank", "noopener,noreferrer");
      setStatus("WhatsApp opens with your message ready. Press send there to finish.");
    }
  }

  return (
    <form action={`mailto:${site.email}`} method="post" encType="text/plain" onSubmit={onSubmit} className="grid gap-5">
      {children}
      <BotTrap />
      <div className="mt-1 grid gap-3 sm:flex sm:flex-wrap">
        <button type="submit" data-via="whatsapp" className="group btn btn-accent">
          Send on WhatsApp <Arrow />
        </button>
        <button type="submit" data-via="email" className="btn btn-ghost">
          Send by email
        </button>
      </div>
      <p role="status" aria-live="polite" className="text-sm text-[var(--color-fg)] empty:hidden">{status}</p>
      {note && <p className="text-sm text-[var(--color-fg-muted)]">{note}</p>}
    </form>
  );
}
