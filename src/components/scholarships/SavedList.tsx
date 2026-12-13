"use client";

import Link from "next/link";
import { ScholarshipCard } from "@/components/scholarships/ScholarshipCard";
import { buttonClass } from "@/components/ui/Button";
import { useSaved } from "@/lib/saved";
import type { Scholarship } from "@/types/scholarship";

export function SavedList({ scholarships, today }: { scholarships: Scholarship[]; today: string }) {
  const { ids, ready, signedIn } = useSaved();

  if (!ready) return <p className="text-muted">جاري التحميل...</p>;

  const saved = scholarships.filter((s) => ids.includes(s.id));

  return (
    <>
      {!signedIn && (
        <div className="mb-6 rounded-2xl bg-mist p-4 text-small sm:p-6">
          <p className="font-semibold text-pine">محفوظاتك الحالية تُفقد عند إغلاق المتصفح.</p>
          <p className="mt-1 text-muted">أنشئ حساباً أو سجّل دخولك لتحتفظ بها وتصل لها من أي جهاز.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/register" className={buttonClass("primary")}>
              إنشاء حساب
            </Link>
            <Link href="/login" className={buttonClass("secondary")}>
              تسجيل الدخول
            </Link>
          </div>
        </div>
      )}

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