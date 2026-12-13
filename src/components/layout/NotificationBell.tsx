"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

export function NotificationBell() {
  const pathname = usePathname();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const load = () =>
      fetch("/api/notifications")
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { unread: number } | null) => {
          if (!cancelled && data) setUnread(data.unread);
        })
        .catch(() => {});

    void load();
    window.addEventListener("notifications:read", load);
    return () => {
      cancelled = true;
      window.removeEventListener("notifications:read", load);
    };
  }, [pathname]);

  return (
    <Link
      href="/notifications"
      aria-label={unread ? `الإشعارات، ${unread} غير مقروءة` : "الإشعارات"}
      className="relative grid size-11 place-items-center rounded-xl border border-line bg-white text-muted hover:bg-mist"
    >
      <Icon name="bell" size={19} />
      {unread > 0 && (
        <span className="absolute -end-1 -top-1 grid min-w-5 place-items-center rounded-full bg-pine px-1 text-xs font-bold text-white">
          {unread}
        </span>
      )}
    </Link>
  );
}