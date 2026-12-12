import { cacheLife } from "next/cache";

// تاريخ اليوم YYYY-MM-DD، يُحسب مرة كل ساعة (مخزّن مؤقتاً)
export async function getToday(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Date().toISOString().slice(0, 10);
}