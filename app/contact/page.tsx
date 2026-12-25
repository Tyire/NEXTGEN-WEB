import type { Metadata } from "next";
import { Arrow, Button, Container, SectionHead } from "@/components/ui";
import { Icon, type IconName } from "@/components/Icon";
import { PageHero } from "@/components/sections/PageHero";
import { ContactForm } from "@/components/ContactForm";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact — Talk to NextGen",
  description: `Call ${site.phoneDisplay}, WhatsApp ${site.whatsapp}, or send an enquiry — fibre, voice and enterprise connectivity across Lagos.`,
  alternates: { canonical: "/contact" },
};

const wa = `https://wa.me/${site.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hi NextGen, I'd like to get connected."
)}`;

const channels: { icon: IconName; t: string; v: string; s: string; href: string }[] = [
  { icon: "chat", t: "WhatsApp", v: "+234 916 640 5000", s: "The fastest way to reach us", href: wa },
  { icon: "phone", t: "Call us", v: site.phoneDisplay, s: `Second line: ${site.phoneDisplayAlt}`, href: `tel:${site.phoneHref}` },
  { icon: "mail", t: "Email", v: site.email, s: "Quotes and partnerships", href: `mailto:${site.email}` },
  { icon: "user", t: "Customer login", v: "selfcare.nextgen.ng", s: "Pay, renew or change your plan", href: site.selfcare.login },
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />

      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to a
            <br />
            <span className="text-flow">human.</span>
          </>
        }
        lede="Sales, support or a site survey. Real people answer, on the channel you prefer."
        image="life-support"
        imageAlt="A smiling support agent wearing a headset."
        imagePosition="60% 35%"
        clip="banner-contact"
      >
        <Button variant="accent" href={wa} external>
          WhatsApp us <Arrow />
        </Button>
        <a href={`tel:${site.phoneHref}`} className="btn btn-ghost">
          Call {site.phoneDisplay}
        </a>
      </PageHero>

      <section className="relative overflow-hidden py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <SectionHead eyebrow="Channels" title={<>Reach us <span className="text-[var(--color-brand-orange)]">anywhere.</span></>} />
            <ul className="mt-6 divide-y divide-[var(--color-hairline)] md:mt-8">
              {channels.map((c) => (
                <li key={c.t}>
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 py-5"
                  >
                    <span className="ico"><Icon name={c.icon} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm text-[var(--color-fg-muted)]">{c.t}</span>
                      <span className="block break-words text-lg font-semibold">{c.v}</span>
                      <span className="block text-sm text-[var(--color-fg-muted)]">{c.s}</span>
                    </span>
                    <Arrow className="shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="sr-pop">
            <div className="grad-border rounded-[var(--radius)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-pop)] sm:p-8 md:p-10">
              <h2 className="display mb-7 text-2xl font-bold">Send an enquiry</h2>
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
