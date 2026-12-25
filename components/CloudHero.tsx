"use client";

import { useState } from "react";
import { Arrow, Container, Eyebrow } from "@/components/ui";
import { Photo } from "@/components/Photo";
import { waLink } from "@/lib/site";

const ENDINGS = [".com.ng", ".ng", ".com"] as const;
const toLabel = (s: string) =>
  s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "").slice(0, 22);

/**
 * /cloud hero. The visitor types a business name and sees the website and the
 * email address it could have. It is a preview: nothing looks the name up, and
 * the copy says so.
 */
export function CloudHero() {
  const [name, setName] = useState("");
  const [end, setEnd] = useState<(typeof ENDINGS)[number]>(".com.ng");
  const shown = name.trim().slice(0, 28) || "Ada Stitches";
  const domain = `${toLabel(name) || "adastitches"}${end}`;
  const msg = `Hi NextGen, please add me to the NextGen Cloud list. Is the name ${domain} free?`;

  return (
    <section data-light-hero="" className="warm overflow-hidden">
      <Container className="ch-in">
        <div>
          <Eyebrow className="rise">NextGen Cloud · Coming soon</Eyebrow>
          <h1 className="display rise-slide">
            Get your business online. <span className="text-flow">We do the hard part.</span>
          </h1>
          <p className="rise mt-4 max-w-xl text-base leading-relaxed text-[var(--color-fg-muted)] md:text-[1.05rem]">
            Your name, website, email and server from the people who run your internet. Type your business name to see it.
          </p>

          <div className="rise mt-7 max-w-xl">
            <label htmlFor="ch-name" className="block text-sm font-semibold">Your business name</label>
            <input
              id="ch-name"
              type="text"
              value={name}
              maxLength={28}
              autoComplete="organization"
              enterKeyHint="done"
              placeholder="Ada Stitches"
              onChange={(e) => setName(e.target.value)}
              className="ch-input"
            />
            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Name ending">
              {ENDINGS.map((x) => (
                <button key={x} type="button" aria-pressed={x === end} onClick={() => setEnd(x)} className="ch-end">
                  {x}
                </button>
              ))}
            </div>
            <div className="cta-pair mt-6 max-w-md sm:max-w-none">
              <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="group btn btn-accent">
                Tell me when it opens <Arrow />
              </a>
              <a href="#plans" className="btn btn-ghost">See planned prices</a>
            </div>
            <p className="mt-3 text-sm text-[var(--color-fg-muted)]">This is a preview. We check if the name is free when we reply.</p>
          </div>
        </div>

        <div className="ch-stage">
          <div className="ch-browser">
            <div className="ch-bar">
              <span aria-hidden="true" className="ch-dots"><i /><i /><i /></span>
              <span className="ch-url" aria-live="polite">{domain}</span>
            </div>
            <div className="ch-shot">
              <Photo id="life-owner" alt="A tailor in his shop with a tablet in his hands." position="50% 22%" priority sizes="(min-width:1024px) 520px, 92vw" />
              <div className="ch-shot-text">
                <p className="display">{shown}</p>
                <p>Made to measure in Nigeria.</p>
                <span aria-hidden="true">Book a fitting</span>
              </div>
            </div>
          </div>
          <div className="ch-mail">
            <span aria-hidden="true" className="ch-mail-dot">@</span>
            <span className="min-w-0">
              <b>New order</b>
              <span className="block truncate">hello@{domain}</span>
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
