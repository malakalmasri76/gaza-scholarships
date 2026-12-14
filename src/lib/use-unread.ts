"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function useUnreadCount(enabled: boolean) {
  const pathname = usePathname();
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    if (!enabled) return;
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
  }, [enabled, pathname]);

  return enabled ? unread : 0;
}