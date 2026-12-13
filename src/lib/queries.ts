import { cacheLife, cacheTag } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { Scholarship } from "@/types/scholarship";

type Row = NonNullable<Awaited<ReturnType<typeof prisma.scholarship.findFirst>>>;

const toDateString = (d: Date) => d.toISOString().slice(0, 10);

function toScholarship(r: Row): Scholarship {
  return {
    id: r.id,
    slug: r.slug,
    titleAr: r.titleAr,
    provider: r.provider,
    country: r.country,
    levels: r.levels,
    fundingType: r.fundingType,
    deadline: r.deadline ? toDateString(r.deadline) : null,
    opensAt: r.opensAt ? toDateString(r.opensAt) : null,
    openToPalestinians: r.openToPalestinians,
    description: r.description,
    eligibility: r.eligibility,
    documents: r.documents,
    steps: r.steps,
    officialUrl: r.officialUrl,
    lastVerifiedAt: toDateString(r.lastVerifiedAt),
  };
}

export async function getPublishedScholarships(): Promise<Scholarship[]> {
  "use cache";
  cacheLife("hours");
  cacheTag("scholarships");

  const rows = await prisma.scholarship.findMany({
    where: { published: true },
    orderBy: [{ deadline: { sort: "asc", nulls: "last" } }, { createdAt: "desc" }],
  });
  return rows.map(toScholarship);
}

export async function getScholarshipBySlug(slug: string): Promise<Scholarship | null> {
  "use cache";
  cacheLife("hours");
  cacheTag("scholarships", `scholarship:${slug}`);

  const row = await prisma.scholarship.findFirst({ where: { slug, published: true } });
  return row ? toScholarship(row) : null;
}

// للاستخدام في generateStaticParams فقط
export async function getPublishedSlugs() {
  const rows = await prisma.scholarship.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return rows.map((r) => ({ slug: r.slug }));
}