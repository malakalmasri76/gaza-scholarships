import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  await connection(); // لازم يشتغل وقت الطلب، مش وقت البناء

  // Vercel بترسل هالـ header تلقائياً لما يكون CRON_SECRET موجود
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }

  const today = new Date(`${new Date().toISOString().slice(0, 10)}T00:00:00.000Z`);
  const inDays = (n: number) => new Date(today.getTime() + n * 86_400_000);

  const due = [
    { kind: "OPENS_TODAY" as const, where: { opensAt: today } },
    { kind: "CLOSES_IN_7" as const, where: { deadline: inDays(7) } },
    { kind: "CLOSES_TOMORROW" as const, where: { deadline: inDays(1) } },
    { kind: "CLOSES_TODAY" as const, where: { deadline: today } },
  ];

  let created = 0;
  for (const { kind, where } of due) {
    const scholarships = await prisma.scholarship.findMany({
      where: { published: true, ...where },
      select: { id: true, savedBy: { select: { userId: true } } },
    });

    const data = scholarships.flatMap((s) =>
      s.savedBy.map((saved) => ({ userId: saved.userId, scholarshipId: s.id, kind })),
    );

    if (data.length) {
      // القيد الفريد + skipDuplicates = ما في تكرار حتى لو اشتغلت المهمة مرتين
      const result = await prisma.notification.createMany({ data, skipDuplicates: true });
      created += result.count;
    }
  }

  return Response.json({ ok: true, created });
}