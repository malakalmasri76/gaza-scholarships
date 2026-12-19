import Link from "next/link";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Badge } from "@/components/ui/Badge";
import { buttonClass } from "@/components/ui/Button";
import { deleteScholarship, setPublished } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";
import { STATUS_LABEL, formatDeadline, getStatus } from "@/lib/scholarships";
import { getToday } from "@/lib/today";
export const instant = false;

export default async function AdminHome() {
  const [items, today] = await Promise.all([
    prisma.scholarship.findMany({ orderBy: { updatedAt: "desc" } }),
    getToday(),
  ]);

  return (
    <>
      <div className="flex flex-wrap gap-2 mb-6">
        <Link
          href="/admin/scholarships/import"
          className={buttonClass("secondary")}
        >
          استيراد من رابط
        </Link>
        <Link href="/admin/scholarships/new" className={buttonClass("primary")}>
          + منحة جديدة
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="rounded-2xl border border-line bg-white p-8 text-center text-muted">
          ما في منح بعد. أضيفي أول منحة.
        </p>
      ) : (
        <ul className="grid gap-4">
          {items.map((s) => {
            const deadline = s.deadline
              ? s.deadline.toISOString().slice(0, 10)
              : null;
            const status = getStatus(
              deadline,
              today,
              s.opensAt ? s.opensAt.toISOString().slice(0, 10) : null,
            );
            return (
              <li
                key={s.id}
                className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex flex-wrap gap-2">
                    <Badge variant={s.published ? "open" : "expired"}>
                      {s.published ? "منشورة" : "مسودة"}
                    </Badge>
                    <Badge variant={status}>{STATUS_LABEL[status]}</Badge>
                  </div>
                  <h2 className="text-lg font-bold">{s.titleAr}</h2>
                  <p className="text-small text-muted">
                    {s.provider} · {s.country} · {formatDeadline(deadline)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {s.published && (
                    <Link
                      href={`/scholarships/${s.slug}`}
                      className={buttonClass("secondary")}
                    >
                      عرض
                    </Link>
                  )}
                  <Link
                    href={`/admin/scholarships/${s.id}/edit`}
                    className={buttonClass("secondary")}
                  >
                    تعديل
                  </Link>
                  <form action={setPublished.bind(null, s.id, !s.published)}>
                    <button type="submit" className={buttonClass("secondary")}>
                      {s.published ? "إخفاء" : "نشر"}
                    </button>
                  </form>
                  <DeleteButton
                    action={deleteScholarship.bind(null, s.id)}
                    title={s.titleAr}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
