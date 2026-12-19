"use client";

import { useActionState } from "react";
import { saveScholarship } from "@/app/admin/actions";
import { extractScholarship, type ExtractState } from "@/app/admin/import-actions";
import { ScholarshipForm } from "@/components/admin/ScholarshipForm";
import { buttonClass } from "@/components/ui/Button";

const inputClass = "min-h-12 w-full rounded-xl border border-line bg-white px-4 font-medium";

export function ImportScholarship() {
  const [state, action, pending] = useActionState<ExtractState, FormData>(extractScholarship, {});

  return (
    <div className="grid gap-6">
      <form action={action} className="grid gap-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
        <label className="flex flex-col gap-2 text-small font-semibold">
          رابط الصفحة الرسمية للمنحة
          <input
            type="url"
            name="url"
            dir="ltr"
            placeholder="https://..."
            defaultValue={state.inputs?.url}
            className={inputClass}
          />
        </label>

        <label className="flex flex-col gap-2 text-small font-semibold">
          أو الصقي نص الصفحة
          <textarea
            name="text"
            rows={7}
            defaultValue={state.inputs?.text}
            className="w-full rounded-xl border border-line bg-white p-4 font-medium leading-relaxed"
          />
          <span className="font-normal text-muted">
            للصفحات التي تحتاج JavaScript أو ملفات PDF: افتحيها وانسخي النص هنا. إذا ألصقتِ النص والرابط معاً، يُستخدم
            النص ويُحفظ الرابط كمصدر رسمي للمنحة.
          </span>
        </label>

        {state.error && (
          <p role="alert" className="text-small font-semibold text-[#a33532]">
            {state.error}
          </p>
        )}

        <div>
          <button type="submit" disabled={pending} className={buttonClass("primary")}>
            {pending ? "جاري قراءة الصفحة..." : "استخراج البيانات"}
          </button>
        </div>
      </form>

      {state.values && (
        <>
          <div className="rounded-2xl bg-[#fff1d6] p-4 text-[#784708] sm:p-6">
            <h2 className="mb-2 text-lg font-bold">البيانات مستخرجة آلياً: راجعيها قبل الحفظ</h2>
            <p className="text-small">
              قد يخطئ الاستخراج بتاريخ أو شرط. طابقي الحقول مع الصفحة الرسمية، وسيُحفظ كل شي كمسودة.
            </p>
            {state.notes && state.notes.length > 0 && (
              <ul className="mt-3 list-disc space-y-1 ps-5 text-small font-semibold">
                {state.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            )}
          </div>

          <ScholarshipForm
            key={state.nonce}
            action={saveScholarship.bind(null, null)}
            initial={state.values}
            submitLabel="حفظ كمسودة"
          />
        </>
      )}
    </div>
  );
}