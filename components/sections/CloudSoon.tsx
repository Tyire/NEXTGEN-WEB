import { Container } from "@/components/ui";

/** Status strip on every Cloud page until CLOUD_LIVE is true (data/cloud-plans.ts). */
export function CloudSoon() {
  return (
    <div className="border-b border-[var(--color-hairline)] bg-[var(--color-surface-2)]">
      <Container className="flex items-start gap-3 py-4 text-sm md:items-center">
        <span className="live-dot mt-1.5 shrink-0 md:mt-0" aria-hidden="true" />
        <p>
          <strong>Coming soon.</strong> We are still building NextGen Cloud, so you cannot buy it yet. The prices are our launch plan. Join the list and we will tell you when it opens.
        </p>
      </Container>
    </div>
  );
}
