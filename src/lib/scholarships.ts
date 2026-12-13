import type { FundingType, Level, Scholarship } from "@/types/scholarship";

export const LEVEL_LABELS: Record<Level, string> = {
  BACHELOR: "بكالوريوس",
  MASTER: "ماجستير",
  PHD: "دكتوراه",
};

export const FUNDING_LABELS: Record<FundingType, string> = {
  FULL: "تمويل كامل",
  PARTIAL: "تمويل جزئي",
  TUITION_ONLY: "رسوم دراسية فقط",
};

export type DeadlineStatus = "upcoming" | "open" | "soon" | "expired";

export const STATUS_LABEL: Record<DeadlineStatus, string> = {
  upcoming: "تفتح قريباً",
  open: "مفتوحة",
  soon: "تنتهي قريباً",
  expired: "منتهية",
};

// عدد الأيام قبل الموعد النهائي اللي تظهر فيها "تنتهي قريباً"
export const SOON_DAYS = 14;

export function getStatus(
  deadline: Scholarship["deadline"],
  today: string,
  opensAt?: string | null,
): DeadlineStatus {
  const days = deadline ? Math.round((Date.parse(deadline) - Date.parse(today)) / 86_400_000) : null;
  if (days !== null && days < 0) return "expired";
  if (opensAt && opensAt > today) return "upcoming";
  if (days !== null && days <= SOON_DAYS) return "soon";
  return "open";
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("ar-u-nu-latn", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function formatDeadline(deadline: Scholarship["deadline"]): string {
  return deadline ? formatDate(deadline) : "التقديم مفتوح";
}

// لون وأيقونة مربع الجهة، ثابتين لكل جهة (من ألوان التصميم)
export type TileMark = "building" | "cap" | "sparkle" | "globe";

const TILE_COLORS = [
  "bg-[#f7eced] text-[#8b3347]",
  "bg-[#e8f0fb] text-[#245788]",
  "bg-[#feeee9] text-[#a33532]",
  "bg-[#e8ecfa] text-[#284984]",
  "bg-[#faeaf0] text-[#923754]",
  "bg-[#e7f3ea] text-[#246247]",
];
const TILE_MARKS: TileMark[] = ["building", "cap", "sparkle", "globe"];

export function getTile(provider: string): { color: string; mark: TileMark } {
  let h = 0;
  for (const ch of provider) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { color: TILE_COLORS[h % TILE_COLORS.length], mark: TILE_MARKS[(h >>> 3) % TILE_MARKS.length] };
}