/** One line-icon family (24px grid, 1.7 stroke). Decorative: always beside text. */
const paths = {
  phone: "M5 4h3.5l1.7 4.4-2.1 1.5a12 12 0 0 0 6 6l1.5-2.1L20 15.500V19a1.500 1.500 0 0 1-1.600 1.500A16 16 0 0 1 3.500 5.600 1.500 1.500 0 0 1 5 4Z",
  chat: "M4 5.500h16v11H9.500L5 20.500v-4H4zM8 9.500h8M8 12.700h5",
  mail: "M3.500 6h17v12.500h-17zM4 6.500l8 6.500 8-6.500",
  user: "M12 11.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7ZM5 20a7 7 0 0 1 14 0",
  wave: "M3 12h2.500M7.500 8v8M11 4.500v15M14.500 8v8M18 10.500v3M21 12h0",
  pin: "M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21ZM12 12a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5Z",
  team: "M9 11a3.200 3.200 0 1 0 0-6.400A3.200 3.200 0 0 0 9 11ZM2.800 19.500a6.200 6.200 0 0 1 12.400 0M16 5a3 3 0 0 1 0 6M17.500 14.200a6 6 0 0 1 3.700 5.300",
  link: "M5.500 8.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM18.500 20.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5ZM5.500 8.500V14a4 4 0 0 0 4 4H16M18.500 15.500V10a4 4 0 0 0-4-4H8",
  gauge: "M4 17.500a8.500 8.500 0 1 1 16 0M12 15l4-5M12 16.500a1.500 1.500 0 1 0 0-3 1.500 1.500 0 0 0 0 3Z",
  route: "M4 6h6l4 12h6M4 18h6l1.300-4M12.700 10 14 6h6",
  home: "M4 11.500 12 4.500l8 7M6 10v9.500h12V10M10 19.500V14h4v5.500",
  shield: "M12 3.500 19 6v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6zM9 12l2.200 2.200L15.200 10",
  naira: "M7 19V5l10 14V5M4 10h16M4 14h16",
  server: "M4 4.500h16v6H4zM4 13.500h16v6H4zM7.500 7.500h0M7.500 16.500h0M11 7.500h5.500M11 16.500h5.500",
  tools: "M14.500 6a4 4 0 0 0-5.300 5L4 16.200 7.800 20l5.200-5.200a4 4 0 0 0 5-5.300L15.500 12 12 8.500z",
  grow: "M12 20.500V11M12 13c0-4 2.500-6.500 7.500-6.500 0 4.500-2.500 6.500-7.500 6.500ZM12 15.500c0-3-2-5-6.500-5 0 3.500 2 5 6.500 5Z",
  bolt: "M13 3 5.500 13.500H12L11 21l7.500-10.500H12z",
  bill: "M6 3.500h12v17l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
