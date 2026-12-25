import type { Metadata } from "next";
import { Container, Button, Arrow } from "@/components/ui";

export const metadata: Metadata = {
  title: "Support",
  robots: { index: false, follow: false },
  alternates: { canonical: "/faq" },
};

/**
 * /support moves to /faq. Static-export safe: React lifts the <meta> into the
 * <head>, and the button covers browsers that ignore the refresh.
 */
export default function SupportRedirect() {
  return (
    <section data-light-hero="" className="warm">
      <meta httpEquiv="refresh" content="0; url=/faq/" />
      <Container className="flex min-h-[60svh] flex-col items-start justify-center pb-16 pt-28">
        <h1 className="display pgh-title">Support has moved.</h1>
        <p className="mt-4 text-base text-[var(--color-fg-muted)]">We are taking you to the help page.</p>
        <Button href="/faq" variant="accent" className="mt-7">Open help and FAQ <Arrow /></Button>
      </Container>
    </section>
  );
}
