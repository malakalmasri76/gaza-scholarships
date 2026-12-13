"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Brand } from "@/components/layout/Brand";
import { buttonBase, buttonVariants } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { useSaved } from "@/lib/saved";

const links = [
  { href: "/", label: "الرئيسية" },
  { href: "/scholarships", label: "المنح الدراسية" },
];

export function Navbar() {
  const pathname = usePathname();
  const { ids } = useSaved();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const savedActive = pathname.startsWith("/saved");
  if (pathname.startsWith("/admin")) return null;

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

        <Link
          href="/saved"
          aria-current={savedActive ? "page" : undefined}
          className={`${buttonBase} ${savedActive ? "bg-mist text-pine" : buttonVariants.secondary}`}
        >
          <Icon name="bookmark" size={18} /> المحفوظات
          {ids.length > 0 && <span className="rounded-full bg-mist px-2 text-xs">{ids.length}</span>}
        </Link>
      </div>
    </header>
  );
}