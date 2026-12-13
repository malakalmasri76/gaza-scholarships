import { FUNDING_LABELS, LEVEL_LABELS } from "@/lib/scholarships";
import type { FundingType, Level } from "@/types/scholarship";

export interface FormValues {
  titleAr: string;
  slug: string;
  provider: string;
  country: string;
  description: string;
  eligibility: string;
  documents: string;
  steps: string;
  levels: string[];
  fundingType: string;
  deadline: string;
  opensAt: string;
  openToPalestinians: boolean;
  officialUrl: string;
  lastVerifiedAt: string;
  published: boolean;
}

export interface FormState {
  errors: Record<string, string>;
  values?: FormValues;
}

export interface ScholarshipInput {
  titleAr: string;
  slug: string;
  provider: string;
  country: string;
  description: string;
  eligibility: string[];
  documents: string[];
  steps: string[];
  levels: Level[];
  fundingType: FundingType;
  deadline: Date | null;
  opensAt: Date | null;
  openToPalestinians: boolean;
  officialUrl: string;
  lastVerifiedAt: Date;
  published: boolean;
}

export const emptyValues = (today: string): FormValues => ({
  titleAr: "",
  slug: "",
  provider: "",
  country: "",
  description: "",
  eligibility: "",
  documents: "",
  steps: "",
  levels: [],
  fundingType: "FULL",
  deadline: "",
  opensAt: "",
  openToPalestinians: false,
  officialUrl: "",
  lastVerifiedAt: today,
  published: false,
});

const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export function toFormValues(r: {
  titleAr: string;
  slug: string;
  provider: string;
  country: string;
  description: string;
  eligibility: string[];
  documents: string[];
  steps: string[];
  levels: string[];
  fundingType: string;
  deadline: Date | null;
  opensAt: Date | null;
  openToPalestinians: boolean;
  officialUrl: string;
  lastVerifiedAt: Date;
  published: boolean;
}): FormValues {
  return {
    titleAr: r.titleAr,
    slug: r.slug,
    provider: r.provider,
    country: r.country,
    description: r.description,
    eligibility: r.eligibility.join("\n"),
    documents: r.documents.join("\n"),
    steps: r.steps.join("\n"),
    levels: r.levels,
    fundingType: r.fundingType,
    deadline: r.deadline ? isoDate(r.deadline) : "",
     opensAt: r.opensAt ? isoDate(r.opensAt) : "",
    openToPalestinians: r.openToPalestinians,
    officialUrl: r.officialUrl,
    lastVerifiedAt: isoDate(r.lastVerifiedAt),
    published: r.published,
  };
}

// "2027-01-15" → Date بتوقيت UTC، أو null إذا التاريخ غير صالح (مثل 2027-02-31)
function parseDate(value: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const d = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(d.getTime()) || isoDate(d) !== value ? null : d;
}

export function parseScholarshipForm(fd: FormData): {
  errors: Record<string, string>;
  values: FormValues;
  data?: ScholarshipInput;
} {
  const str = (k: string) => String(fd.get(k) ?? "").trim();
  const raw = (k: string) => String(fd.get(k) ?? "");
  const lines = (k: string) =>
    raw(k)
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

  const values: FormValues = {
    titleAr: str("titleAr"),
    slug: str("slug").toLowerCase(),
    provider: str("provider"),
    country: str("country"),
    description: str("description"),
    eligibility: raw("eligibility"),
    documents: raw("documents"),
    steps: raw("steps"),
    levels: fd.getAll("levels").map(String),
    fundingType: str("fundingType"),
    deadline: str("deadline"),
    opensAt: str("opensAt"),
    openToPalestinians: fd.get("openToPalestinians") === "on",
    officialUrl: str("officialUrl"),
    lastVerifiedAt: str("lastVerifiedAt"),
    published: fd.get("published") === "on",
  };

  const errors: Record<string, string> = {};
  const required = "هذا الحقل مطلوب.";

  if (!values.titleAr) errors.titleAr = required;
  else if (values.titleAr.length > 150) errors.titleAr = "العنوان طويل (الحد 150 حرف).";

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(values.slug) || values.slug.length > 80) {
    errors.slug = "حروف إنجليزية صغيرة وأرقام وشرطات فقط، مثل: chevening-uk";
  }
  if (!values.provider) errors.provider = required;
  if (!values.country) errors.country = required;
  if (!values.description) errors.description = required;

  const eligibility = lines("eligibility");
  const documents = lines("documents");
  const steps = lines("steps");
  if (!eligibility.length) errors.eligibility = "أضيفي شرطاً واحداً على الأقل.";
  if (!documents.length) errors.documents = "أضيفي ورقة مطلوبة واحدة على الأقل.";
  if (!steps.length) errors.steps = "أضيفي خطوة واحدة على الأقل.";

  const levels = values.levels.filter((l): l is Level => Object.hasOwn(LEVEL_LABELS, l));
  if (!levels.length) errors.levels = "اختاري مستوى دراسي واحداً على الأقل.";

  if (!Object.hasOwn(FUNDING_LABELS, values.fundingType)) errors.fundingType = "اختاري نوع التمويل.";

  let deadline: Date | null = null;
  if (values.deadline) {
    deadline = parseDate(values.deadline);
    if (!deadline) errors.deadline = "تاريخ غير صالح.";
  }
  let opensAt: Date | null = null;
  if (values.opensAt) {
    opensAt = parseDate(values.opensAt);
    if (!opensAt) errors.opensAt = "تاريخ غير صالح.";
    else if (deadline && opensAt > deadline) errors.opensAt = "تاريخ الفتح لازم يكون قبل الموعد النهائي.";
  }

  const lastVerifiedAt = parseDate(values.lastVerifiedAt);
  if (!lastVerifiedAt) errors.lastVerifiedAt = "تاريخ غير صالح.";

  try {
    const url = new URL(values.officialUrl);
    if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error();
  } catch {
    errors.officialUrl = "رابط غير صالح، لازم يبدأ بـ https://";
  }

  if (Object.keys(errors).length || !lastVerifiedAt) return { errors, values };

  return {
    errors,
    values,
    data: {
      titleAr: values.titleAr,
      slug: values.slug,
      provider: values.provider,
      country: values.country,
      description: values.description,
      eligibility,
      documents,
      steps,
      levels,
      fundingType: values.fundingType as FundingType,
      deadline,
      opensAt,
      openToPalestinians: values.openToPalestinians,
      officialUrl: values.officialUrl,
      lastVerifiedAt,
      published: values.published,
    },
  };
}