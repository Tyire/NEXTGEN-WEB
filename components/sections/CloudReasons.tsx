import { cloudReasons } from "@/data/cloud-plans";
import { IconGrid } from "@/components/sections/Points";
import type { IconName } from "@/components/Icon";

const icons: IconName[] = ["team", "server", "shield", "mail", "bill", "naira"];

/** The six reasons to choose NextGen Cloud. */
export function CloudReasons() {
  return <IconGrid points={cloudReasons.map((r, i) => ({ icon: icons[i] ?? "bolt", t: r.t, d: r.d }))} />;
}
