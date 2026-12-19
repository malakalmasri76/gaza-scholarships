"use server";

import { requireAdmin } from "@/lib/auth";
import { extractFromText } from "@/lib/extract-scholarship";
import { MAX_TEXT_CHARS, UserError, fetchPageText } from "@/lib/fetch-page";
import type { FormValues } from "@/lib/scholarship-form";

export interface ExtractState {
  error?: string;
  values?: FormValues;
  notes?: string[];
  nonce?: string;
  inputs?: { url: string; text: string };
}

export async function extractScholarship(_prev: ExtractState, formData: FormData): Promise<ExtractState> {
  await requireAdmin();

  const url = String(formData.get("url") ?? "").trim();
  const pasted = String(formData.get("text") ?? "").trim().slice(0, MAX_TEXT_CHARS);
  const inputs = { url, text: pasted };

  if (!process.env.ANTHROPIC_API_KEY) return { error: "مفتاح ANTHROPIC_API_KEY غير مضبوط.", inputs };
  if (!url && !pasted) return { error: "ألصقي رابط الصفحة الرسمية أو نصّها.", inputs };

  try {
    if (url) {
      try {
        const parsed = new URL(url);
        if (parsed.protocol !== "https:" && parsed.protocol !== "http:") throw new Error();
      } catch {
        return { error: "الرابط غير صالح، لازم يبدأ بـ https://", inputs };
      }
    }

    let text = pasted;
    if (!text) {
      text = await fetchPageText(url);
      if (text.length < 400) {
        return {
          error: "ما لقيت محتوى كافياً بالصفحة (غالباً تحتاج JavaScript). افتحيها وانسخي النص والصقيه بالحقل الثاني.",
          inputs,
        };
      }
    }
    if (text.length < 150) return { error: "النص قصير جداً للاستخراج.", inputs };

    const today = new Date().toISOString().slice(0, 10);
    const { values, notes } = await extractFromText(text, url || null, today);
    return { values, notes, nonce: crypto.randomUUID(), inputs };
    } catch (err) {
    if (err instanceof UserError) return { error: err.message, inputs };

    const message = err instanceof Error ? err.message : "";
    if (message.includes("credit balance")) {
      return { error: "رصيد Anthropic API غير كافٍ. اشحني الرصيد من Plans & Billing ثم أعيدي المحاولة.", inputs };
    }
    if (message.includes("authentication") || message.includes("invalid x-api-key")) {
      return { error: "مفتاح ANTHROPIC_API_KEY غير صحيح.", inputs };
    }

    console.error("extractScholarship failed", err);
    return { error: "تعذّر الاستخراج، حاولي مرة ثانية بعد قليل.", inputs };
  }
}