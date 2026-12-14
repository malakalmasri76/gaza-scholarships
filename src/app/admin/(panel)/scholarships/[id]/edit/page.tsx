import { notFound } from "next/navigation";
import { saveScholarship } from "@/app/admin/actions";
import { BackLink } from "@/components/admin/BackLink";
import { ScholarshipForm } from "@/components/admin/ScholarshipForm";
import { prisma } from "@/lib/prisma";
import { toFormValues } from "@/lib/scholarship-form";

export const instant = false;

export default async function EditScholarshipPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const scholarship = await prisma.scholarship.findUnique({ where: { id } });
  if (!scholarship) notFound();

  return (
    <>
      <BackLink href="/admin">العودة إلى قائمة المنح</BackLink>
      <h1 className="mb-6 text-heading font-bold">تعديل: {scholarship.titleAr}</h1>
      <ScholarshipForm
        action={saveScholarship.bind(null, scholarship.id)}
        initial={toFormValues(scholarship)}
        submitLabel="حفظ التعديلات"
      />
    </>
  );
}