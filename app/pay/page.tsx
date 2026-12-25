import type { Metadata } from "next";
import { Arrow, Button, Container, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { IconGrid } from "@/components/sections/Points";
import { FaqSection } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Icon } from "@/components/Icon";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";
import { plans, formatNaira } from "@/data/plans";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pay or Renew Your NextGen Plan",
  description:
    "Pay for NextGen fibre by card or bank transfer in the customer portal. See how renewal works, how to change your plan, and how to avoid payment fraud.",
  alternates: { canonical: "/pay" },
};

const faqs = [
  { q: "What happens if I pay late?", a: "Plans are prepaid. When a plan ends, the line pauses until you renew. You do not build up a debt." },
  { q: "Can I change my plan?", a: "Yes. An upgrade starts at once and you pay the difference for the days that are left. A downgrade starts on your next renewal date." },
  { q: "I paid but my line is still off.", a: "Restart your fibre box first. If it stays off, send us your payment reference on WhatsApp." },
  { q: "Can my company pay by invoice?", a: "Business and dedicated plans are quoted for each customer. Ask us for the payment terms." },
];

export default function PayPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Pay or renew", href: "/pay" }]} />
      <FaqJsonLd faqs={faqs} />

      <PageHero
        eyebrow="Pay or renew"
        title={
          <>
            Pay in minutes.
            <br />
            <span className="text-flow">Stay online.</span>
          </>
        }
        lede="Use your card or a bank transfer in the customer portal. No queue, no contract."
        image="page-pay"
        imageAlt="A man in a patterned shirt on his sofa with a laptop and a phone."
        imagePosition="50% 35%"
      >
        <Button variant="accent" href={site.selfcare.login} external>
          Log in and pay <Arrow />
        </Button>
        <a href="/support" className="btn btn-ghost">I need help</a>
      </PageHero>

      <section className="py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead eyebrow="How to pay" title={<>Three <span className="accent-word">steps.</span></>} />
            <NumberedSteps
              className="mt-8"
              steps={[
                { t: "Log in to the customer portal", d: "Go to selfcare.nextgen.ng with your account details." },
                { t: "Choose your plan", d: "Keep the same plan, or pick another one." },
                { t: "Pay by card or transfer", d: "Your line renews when your balance covers the next cycle." },
              ]}
            />
          </div>
          <div className="sr-pop self-start rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 md:p-8">
            <h3 className="display text-xl">Home plan prices</h3>
            <ul className="mt-3 divide-y divide-[var(--color-hairline)]">
              {plans.filter((p) => p.priceNgn != null).map((p) => (
                <li key={p.id} className="flex items-baseline justify-between gap-4 py-4">
                  <span>
                    <span className="block font-semibold">{p.name}</span>
                    <span className="block text-sm text-[var(--color-fg-muted)]">{p.speed}</span>
                  </span>
                  <span className="whitespace-nowrap font-semibold tabular-nums">
                    {formatNaira(p.priceNgn)} <span className="text-sm font-normal text-[var(--color-fg-muted)]">a {p.cycle}</span>
                  </span>
                </li>
              ))}
            </ul>
            <a href="/plans" className="mt-3 inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4">Compare the plans</a>
          </div>
        </Container>
      </section>

      <section className="paper relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead eyebrow="Good to know" title={<>No <span className="accent-word">surprises.</span></>} />
          <div className="mt-9 md:mt-14">
            <IconGrid
              points={[
                { icon: "bill", t: "Prepaid", d: "You pay first, for a day or a month. Nothing renews that you have not paid for." },
                { icon: "grow", t: "Move up any time", d: "Need more speed? An upgrade starts at once, on the same line." },
                { icon: "home", t: "Leaving or moving", d: "Let the plan end, or ask us to move your line to a new address that we cover." },
              ]}
            />
          </div>
          <div className="sr mt-10 flex gap-4 rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-5 md:mt-14 md:p-7">
            <span className="ico"><Icon name="shield" /></span>
            <div>
              <h3 className="display">Protect your money</h3>
              <p className="mt-2 max-w-3xl text-[0.95rem] leading-relaxed text-[var(--color-fg-muted)]">
                Pay for home plans only at selfcare.nextgen.ng. Never share your card PIN, password or one-time code with anyone,
                even a person who says they work for us. If someone asks you to pay into a personal account, call{" "}
                <a href={`tel:${site.phoneHref}`} className="whitespace-nowrap font-semibold text-[var(--color-fg)] underline underline-offset-4">{site.phoneDisplay}</a> first.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <FaqSection title={<>Payment <span className="accent-word">questions.</span></>} faqs={faqs} />

      <CtaBanner
        title={<>Ready to <span className="accent-word">renew?</span></>}
        lede="Log in, pay, and carry on."
        primaryHref={site.selfcare.login}
        primaryLabel="Log in and pay"
        whatsappText="Hi NextGen, I have a question about my payment."
      />
    </>
  );
}
