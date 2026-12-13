import Anthropic from "@anthropic-ai/sdk";
import { buildSystem } from "@/lib/chat-knowledge";
import { checkChatLimit } from "@/lib/chat-limits";
import { getPublishedScholarships } from "@/lib/queries";
import { getToday } from "@/lib/today";

const MODEL = process.env.CHAT_MODEL ?? "claude-haiku-5-5";
const MAX_MESSAGES = 10;

type ChatMessage = { role: "user" | "assistant"; content: string };

const fail = (error: string, status: number) => Response.json({ error }, { status });

function parseMessages(body: unknown): ChatMessage[] | null {
  const raw = (body as { messages?: unknown } | null)?.messages;
  if (!Array.isArray(raw)) return null;

  const clean: ChatMessage[] = [];
  for (const m of raw) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, role === "user" ? 1000 : 4000);
    if (text) clean.push({ role, content: text });
  }

  const recent = clean.slice(-MAX_MESSAGES);
  while (recent.length && recent[0].role !== "user") recent.shift();
  return recent.length && recent[recent.length - 1].role === "user" ? recent : null;
}

function sameOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!process.env.ANTHROPIC_API_KEY) return fail("المساعد غير مفعّل حالياً.", 503);
  if (!sameOrigin(req)) return fail("طلب غير مسموح.", 403);

  const messages = parseMessages(await req.json().catch(() => null));
  if (!messages) return fail("رسالة غير صالحة.", 400);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limit = await checkChatLimit(ip);
  if (limit === "ip") return fail("وصلت للحد اليومي من الرسائل. جرّب غداً.", 429);
  if (limit === "global") return fail("المساعد مشغول حالياً. جرّب لاحقاً.", 429);

  const [today, scholarships] = await Promise.all([getToday(), getPublishedScholarships()]);

  const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
  const stream = client.messages.stream({
    model: MODEL,
    max_tokens: 700,
    // محادثة سريعة: بدون تفكير طويل. وHaiku 5.5 ما بيقبل temperature أو top_p
    thinking: { type: "disabled" },
    output_config: { effort: "low" },
    system: buildSystem(scholarships, today),
    messages,
  });

  const encoder = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of stream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } catch (err) {
        console.error("chat stream error", err);
        controller.enqueue(encoder.encode("\n\n⚠️ انقطع الرد، أعد المحاولة."));
      } finally {
        controller.close();
      }
    },
    cancel() {
      stream.abort();
    },
  });

  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
  });
}