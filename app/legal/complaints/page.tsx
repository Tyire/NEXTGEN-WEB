import type { Metadata } from "next";
import { LegalShell } from "@/components/sections/LegalShell";
import { site, waLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Complaints — How We Handle Them",
  description: "How to complain to NextGen Telecoms, and how to take it to the Nigerian Communications Commission if we do not settle it.",
  alternates: { canonical: "/legal/complaints" },
};

/* TODO: legal review before launch. NCC facts read 25 Dec 2026 on ncc.gov.ng and
   consumer.ncc.gov.ng: complain to the provider first, get a ticket number, wait
   for the provider's resolution period, then NCC (622 or the consumer portal). */
export default function ComplaintsPage() {
  return (
    <LegalShell eyebrow="Legal" title="Complaints" updated="December 2026 (draft)">
      <p>If we let you down, we want to know. This page tells you how to complain, and what to do if you do not agree with our answer.</p>

      <h2>Step 1: tell us</h2>
      <p>Use the channel that you prefer:</p>
      <ul>
        <li>WhatsApp: <a href={waLink("Hi NextGen, I want to make a complaint.")} target="_blank" rel="noopener noreferrer">message us</a>.</li>
        <li>Phone: <a href={`tel:${site.phoneHref}`}>{site.phoneDisplay}</a> or <a href={`tel:${site.phoneHrefAlt}`}>{site.phoneDisplayAlt}</a>.</li>
        <li>Email: <a href={`mailto:${site.email}?subject=Complaint`}>{site.email}</a>.</li>
      </ul>
      <p>Give us your name, your account or address, what went wrong, when it started, and what you want us to do.</p>

      <h2>Step 2: get a ticket number</h2>
      <p>Ask for a ticket number and keep it. We tell you when to expect an answer. The ticket number shows when you reported the problem, and you need it if you take the complaint further.</p>

      <h2>Step 3: ask for a review</h2>
      <p>If you do not agree with our answer, reply with your ticket number and ask for a manager to review it.</p>

      <h2>Step 4: go to the NCC</h2>
      <p>
        The Nigerian Communications Commission (NCC) regulates telecoms companies in Nigeria. If we do not settle your complaint in the
        time that we gave you, you can take it to the NCC. The service is free. Have your ticket number ready.
      </p>
      <ul>
        <li>Call the NCC toll-free line: <a href="tel:622">622</a>.</li>
        <li>Use the NCC consumer portal: <a href="https://consumer.ncc.gov.ng/consumer-complaints/procedure-to-file-a-complaint" target="_blank" rel="noopener noreferrer">consumer.ncc.gov.ng</a>.</li>
      </ul>

      <h2>For a fault, not a complaint</h2>
      <p>If your internet is down or slow, the <a href="/support">support page</a> is the fastest way to get help.</p>
    </LegalShell>
  );
}
