import "server-only";
import { studentAuth } from "@/lib/student-auth";

export async function getStudentUser(req: Request) {
  const session = await studentAuth.api.getSession({ headers: req.headers });
  return session?.user ?? null;
}