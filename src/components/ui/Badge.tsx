const styles = {
  open: "bg-[#e8f3e4] text-[#24533d]",
  soon: "bg-[#fff1d6] text-[#784708]",
  expired: "bg-[#eeefec] text-[#515b54]",
  palestine: "bg-[#f0ecfb] text-[#574382]",
  upcoming: "bg-[#e8ecfa] text-[#284984]",
} as const;

export type BadgeVariant = keyof typeof styles;

export function Badge({ variant, children }: { variant: BadgeVariant; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-2 py-1 text-xs font-semibold ${styles[variant]}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}