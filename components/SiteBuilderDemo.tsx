"use client";

import { useState } from "react";
import { Photo } from "@/components/Photo";

const SITES = [
  { k: "Tailor", ask: "I sew native wear and suits. People book fittings on WhatsApp.", name: "Ada Stitches", h: "Native wear, cut for you", b: "Book a fitting", items: ["Agbada", "Suits", "Bridal"], photo: "life-owner", pos: "50% 22%", c: "#3a1d5c" },
  { k: "Food shop", ask: "I sell fresh fruit and deliver in the area every morning.", name: "Fresh Basket", h: "Fresh fruit at your door by 9am", b: "Order today", items: ["Fruit boxes", "Vegetables", "Delivery"], photo: "life-shop", pos: "50% 25%", c: "#14532d" },
  { k: "Lesson centre", ask: "I teach maths and English to primary school children.", name: "Bright Steps", h: "Small classes. Big confidence.", b: "Book a free class", items: ["Maths", "English", "Holiday club"], photo: "life-study", pos: "50% 40%", c: "#1e3a8a" },
  { k: "Consultant", ask: "I help small companies with their accounts and tax.", name: "Clear Books", h: "Your accounts, sorted every month", b: "Talk to us", items: ["Bookkeeping", "Tax", "Payroll"], photo: "why", pos: "50% 35%", c: "#7c2d12" },
] as const;

/** A small, honest preview of the AI builder: four ready examples, no live AI. */
export function SiteBuilderDemo() {
  const [i, setI] = useState(1);
  const s = SITES[i];
  return (
    <div className="sbd">
      <div>
        <p className="text-sm font-semibold text-white/70">Pick a business</p>
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Pick a business">
          {SITES.map((x, k) => (
            <button key={x.k} type="button" aria-pressed={k === i} onClick={() => setI(k)} className="sbd-pick">{x.k}</button>
          ))}
        </div>
        <div className="sbd-chat" key={s.k} aria-live="polite">
          <p className="sbd-you">{s.ask}</p>
          <p className="sbd-us">Your website is ready. Look at it, then publish it when you like it.</p>
        </div>
        <p className="mt-5 text-sm text-white/70">These four are examples. The real builder is still in progress.</p>
      </div>
      <div className="sbd-site" key={s.name} style={{ "--c": s.c } as React.CSSProperties}>
        <div className="sbd-top"><b>{s.name}</b><span aria-hidden="true">Home &nbsp; Prices &nbsp; Contact</span></div>
        <div className="sbd-photo"><Photo id={s.photo} alt="" position={s.pos} sizes="(min-width:1024px) 560px, 92vw" /></div>
        <div className="sbd-body">
          <p className="display text-2xl md:text-3xl">{s.h}</p>
          <span className="sbd-btn" aria-hidden="true">{s.b}</span>
          <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
    </div>
  );
}
