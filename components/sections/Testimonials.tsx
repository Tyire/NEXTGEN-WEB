import { Container, SectionHead } from "@/components/ui";

/* TODO: replace with real, permission-cleared customer quotes before launch.
   Names/areas below are illustrative placeholders. */
const quotes = [
  {
    quote:
      "Two years of Netflix nights and not one buffering wheel. My kids think slow internet is something from history class.",
    name: "Ada O.",
    meta: "home subscriber",
  },
  {
    quote:
      "I run video calls with clients in London every morning. NextGen's upload speed is the reason they think I work from an office.",
    name: "Tunde A.",
    meta: "remote consultant",
  },
  {
    quote:
      "We moved the whole estate onto their fibre. Installation crew came when they said they would — twice in a row. In Lagos!",
    name: "Mrs. Bello",
    meta: "estate manager",
  },
  {
    quote:
      "Ranked games at 12ms to the Lagos server. I switched ISPs three times before this one. I'm done switching.",
    name: "Seyi K.",
    meta: "gamer and streamer",
  },
];

export function Testimonials() {
  return (
    <section className="wash relative overflow-hidden py-14 md:py-24">
      <Container>
        <SectionHead eyebrow="Word on the street" title={<>Our customers are <span className="accent-word">talking.</span></>} />
        <ul className="mt-8 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5">
          {quotes.map((q) => (
            <li key={q.name} className="sr">
              <figure className="flex h-full flex-col rounded-[var(--radius)] border border-[var(--color-hairline)] bg-[var(--color-surface)] p-6 md:p-8">
                <blockquote className="flex-1 text-[1.05rem] leading-relaxed md:text-lg">&ldquo;{q.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 text-sm text-[var(--color-fg-muted)]">
                  <span className="font-semibold text-[var(--color-fg)]">{q.name}</span>, {q.meta}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
