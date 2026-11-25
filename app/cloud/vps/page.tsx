import type { Metadata } from "next";
import { CloudProductPage } from "@/components/sections/CloudProductPage";
import { CloudFeatures, MarketTable } from "@/components/sections/CloudFeatures";
import { VpsConfigurator } from "@/components/VpsConfigurator";
import { Container, SectionHead } from "@/components/ui";
import { vpsMarket } from "@/data/cloud-plans";

export const metadata: Metadata = {
  title: "VPS Lagos — Naira-Billed Virtual Servers on NextGen Cloud",
  description:
    "Lagos virtual private servers from ₦14,000 a month, billed in Naira and IXPN-peered on NextGen's own network. Full root access, managed add-on available.",
  alternates: { canonical: "/cloud/vps" },
};

const ngn = (n: number) => `₦${new Intl.NumberFormat("en-NG").format(n)}`;

const features = [
  { t: "Full root access", d: "A real virtual server, not shared hosting. SSH in and install what you need." },
  { t: "Hosted in Lagos", d: "Your server sits on NextGen's own network, peered at IXPN. Local users get low latency." },
  { t: "Billed in Naira", d: "Pay by transfer or a Naira card. No dollar-card limits, no exchange-rate surprises." },
  { t: "Data stays in Nigeria", d: "Keep customer data in the country, with the NDPA in mind." },
  { t: "Scale up later", d: "Move to a larger size as you grow. No new sign-up and no migration project." },
  { t: "Managed if you want it", d: "Add our team for patching, monitoring and incident response, for ₦15,000 a month." },
];

export default function CloudVpsPage() {
  return (
    <CloudProductPage
      slug="vps"
      heroTitle={
        <>
          A real server,
          <br />
          <span className="text-flow">billed in Naira.</span>
        </>
      }
      benefitTitle={<>Yours to <span className="text-[var(--color-brand-orange)]">run.</span></>}
      whoFor={["Developers", "Startups", "Agencies", "Fintechs & data-sensitive apps", "Schools & ERPs"]}
      detail="Root access on a Lagos virtual server, peered at IXPN on NextGen's own network. You do not need a dollar card, and your data never has to leave Nigeria. Add managed support if you want us to patch and monitor it for you."
      extra={
        <>
          <section className="relative overflow-hidden py-20 md:py-28" id="configure">
            <Container>
              <SectionHead eyebrow="Build your server" title={<>Configure it in <span className="accent-word">30 seconds.</span></>} lede="Pick a size, a system and the support you want. The price updates as you go." />
              <div className="sr-pop mt-12 md:mt-16">
                <VpsConfigurator />
              </div>
            </Container>
          </section>
          <CloudFeatures eyebrow="What you get" title={<>Everything a server <span className="accent-word">should be.</span></>} features={features}>
            <MarketTable
              caption="Compared with other Lagos VPS plans"
              head={["Size", "NextGen", "Typical Lagos VPS", "You save"]}
              rows={vpsMarket.map((r) => [r.size, ngn(r.ours), ngn(r.lagos), `${Math.round((1 - r.ours / r.lagos) * 100)}%`])}
              note="Monthly prices, ex-VAT, collected October 2026 from public price lists. Overseas VPS plans can look cheaper, but need a dollar card, keep data abroad and add latency. NextGen prices are indicative until launch."
            />
          </CloudFeatures>
        </>
      }
      faqs={[
        { q: "Do I get root/SSH access?", a: "Yes. This is a real VPS, not a shared hosting account. You get full root access on every size." },
        { q: "Which operating systems can I use?", a: "Ubuntu, Debian, AlmaLinux or Rocky Linux. Tell us if you need something else." },
        { q: "What if I don't want to manage the server myself?", a: "Add the managed add-on for ₦15,000 a month. Our team handles patching, monitoring and incident response." },
        { q: "Can I scale up later?", a: "Yes. Move to a larger size as your workload grows, without a fresh signup." },
        { q: "How do I pay?", a: "Monthly, in Naira, by bank transfer or card. There is no contract." },
      ]}
      ctaTitle={
        <>
          Spin up
          <br />
          your server.
        </>
      }
      ctaLede="Tell us the size you need and we will provision your VPS on our Lagos network."
    />
  );
}
