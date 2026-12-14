import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export function BackLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-pine hover:underline"
    >
      <Icon name="right" /> {children}
    </Link>
  );
}