"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ScholarshipCard } from "@/components/scholarships/ScholarshipCard";
import { Button } from "@/components/ui/Button";
import { SearchField } from "@/components/ui/SearchField";
import { Select } from "@/components/ui/Select";
import { filterScholarships, parseFilters } from "@/lib/filters";
import {
  FUNDING_LABELS,
  LEVEL_LABELS,
  STATUS_LABEL,
  getStatus,
} from "@/lib/scholarships";
import type { Scholarship } from "@/types/scholarship";

const toOptions = (labels: Record<string, string>) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }));

const levelOptions = toOptions(LEVEL_LABELS);
const statusOptions = toOptions(STATUS_LABEL);

function Pill({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <button
      type="button"
      onClick={onRemove}
      className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full bg-mist px-4 text-small font-semibold text-pine hover:bg-[#e2ecde]"
    >
      {label}
      <span aria-hidden="true">×</span>
      <span className="sr-only">إزالة التصفية</span>
    </button>
  );
}

export function ScholarshipExplorer({
  scholarships,
  today,
}: {
  scholarships: Scholarship[];
  today: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const filters = parseFilters(params);

  // نص البحث محلي لحد ما تضغطي "بحث"، ويتزامن مع الرابط إذا تغيّر من برّا
  const [text, setText] = useState(filters.q);
  const [prevQ, setPrevQ] = useState(filters.q);
  if (prevQ !== filters.q) {
    setPrevQ(filters.q);
    setText(filters.q);
  }

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params.toString());
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  const reset = () => {
    setText("");
    router.replace(pathname, { scroll: false });
  };

  const countryOptions = [...new Set(scholarships.map((s) => s.country))]
    .sort((a, b) => a.localeCompare(b, "ar"))
    .map((c) => ({ value: c, label: c }));

  // المنتهية بالآخر
  const results = filterScholarships(scholarships, filters, today).sort(
    (a, b) =>
      Number(getStatus(a.deadline, today) === "expired") -
      Number(getStatus(b.deadline, today) === "expired"),
  );

  const hasFilters = Boolean(
    filters.q ||
    filters.level ||
    filters.country ||
    filters.status ||
    filters.funding ||
    filters.palestine,
  );

  return (
    <>
      <section
        aria-label="تصفية المنح"
        className="mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-line bg-white p-4 sm:p-6"
      >
        <form
          className="flex min-w-0 flex-col gap-2 sm:flex-row"
          onSubmit={(e) => {
            e.preventDefault();
            update({ q: text.trim() });
          }}
        >
          <div className="flex min-w-0 flex-1 rounded-xl border border-line">
            <SearchField
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          </div>
          <Button type="submit">بحث</Button>
        </form>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Select
            label="الدولة"
            value={filters.country}
            options={countryOptions}
            onChange={(v) => update({ country: v })}
          />
          <Select
            label="المستوى الدراسي"
            value={filters.level}
            options={levelOptions}
            onChange={(v) => update({ level: v })}
          />
          <Select
            label="حالة التقديم"
            value={filters.status}
            options={statusOptions}
            onChange={(v) => update({ status: v })}
          />
        </div>

        {hasFilters && (
          <div className="flex flex-wrap items-center gap-2">
            {filters.funding && (
              <Pill
                label={FUNDING_LABELS[filters.funding]}
                onRemove={() => update({ funding: "" })}
              />
            )}
            {filters.palestine && (
              <Pill
                label="متاحة للفلسطينيين"
                onRemove={() => update({ palestine: "" })}
              />
            )}
            <Button variant="secondary" onClick={reset}>
              مسح الفلاتر
            </Button>
          </div>
        )}
      </section>

      <div className="mb-4 font-bold" aria-live="polite">
        عدد المنح: {results.length}
      </div>

      {results.length ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {results.map((s) => (
            <ScholarshipCard key={s.id} s={s} today={today} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-white p-8 text-center">
          <p className="mb-4 text-muted">لا توجد منح تطابق البحث الحالي.</p>
          <Button variant="secondary" onClick={reset}>
            عرض جميع المنح
          </Button>
        </div>
      )}
    </>
  );
}
