/* eslint-disable @next/next/no-img-element */

/**
 * "Speed burst" entrance curtain — a SERVER component with a 100% CSS
 * lifecycle (see globals.css). The inline <head> script sets
 * html[data-boot] on the visitor's FIRST-EVER load only (gated by the
 * `ng-visited` flag in localStorage), so returning visitors never see it.
 * CSS shows the curtain, charges the fibre beam, and lifts it after ~1.7s
 * with a fixed animation delay. No JavaScript runs it, so it can never
 * get stuck — the exact failure mode the old preloader had on mobile.
 */
export function Preloader() {
  return (
    <div className="preloader" aria-hidden="true">
      <img src="/brand/logo-icon.webp" alt="" width={76} height={76} className="pl-logo" draggable={false} />
      <span className="pl-beam" />
      <span className="pl-tag">NextGen &middot; Telecom</span>
    </div>
  );
}
