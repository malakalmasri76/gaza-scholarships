import { prisma } from "@/lib/prisma";
import { getStudentUser } from "@/lib/student-session";

export async function POST(req: Request) {
  const user = await getStudentUser(req);
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401 });

  const body = (await req.json().catch(() => null)) as { ids?: unknown } | null;
  if (!Array.isArray(body?.ids)) return Response.json({ error: "bad request" }, { status: 400 });

  const ids = [...new Set(body.ids.filter((x): x is string => typeof x === "string"))].slice(0, 100);

  // نقبل بس المنح الموجودة والمنشورة
  const valid = await prisma.scholarship.findMany({
    where: { id: { in: ids }, published: true },
    select: { id: true },
  });
  await prisma.savedScholarship.createMany({
    data: valid.map((s) => ({ userId: user.id, scholarshipId: s.id })),
    skipDuplicates: true,
  });

  const rows = await prisma.savedScholarship.findMany({
    where: { userId: user.id },
    select: { scholarshipId: true },
  });
  return Response.json({ ids: rows.map((r) => r.scholarshipId) });
}