"use client";

/**
 * NETWORK STORY (on /connectivity) — "Sea to your door", a scroll-locked story (owner choice, 25 Nov
 * 2026; animations library: scroll-locked hero + Backbone globe).
 *
 *  0  The world   cobe globe turns from the Atlantic to Lagos, cable arcs lit
 *  1  Landfall    the subsea systems come ashore at the landing station
 *  2  Metro ring  the NextGen fibre ring draws across a city grid
 *  3  Your door   one branch reaches a home and an office; 0 → 1000 Mbps
 *
 * The section is tall (CSS) and its stage is sticky; ONE rAF loop, running
 * only while the section is on screen, maps scroll progress to opacity,
 * transforms and stroke-dashoffset (CSS vars). Static by default: without JS
 * or with reduced motion the section is a normal hero with the three steps
 * listed under it (hero-story.css). Cable paths are ILLUSTRATIVE.
 */
import { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { LAGOS, backboneLandings } from "@/data/backbone";

const ACCENT: [number, number, number] = [1, 0.42, 0.17];
const FOCUS_PHI = Math.PI - ((LAGOS[1] * Math.PI) / 180 - Math.PI / 2);
const START_PHI = FOCUS_PHI + 0.55;

const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

export function HeroStory({ hero, steps }: { hero: React.ReactNode; steps: React.ReactNode }) {
  const root = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = root.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const live =
      document.documentElement.classList.contains("js") && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const box = cv.parentElement!;
    let size = 0;
    const fit = () => {
      size = Math.max(200, Math.min(box.offsetWidth, box.offsetHeight));
      cv.style.width = cv.style.height = `${size}px`;
    };
    fit();

    const globe = createGlobe(cv, {
      devicePixelRatio: Math.min(2, window.devicePixelRatio || 1),
      width: size * 2,
      height: size * 2,
      phi: live ? START_PHI : FOCUS_PHI,
      theta: live ? 0.45 : 0.12,
      dark: 1,
      diffuse: 1.3,
      mapSamples: 16000,
      mapBrightness: 3.4,
      mapBaseBrightness: 0.02,
      baseColor: [0.26, 0.26, 0.26],
      markerColor: ACCENT,
      glowColor: [0.16, 0.09, 0.06],
      opacity: 0.95,
      markers: [
        { location: LAGOS, size: 0.1, color: ACCENT },
        ...backboneLandings.map((l) => ({ location: l.at, size: 0.045, color: [0.95, 0.9, 0.85] as [number, number, number] })),
      ],
      arcs: backboneLandings.map((l) => ({ from: LAGOS, to: l.at })),
      arcColor: ACCENT,
      arcWidth: 0.8,
      arcHeight: 0.32,
    });
    requestAnimationFrame(() => (cv.style.opacity = "1"));

    const onResize = () => {
      fit();
      globe.update({ width: size * 2, height: size * 2 });
    };
    window.addEventListener("resize", onResize);

    if (!live) {
      return () => {
        window.removeEventListener("resize", onResize);
        globe.destroy();
      };
    }

    el.classList.add("hs-live");
    const q = <T extends Element>(s: string) => el.querySelector<T>(s)!;
    const stage = q<HTMLElement>(".hs-stage");
    const globeBox = q<HTMLElement>(".hs-globe");
    const hero = q<HTMLElement>(".hs-hero");
    const layers = [1, 2, 3].map((n) => q<HTMLElement>(`.hs-l${n}`));
    const caps = [1, 2, 3].map((n) => q<HTMLElement>(`.hs-cap-${n}`));
    const count = el.querySelector<HTMLElement>("[data-hs-count]");
    const dots = Array.from(el.querySelectorAll<HTMLElement>(".hs-dot"));
    const skip = q<HTMLElement>(".hs-skip");

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "80px" });
    io.observe(el);

    let raf = 0;
    let t = 0;
    let lastP = -1;
    const show = (node: HTMLElement, o: number, lift = 0) => {
      node.style.opacity = o.toFixed(3);
      node.style.visibility = o < 0.01 ? "hidden" : "visible";
      if (lift) node.style.transform = `translate3d(0, ${((1 - o) * lift).toFixed(1)}px, 0)`;
    };

    const progress = () => {
      const r = el.getBoundingClientRect();
      return clamp(-r.top / Math.max(1, r.height - window.innerHeight));
    };

    // Globe: turn to Lagos, then dive in. Runs every frame for the idle sway.
    const frame = () => {
      raf = requestAnimationFrame(frame);
      if (!visible) return;
      t += 0.016;
      const p = progress();
      const g = ease(span(p, 0, 0.22));
      const z = ease(span(p, 0.18, 0.32));
      if (z < 1) {
        globe.update({
          phi: START_PHI + (FOCUS_PHI - START_PHI) * g + (1 - g) * Math.sin(t * 0.6) * 0.06,
          theta: 0.45 + (0.12 - 0.45) * g,
        });
      }
      scenes();
    };

    // Scenes 1–3: driven by scroll position (also called from scroll events).
    const scenes = () => {
      const p = progress();
      if (p === lastP) return;
      lastP = p;
      const z = ease(span(p, 0.18, 0.32));
      globeBox.style.opacity = (1 - z).toFixed(3);
      globeBox.style.transform = `scale(${(1 + z * 2.6).toFixed(3)})`;
      show(hero, 1 - span(p, 0.06, 0.16), -30);

      const win: [number, number, number, number][] = [
        [0.24, 0.3, 0.46, 0.52],
        [0.48, 0.54, 0.7, 0.76],
        [0.72, 0.78, 2, 2],
      ];
      win.forEach(([a, b, c, d], i) => {
        const o = span(p, a, b) * (1 - span(p, c, d));
        show(layers[i], o);
        show(caps[i], o, 28);
      });
      stage.style.setProperty("--d1", span(p, 0.24, 0.42).toFixed(3));
      stage.style.setProperty("--d2", span(p, 0.5, 0.68).toFixed(3));
      stage.style.setProperty("--d3", span(p, 0.74, 0.9).toFixed(3));
      if (count) count.textContent = String(Math.round(ease(span(p, 0.78, 0.94)) * 1000));

      const scene = p < 0.2 ? 0 : p < 0.47 ? 1 : p < 0.72 ? 2 : 3;
      dots.forEach((d, i) => d.toggleAttribute("data-on", i === scene));
      skip.style.opacity = p > 0.03 && p < 0.9 ? "1" : "0";
    };
    raf = requestAnimationFrame(frame);
    window.addEventListener("scroll", scenes, { passive: true });
    scenes();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", scenes);
      io.disconnect();
      window.removeEventListener("resize", onResize);
      globe.destroy();
      el.classList.remove("hs-live");
    };
  }, []);

  return (
    <section ref={root} data-hero-story="" className="hs on-dark relative isolate bg-black" aria-label="NextGen: from the subsea cables to your door">
      <div className="hs-stage">
        {/* Visuals: right side on desktop, top of the screen on phones. */}
        <div className="hs-visual" aria-hidden="true">
          <div className="hs-globe">
            <canvas ref={canvas} className="opacity-0 transition-opacity duration-700" />
          </div>
          <Landfall />
          <MetroRing />
          <YourDoor />
        </div>

        <div aria-hidden="true" className="hs-scrim absolute inset-0 -z-10" />
        <div aria-hidden="true" className="grain absolute inset-0 -z-10" />
        <div aria-hidden="true" className="sun-glow" />

        <div className="hs-hero">{hero}</div>
        <div className="hs-steps">{steps}</div>

        <div className="hs-rail" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className="hs-dot" data-on={i === 0 ? "" : undefined} />
          ))}
        </div>
        <a href="#after-story" className="hs-skip">
          Skip story <span aria-hidden="true">↓</span>
        </a>
      </div>
    </section>
  );
}

