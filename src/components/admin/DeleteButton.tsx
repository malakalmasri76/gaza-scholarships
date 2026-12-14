"use client";

import { useId, useRef } from "react";
import { useFormStatus } from "react-dom";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

function ConfirmButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-xl bg-[#a33532] px-4 text-small font-semibold text-white hover:bg-[#8a2b29] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "جاري الحذف..." : "حذف نهائياً"}
    </button>
  );
}

export function DeleteButton({ action, title }: { action: () => Promise<void>; title: string }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-[#e8c4c0] bg-white px-4 text-small font-semibold text-[#a33532] hover:bg-[#feeee9]"
      >
        حذف
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descId}
        onClick={(e) => {
          // الضغط على الخلفية المعتمة يسكّر النافذة
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-auto w-[min(92vw,26rem)] rounded-2xl border border-line bg-white p-0 text-ink shadow-2xl backdrop:bg-forest/60"
      >
        <div className="p-6">
          <div className="mb-4 grid size-12 place-items-center rounded-xl bg-[#feeee9] text-[#a33532]">
            <Icon name="trash" size={24} />
          </div>
          <h2 id={titleId} className="text-xl font-bold">
            حذف المنحة؟
          </h2>
          <p id={descId} className="mt-2 text-muted">
            سيتم حذف «{title}» نهائياً، ومعها محفوظات الطلاب وإشعاراتهم المرتبطة بها. لا يمكن التراجع عن هذا الإجراء.
          </p>
          <p className="mt-2 text-small text-muted">إذا كنت تريد إخفاءها فقط، استخدم زر «إخفاء» بدلاً من الحذف.</p>

          <form action={action} className="mt-6 flex gap-2">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className={`${buttonClass("secondary")} flex-1`}
            >
              إلغاء
            </button>
            <ConfirmButton />
          </form>
        </div>
      </dialog>
    </>
  );
}