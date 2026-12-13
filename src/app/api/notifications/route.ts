import { prisma } from "@/lib/prisma";
import { getStudentUser } from "@/lib/student-session";

export async function GET(req: Request) {
  const user = await getStudentUser(req);
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401 });

  const [unread, items] = await Promise.all([
    prisma.notification.count({ where: { userId: user.id, readAt: null } }),
    prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 30,
      select: {
        id: true,
        kind: true,
        createdAt: true,
        readAt: true,
        scholarship: { select: { slug: true, titleAr: true } },
      },
    }),
  ]);

  return Response.json({ unread, items }, { headers: { "cache-control": "no-store" } });
}

// تعليم كل الإشعارات كمقروءة
export async function POST(req: Request) {
  const user = await getStudentUser(req);
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401 });

  await prisma.notification.updateMany({
    where: { userId: user.id, readAt: null },
    data: { readAt: new Date() },
  });
  return Response.json({ ok: true });
}