/* ── Scene 1: landfall ──────────────────────────────────────────────── */
const CABLES = [
  { name: "WACS", d: "M-20 760 C120 700 300 620 430 470", lx: 40, ly: 700 },
  { name: "SAT-3", d: "M180 820 C250 700 360 590 430 470", lx: 200, ly: 760 },
  { name: "MainOne", d: "M560 820 C520 700 470 580 430 470", lx: 540, ly: 770 },
  { name: "Equiano", d: "M820 720 C690 660 520 590 430 470", lx: 690, ly: 680 },
];

function Landfall() {
  return (
    <svg className="hs-l hs-l1" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id="hs-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1622" stopOpacity="0" />
          <stop offset="1" stopColor="#0d1d2c" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="hs-sun" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#ffb020" />
          <stop offset="0.5" stopColor="#ff6b2c" />
          <stop offset="1" stopColor="#e0368f" />
        </linearGradient>
      </defs>
      <path d="M0 455 C120 440 200 470 300 462 S470 448 560 470 S700 480 800 462 L800 800 L0 800Z" fill="url(#hs-sea)" />
      <path d="M0 455 C120 440 200 470 300 462 S470 448 560 470 S700 480 800 462" className="hs-coast" />
      <path d="M120 380 C220 360 330 392 440 378 S640 360 720 386" className="hs-lagoon" />
      {CABLES.map((c) => (
        <g key={c.name}>
          <path d={c.d} pathLength={1} className="hs-draw hs-cable" style={{ ["--dv" as string]: "var(--d1)" }} />
          <path d={c.d} pathLength={1} className="hs-pkt" />
          <text x={c.lx} y={c.ly} className="hs-tag">{c.name}</text>
        </g>
      ))}
      <path d="M430 470 L430 300 L400 120" pathLength={1} className="hs-draw hs-backhaul" style={{ ["--dv" as string]: "clamp(0, calc(var(--d1) * 3 - 2), 1)" }} />
      <circle cx="430" cy="470" r="14" className="hs-ripple" />
      <circle cx="430" cy="470" r="14" className="hs-ripple hs-ripple-2" />
      <rect x="420" y="460" width="20" height="20" rx="4" className="hs-station" />
      <text x="452" y="500" className="hs-tag hs-tag-strong">Landing station</text>
    </svg>
  );
}

