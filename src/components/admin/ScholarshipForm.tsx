"use client";

import { useActionState } from "react";
import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";
import type { FormState, FormValues } from "@/lib/scholarship-form";
import { FUNDING_LABELS, LEVEL_LABELS } from "@/lib/scholarships";

const inputClass = "min-h-12 w-full rounded-xl border border-line bg-white px-4 font-medium";
const textareaClass = "w-full rounded-xl border border-line bg-white p-4 font-medium leading-relaxed";

function Field({
  label,
  error,
  hint,
  children,
}: {
  label: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="flex flex-col gap-2 text-small font-semibold">
      <span>{label}</span>
      {children}
      {hint && <span className="font-normal text-muted">{hint}</span>}
      {error && (
        <span role="alert" className="text-[#a33532]">
          {error}
        </span>
      )}
    </label>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
      <h2 className="text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

export function ScholarshipForm({
  action,
  initial,
  submitLabel,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  initial: FormValues;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, { errors: {} });
  const v = state.values ?? initial;
  const e = state.errors;

  return (
    <form action={formAction} className="grid gap-6">
      {Object.keys(e).length > 0 && (
        <p role="alert" className="rounded-xl bg-[#feeee9] p-4 text-small font-semibold text-[#a33532]">
          في حقول تحتاج تصحيح، راجعي الرسائل باللون الأحمر.
        </p>
      )}

      <Card title="المعلومات الأساسية">
        <Field label="عنوان المنحة" error={e.titleAr}>
          <input name="titleAr" defaultValue={v.titleAr} className={inputClass} />
        </Field>
        <Field label="رابط الصفحة (slug)" error={e.slug} hint="إنجليزي صغير مع شرطات، مثل: chevening-uk">
          <input name="slug" defaultValue={v.slug} dir="ltr" className={inputClass} />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="الجهة المانحة" error={e.provider}>
            <input name="provider" defaultValue={v.provider} className={inputClass} />
          </Field>
          <Field label="الدولة" error={e.country}>
            <input name="country" defaultValue={v.country} className={inputClass} />
          </Field>
        </div>
        <Field label="نبذة عن المنحة" error={e.description}>
          <textarea name="description" defaultValue={v.description} rows={4} className={textareaClass} />
        </Field>
      </Card>

      <Card title="التفاصيل">
        <fieldset className="flex flex-col gap-2">
          <legend className="mb-2 text-small font-semibold">المستوى الدراسي</legend>
          <div className="flex flex-wrap gap-4">
            {Object.entries(LEVEL_LABELS).map(([key, label]) => (
              <label key={key} className="flex items-center gap-2">
                <input
                  type="checkbox"
                  name="levels"
                  value={key}
                  defaultChecked={v.levels.includes(key)}
                  className="size-5 accent-[#104438]"
                />
                {label}
              </label>
            ))}
          </div>
          {e.levels && (
            <span role="alert" className="text-small font-semibold text-[#a33532]">
              {e.levels}
            </span>
          )}
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Field label="نوع التمويل" error={e.fundingType}>
            <select name="fundingType" defaultValue={v.fundingType} className={inputClass}>
              {Object.entries(FUNDING_LABELS).map(([key, label]) => (
                <><option value="" disabled>
                  اختر نوع التمويل
                </option>
                <option key={key} value={key}>
                    {label}
                  </option></>
              ))}
            </select>
          </Field>
          <Field label="فتح التقديم" error={e.opensAt} hint="اتركيه فاضي إذا مفتوح أصلاً">
            <input type="date" name="opensAt" defaultValue={v.opensAt} dir="ltr" className={inputClass} />
          </Field>
          <Field label="الموعد النهائي" error={e.deadline} hint="اتركيه فاضي إذا التقديم مفتوح">
            <input type="date" name="deadline" defaultValue={v.deadline} dir="ltr" className={inputClass} />
          </Field>
          <Field label="تاريخ آخر تحقق" error={e.lastVerifiedAt}>
            <input type="date" name="lastVerifiedAt" defaultValue={v.lastVerifiedAt} dir="ltr" className={inputClass} />
          </Field>
        </div>

        <label className="flex items-center gap-3 font-semibold">
          <input
            type="checkbox"
            name="openToPalestinians"
            defaultChecked={v.openToPalestinians}
            className="size-5 accent-[#104438]"
          />
          متاحة للفلسطينيين
        </label>

        <Field label="رابط الموقع الرسمي" error={e.officialUrl}>
          <input type="url" name="officialUrl" defaultValue={v.officialUrl} dir="ltr" className={inputClass} />
        </Field>
      </Card>

      <Card title="الشروط والأوراق والخطوات">
        <Field label="شروط التقديم" error={e.eligibility} hint="كل سطر شرط مستقل">
          <textarea name="eligibility" defaultValue={v.eligibility} rows={4} className={textareaClass} />
        </Field>
        <Field label="الأوراق المطلوبة" error={e.documents} hint="كل سطر ورقة مستقلة">
          <textarea name="documents" defaultValue={v.documents} rows={4} className={textareaClass} />
        </Field>
        <Field label="خطوات التقديم" error={e.steps} hint="كل سطر خطوة، بالترتيب">
          <textarea name="steps" defaultValue={v.steps} rows={4} className={textareaClass} />
        </Field>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
        <label className="flex items-center gap-3 font-semibold">
          <input type="checkbox" name="published" defaultChecked={v.published} className="size-5 accent-[#104438]" />
          نشر المنحة (تظهر للطلاب)
        </label>
        <div className="flex gap-2">
          <Link href="/admin" className={buttonClass("secondary")}>
            إلغاء
          </Link>
          <button type="submit" disabled={pending} className={buttonClass("primary")}>
            {pending ? "جاري الحفظ..." : submitLabel}
          </button>
        </div>
      </div>
    </form>
  );
}