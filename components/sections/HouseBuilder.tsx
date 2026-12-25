"use client";

import { useEffect, useRef, useState } from "react";
import { plans, formatNaira } from "@/data/plans";
import { Arrow, Container, Eyebrow } from "@/components/ui";
import { HouseScene, type RoomId } from "./HouseScene";

/**
 * "What runs in your house?" The visitor switches rooms on; the house lights
 * up, and the smallest plan that carries the total is suggested.
 *
 * Mbps are typical needs published by the popular apps (4K film 15, HD call
 * about 4), plus 20% headroom. Prices come only from data/plans.ts.
 * The server renders the finished state, so it reads fully without JS.
 */
const ACTIVITIES: { id: RoomId; label: string; mbps: number }[] = [
  { id: "film", label: "4K film", mbps: 15 },
  { id: "call", label: "Work call", mbps: 4 },
  { id: "study", label: "Online class", mbps: 4 },
  { id: "phone", label: "Phones", mbps: 5 },
  { id: "game", label: "Online game", mbps: 6 },
  { id: "cctv", label: "CCTV", mbps: 4 },
];
const DEMO: RoomId[] = ["film", "phone", "study", "call"];
const LADDER = plans
  .filter((p) => p.cycle === "month" && p.priceNgn != null)
  .map((p) => ({ ...p, mbps: parseInt(p.speed, 10) }))
  .sort((a, b) => a.mbps - b.mbps);
const TOP = LADDER[LADDER.length - 1].mbps;

export function HouseBuilder() {
  const [on, setOn] = useState<RoomId[]>(DEMO);
  const [touched, setTouched] = useState(false);
  const root = useRef<HTMLElement>(null);
  const timers = useRef<number[]>([]);

  // Once, as the house scrolls in: lights go out, then come on room by room.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const list = timers.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setOn([]);
        DEMO.forEach((_, i) => {
          list.push(window.setTimeout(() => setOn(DEMO.slice(0, i + 1)), 500 + i * 650));
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el.querySelector(".hb-scene")!);
    return () => {
      io.disconnect();
      list.forEach(clearTimeout);
    };
  }, []);

  function toggle(id: RoomId) {
    timers.current.forEach(clearTimeout);
    setTouched(true);
    setOn((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));
  }

  const need = ACTIVITIES.reduce((sum, a) => sum + (on.includes(a.id) ? a.mbps : 0), 0);
  const plan = LADDER.find((p) => p.mbps >= need * 1.2) ?? LADDER[LADDER.length - 1];

  return (
    <section ref={root} className="hb on-dark" aria-labelledby="house-title">
      <Container className="hb-in">
        <div className="hb-head">
          <Eyebrow>Find your plan</Eyebrow>
          <h2 id="house-title" className="display hb-title">
            Light up <span className="accent-word">your house.</span>
          </h2>
          <p className="mt-4 max-w-md text-base leading-relaxed text-white/80 md:text-lg">
            Switch on everything that runs at the same time. We show the plan that carries it.
          </p>
        </div>

        <div className="hb-scene">
          <HouseScene on={on} onToggle={toggle} />
        </div>

        <div className="hb-panel">
          <div className="hb-chips" role="group" aria-label="What runs at the same time">
            {ACTIVITIES.map((a) => (
              <button key={a.id} type="button" aria-pressed={on.includes(a.id)} onClick={() => toggle(a.id)} className="hb-chip">
                <span className="hb-switch" aria-hidden="true" />
                {a.label}
              </button>
            ))}
          </div>

          <div className="hb-result" aria-live={touched ? "polite" : "off"}>
            <div className="hb-meter" aria-hidden="true">
              <span className="hb-fill" style={{ transform: `scaleX(${Math.min(need / TOP, 1)})` }} />
              {LADDER.slice(0, -1).map((p) => (
                <i key={p.id} style={{ left: `${(p.mbps / TOP) * 100}%` }} />
              ))}
            </div>
            <p className="mt-3 text-sm text-white/80">
              {need === 0 ? "Switch on a room to start." : <>Your house needs about <strong className="text-white">{need} Mbps</strong> at once.</>}
            </p>
            <div className="hb-plan">
              <div>
                <p className="display text-2xl text-white">{plan.name}</p>
                <p className="mt-1 text-white/80">
                  <strong className="text-white">{formatNaira(plan.priceNgn)}</strong> a month, no contract
                </p>
              </div>
              <a href={plan.checkoutUrl} target="_blank" rel="noopener noreferrer" className="group btn btn-accent">
                Get {plan.speed} <Arrow />
              </a>
            </div>
          </div>
          <p className="mt-4 text-[0.8125rem] leading-relaxed text-white/70">
            Typical figures for popular apps. We add 20% so nothing slows down.
          </p>
        </div>
      </Container>
    </section>
  );
}