/* ── Scene 2: the metro ring ────────────────────────────────────────── */
const RING_NODES = Array.from({ length: 8 }, (_, k) => {
  const a = -Math.PI / 2 + (k / 8) * Math.PI * 2;
  return { k, x: 400 + Math.cos(a) * 250, y: 400 + Math.sin(a) * 210, a };
});

function MetroRing() {
  const grid = Array.from({ length: 19 }, (_, i) => i * 50 - 50);
  return (
    <svg className="hs-l hs-l2" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid meet">
      <g transform="rotate(-9 400 400)" className="hs-grid">
        {grid.map((v) => (
          <g key={v}>
            <line x1={v} y1="-60" x2={v} y2="860" />
            <line x1="-60" y1={v} x2="860" y2={v} />
          </g>
        ))}
        <line x1="-60" y1="300" x2="860" y2="520" className="hs-road" />
        <line x1="260" y1="-60" x2="480" y2="860" className="hs-road" />
      </g>
      <path d="M-20 820 L160 640 L170 570" pathLength={1} className="hs-draw hs-backhaul" style={{ ["--dv" as string]: "clamp(0, calc(var(--d2) * 4), 1)" }} />
      <ellipse cx="400" cy="400" rx="250" ry="210" className="hs-ring-glow" />
      <ellipse cx="400" cy="400" rx="250" ry="210" pathLength={1} transform="rotate(-90 400 400)" className="hs-draw hs-ring" style={{ ["--dv" as string]: "var(--d2)" }} />
      <ellipse cx="400" cy="400" rx="250" ry="210" pathLength={1} className="hs-ring-pkt" />
      {RING_NODES.map((n) => {
        const bx = 400 + Math.cos(n.a) * 330;
        const by = 400 + Math.sin(n.a) * 280;
        return (
          <g key={n.k} className="hs-node" style={{ ["--k" as string]: (n.k / 8).toFixed(3) }}>
            <line x1={n.x} y1={n.y} x2={bx} y2={by} className="hs-branch" />
            <rect x={bx - 9} y={by - 9} width="18" height="18" rx="3" className="hs-bldg" />
            <circle cx={n.x} cy={n.y} r="9" className="hs-pop" />
          </g>
        );
      })}
      <text x="400" y="408" textAnchor="middle" className="hs-tag hs-tag-strong">NextGen metro core</text>
    </svg>
  );
}

/* ── Scene 3: your door ─────────────────────────────────────────────── */
function YourDoor() {
  return (
    <svg className="hs-l hs-l3" viewBox="0 0 800 800" preserveAspectRatio="xMidYMid meet">
      <path d="M-20 420 C160 420 250 400 330 360 L470 300" pathLength={1} className="hs-draw hs-cable" style={{ ["--dv" as string]: "var(--d3)" }} />
      <path d="M330 360 C380 420 440 500 540 520" pathLength={1} className="hs-draw hs-cable" style={{ ["--dv" as string]: "clamp(0, calc(var(--d3) * 1.4 - 0.3), 1)" }} />
      <path d="M-20 420 C160 420 250 400 330 360 L470 300" pathLength={1} className="hs-pkt" />
      {/* Home */}
      <g className="hs-home">
        <path d="M470 300 L560 230 L650 300 L650 400 L470 400 Z" className="hs-house" />
        <rect x="540" y="330" width="40" height="70" className="hs-win" />
        <rect x="490" y="320" width="34" height="30" className="hs-win" />
        <rect x="596" y="320" width="34" height="30" className="hs-win" />
        <rect x="485" y="372" width="30" height="16" rx="5" className="hs-router" />
        <circle cx="508" cy="380" r="3" className="hs-led" />
        <path d="M480 352 a22 22 0 0 1 40 0 M488 342 a34 34 0 0 1 24 0" className="hs-wifi" />
      </g>
      {/* Office */}
      <g className="hs-office">
        <rect x="540" y="470" width="150" height="190" className="hs-house" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2].map((c) => <rect key={`${r}-${c}`} x={558 + c * 44} y={488 + r * 42} width="26" height="24" className="hs-win" style={{ ["--w" as string]: ((r * 3 + c) / 12).toFixed(2) }} />),
        )}
      </g>
      <text x="560" y="214" textAnchor="middle" className="hs-tag hs-tag-strong">Home</text>
      <text x="615" y="690" textAnchor="middle" className="hs-tag hs-tag-strong">Office</text>
    </svg>
  );
}
