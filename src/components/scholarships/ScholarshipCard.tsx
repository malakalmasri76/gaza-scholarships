import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Icon, type IconName } from "@/components/ui/Icon";
import { SaveButton } from "@/components/scholarships/SaveButton";
import {
  FUNDING_LABELS,
  LEVEL_LABELS,
  STATUS_LABEL,
  formatDeadline,
  getStatus,
  getTile,
} from "@/lib/scholarships";
import type { Scholarship } from "@/types/scholarship";

export function ScholarshipCard({ s, today }: { s: Scholarship; today: string }) {
  const status = getStatus(s.deadline, today, s.opensAt);
  const tile = getTile(s.provider);
  const href = `/scholarships/${s.slug}`;
  const facts: [IconName, string][] = [
    ["pin", s.country],
    ["cap", s.levels.map((l) => LEVEL_LABELS[l]).join("، ")],
    ["coin", FUNDING_LABELS[s.fundingType]],
  ];

  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-2xl border border-line bg-white p-4 sm:p-6">
      <div className="flex items-start justify-between gap-2">
        <div className={`grid size-12 place-items-center rounded-xl ${tile.color}`}>
          <Icon name={tile.mark} size={24} />
        </div>
        <SaveButton id={s.id} title={s.titleAr} />
      </div>

      <div>
        <div className="mb-2 flex flex-wrap gap-2">
          <Badge variant={status}>{STATUS_LABEL[status]}</Badge>
          {s.openToPalestinians && <Badge variant="palestine">متاحة للفلسطينيين</Badge>}
        </div>
        <h3 className="text-xl leading-snug font-bold">
          <Link href={href} className="hover:text-pine hover:underline">
            {s.titleAr}
          </Link>
        </h3>
        <p className="mt-1 text-small text-muted">{s.provider}</p>
      </div>

      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-small text-muted">
        {facts.map(([icon, text]) => (
          <li key={icon} className="flex items-center gap-1.5">
            <Icon name={icon} size={16} />
            {text}
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-x-2 border-t border-line pt-2 text-small">
        <span className="flex min-h-11 items-center gap-2 text-muted">
          <Icon name="calendar" size={16} />
          {formatDeadline(s.deadline)}
        </span>
        <Link href={href} className="inline-flex min-h-11 items-center gap-1 rounded-md font-semibold text-pine hover:underline">
          التفاصيل <Icon name="left" size={16} />
        </Link>
      </div>
    </article>
  );
}