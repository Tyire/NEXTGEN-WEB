"use client";

// Quick-action dock, the house pattern from HGA (action-dock.tsx), Modish and
// Mo'Afrique. After Aceternity's "Floating Dock" (21st.dev): on wide screens the
// icons grow as the pointer nears them, macOS style; phones get a compact
// five-icon bar. It rises only after the hero has scrolled away, steps aside at
// the footer and while the phone menu is open, and shows labels on hover and
// keyboard focus. Replaces the old WhatsApp + "Check coverage" phone bar.
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { site, waLink } from "@/lib/site";

type Item = { title: string; href: string; icon: React.ReactNode; newTab?: boolean; tone?: "wa" | "accent" };

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

const I = {
  coverage: (
    <svg viewBox="0 0 24 24" {...stroke} className="size-full">
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  ),
  plans: (
    <svg viewBox="0 0 24 24" {...stroke} className="size-full">
      <path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.6 16a5 5 0 0 1 6.8 0" />
      <circle cx="12" cy="19" r="1.1" fill="currentColor" />
    </svg>
  ),
  business: (
    <svg viewBox="0 0 24 24" {...stroke} className="size-full">
      <rect x="3.5" y="7" width="17" height="13" rx="2" />
      <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17" />
    </svg>
  ),
  cloud: (
    <svg viewBox="0 0 24 24" {...stroke} className="size-full">
      <path d="M7 18.5h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 9.5a4.5 4.5 0 0 0 0 9Z" />
    </svg>
  ),
  call: (
    <svg viewBox="0 0 24 24" {...stroke} className="size-full">
      <path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11 11 0 0 0 5.2 5.2l1.4-2.1 4.2 1.6V17a2.5 2.5 0 0 1-2.7 2.5A15.5 15.5 0 0 1 2.5 6.2 2.5 2.5 0 0 1 5 3.5Z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-full">
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 0 1 8.413 3.488 11.824 11.824 0 0 1 3.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.512 5.26l-.999 3.648 3.65-.957zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  ),
  login: (
    <svg viewBox="0 0 24 24" {...stroke} className="size-full">
      <circle cx="12" cy="8.5" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </svg>
  ),
};

const ITEMS: Item[] = [
  { title: "Check coverage", href: site.selfcare.onboard, icon: I.coverage, newTab: true, tone: "accent" },
  { title: "Home plans", href: "/plans", icon: I.plans },
  { title: "For business", href: "/enterprise", icon: I.business },
  { title: "NextGen Cloud", href: "/cloud", icon: I.cloud },
  { title: "Call us", href: `tel:${site.phoneHref}`, icon: I.call },
  { title: "WhatsApp", href: waLink("Hi NextGen, I'd like to get connected."), icon: I.whatsapp, newTab: true, tone: "wa" },
  { title: "Customer login", href: site.selfcare.login, icon: I.login, newTab: true },
];

// The phone bar: five actions that fit a 360px screen with room to tap.
const MOBILE_ITEMS: Item[] = [ITEMS[0], ITEMS[1], ITEMS[4], ITEMS[5], ITEMS[6]];

const toneClass = (t?: Item["tone"]) =>
  t === "accent" ? "text-[var(--accent)]" : t === "wa" ? "text-[#25d366]" : "text-[var(--color-fg)]";

function linkProps(item: Item) {
  return item.newTab ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

function DockIcon({ mouseX, item, reduce }: { mouseX: MotionValue<number>; item: Item; reduce: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [show, setShow] = useState(false);
  const distance = useTransform(mouseX, (x) => {
    const b = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return x - b.x - b.width / 2;
  });
  const spring = { mass: 0.1, stiffness: 150, damping: 12 };
  const size = useSpring(useTransform(distance, [-150, 0, 150], [44, reduce ? 44 : 68, 44]), spring);
  const iconSize = useSpring(useTransform(distance, [-150, 0, 150], [20, reduce ? 20 : 30, 20]), spring);

  return (
    <a
      href={item.href}
      {...linkProps(item)}
      aria-label={item.title}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
      className="rounded-full outline-offset-4"
    >
      <motion.span
        ref={ref}
        style={{ width: size, height: size }}
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
        className={`relative flex items-center justify-center rounded-full bg-[var(--color-surface-2)] ${toneClass(item.tone)}`}
      >
        <AnimatePresence>
          {show ? (
            <motion.span
              initial={{ opacity: 0, y: 8, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: 2, x: "-50%" }}
              className="site-pill absolute -top-10 left-1/2 whitespace-pre rounded-lg px-2.5 py-1 text-xs font-semibold text-[var(--color-fg)]"
            >
              {item.title}
            </motion.span>
          ) : null}
        </AnimatePresence>
        <motion.span style={{ width: iconSize, height: iconSize }} className="flex items-center justify-center" aria-hidden>
          {item.icon}
        </motion.span>
      </motion.span>
    </a>
  );
}

export function ActionDock() {
  const reduce = !!useReducedMotion();
  const mouseX = useMotionValue(Infinity);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const footer = document.querySelector("footer");
      const nearFooter = footer ? footer.getBoundingClientRect().top < window.innerHeight - 40 : false;
      // Stay out of the way while the network scroll story plays.
      const story = document.querySelector("[data-hero-story]");
      const r = story?.getBoundingClientRect();
      const inStory = r ? r.top < window.innerHeight * 0.4 && r.bottom > window.innerHeight * 0.6 : false;
      setVisible(window.scrollY > window.innerHeight * 0.75 && !nearFooter && !inStory);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* Phones and small tablets: five actions, thumb reach. */}
      <AnimatePresence>
        {visible ? (
          <motion.nav
            aria-label="Quick actions"
            initial={reduce ? { opacity: 0 } : { y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: 90, opacity: 0 }}
            transition={{ type: "spring", stiffness: 170, damping: 22 }}
            className="action-bar fixed inset-x-0 bottom-0 z-40 flex justify-center px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden"
          >
            <ul className="site-pill flex items-center gap-1.5 rounded-[1.6rem] p-1.5 shadow-[0_16px_40px_-18px_rgb(0_0_0/0.55)]">
              {MOBILE_ITEMS.map((item) => (
                <li key={item.title}>
                  <a
                    href={item.href}
                    {...linkProps(item)}
                    aria-label={item.title}
                    title={item.title}
                    className={`grid size-12 place-items-center rounded-full transition-[background-color,transform] duration-150 active:scale-90 active:bg-[var(--color-surface-2)] ${toneClass(item.tone)}`}
                  >
                    <span className="block size-5" aria-hidden>
                      {item.icon}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>

      {/* Wide screens: the magnifying dock. */}
      <AnimatePresence>
        {visible ? (
          <motion.nav
            aria-label="Quick actions"
            initial={reduce ? { opacity: 0 } : { y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: 80, opacity: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            className="action-bar pointer-events-none fixed inset-x-0 bottom-5 z-40 hidden justify-center md:flex"
          >
            <motion.div
              onMouseMove={(e) => mouseX.set(e.clientX)}
              onMouseLeave={() => mouseX.set(Infinity)}
              className="site-pill pointer-events-auto flex h-[4.1rem] items-end gap-3 rounded-[1.6rem] px-3 pb-2.5 shadow-[0_16px_40px_-18px_rgb(0_0_0/0.5)]"
            >
              {ITEMS.map((item) => (
                <DockIcon key={item.title} mouseX={mouseX} item={item} reduce={reduce} />
              ))}
            </motion.div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}
