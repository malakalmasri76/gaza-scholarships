import { BackLink } from "@/components/admin/BackLink";
import { ImportScholarship } from "@/components/admin/ImportScholarship";

export const instant = false;

export default function ImportScholarshipPage() {
  return (
    <>
      <BackLink href="/admin">العودة إلى قائمة المنح</BackLink>
      <h1 className="mb-2 text-heading font-bold">استيراد منحة من صفحة رسمية</h1>
      <p className="mb-6 text-muted">
        ألصقي رابط الصفحة الرسمية للمنحة، فتُعبّأ الحقول تلقائياً وتراجعينها قبل الحفظ كمسودة.
      </p>
      <ImportScholarship />
    </>
  );
}