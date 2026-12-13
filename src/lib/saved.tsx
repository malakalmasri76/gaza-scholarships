"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { authClient } from "@/lib/auth-client";

const KEY = "minha:saved";

function readGuest(): string[] {
  try {
    const value: unknown = JSON.parse(sessionStorage.getItem(KEY) ?? "[]");
    return Array.isArray(value) ? value.filter((x): x is string => typeof x === "string") : [];
  } catch {
    return [];
  }
}

function writeGuest(ids: string[]) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(ids));
  } catch {}
}

function clearGuest() {
  try {
    sessionStorage.removeItem(KEY);
  } catch {}
}

const json = { "content-type": "application/json" };

interface SavedValue {
  ids: string[];
  ready: boolean; // انتهى التحميل الأول
  signedIn: boolean;
  toggle: (id: string) => void;
}

const SavedContext = createContext<SavedValue>({
  ids: [],
  ready: false,
  signedIn: false,
  toggle: () => {},
});

export function SavedProvider({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  const userId = session?.user.id ?? null;
  const [ids, setIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (isPending) return;
    let cancelled = false;

    async function load() {
      // زائر: من الجلسة
      if (!userId) {
        setIds(readGuest());
        setReady(true);
        return;
      }

      // مسجّل: من السيرفر، مع دمج اللي حفظه قبل الدخول
      setReady(false);
      try {
        const guest = readGuest();
        const res = guest.length
          ? await fetch("/api/saved/merge", { method: "POST", headers: json, body: JSON.stringify({ ids: guest }) })
          : await fetch("/api/saved");
        if (!res.ok) throw new Error("load failed");
        const data = (await res.json()) as { ids: string[] };
        if (cancelled) return;
        if (guest.length) clearGuest();
        setIds(data.ids);
      } catch {
        if (!cancelled) setIds([]);
      } finally {
        if (!cancelled) setReady(true);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [userId, isPending]);

  const toggle = useCallback(
    (id: string) => {
      const wasSaved = ids.includes(id);
      const next = wasSaved ? ids.filter((x) => x !== id) : [...ids, id];
      setIds(next); // فوراً بدون انتظار السيرفر

      if (!userId) {
        writeGuest(next);
        return;
      }

      fetch("/api/saved", { method: "POST", headers: json, body: JSON.stringify({ id, saved: !wasSaved }) })
        .then((res) => {
          if (!res.ok) throw new Error("save failed");
        })
        .catch(() => {
          // فشل الحفظ: نرجّع الحالة السابقة
          setIds((cur) =>
            wasSaved ? (cur.includes(id) ? cur : [...cur, id]) : cur.filter((x) => x !== id),
          );
        });
    },
    [ids, userId],
  );

  return (
    <SavedContext.Provider value={{ ids, ready, signedIn: Boolean(userId), toggle }}>
      {children}
    </SavedContext.Provider>
  );
}

export const useSaved = () => useContext(SavedContext);