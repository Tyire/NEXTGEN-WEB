import { site } from "@/lib/site";
import { LeadForm } from "@/components/LeadForm";

// The fields are server-rendered; <LeadForm> turns the answers into a WhatsApp
// message or an email. Shared with other mailto-based forms (e.g. CloudWaitlistForm) so every form
// on the site looks and behaves the same way.
export const inputCls =
  "w-full rounded-2xl border-2 border-[var(--color-hairline)] bg-[var(--color-ink)] px-4 py-3.5 text-sm text-[var(--color-fg)] placeholder:text-[var(--color-fg-faint)] focus-visible:border-[var(--color-brand-orange)]";
export const labelCls = "eyebrow mb-2 block";

export function ContactForm() {
  return (
    <LeadForm
      intro="Hi NextGen, I have an enquiry."
      subject="Website enquiry"
      note={<>Prefer to talk? Call <a href={`tel:${site.phoneHref}`} className="font-semibold text-[var(--color-fg)] underline underline-offset-4">{site.phoneDisplay}</a>.</>}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" name="name" required autoComplete="name" placeholder="e.g. Ada Obi…" />
        <Field label="Phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="e.g. 0801 234 5678…" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          spellCheck={false}
          required
          placeholder="e.g. you@company.com…"
        />
        <div>
          <label htmlFor="cf-interest" className={labelCls}>
            I&rsquo;m interested in
          </label>
          <select id="cf-interest" name="interest" defaultValue="Fibre Internet" className={inputCls} style={{ colorScheme: "inherit" }}>
            <option>Fibre Internet</option>
            <option>Voice / VoIP</option>
            <option>Metro Ethernet / Enterprise</option>
            <option>Something else</option>
          </select>
        </div>
      </div>
      <Field label="Estate / address" name="address" autoComplete="street-address" placeholder="e.g. estate, street and city…" />
      <div>
        <label htmlFor="cf-message" className={labelCls}>
          Message
        </label>
        <textarea id="cf-message" name="message" rows={4} placeholder="Tell us what you need…" className={inputCls} />
      </div>
    </LeadForm>
  );
}

export function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  autoComplete,
  inputMode,
  spellCheck,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "url" | "numeric";
  spellCheck?: boolean;
}) {
  const id = `cf-${name}`;
  return (
    <div>
      <label htmlFor={id} className={labelCls}>
        {label}
        {required && <span className="text-[var(--color-brand-orange)]"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        name={name}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        spellCheck={spellCheck}
        className={inputCls}
      />
    </div>
  );
}
