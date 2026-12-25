import type { Metadata } from "next";
import { Arrow, Button, Container, SectionHead } from "@/components/ui";
import { Icon, type IconName } from "@/components/Icon";
import { PageHero } from "@/components/sections/PageHero";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { FaqSection } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FaultForm } from "@/components/HelpForms";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support — Fix a Problem or Report a Fault",
  description:
    "Internet slow or down? Try four quick checks, read the lights on your fibre box, then report the fault to a NextGen engineer on WhatsApp or by phone.",
  alternates: { canonical: "/support" },
};

const wa = waLink("Hi NextGen support, I need help with my connection.");

const tasks: { icon: IconName; t: string; d: string; href: string }[] = [
  { icon: "bolt", t: "My internet is down", d: "Four checks, two minutes", href: "#fix" },
  { icon: "gauge", t: "My internet is slow", d: "Test it the right way", href: "/speed-test" },
  { icon: "naira", t: "Pay or renew", d: "How to keep your line on", href: "/pay" },
  { icon: "tools", t: "Report a fault", d: "Send it to an engineer", href: "#report" },
  { icon: "home", t: "I am moving house", d: "Ask us to move your line", href: waLink("Hi NextGen, I am moving house and want to move my line.") },
  { icon: "chat", t: "Make a complaint", d: "How we handle it", href: "/legal/complaints" },
];

const lights = [
  { name: "Power", good: "On and steady", bad: "Off: check the plug, the socket and your inverter." },
  { name: "PON", good: "On and steady", bad: "Blinking for more than two minutes: the box is looking for our network. Tell us." },
  { name: "LOS", good: "Off", bad: "Red: no light reaches the box. Check that the thin fibre cable is not bent or loose, then call us. Never look into the end of the cable." },
  { name: "Wi-Fi", good: "On or blinking", bad: "Off: press the Wi-Fi button on the box once." },
];

const faqs = [
  {
    q: "Is it only me, or is the area down?",
    a: "Ask a neighbour who uses NextGen, or message us on WhatsApp with your estate name. If there is a fault in your area we tell you.",
  },
  {
    q: "Can I change my Wi-Fi name or password?",
    a: "Yes. Message us on WhatsApp and an engineer guides you. Pick a password that you do not use anywhere else.",
  },
  {
    q: "Can I use my own router?",
    a: "Yes. Connect it behind our fibre box. An engineer can help you to set it up.",
  },
  {
    q: "Will it work when the power is out?",
    a: "Our network has backup power. Your fibre box and router also need power, so connect them to a small inverter or a suitable power bank.",
  },
];

export default function SupportPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Support", href: "/support" }]} />
      <FaqJsonLd faqs={faqs} />

      <PageHero
        eyebrow="Support"
        title={
          <>
            Let us get you
            <br />
            <span className="text-flow">back online.</span>
          </>
        }
        lede="Most problems end with a two-minute check. If yours does not, an engineer takes over."
        image="page-support"
        imageAlt="A man on a sofa by a window, checking his phone with a laptop on his knees."
        imagePosition="60% 40%"
      >
        <Button variant="accent" href={wa} external>
          WhatsApp support <Arrow />
        </Button>
        <a href={`tel:${site.phoneHref}`} className="btn btn-ghost">Call {site.phoneDisplay}</a>
      </PageHero>

      <section className="py-14 md:py-24" aria-labelledby="tasks-title">
        <Container>
          <h2 id="tasks-title" className="display sr text-[2.2rem] leading-[1.05] md:text-5xl">What do you need?</h2>
          <ul className="mt-7 grid gap-3 sm:grid-cols-2 md:mt-10 md:gap-4 lg:grid-cols-3">
            {tasks.map((t) => (
              <li key={t.t} className="sr">
                <a
                  href={t.href}
                  {...(t.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full items-center gap-4 rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5 transition-colors hover:border-[var(--color-brand-orange)]"
                >
                  <span className="ico"><Icon name={t.icon} /></span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{t.t}</span>
                    <span className="block text-sm text-[var(--color-fg-muted)]">{t.d}</span>
                  </span>
                  <Arrow className="shrink-0" />
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="fix" className="paper relative overflow-hidden py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead eyebrow="Try this first" title={<>Four quick <span className="accent-word">checks.</span></>} />
            <NumberedSteps
              className="mt-8"
              steps={[
                { t: "Restart the fibre box", d: "Switch it off, wait 10 seconds and switch it on. Give it two minutes." },
                { t: "Look at the lights", d: "Compare them with the table on this page." },
                { t: "Try one device close to the box", d: "If that works, the problem is Wi-Fi distance, not your line. A cable is the best test." },
                { t: "Check your plan", d: "Log in to the customer portal and see that your plan is still active." },
              ]}
            />
          </div>
          <div className="sr-pop self-start rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 md:p-8">
            <h3 className="display text-xl">What the lights mean</h3>
            <dl className="mt-3 divide-y divide-[var(--color-hairline)]">
              {lights.map((l) => (
                <div key={l.name} className="grid gap-1 py-4 sm:grid-cols-[4.5rem_1fr] sm:gap-4">
                  <dt className="font-semibold">{l.name}</dt>
                  <dd className="text-[0.95rem] leading-relaxed text-[var(--color-fg-muted)]">
                    <span className="block"><strong className="text-[var(--color-fg)]">Good:</strong> {l.good}</span>
                    <span className="block"><strong className="text-[var(--color-fg)]">Problem:</strong> {l.bad}</span>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-[var(--color-fg-muted)]">Names can differ a little between boxes. If you are not sure, send us a photo.</p>
          </div>
        </Container>
      </section>

      <section id="report" className="relative overflow-hidden py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div>
            <SectionHead
              eyebrow="Still not working"
              title={<>Send it to <span className="accent-word">an engineer.</span></>}
              lede="Tell us what you see. The more we know, the faster we find it."
            />
            <p className="mt-6 text-[var(--color-fg-muted)]">
              No internet at all? Call{" "}
              <a href={`tel:${site.phoneHref}`} className="inline-flex min-h-11 items-center font-semibold text-[var(--color-fg)] underline underline-offset-4">{site.phoneDisplay}</a>{" "}
              or{" "}
              <a href={`tel:${site.phoneHrefAlt}`} className="inline-flex min-h-11 items-center font-semibold text-[var(--color-fg)] underline underline-offset-4">{site.phoneDisplayAlt}</a>.
            </p>
          </div>
          <div className="sr-pop grad-border rounded-[var(--radius)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-pop)] sm:p-8 md:p-10">
            <h2 className="display mb-7 text-2xl font-bold">Report a fault</h2>
            <FaultForm />
          </div>
        </Container>
      </section>

      <FaqSection title={<>Quick <span className="accent-word">answers.</span></>} faqs={faqs}>
        <a href="/faq" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">
          See the full FAQ
        </a>
      </FaqSection>

      <CtaBanner
        title={<>Talk to <span className="accent-word">a person.</span></>}
        lede="Send a photo of the box or a speed test. It helps us to help you."
        primaryHref={site.selfcare.login}
        primaryLabel="Customer login"
        whatsappText="Hi NextGen support, I need help with my connection."
      />
    </>
  );
}
