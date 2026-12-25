"use client";

import { useEffect, useRef, useState } from "react";

const STEP_MS = 5000;

/** Advances the day panels while they are on screen. Any choice by the visitor stops it. */
export function DayPanelsAuto({ target }: { target: string }) {
  const [playing, setPlaying] = useState(true);
  const visible = useRef(false);
  const held = useRef(false);

  useEffect(() => {
    const root = document.getElementById(target);
    if (!root || !playing || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const radios = [...root.querySelectorAll<HTMLInputElement>("input[type=radio]")];

    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting; }, { threshold: 0.4 });
    io.observe(root);
    const hold = () => { held.current = true; };
    const release = () => { held.current = false; };
    const stop = () => setPlaying(false);
    root.addEventListener("pointerenter", hold);
    root.addEventListener("pointerleave", release);
    root.addEventListener("focusin", stop);
    root.addEventListener("change", stop); // real user input only: setting .checked fires nothing

    const timer = window.setInterval(() => {
      if (!visible.current || held.current || document.hidden) return;
      const at = radios.findIndex((r) => r.checked);
      radios[(at + 1) % radios.length].checked = true;
    }, STEP_MS);

    return () => {
      window.clearInterval(timer);
      io.disconnect();
      root.removeEventListener("pointerenter", hold);
      root.removeEventListener("pointerleave", release);
      root.removeEventListener("focusin", stop);
      root.removeEventListener("change", stop);
    };
  }, [playing, target]);

  return (
    <button type="button" onClick={() => setPlaying((p) => !p)} className="day-toggle">
      <svg viewBox="0 0 16 16" width="14" height="14" fill="currentColor" aria-hidden="true">
        {playing ? <path d="M4 3h3v10H4zM9 3h3v10H9z" /> : <path d="M4 2.5v11l9-5.5z" />}
      </svg>
      {playing ? "Pause" : "Play"}
    </button>
  );
}
