import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SaveButton } from "@/components/scholarships/SaveButton";
import { Badge } from "@/components/ui/Badge";
import { buttonClass } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { getPublishedSlugs, getScholarshipBySlug } from "@/lib/queries";
import {
  FUNDING_LABELS,
  LEVEL_LABELS,
  STATUS_LABEL,
  formatDate,
  formatDeadline,
  getStatus,
  getTile,
} from "@/lib/scholarships";
import { getToday } from "@/lib/today";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = await getScholarshipBySlug(slug);
  if (!s) return { title: "منحة غير موجودة" };
  return {
    title: s.titleAr,
    description: `${s.provider} · ${s.country}. ${s.description}`.slice(0, 160),
  };
}

export function generateStaticParams() {
  return getPublishedSlugs();
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8 first:mt-0">
      <h2 className="mb-3 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 ps-5 text-muted marker:text-pine">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

async function ScholarshipDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = await getScholarshipBySlug(slug);
  if (!s) notFound();

  const today = await getToday();
  const status = getStatus(s.deadline, today, s.opensAt);
  const tile = getTile(s.provider);

  const info: [IconName, string, string][] = [
    ["pin", "الدولة", s.country],
    ["cap", "المستوى", s.levels.map((l) => LEVEL_LABELS[l]).join("، ")],
    ["coin", "التمويل", FUNDING_LABELS[s.fundingType]],
    ...(s.opensAt ? ([["calendar", "فتح التقديم", formatDate(s.opensAt)]] as [IconName, string, string][]) : []),
    ["calendar", "الموعد النهائي", formatDeadline(s.deadline)],
  ];

  return (
    <>
      <Link
        href="/scholarships"
        className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-md font-semibold text-pine hover:underline"
      >
        <Icon name="right" /> العودة إلى قائمة المنح
      </Link>

      <div className="rounded-2xl bg-forest p-6 text-white sm:p-8">
        <div className="mb-4 flex justify-between gap-4">
          <div className={`grid size-12 place-items-center rounded-xl ${tile.color}`}>
            <Icon name={tile.mark} size={24} />
          </div>
          <SaveButton id={s.id} title={s.titleAr} />
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          <Badge variant={status}>{STATUS_LABEL[status]}</Badge>
          {s.openToPalestinians && <Badge variant="palestine">متاحة للفلسطينيين</Badge>}
        </div>
        <h1 className="text-heading font-bold">{s.titleAr}</h1>
        <p className="mt-2 text-[#dae8dd]">{s.provider}</p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-[2fr_1fr]">
        <div className="rounded-2xl border border-line bg-white p-6">
          <Section title="نبذة عن المنحة">
            <p className="text-muted">{s.description}</p>
          </Section>

          <Section title="شروط التقديم">
            <BulletList items={s.eligibility} />
          </Section>

          <Section title="الأوراق المطلوبة">
            <BulletList items={s.documents} />
          </Section>

          <Section title="خطوات التقديم">
            <ol className="space-y-3">
              {s.steps.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mist text-small font-semibold text-pine">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Section>

          <a
            href={s.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-8 ${buttonClass("primary")}`}
          >
            <Icon name="external" size={18} /> الموقع الرسمي للمنحة
          </a>
        </div>

        <aside className="h-fit rounded-2xl border border-line bg-white p-6">
          <h2 className="mb-4 text-xl font-bold">معلومات سريعة</h2>
          <dl className="flex flex-col gap-4">
            {info.map(([icon, label, value]) => (
              <div key={label} className="flex gap-2">
                <span className="mt-1 text-pine">
                  <Icon name={icon} size={18} />
                </span>
                <div>
                  <dt className="text-small text-muted">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <p className="mt-6 rounded-xl bg-mist p-3 text-small text-muted">
            آخر تحقق من المعلومات: {formatDate(s.lastVerifiedAt)}
          </p>
        </aside>
      </div>
    </>
  );
}

export default function ScholarshipPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="text-muted">جاري التحميل...</p>}>
      <ScholarshipDetails params={params} />
    </Suspense>
  );
}