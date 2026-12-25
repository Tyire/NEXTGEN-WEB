import type { Metadata } from "next";
import { LegalShell } from "@/components/sections/LegalShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Acceptable Use Policy",
  description: "What you may not do on the NextGen network, how to report abuse, and what we do about it.",
  alternates: { canonical: "/legal/acceptable-use" },
};

/* TODO: legal review before launch — working draft, not counsel-approved. */
export default function AcceptableUsePage() {
  return (
    <LegalShell eyebrow="Legal" title="Acceptable Use Policy" updated="December 2026 (draft)">
      <p>
        This policy protects our customers and the network. It applies to everyone who uses a NextGen line or a NextGen Cloud
        service. For how much you may use, see the <a href="/legal/fair-usage">Fair Usage Policy</a>.
      </p>

      <h2>You may not use our service to</h2>
      <ul>
        <li>Break Nigerian law, or help someone else to break it.</li>
        <li>Create, store or share child sexual abuse material. We report it to the authorities.</li>
        <li>Commit fraud, steal identities, or run fake websites and phishing pages.</li>
        <li>Send spam by email, message or voice call.</li>
        <li>Attack, scan or enter a network, account or device without permission.</li>
        <li>Spread viruses or other harmful software.</li>
        <li>Share work that belongs to someone else without the right to do so.</li>
        <li>Threaten or harass people.</li>
        <li>Hide or fake the source of your traffic to escape these rules.</li>
      </ul>

      <h2>Keep your side safe</h2>
      <ul>
        <li>Use a strong Wi-Fi password, and do not share it publicly.</li>
        <li>Update your router, cameras, computers and servers.</li>
        <li>You are responsible for what happens on your line, so tell us quickly if you think someone else uses it.</li>
      </ul>

      <h2>What we do</h2>
      <p>
        We contact you first when we can. If the harm is serious or urgent, we may limit or stop the service at once, and we tell you
        why. We work with the authorities when the law requires it.
      </p>

      <h2>Report abuse</h2>
      <p>
        If a NextGen address attacks you or sends you spam, write to <a href={`mailto:${site.email}?subject=Abuse%20report`}>{site.email}</a>.
        Include the IP address, the date and time with the time zone, and the log lines or the full message.
      </p>
    </LegalShell>
  );
}
