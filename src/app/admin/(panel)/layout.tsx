import { Suspense } from "react";
import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/auth";

async function AuthGate({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <p className="font-bold">لوحة التحكم</p>
        <div className="flex items-center gap-2">
          <Link href="/" className="inline-flex min-h-11 items-center text-small font-semibold text-pine hover:underline">
            عرض الموقع
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="inline-flex min-h-11 cursor-pointer items-center rounded-xl border border-line bg-white px-4 text-small font-semibold text-muted hover:bg-mist"
            >
              تسجيل الخروج
            </button>
          </form>
        </div>
      </div>
      {children}
    </>
  );
}

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<p className="text-muted">جاري التحميل...</p>}>
      <AuthGate>{children}</AuthGate>
    </Suspense>
  );
}