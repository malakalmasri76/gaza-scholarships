import {
  FUNDING_LABELS,
  LEVEL_LABELS,
  getStatus,
  type DeadlineStatus,
} from "@/lib/scholarships";
import type { FundingType, Level, Scholarship } from "@/types/scholarship";

export interface Filters {
  q: string;
  level: Level | "";
  country: string;
  status: DeadlineStatus | "";
  funding: FundingType | "";
  palestine: boolean;
}

const STATUSES: DeadlineStatus[] = ["open", "soon", "expired", "upcoming"];

// تقرأ الفلاتر من الرابط وتتجاهل أي قيمة غير صالحة
export function parseFilters(params: { get(name: string): string | null }): Filters {
  const level = params.get("level") ?? "";
  const funding = params.get("funding") ?? "";
  const status = params.get("status") ?? "";
  return {
    q: params.get("q") ?? "",
    level: Object.hasOwn(LEVEL_LABELS, level) ? (level as Level) : "",
    country: params.get("country") ?? "",
    status: STATUSES.includes(status as DeadlineStatus) ? (status as DeadlineStatus) : "",
    funding: Object.hasOwn(FUNDING_LABELS, funding) ? (funding as FundingType) : "",
    palestine: params.get("palestine") === "1",
  };
}

export function filterScholarships(list: Scholarship[], f: Filters, today: string): Scholarship[] {
  const q = f.q.trim().toLowerCase();

  return list.filter((s) => {
    if (q) {
      const haystack = [
        s.titleAr,
        s.provider,
        s.country,
        s.description,
        FUNDING_LABELS[s.fundingType],
        ...s.levels.map((l) => LEVEL_LABELS[l]),
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    if (f.level && !s.levels.includes(f.level)) return false;
    if (f.country && s.country !== f.country) return false;
    if (f.status && getStatus(s.deadline, today, s.opensAt) !== f.status) return false;
    if (f.funding && s.fundingType !== f.funding) return false;
    if (f.palestine && !s.openToPalestinians) return false;
    return true;
  });
}