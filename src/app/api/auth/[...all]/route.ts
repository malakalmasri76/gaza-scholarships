import { toNextJsHandler } from "better-auth/next-js";
import { studentAuth } from "@/lib/student-auth";

export const { GET, POST } = toNextJsHandler(studentAuth);