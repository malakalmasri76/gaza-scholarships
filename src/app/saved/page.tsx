import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { SavedList } from "@/components/scholarships/SavedList";
import { getPublishedScholarships } from "@/lib/queries";
import { getToday } from "@/lib/today";

export const metadata: Metadata = { title: "المحفوظات" };

export default async function SavedPage() {
  const [today, scholarships] = await Promise.all([getToday(), getPublishedScholarships()]);

  return (
    <>
      <PageHeader
        eyebrow="قائمتك الشخصية"
        title="المحفوظات"
        description="المنح التي حفظتها لتعود إليها لاحقاً."
      />
      <SavedList scholarships={scholarships} today={today} />
    </>
  );
}