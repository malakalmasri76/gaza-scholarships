const icons = {
  cap: "M2 10l10-5 10 5-10 5-10-5Zm4 2v5c3 2 9 2 12 0v-5m4-2v6",
  search: "M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  left: "M19 12H5m7-7-7 7 7 7",
  right: "M5 12h14m-7-7 7 7-7 7",
  bookmark: "M6 4h12v16l-6-4-6 4V4Z",
  pin: "M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Zm-4.5 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z",
  coin: "M3 7h17v12H3zM3 7l13-3v3m4 4h-5v4h5m-3-2h.01",
  calendar: "M4 6h16v14H4zm0 5h16M8 4v4m8-4v4",
  chevron: "m6 9 6 6 6-6",
  globe: "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20Z",
  sparkle: "M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10Z",
  sliders: "M4 7h16M4 17h16M8 4v6m8 4v6",
  external: "M13 4h7v7m0-7-9 9m7 0v7H4V6h7",
  building: "m3 9 9-5 9 5H3Zm2 2v6m5-6v6m4-6v6m5-6v6M3 20h18",
  chat: "M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12Z",
  send: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z",
  close: "M18 6 6 18M6 6l12 12",
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9m-4.27 13a2 2 0 0 1-3.46 0",
  trash: "M3 6h18m-2 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m-6 5v6m4-6v6",
  user: "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4m7 14 5-5-5-5m5 5H9",
} as const;

export type IconName = keyof typeof icons;

export function Icon({
  name,
  size = 20,
  filled = false,
}: {
  name: IconName;
  size?: number;
  filled?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={icons[name]} />
    </svg>
  );
}