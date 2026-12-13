import "server-only";
import { createHash } from "node:crypto";
import { prisma } from "@/lib/prisma";

// حد الـ IP عالي لأن كثير ناس بيشاركوا نفس الـ IP عند شركات الاتصالات
const LIMIT_PER_IP = 60;
const LIMIT_GLOBAL = 600; // سقف يومي لكل الموقع (بيحميك من الفاتورة)

function hashIp(ip: string) {
  return createHash("sha256")
    .update(`${ip}:${process.env.SESSION_SECRET ?? ""}`)
    .digest("hex")
    .slice(0, 32); // ما بنخزّن الـ IP الحقيقي
}

async function bump(key: string, day: Date) {
  const row = await prisma.chatUsage.upsert({
    where: { key_day: { key, day } },
    create: { key, day, count: 1 },
    update: { count: { increment: 1 } },
    select: { count: true },
  });
  return row.count;
}

export async function checkChatLimit(ip: string): Promise<"ok" | "ip" | "global"> {
  const day = new Date(`${new Date().toISOString().slice(0, 10)}T00:00:00.000Z`);
  if ((await bump(`ip:${hashIp(ip)}`, day)) > LIMIT_PER_IP) return "ip";
  if ((await bump("global", day)) > LIMIT_GLOBAL) return "global";
  return "ok";
}