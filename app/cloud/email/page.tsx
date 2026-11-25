import type { Metadata } from "next";
import { CloudProductPage } from "@/components/sections/CloudProductPage";
import { CloudFeatures, MarketTable } from "@/components/sections/CloudFeatures";
import { MailboxCalculator } from "@/components/MailboxCalculator";
import { Container, SectionHead } from "@/components/ui";
import { emailMarket } from "@/data/cloud-plans";

export const metadata: Metadata = {
  title: "Business Email Nigeria — ₦600 a Mailbox on NextGen Cloud",
  description:
    "Business email on your own domain from ₦600 a mailbox a month, billed in Naira. 10 GB per mailbox, SPF, DKIM and DMARC set up for you, works in Outlook and on your phone.",
  alternates: { canonical: "/cloud/email" },
};

const features = [
  { t: "Your own domain", d: "you@yourcompany.com, info@, sales@ and support@. We register a domain if you need one." },
  { t: "Reaches the inbox", d: "SPF, DKIM and DMARC are set up on every domain, so invoices and quotes do not land in spam." },
  { t: "10 GB per mailbox", d: "Room for years of mail and attachments. Move up when a mailbox fills." },
  { t: "Works everywhere", d: "Webmail, Outlook, Apple Mail and the phone apps, over standard IMAP and SMTP." },
  { t: "Spam and phishing filtering", d: "Bad mail is stopped before it reaches your staff. No ads in any mailbox." },
  { t: "We move your old email", d: "We bring across old mail, folders and contacts, and switch your DNS after hours." },
];

export default function CloudEmailPage() {
  return (
    <CloudProductPage
      slug="email"
      heroTitle={
        <>
          Email that actually
          <br />
          <span className="text-flow">reaches the inbox.</span>
        </>
      }
      benefitTitle={<>Set up <span className="text-[var(--color-brand-orange)]">properly.</span></>}
      whoFor={["Small businesses", "Professional services", "Schools", "Clinics", "Freelancers"]}
      detail="A @yourbusiness.com address looks more serious than a free inbox, but only if it lands where it should. Every mailbox we set up comes with SPF, DKIM and DMARC configured for you, so your invoices and newsletters stop landing in spam."
      extra={
        <>
          <section className="relative overflow-hidden py-20 md:py-28" id="calculate">
            <Container>
              <SectionHead eyebrow="Price your team" title={<>₦600 a mailbox. <span className="accent-word">That is it.</span></>} lede="Move the slider to your team size. You pay in Naira, with no dollar card." />
              <div className="sr-pop mt-12 md:mt-16">
                <MailboxCalculator />
              </div>
            </Container>
          </section>
          <CloudFeatures eyebrow="What you get" title={<>Business email, <span className="accent-word">done for you.</span></>} features={features}>
            <MarketTable
              caption="How it compares"
              head={["Option", "Per mailbox / month", "Storage", "Naira billing", "Note"]}
              rows={emailMarket.map((r) => [r.who, r.price, r.storage, r.naira ? "Yes" : "No", r.note])}
              note="Monthly prices per mailbox, ex-VAT, collected 2026 from public price lists (≈₦1,380/$ for dollar plans). NextGen prices are indicative until launch."
            />
          </CloudFeatures>
        </>
      }
      faqs={[
        { q: "Will this work with Outlook and my phone?", a: "Yes. It uses standard IMAP and SMTP, so it works in Outlook, Apple Mail, the Gmail app and any other mail app." },
        { q: "Do I need hosting to get email?", a: "No. You can buy email on its own per mailbox. Any hosting plan also includes 5–15 mailboxes free." },
        { q: "Can you move our current email?", a: "Yes. From ₦75,000 one-off for up to 30 mailboxes, we move old mail, folders and contacts and switch your DNS after hours." },
        { q: "What are SPF, DKIM and DMARC?", a: "They are the checks that mail providers use to confirm that your email is really from you. If they are missing or wrong, your mail goes to spam. We set up all three on every domain." },
        { q: "How do I pay?", a: "Monthly or yearly, in Naira, by bank transfer or card." },
      ]}
      ctaTitle={
        <>
          Stop landing
          <br />
          in spam.
        </>
      }
      ctaLede="Tell us your team size and domain, and we will set up your business email properly."
    />
  );
}
