import { Logo } from "./Logo";
import { Container } from "./ui";
import { InstallPrompt } from "./InstallPrompt";
import { FooterWordmark } from "./FooterWordmark";
import { site, nav, supportLinks, companyLinks, legalLinks, waLink } from "@/lib/site";

const year = new Date().getFullYear();

/** One column of links; each row is a full 44px tap target on touch sizes. */
function LinkList({ links }: { links: readonly { label: string; href: string }[] }) {
  return (
    <ul className="text-[0.9375rem]">
      {links.map((l) => (
        <li key={l.href}>
          <a
            href={l.href}
            {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex min-h-11 items-center text-[var(--color-fg-muted)] hover:text-[var(--color-fg)] lg:min-h-9"
          >
            <span className="footer-link">{l.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Server component, plain anchors — renders complete without any JS. */
export function Footer() {
  return (
    // data-theme="dark" scopes the dark tokens: the footer is always true black
    <footer data-theme="dark" className="relative overflow-hidden bg-[var(--color-void)] text-[var(--color-fg)]">
      <Container className="relative pb-8 pt-12 md:pt-20">
        <div className="relative grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr_1.1fr] lg:gap-10">
          <div className="col-span-2 lg:col-span-1">
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- plain <a> by design: nav must work without hydration */}
            <a href="/" aria-label="NextGen Telecoms home" className="inline-flex min-h-11 items-center">
              <Logo className="h-11 w-auto" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-[var(--color-fg-muted)]">
              {site.tagline} And people who pick up when you call — fibre internet, business voice
              and private networks wherever you need them.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={waLink("Hi NextGen, I'd like to ask about fibre availability and plans.")}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with NextGen on WhatsApp"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-hairline)] text-[var(--color-fg-muted)] transition-colors hover:border-[#25D366] hover:text-[#25D366]"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.512 5.26l-.999 3.648 3.65-.957zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
              </a>
              <a
                href={site.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NextGen on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-hairline)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand-orange)] hover:text-[var(--color-fg)]"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href={site.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="NextGen on LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--color-hairline)] text-[var(--color-fg-muted)] transition-colors hover:border-[var(--color-brand-orange)] hover:text-[var(--color-fg)]"
              >
                <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45Z" />
                </svg>
              </a>
            </div>
          </div>

          <nav aria-label="Services">
            <p className="eyebrow mb-2">Explore</p>
            <LinkList links={nav} />
          </nav>

          <nav aria-label="Support">
            <p className="eyebrow mb-2">Support</p>
            <LinkList links={supportLinks} />
          </nav>

          <nav aria-label="Company">
            <p className="eyebrow mb-2">Company</p>
            <LinkList links={companyLinks} />
          </nav>

          <div>
            <p className="eyebrow mb-2">Talk to us</p>
            <LinkList
              links={[
                { label: site.phoneDisplay, href: `tel:${site.phoneHref}` },
                { label: site.phoneDisplayAlt, href: `tel:${site.phoneHrefAlt}` },
                { label: site.email, href: `mailto:${site.email}` },
                { label: "Customer login", href: site.selfcare.login },
              ]}
            />
            <InstallPrompt className="mt-5" />
          </div>
        </div>

        <div className="relative mt-10 flex flex-wrap items-center justify-between gap-x-6 border-t border-[var(--color-hairline)] pt-4 text-[0.8125rem] text-[var(--color-fg-muted)]">
          <p>
            © {year} {site.legalName}, {site.address.region}, Nigeria
          </p>
          <ul className="flex flex-wrap gap-x-5">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="inline-flex min-h-11 items-center hover:text-[var(--color-fg)]">{l.label}</a>
              </li>
            ))}
          </ul>
          <a href="#top" className="inline-flex min-h-11 items-center rounded-full border border-[var(--color-hairline)] px-4 font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-brand-orange)]">
            Back to top ↑
          </a>
        </div>
      </Container>
      <div aria-hidden="true" className="rising-glow" />
      <div className="relative overflow-hidden px-3 md:px-5">
        <FooterWordmark />
      </div>
    </footer>
  );
}
