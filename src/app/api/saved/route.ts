import { prisma } from "@/lib/prisma";
import { getStudentUser } from "@/lib/student-session";

const unauthorized = () => Response.json({ error: "unauthorized" }, { status: 401 });

export async function GET(req: Request) {
  const user = await getStudentUser(req);
  if (!user) return unauthorized();

  const rows = await prisma.savedScholarship.findMany({
    where: { userId: user.id },
    select: { scholarshipId: true },
  });
  return Response.json(
    { ids: rows.map((r) => r.scholarshipId) },
    { headers: { "cache-control": "no-store" } },
  );
}

// حفظ أو إزالة منحة واحدة: { id, saved }
export async function POST(req: Request) {
  const user = await getStudentUser(req);
  if (!user) return unauthorized();

  const body = (await req.json().catch(() => null)) as { id?: unknown; saved?: unknown } | null;
  if (typeof body?.id !== "string" || typeof body.saved !== "boolean") {
    return Response.json({ error: "bad request" }, { status: 400 });
  }

  if (body.saved) {
    const exists = await prisma.scholarship.findFirst({
      where: { id: body.id, published: true },
      select: { id: true },
    });
    if (!exists) return Response.json({ error: "not found" }, { status: 404 });

    await prisma.savedScholarship.upsert({
      where: { userId_scholarshipId: { userId: user.id, scholarshipId: body.id } },
      create: { userId: user.id, scholarshipId: body.id },
      update: {},
    });
  } else {
    await prisma.savedScholarship.deleteMany({
      where: { userId: user.id, scholarshipId: body.id },
    });
  }

  return Response.json({ ok: true });
}