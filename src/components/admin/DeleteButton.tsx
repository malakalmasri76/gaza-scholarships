"use client";

export function DeleteButton({ action, title }: { action: () => Promise<void>; title: string }) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`حذف "${title}" نهائياً؟ لا يمكن التراجع.`)) e.preventDefault();
      }}
    >
      <button
        type="submit"
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl border border-[#e8c4c0] bg-white px-4 text-small font-semibold text-[#a33532] hover:bg-[#feeee9]"
      >
        حذف
      </button>
    </form>
  );
}