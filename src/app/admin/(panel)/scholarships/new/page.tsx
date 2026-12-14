import { saveScholarship } from "@/app/admin/actions";
import { BackLink } from "@/components/admin/BackLink";
import { ScholarshipForm } from "@/components/admin/ScholarshipForm";
import { emptyValues } from "@/lib/scholarship-form";
import { getToday } from "@/lib/today";

export const instant = false;

export default async function NewScholarshipPage() {
  const today = await getToday();

  return (
    <>
      <BackLink href="/admin">العودة إلى قائمة المنح</BackLink>
      <h1 className="mb-6 text-heading font-bold">منحة جديدة</h1>
      <ScholarshipForm
        action={saveScholarship.bind(null, null)}
        initial={emptyValues(today)}
        submitLabel="إضافة المنحة"
      />
    </>
  );
}