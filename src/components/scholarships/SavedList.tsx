"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { ScholarshipCard } from "@/components/scholarships/ScholarshipCard";
import { buttonClass } from "@/components/ui/Button";
import { useSaved } from "@/lib/saved";
import type { Scholarship } from "@/types/scholarship";

export function SavedList({ scholarships, today }: { scholarships: Scholarship[]; today: string }) {
  const { ids } = useSaved();
  // نستنى المتصفح عشان ما تظهر "لم تحفظ أي منحة" لحظياً وإنتي عندك محفوظات
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  if (!mounted) return <p className="text-muted">جاري التحميل...</p>;

  const saved = scholarships.filter((s) => ids.includes(s.id));

  return (
    <>
      <div className="mb-4 font-bold" aria-live="polite">
        عدد المنح: {saved.length}
      </div>
      {saved.length ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {saved.map((s) => (
            <ScholarshipCard key={s.id} s={s} today={today} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-line bg-white p-8 text-center">
          <p className="mb-4 text-muted">لم تحفظ أي منحة بعد.</p>
          <Link href="/scholarships" className={buttonClass("primary")}>
            تصفّح المنح
          </Link>
        </div>
      )}
    </>
  );
}