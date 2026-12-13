"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { authClient } from "@/lib/auth-client";
import { NOTIFICATION_TEXT, type NotificationKind } from "@/lib/notifications";

interface Item {
  id: string;
  kind: NotificationKind;
  createdAt: string;
  readAt: string | null;
  scholarship: { slug: string; titleAr: string };
}

const dateFormat = new Intl.DateTimeFormat("ar-u-nu-latn", { day: "numeric", month: "long" });

export function NotificationList() {
  const { data: session, isPending } = authClient.useSession();
  const userId = session?.user.id;
  const [items, setItems] = useState<Item[] | null>(null);

  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    (async () => {
      const res = await fetch("/api/notifications");
      if (!res.ok || cancelled) return;
      const data = (await res.json()) as { items: Item[] };
      setItems(data.items);
      if (data.items.some((i) => !i.readAt)) {
        await fetch("/api/notifications", { method: "POST" });
        window.dispatchEvent(new Event("notifications:read"));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  if (isPending) return <p className="text-muted">جاري التحميل...</p>;

  if (!userId) {
    return (
      <div className="rounded-2xl border border-line bg-white p-8 text-center">
        <p className="mb-4 text-muted">سجّل دخولك لتصلك تذكيرات بمواعيد المنح التي حفظتها.</p>
        <Link href="/login" className={buttonClass("primary")}>
          تسجيل الدخول
        </Link>
      </div>
    );
  }

  if (!items) return <p className="text-muted">جاري التحميل...</p>;

  if (!items.length) {
    return (
      <div className="rounded-2xl border border-line bg-white p-8 text-center">
        <p className="mb-4 text-muted">ما في إشعارات بعد. احفظ منحة وسنذكّرك بمواعيدها.</p>
        <Link href="/scholarships" className={buttonClass("primary")}>
          تصفّح المنح
        </Link>
      </div>
    );
  }

  return (
    <ul className="grid gap-3">
      {items.map((n) => (
        <li
          key={n.id}
          className={`flex items-start gap-3 rounded-2xl border p-4 ${
            n.readAt ? "border-line bg-white" : "border-pine bg-mist"
          }`}
        >
          <span
            aria-hidden="true"
            className={`mt-2 size-2 shrink-0 rounded-full ${n.readAt ? "bg-transparent" : "bg-pine"}`}
          />
          <div className="min-w-0 flex-1">
            <p className="font-semibold">{NOTIFICATION_TEXT[n.kind](n.scholarship.titleAr)}</p>
            <p className="mt-1 text-small text-muted">{dateFormat.format(new Date(n.createdAt))}</p>
          </div>
          <Link href={`/scholarships/${n.scholarship.slug}`} className="text-small font-semibold text-pine hover:underline">
            عرض المنحة
          </Link>
        </li>
      ))}
    </ul>
  );
}