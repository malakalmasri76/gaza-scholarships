"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { authClient } from "@/lib/auth-client";
import { useSaved } from "@/lib/saved";
import { useUnreadCount } from "@/lib/use-unread";

const itemClass = "flex min-h-11 items-center gap-3 rounded-xl px-3 text-small font-semibold hover:bg-mist";

export function UserMenu({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const unread = useUnreadCount(true);
  const { ids } = useSaved();
  const panelId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // نحفظ الصفحة اللي انفتحت فيها القائمة، فبتسكّر لحالها لما تتغيّر الصفحة
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenedOn(null);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenedOn(null);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  async function signOut() {
    setOpenedOn(null);
    await authClient.signOut();
    router.refresh();
  }

  return (
    <div
      ref={rootRef}
      className="relative"
      // إغلاق القائمة لما التركيز (Tab) يطلع منها
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpenedOn(null);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpenedOn(open ? null : pathname)}
        className={`relative inline-flex min-h-11 max-w-44 cursor-pointer items-center gap-2 rounded-xl border border-line px-3 text-small font-semibold text-pine hover:bg-mist ${
          open ? "bg-mist" : "bg-white"
        }`}
      >
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mist text-pine">
          <Icon name="user" size={16} />
        </span>
        <span className="max-w-24 truncate sm:max-w-28">{name.split(" ")[0]}</span>
        <span className={`max-sm:hidden ${open ? "rotate-180" : ""}`}>
          <Icon name="chevron" size={16} />
        </span>
        {unread > 0 && (
          <span className="absolute -end-1 -top-1 grid min-w-5 place-items-center rounded-full bg-pine px-1 text-xs font-bold text-white">
            <span className="sr-only">إشعارات غير مقروءة: </span>
            {unread}
          </span>
        )}
      </button>

      {open && (
        <div
          id={panelId}
          className="absolute end-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-line bg-white shadow-xl"
        >
          <div className="border-b border-line px-4 py-3">
            <p className="truncate font-semibold">{name}</p>
            <p dir="ltr" className="truncate text-end text-small text-muted">
              {email}
            </p>
          </div>

          <div className="p-1">
            {/* على الموبايل بس: على الشاشات الأكبر زر المحفوظات ظاهر بالهيدر */}
            <Link href="/saved" className={`${itemClass} sm:hidden`}>
              <Icon name="bookmark" size={18} />
              المحفوظات
              {ids.length > 0 && (
                <span className="ms-auto rounded-full border border-line bg-white px-2 text-xs">{ids.length}</span>
              )}
            </Link>

            <Link href="/notifications" className={itemClass}>
              <Icon name="bell" size={18} />
              الإشعارات
              {unread > 0 && (
                <span className="ms-auto rounded-full bg-pine px-2 text-xs font-bold text-white">{unread}</span>
              )}
            </Link>

            <button
              type="button"
              onClick={signOut}
              className="flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl px-3 text-start text-small font-semibold text-[#a33532] hover:bg-[#feeee9]"
            >
              <span className="-scale-x-100">
                <Icon name="logout" size={18} />
              </span>
              تسجيل الخروج
            </button>
          </div>
        </div>
      )}
    </div>
  );
}