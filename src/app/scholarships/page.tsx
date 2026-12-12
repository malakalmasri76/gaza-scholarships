import { Suspense } from "react";
import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ScholarshipExplorer } from "@/components/scholarships/ScholarshipExplorer";
import { getPublishedScholarships } from "@/lib/queries";
import { getToday } from "@/lib/today";

export const metadata: Metadata = { title: "المنح الدراسية" };

export default async function ScholarshipsPage() {
  const [today, scholarships] = await Promise.all([getToday(), getPublishedScholarships()]);

  return (
    <>
      <PageHeader
        eyebrow="استكشف الفرص"
        title="المنح الدراسية"
        description="ابحث في فرص المنح وصفِّ النتائج حسب ما يناسبك."
      />
      <Suspense fallback={<p className="text-muted">جاري تحميل المنح...</p>}>
        <ScholarshipExplorer scholarships={scholarships} today={today} />
      </Suspense>
    </>
  );
}