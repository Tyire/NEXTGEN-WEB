"use client";

import { useEffect } from "react";

/**
 * Enhances the header's native <details> dropdowns. Without this script they
 * still open and close on click, tap, Enter and Space.
 *  - A mouse opens a menu on hover; a click then keeps it open.
 *  - Escape closes and returns focus; a click outside or tabbing away closes.
 */
export function HeaderMenuFX() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>("[data-nav]");
    if (!nav) return;
    const all = [...nav.querySelectorAll("details")];
    const stop = new AbortController();
    const on = { signal: stop.signal };
    let timer = 0;
    let hovered: HTMLDetailsElement | null = null; // opened by hover, not yet clicked

    const closeAll = (except?: HTMLDetailsElement) => {
      for (const d of all) if (d !== except) d.open = false;
      if (hovered !== except) hovered = null;
    };

    for (const d of all) {
      d.addEventListener("pointerenter", (e) => {
        if (e.pointerType !== "mouse") return;
        window.clearTimeout(timer);
        if (d.open) return;
        closeAll(d);
        d.open = true;
        hovered = d;
      }, on);
      d.addEventListener("pointerleave", (e) => {
        if (e.pointerType !== "mouse" || hovered !== d) return;
        timer = window.setTimeout(() => closeAll(), 180);
      }, on);
      d.querySelector("summary")?.addEventListener("click", (e) => {
        if (hovered !== d) return;
        e.preventDefault(); // the hover already opened it: keep it open
        hovered = null;
      }, on);
      d.addEventListener("focusout", (e) => {
        if (e.relatedTarget instanceof Node && !d.contains(e.relatedTarget)) d.open = false;
      }, on);
    }

    window.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      const open = all.find((d) => d.open);
      if (!open) return;
      const inside = open.contains(document.activeElement);
      closeAll();
      if (inside) open.querySelector("summary")?.focus();
    }, on);
    document.addEventListener("pointerdown", (e) => {
      if (!nav.contains(e.target as Node)) closeAll();
    }, on);

    return () => {
      window.clearTimeout(timer);
      stop.abort();
    };
  }, []);
  return null;
}
