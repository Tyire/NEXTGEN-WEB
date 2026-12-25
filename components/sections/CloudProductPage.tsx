import { Arrow, Container, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { CloudPricingTable } from "@/components/sections/CloudPricingTable";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { CloudWaitlistForm } from "@/components/CloudWaitlistForm";
import { BreadcrumbJsonLd, FaqJsonLd, CloudServiceJsonLd, CloudOfferCatalogJsonLd } from "@/components/JsonLd";
import { CloudSoon } from "@/components/sections/CloudSoon";
import { Chips } from "@/components/sections/Points";
import { FaqSection } from "@/components/sections/Faq";
import { cloudProducts } from "@/data/cloud-plans";
import { cloudPhotos } from "@/data/cloud-photos";

/**
 * Shared template for every /cloud/* product page — one configurable
 * component (hero, benefit, pricing, waitlist, FAQ, CTA) over five
 * near-duplicate page files. Each route supplies its own copy via props.
 */
export function CloudProductPage({
  slug,
  heroTitle,
  benefitTitle,
  whoFor,
  detail,
  faqs,
  ctaTitle,
  ctaLede,
  extra,
}: {
  /** Product-specific sections (configurator, features, market compare), shown after the plans. */
  extra?: React.ReactNode;
  slug: string;
  heroTitle: React.ReactNode;
  /** Short punchy heading (3–6 words) for the "What it is" section — product.benefit is shown as supporting copy, not the heading. */
  benefitTitle: React.ReactNode;
  whoFor: string[];
  detail: string;
  faqs: { q: string; a: string }[];
  ctaTitle: React.ReactNode;
  ctaLede: string;
}) {
  const product = cloudProducts.find((p) => p.slug === slug)!;
  const photo = cloudPhotos[slug];

  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Cloud", href: "/cloud" }, { name: product.name, href: product.href }]} />
      <CloudServiceJsonLd slug={slug} />
      <CloudOfferCatalogJsonLd product={product} />
      <FaqJsonLd faqs={faqs} />

      <PageHero
        eyebrow={`${product.eyebrow}${product.comingSoon && product.eyebrow !== "Coming soon" ? " · Coming soon" : ""}`}
        title={heroTitle}
        lede={product.short}
        image={photo.id}
        imageAlt={photo.alt}
        imagePosition={photo.position}
      >
        <a href="#plans" className="group btn btn-accent">
          See plans <Arrow />
        </a>
        <a href="#waitlist" className="btn btn-ghost">
          {product.comingSoon ? "Join the waitlist" : "Talk to sales"}
        </a>
      </PageHero>
      {product.comingSoon && <CloudSoon />}

      <section className="relative overflow-hidden py-14 md:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
          <SectionHead eyebrow="What it is" title={benefitTitle} lede={detail} />
          <div className="sr rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 md:p-8">
            <h3 className="display">Good for</h3>
            <Chips items={whoFor} className="mt-4" />
            <p className="mt-6 border-t border-[var(--color-hairline)] pt-5 text-[0.95rem] leading-relaxed text-[var(--color-fg-muted)]">{product.benefit}</p>
          </div>
        </Container>
      </section>

      <section className="wash relative overflow-hidden py-14 md:py-24" id="plans">
        <Container>
          <SectionHead eyebrow="Plans" title={product.comingSoon ? <>What we plan to offer.</> : <>Pick a plan.</>} lede={product.comingSoon ? "These are the plans we want to launch with. Join the list to be first." : "Naira billing, no dollar-card limits."} />
          <div className="mt-8 md:mt-12">
            <CloudPricingTable product={product} />
          </div>
        </Container>
      </section>

      {extra}

      <section className="relative overflow-hidden py-14 md:py-24" id="waitlist">
        <Container className="max-w-2xl">
          <SectionHead eyebrow="Get started" title={<>Tell us what you need.</>} lede="We'll reach out on WhatsApp or email to get you set up." />
          <div className="sr-pop mt-12">
            <CloudWaitlistForm product={slug} />
          </div>
        </Container>
      </section>

      {faqs.length > 0 && <FaqSection title={<>{product.name} <span className="accent-word">FAQ.</span></>} faqs={faqs} />}

      <CtaBanner
        title={ctaTitle}
        lede={ctaLede}
        primaryHref={`${product.href}#waitlist`}
        primaryLabel={product.comingSoon ? "Join the waitlist" : "Talk to sales"}
        primaryExternal={false}
        whatsappText={`Hi NextGen, I'm interested in ${product.name}.`}
      />
    </>
  );
}
