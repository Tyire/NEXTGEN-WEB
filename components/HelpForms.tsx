import { LeadForm } from "@/components/LeadForm";
import { Field, inputCls, labelCls } from "@/components/ContactForm";

/* Forms for the coverage, support, estates and partner pages. Same fields and
   the same WhatsApp / email hand-off as the contact form. */

function Select({ label, name, options }: { label: string; name: string; options: string[] }) {
  return (
    <div>
      <label htmlFor={`cf-${name}`} className={labelCls}>{label}</label>
      <select id={`cf-${name}`} name={name} className={inputCls} style={{ colorScheme: "inherit" }}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}

function Notes({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label htmlFor="cf-details" className={labelCls}>{label}</label>
      <textarea id="cf-details" name="details" rows={4} placeholder={placeholder} className={inputCls} />
    </div>
  );
}

const Person = () => (
  <div className="grid gap-5 sm:grid-cols-2">
    <Field label="Full name" name="name" required autoComplete="name" placeholder="e.g. Ada Obi…" />
    <Field label="Phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" required placeholder="e.g. 0801 234 5678…" />
  </div>
);

export function AreaRequestForm() {
  return (
    <LeadForm intro="Hi NextGen, please check fibre for my area." subject="Coverage request">
      <Person />
      <Field label="Estate or street" name="address" required autoComplete="street-address" placeholder="e.g. house number, street or estate…" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="City and state" name="city" required placeholder="e.g. Ibadan, Oyo…" />
        <Select label="Who wants fibre?" name="homes" options={["Just my home", "2 to 10 homes", "More than 10 homes", "An office or shop"]} />
      </div>
    </LeadForm>
  );
}

export function FaultForm() {
  return (
    <LeadForm
      intro="Hi NextGen support, I want to report a fault."
      subject="Fault report"
      note="Please do not send passwords or card details."
    >
      <Person />
      <Field label="Estate or address" name="address" required autoComplete="street-address" placeholder="Where is the line?…" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Select label="What is wrong?" name="problem" options={["No internet at all", "Slow internet", "It drops and comes back", "Wi-Fi problem", "Voice line problem", "Broken cable or box", "Something else"]} />
        <Select label="Is there a red light on the box?" name="red_light" options={["No red light", "Yes, a red light", "The box has no lights", "I am not sure"]} />
      </div>
      <Notes label="When did it start?" placeholder="Tell us when it started and what you already tried…" />
    </LeadForm>
  );
}

export function EstateForm() {
  return (
    <LeadForm intro="Hi NextGen, I want to plan fibre for an estate or building." subject="Estate fibre enquiry">
      <Person />
      <Field label="Estate or project name" name="estate" required placeholder="e.g. the name and the city…" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Select label="I am a" name="role" options={["Developer", "Estate or facility manager", "Residents’ association", "Building owner"]} />
        <Select label="Stage" name="stage" options={["Planning", "Under construction", "Finished, people live there"]} />
      </div>
      <Field label="Number of homes or units" name="units" inputMode="numeric" placeholder="e.g. 120…" />
      <Notes label="Anything else?" placeholder="Dates, ducts, layout plan, other needs…" />
    </LeadForm>
  );
}

export function PartnerForm() {
  return (
    <LeadForm intro="Hi NextGen, I want to talk about a partnership." subject="Partnership enquiry">
      <Person />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company" name="company" autoComplete="organization" placeholder="If you have one…" />
        <Select label="I am a" name="partner_type" options={["Sales agent or reseller", "IT company or installer", "ISP or carrier", "Something else"]} />
      </div>
      <Field label="Where do you work?" name="area" required placeholder="e.g. the cities or areas…" />
      <Notes label="Tell us more" placeholder="Your customers, and what you have in mind…" />
    </LeadForm>
  );
}
