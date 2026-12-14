import Link from "next/link";
import { Brand } from "@/components/layout/Brand";

export function Footer() {
  return (
    <footer className="mt-8 border-t border-line bg-white sm:mt-12">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 pt-4 pb-24 sm:px-8 sm:py-6">
        <div>
          <Link href="/" className="inline-flex min-h-11 items-center">
            <Brand />
          </Link>
          <p className="mt-2 text-small text-muted">
            تأكد دائماً من الشروط والمواعيد من الموقع الرسمي للجهة المانحة.
          </p>
        </div>
      </div>
    </footer>
  );
}
