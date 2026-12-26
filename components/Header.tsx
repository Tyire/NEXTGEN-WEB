import { Logo } from "./Logo";
import { MenuMorph } from "./MenuMorph";
import { HeaderMenuFX } from "./HeaderMenuFX";
import { Icon } from "./Icon";
import { CLOUD_LIVE } from "@/data/cloud-plans";
import { menu } from "@/lib/menu";
import { site } from "@/lib/site";

const topLink =
  "nav-link inline-flex min-h-11 items-center whitespace-nowrap px-2 text-[14px] font-medium text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)] data-[active]:text-[var(--color-fg)] xl:px-2.5";

/**
 * Floating pill header — a server component. The dropdowns are native
 * <details> (HeaderMenuFX adds hover and Escape); the phone menu is <MenuMorph>.
 *  - Links are plain <a> — every navigation is a full page load.
 *  - Theme toggle buttons are wired by a tiny inline script in layout.tsx.
 *  - Over the dark hero (html[data-at-top]) the pill turns dark glass with
 *    white foreground; once scrolled it's canvas glass with ink foreground.
 */

function UserIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  );
}

function ThemeButton({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      className={`theme-toggle flex shrink-0 items-center justify-center rounded-full border border-[var(--color-hairline)] text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg-muted)] ${className}`}
      aria-label="Switch between light and dark theme"
    >
      <svg viewBox="0 0 24 24" className="icon-moon h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      <svg viewBox="0 0 24 24" className="icon-sun h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}

export function Header() {
  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      <div className="nav-bar site-pill mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-2 rounded-full pl-4 pr-1.5 min-[360px]:gap-3 min-[360px]:pl-5 md:h-[62px] md:pl-6 md:pr-2">
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain <a> by design: nav must work without hydration */}
        <a href="/" aria-label="NextGen Telecoms home" className="flex min-h-11 shrink-0 items-center">
          <Logo className="h-[22px] w-auto md:h-6" />
        </a>

        <nav data-nav="" className="hidden items-center gap-1 lg:flex xl:gap-2" aria-label="Primary">
          {menu.map((item) =>
            "href" in item ? (
              <a key={item.label} href={item.href} suppressHydrationWarning className={topLink}>
                {item.label}
              </a>
            ) : (
              <details key={item.key} name="site-nav" suppressHydrationWarning className="nav-group relative">
                <summary suppressHydrationWarning className={`${topLink} cursor-pointer list-none gap-1 [&::-webkit-details-marker]:hidden`}>
                  {item.label}
                  <svg viewBox="0 0 12 12" className="nav-chevron h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m3 4.5 3 3 3-3" />
                  </svg>
                </summary>
                {/* The padding bridges the gap, so the mouse can travel to the panel. */}
                <div className="nav-drop absolute left-1/2 top-full pt-4">
                  <div className={`nav-drop-card ${item.links.length > 6 ? "w-[37rem]" : "w-[20.5rem]"}`}>
                    {item.key === "cloud" && !CLOUD_LIVE && (
                      <p className="mb-1 px-3 pt-2 text-[13px] text-[var(--color-fg-muted)]">
                        <span className="font-semibold text-[var(--accent-text)]">Coming soon.</span> Look around and join the list.
                      </p>
                    )}
                    <ul className={item.links.length > 6 ? "grid grid-cols-2" : ""}>
                      {item.links.map((l) => (
                        <li key={l.href}>
                          <a href={l.href} suppressHydrationWarning className="nav-row">
                            <span className="nav-row-icon"><Icon name={l.icon} className="h-[18px] w-[18px]" /></span>
                            <span>
                              <span className="block text-[14.5px] font-semibold leading-snug text-[var(--color-fg)]">{l.label}</span>
                              <span className="block text-[13px] leading-snug text-[var(--color-fg-muted)]">{l.note}</span>
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                    {item.small && (
                      <ul className="mt-1 flex flex-wrap gap-x-4 border-t border-[var(--color-hairline)] px-3 pt-1">
                        {item.small.map((l) => (
                          <li key={l.href}>
                            <a href={l.href} suppressHydrationWarning className="inline-flex min-h-11 items-center text-[13px] text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] data-[active]:text-[var(--accent-text)]">{l.label}</a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </details>
            ),
          )}
          <HeaderMenuFX />
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeButton className="h-10 w-10" />
          <a
            href={site.selfcare.onboard}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap px-3 text-[14px] font-medium text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)] xl:inline"
          >
            Check coverage
          </a>
          <a href={site.selfcare.login} target="_blank" rel="noopener noreferrer" data-magnetic="" className="group btn btn-accent !min-h-[2.75rem] whitespace-nowrap !px-5 !text-[14px]">
            <UserIcon className="h-4 w-4" /> Customer login
          </a>
        </div>

        <div className="flex items-center gap-1 min-[360px]:gap-1.5 lg:hidden">
          <a
            href={site.selfcare.login}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Customer login"
            title="Customer login"
            className="btn btn-accent !min-h-11 !gap-1.5 !px-3 !text-[13px] min-[360px]:!px-4"
          >
            <UserIcon className="h-4 w-4" /> Login
          </a>
          <ThemeButton className="h-11 w-11" />
          <MenuMorph cloudSoon={!CLOUD_LIVE} />
        </div>
      </div>
    </header>
  );
}
