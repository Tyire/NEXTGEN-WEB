import { Container, Button, Arrow, Eyebrow } from "@/components/ui";

const links = [
  { label: "Plans and prices", href: "/plans" },
  { label: "Fibre internet", href: "/connectivity" },
  { label: "NextGen Cloud", href: "/cloud" },
  { label: "Help and FAQ", href: "/faq" },
];

export default function NotFound() {
  return (
    <section data-light-hero="" className="warm">
      <Container className="flex min-h-[70svh] flex-col justify-center pb-16 pt-28">
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="display pgh-title max-w-2xl">
          This page is <span className="accent-word">not connected.</span>
        </h1>
        <p className="mt-4 max-w-lg text-base leading-relaxed text-[var(--color-fg-muted)]">
          The address may be old or typed wrong. Go home, or choose one of these pages.
        </p>
        <div className="cta-pair mt-7">
          <Button href="/" variant="accent">Go home <Arrow /></Button>
          <Button href="/contact" variant="ghost">Contact us</Button>
        </div>
        <ul className="mt-6 flex flex-wrap gap-x-6">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4">{l.label}</a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
