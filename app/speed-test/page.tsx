import type { Metadata } from "next";
import { Arrow, Button, Container, SectionHead } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { IconGrid } from "@/components/sections/Points";
import { FaqSection } from "@/components/sections/Faq";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { DownloadTimer } from "@/components/DownloadTimer";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Speed Test — Check Your Internet the Right Way",
  description:
    "Test your internet speed properly, understand the result, and make your Wi-Fi faster. See how long a film or a game takes to download on each NextGen plan.",
  alternates: { canonical: "/speed-test" },
};

const tests = [
  { name: "Speedtest by Ookla", href: "https://www.speedtest.net/", d: "Download, upload and delay" },
  { name: "Fast.com", href: "https://fast.com/", d: "The simplest one, by Netflix" },
  { name: "Cloudflare", href: "https://speed.cloudflare.com/", d: "The most detail" },
];

const faqs = [
  { q: "Why is Wi-Fi slower than my plan?", a: "Wi-Fi loses speed with distance and through walls. Your plan speed is measured with a cable at the fibre box." },
  { q: "What do download, upload and ping mean?", a: "Download is how fast things reach you. Upload is how fast you send. Ping is the delay: a low number is better for calls and games." },
  { q: "My cable test is also slow. What now?", a: "Test again with other devices off. If it is still far below your plan, send us the screenshot on WhatsApp and an engineer looks at your line." },
  { q: "Why do you link to other speed tests?", a: "They are independent, so you do not have to take our word for it." },
];

export default function SpeedTestPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Speed test", href: "/speed-test" }]} />
      <FaqJsonLd faqs={faqs} />

      <PageHero
        eyebrow="Speed test"
        title={
          <>
            Do you get the speed
            <br />
            <span className="text-flow">you pay for?</span>
          </>
        }
        lede="Test it properly, with a tool that we do not control. Then see what the number means."
        image="page-speed"
        imageAlt="A smiling woman in a blue shirt with a laptop in one hand and a phone in the other."
        imagePosition="35% 20%"
      >
        <Button variant="accent" href="#test">
          Test my speed <Arrow />
        </Button>
        <a href="#timer" className="btn btn-ghost">What the number means</a>
      </PageHero>

      <section id="test" className="py-14 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHead eyebrow="Do it right" title={<>A fair <span className="accent-word">test.</span></>} />
            <NumberedSteps
              className="mt-8"
              steps={[
                { t: "Use a cable if you can", d: "If you cannot, stand in the same room as the fibre box and use the 5 GHz Wi-Fi." },
                { t: "Pause everything else", d: "Stop downloads, films and updates on all devices." },
                { t: "Test three times", d: "Use the middle result. One test can be unlucky." },
              ]}
            />
          </div>
          <div className="sr-pop self-start rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 md:p-8">
            <h3 className="display text-xl">Open a free test</h3>
            <ul className="mt-3 divide-y divide-[var(--color-hairline)]">
              {tests.map((t) => (
                <li key={t.name}>
                  <a href={t.href} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block font-semibold">{t.name}</span>
                      <span className="block text-sm text-[var(--color-fg-muted)]">{t.d}</span>
                    </span>
                    <Arrow className="shrink-0" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-[var(--color-fg-muted)]">Each test opens on its own website and uses some data.</p>
          </div>
        </Container>
      </section>

      <section id="timer" className="paper relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead
            eyebrow="What the number means"
            title={<>How long <span className="accent-word">will it take?</span></>}
            lede="Pick a speed. We show the best-case time to download each thing."
          />
          <div className="sr-pop mt-8 md:mt-12">
            <DownloadTimer />
          </div>
        </Container>
      </section>

      <section className="py-14 md:py-24">
        <Container>
          <SectionHead eyebrow="Free fixes" title={<>Better Wi-Fi <span className="accent-word">today.</span></>} />
          <div className="mt-9 md:mt-14">
            <IconGrid
              points={[
                { icon: "pin", t: "Move the box", d: "Put it in the open, high up and near the middle of the house. Not behind the TV or in a cupboard." },
                { icon: "wave", t: "Pick the right Wi-Fi", d: "5 GHz is faster in the same room. 2.4 GHz is slower but reaches further." },
                { icon: "link", t: "Cable the big screens", d: "A cable to the TV, the console or the work desk frees the Wi-Fi for everything else." },
              ]}
            />
          </div>
        </Container>
      </section>

      <FaqSection title={<>Speed <span className="accent-word">questions.</span></>} faqs={faqs} />

      <CtaBanner
        title={<>Still <span className="accent-word">too slow?</span></>}
        lede="Send us your result. We check your line, or help you to pick a faster plan."
        primaryHref="/plans"
        primaryExternal={false}
        primaryLabel="See the plans"
        whatsappText="Hi NextGen, my speed test is lower than my plan. Here is my result:"
      />
    </>
  );
}
