import Link from "next/link";
import { HeroArt } from "@/components/home/HeroArt";
import { ScholarshipCard } from "@/components/scholarships/ScholarshipCard";
import { buttonClass } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SearchField } from "@/components/ui/SearchField";
import { getPublishedScholarships } from "@/lib/queries";
import { getStatus } from "@/lib/scholarships";
import { getToday } from "@/lib/today";

const quickFilters: { label: string; icon: IconName; href: string }[] = [
  { label: "جميع المنح", icon: "globe", href: "/scholarships" },
  { label: "تمويل كامل", icon: "coin", href: "/scholarships?funding=FULL" },
  { label: "بكالوريوس", icon: "cap", href: "/scholarships?level=BACHELOR" },
  { label: "ماجستير", icon: "cap", href: "/scholarships?level=MASTER" },
  { label: "دكتوراه", icon: "cap", href: "/scholarships?level=PHD" },
  { label: "متاحة للفلسطينيين", icon: "sparkle", href: "/scholarships?palestine=1" },
];

export default async function Home() {
  const [today, all] = await Promise.all([getToday(), getPublishedScholarships()]);
  const featured = all.filter((s) => getStatus(s.deadline, today) !== "expired").slice(0, 3);

  return (
    <>
      <section className="relative isolate grid overflow-hidden rounded-4xl bg-forest text-white lg:grid-cols-[1.06fr_1fr]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_20%_45%,#245242_0%,transparent_60%)]"
        />
        <div className="flex min-w-0 flex-col items-start justify-center p-6 sm:p-10 lg:py-12 lg:ps-12 lg:pe-0">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#5c7969] bg-[#244438] px-4 py-1.5 text-small font-medium text-lime">
            <Icon name="sparkle" size={16} /> فرص دراسية حول العالم
          </span>
          <h1 className="mt-4 text-display font-bold tracking-tight">
            مستقبلك يبدأ
            <br /> <span className="text-lime">بمنحة.</span>
          </h1>
          <p className="mt-4 max-w-md text-body text-[#dae8dd] sm:text-lg">
            اكتشف المنح الدراسية التي تناسب طموحك، وابحث عن فرصتك القادمة في جامعات حول العالم.
          </p>
          <form
            action="/scholarships"
            className="mt-6 flex w-full max-w-124 gap-2 rounded-2xl bg-white p-2 max-[380px]:flex-col"
          >
            <SearchField name="q" />
            <button type="submit" className={buttonClass("primary")}>
              ابحث عن منحة <Icon name="left" size={18} />
            </button>
          </form>
        </div>
        <div className="-mt-4 flex items-center justify-center px-4 lg:mt-0 lg:ps-6 lg:pe-4">
          <HeroArt />
        </div>
      </section>

      <section aria-label="تصفية سريعة" className="mt-6 flex flex-wrap items-center gap-2 sm:mt-8">
        <span className="me-2 text-small font-bold text-ink">تصفّح حسب:</span>
        {quickFilters.map(({ label, icon, href }, i) => (
          <Link
            key={label}
            href={href}
            className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-small font-semibold ${
              i === 0 ? "border-pine bg-mist text-pine" : "border-line bg-white text-muted hover:bg-mist"
            }`}
          >
            <Icon name={icon} size={16} />
            {label}
          </Link>
        ))}
      </section>

      <section className="mt-8 sm:mt-10">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-x-4 gap-y-2 sm:mb-6">
          <div>
            <p className="mb-2 flex items-center gap-2 text-small font-bold text-pine">
              <span className="h-px w-6 bg-current" /> اختياراتنا لك
            </p>
            <h2 className="text-heading font-bold">منح دراسية مميّزة</h2>
            <p className="mt-2 text-muted">فرص مختارة تساعدك على أخذ الخطوة التالية.</p>
          </div>
          <Link href="/scholarships" className={buttonClass("secondary")}>
            عرض كل المنح <Icon name="left" size={18} />
          </Link>
        </div>

        {featured.length ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {featured.map((s) => (
              <ScholarshipCard key={s.id} s={s} today={today} />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-line bg-white p-8 text-center text-muted">
            لا توجد منح متاحة حالياً.
          </p>
        )}
      </section>
    </>
  );
}