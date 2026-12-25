"use client";

import { useEffect, useState } from "react";

/** The real time in Nigeria (WAT), with a greeting. Before JS runs: the plain fact. */
export function LiveNow() {
  const [now, setNow] = useState<{ hello: string; time: string } | null>(null);

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const zone = { timeZone: "Africa/Lagos" } as const;
      const hour = Number(new Intl.DateTimeFormat("en-GB", { ...zone, hour: "2-digit", hourCycle: "h23" }).format(d));
      setNow({
        hello: hour < 5 ? "Still up, Nigeria?" : hour < 12 ? "Good morning, Nigeria" : hour < 17 ? "Good afternoon, Nigeria" : "Good evening, Nigeria",
        time: new Intl.DateTimeFormat("en-US", { ...zone, hour: "numeric", minute: "2-digit" }).format(d).toLowerCase(),
      });
    };
    tick();
    const t = window.setInterval(tick, 20000);
    return () => window.clearInterval(t);
  }, []);

  return (
    <p className="ph-live">
      <span className="live-dot" aria-hidden="true" />
      <span>
        <strong>{now ? now.hello : "On duty day and night"}</strong>
        {now ? `${now.time}. Our engineers are on duty.` : "Our engineers never close."}
      </span>
    </p>
  );
}
