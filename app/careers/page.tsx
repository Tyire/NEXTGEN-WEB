import type { Metadata } from "next";
import { Container, SectionHead, Button, Arrow } from "@/components/ui";
import { PageHero } from "@/components/sections/PageHero";
import { LeadForm } from "@/components/LeadForm";
import { PhotoPoints, type Point } from "@/components/sections/Points";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers — Join NextGen Telecoms",
  description:
    "Join the team growing one of Nigeria's best telecoms companies. We're looking for engineers, support specialists, and ambitious people who want to change how Nigeria connects.",
  alternates: { canonical: "/careers" },
};

const perks: Point[] = [
  { icon: "tools", t: "Work on a real network", d: "We are not a reseller. We build and run the network: fibre in the ground, equipment in the field and engineers on the line." },
  { icon: "pin", t: "Build for Nigeria", d: "Every product and every hire is there to serve Nigerians better. You see the result of your work every day." },
  { icon: "grow", t: "Grow with the company", d: "People who join now help to decide how we work and where we go next." },
  { icon: "route", t: "Solve hard problems", d: "Power cuts, difficult terrain and the last mile to the door. Telecoms here is hard, and we like it that way." },
];

const openRoles = [
  { title: "Field Fibre Technician", team: "Network Operations", location: "Lagos", type: "Full-time" },
  { title: "Customer Support Engineer", team: "Support", location: "Lagos", type: "Full-time" },
  { title: "Network Operations Engineer (NOC)", team: "Network Operations", location: "Lagos", type: "Full-time" },
  { title: "Sales & Business Development", team: "Sales", location: "Lagos", type: "Full-time" },
];

// Input/label shared styles
const inputCls =
  "w-full rounded-2xl border-2 border-[var(--color-hairline)] bg-[var(--color-ink)] px-4 py-3.5 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-fg-faint)] focus-visible:border-[var(--color-brand-orange)] focus-visible:outline-none";
const labelCls = "eyebrow mb-2 block";

export default function CareersPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Home", href: "/" }, { name: "Careers", href: "/careers" }]} />

      <PageHero
        eyebrow="Careers"
        title={
          <>
            Shape something
            <br />
            <span className="text-flow">magnificent.</span>
          </>
        }
        lede="Help us run a fibre network that people rely on every day. We look for people who are careful, honest with customers and happy to work in the field."
        image="life-team"
        imageAlt="Two colleagues talking across a meeting table with a laptop open."
        imagePosition="50% 35%"
      >
        <Button variant="accent" href="#apply">
          See open roles <Arrow />
        </Button>
      </PageHero>

      {/* ── WHY NEXTGEN ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden py-14 md:py-24">
        <Container>
          <SectionHead
            eyebrow="Why work here"
            title={
              <>
                The work here{" "}
                <span className="text-[var(--color-brand-orange)]">actually matters.</span>
              </>
            }
            lede="Reliable internet changes everything — how people work, study, build businesses and stay connected to each other. That's what we come in for."
          />
          <div className="mt-8 md:mt-12">
            <PhotoPoints photo="life-engineer" alt="A network engineer checking a server rack with a laptop." position="65% 30%" points={perks} flip />
          </div>
        </Container>
      </section>

      {/* ── OPEN ROLES ──────────────────────────────────────────── */}
      <section className="wash relative overflow-hidden py-14 md:py-24" id="apply">
        <Container className="relative">
          <SectionHead
            eyebrow="Open positions"
            title={
              <>
                Come{" "}
                <span className="text-[var(--color-brand-orange)]">join us.</span>
              </>
            }
            lede="We're always interested in talented people. If your role isn't listed, apply anyway — tell us what you'd bring."
          />
          <ul className="mt-8 grid gap-3 md:mt-12">
            {openRoles.map((role, i) => (
              <li
                key={role.title}
                className="sr flex flex-wrap items-center justify-between gap-4 rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] px-6 py-5"
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                <div>
                  <p className="display font-bold">{role.title}</p>
                  <p className="mt-1 text-sm text-[var(--color-fg-muted)]">
                    {role.team} · {role.location}
                  </p>
                </div>
                <span className="chip">
                  {role.type}
                </span>
              </li>
            ))}
          </ul>

          {/* ── APPLICATION FORM ─────────────────────────────── */}
          <div className="sr-pop mt-16 md:mt-20" id="application-form">
            <div className="grad-border rounded-[var(--radius)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-pop)] sm:p-8 md:p-10">
              <p className="eyebrow mb-2">Apply now</p>
              <h2 className="display mb-1 text-2xl font-bold md:text-3xl">Reach out to us</h2>
              <p className="mb-8 text-sm leading-relaxed text-[var(--color-fg-muted)]">
                Tell us who you are and what role you&rsquo;re interested in. We read every application and
                respond to everyone who applies.
              </p>
              <LeadForm
                intro="Hi NextGen, I would like to apply for a job."
                subject="Career application"
                note={<>You can also email your CV to <a href={`mailto:${site.email}`} className="font-semibold text-[var(--color-fg)] underline underline-offset-4">{site.email}</a>.</>}
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-name" className={labelCls}>
                      Full name <span className="text-[var(--color-brand-orange)]">*</span>
                    </label>
                    <input id="car-name" name="name" type="text" required autoComplete="name" placeholder="e.g. Ada Obi…" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="car-email" className={labelCls}>
                      Email <span className="text-[var(--color-brand-orange)]">*</span>
                    </label>
                    <input id="car-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com…" className={inputCls} />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="car-phone" className={labelCls}>
                      Phone <span className="text-[var(--color-brand-orange)]">*</span>
                    </label>
                    <input id="car-phone" name="phone" type="tel" required autoComplete="tel" placeholder="e.g. 0801 234 5678…" className={inputCls} />
                  </div>
                  <div>
                    <label htmlFor="car-role" className={labelCls}>
                      Role interested in <span className="text-[var(--color-brand-orange)]">*</span>
                    </label>
                    <select id="car-role" name="role" required defaultValue="" className={inputCls} style={{ colorScheme: "inherit" }}>
                      <option value="" disabled>Select a role…</option>
                      {openRoles.map((r) => (
                        <option key={r.title}>{r.title}</option>
                      ))}
                      <option>Other / Not listed</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="car-portfolio" className={labelCls}>
                    LinkedIn / Portfolio / CV link
                  </label>
                  <input
                    id="car-portfolio"
                    name="portfolio"
                    type="url"
                    placeholder="https://linkedin.com/in/yourprofile…"
                    className={inputCls}
                  />
                </div>
                <div>
                  <label htmlFor="car-message" className={labelCls}>
                    Tell us about yourself <span className="text-[var(--color-brand-orange)]">*</span>
                  </label>
                  <textarea
                    id="car-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="What do you bring to NextGen? What excites you about this role?…"
                    className={inputCls}
                  />
                </div>
              </LeadForm>
            </div>
          </div>
        </Container>
      </section>

      <CtaBanner
        title={<>Ready to <span className="accent-word">join us?</span></>}
        lede="Send your application above, or ask us a question on WhatsApp first."
        primaryHref="#application-form"
        primaryLabel="Apply now"
        primaryExternal={false}
        whatsappText="Hi NextGen, I have a question about working with you."
      />
    </>
  );
}
