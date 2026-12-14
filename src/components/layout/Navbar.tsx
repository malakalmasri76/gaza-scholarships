"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "@/components/layout/Brand";
import { UserMenu } from "@/components/layout/UserMenu";
import { buttonBase, buttonVariants } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { authClient } from "@/lib/auth-client";
import { useSaved } from "@/lib/saved";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/scholarships", label: "المنح الدراسية" },
];

export function Navbar() {
  const pathname = usePathname();
  const { ids } = useSaved();
  const { data: session, isPending } = authClient.useSession();

  if (pathname.startsWith("/admin")) return null;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const savedActive = pathname.startsWith("/saved");

  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-4 px-4 py-2 sm:px-8 sm:py-4">
        <Link href="/" aria-label="مِنحة، الرئيسية" className="inline-flex min-h-11 items-center">
          <Brand />
        </Link>

        <nav aria-label="التنقل الرئيسي" className="order-last flex w-full justify-center gap-4 sm:order-0 sm:w-auto sm:gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={isActive(href) ? "page" : undefined}
              className={`inline-flex min-h-11 items-center border-b-2 px-2 text-small ${
                isActive(href)
                  ? "border-pine font-bold text-pine"
                  : "border-transparent font-medium text-muted hover:text-pine"
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* المسجّل على الموبايل: المحفوظات جوا قائمة المستخدم. الزائر: أيقونة فقط */}
          <Link
            href="/saved"
            aria-current={savedActive ? "page" : undefined}
            aria-label="المحفوظات"
            className={`${buttonBase} ${savedActive ? "bg-mist text-pine" : buttonVariants.secondary} max-sm:size-11 max-sm:px-0 ${
              session ? "max-sm:hidden" : ""
            }`}
          >
            <Icon name="bookmark" size={18} />
            <span className="max-sm:sr-only">المحفوظات</span>
            {ids.length > 0 && <span className="rounded-full bg-mist px-2 text-xs">{ids.length}</span>}
          </Link>

          {isPending ? (
            <span aria-hidden="true" className="h-11 w-24 rounded-xl bg-mist" />
          ) : session ? (
            <UserMenu name={session.user.name} email={session.user.email} />
          ) : (
            <Link
              href="/register"
              aria-label="حسابي: إنشاء حساب أو تسجيل الدخول"
              title="إنشاء حساب أو تسجيل الدخول"
              className="grid size-11 place-items-center rounded-xl border border-line bg-white text-pine hover:bg-mist"
            >
              <Icon name="user" size={20} />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}