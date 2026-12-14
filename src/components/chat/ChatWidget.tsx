"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Icon } from "@/components/ui/Icon";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "ما المنح المفتوحة للتقديم حالياً؟",
  "ما المنح المناسبة لمرحلة الماجستير؟",
  "كيف أكتب رسالة الدافع (Motivation Letter)؟",
];

function Markdown({
  text,
  onNavigate,
}: {
  text: string;
  onNavigate: () => void;
}) {
  return (
    <ReactMarkdown
      components={{
        a: ({ href, children }) =>
          href?.startsWith("/") ? (
            <Link
              href={href}
              onClick={onNavigate}
              className="font-semibold underline"
            >
              {children}
            </Link>
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold underline"
            >
              {children}
            </a>
          ),
        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
        ul: ({ children }) => (
          <ul className="mb-2 list-disc space-y-1 ps-5 last:mb-0">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="mb-2 list-decimal space-y-1 ps-5 last:mb-0">
            {children}
          </ol>
        ),
      }}
    >
      {text}
    </ReactMarkdown>
  );
}

export function ChatWidget() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const abortRef = useRef<AbortController | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  if (pathname.startsWith("/admin")) return null;

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || busy) return;

    setError("");
    setInput("");
    const history: Msg[] = [...messages, { role: "user", content: text }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setBusy(true);

    const ctrl = new AbortController();
    abortRef.current = ctrl;
    let acc = "";

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: history }),
        signal: ctrl.signal,
      });

      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(data?.error ?? "تعذّر الاتصال بالمساعد، أعد المحاولة.");
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setMessages((m) => [
          ...m.slice(0, -1),
          { role: "assistant", content: acc },
        ]);
      }
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) {
        setError(e instanceof Error ? e.message : "حدث خطأ، أعد المحاولة.");
      }
    } finally {
      setBusy(false);
      if (!acc) {
        setMessages((m) =>
          m.at(-1)?.role === "assistant" && !m.at(-1)?.content
            ? m.slice(0, -1)
            : m,
        );
      }
    }
  }

  function reset() {
    abortRef.current?.abort();
    setMessages([]);
    setError("");
    setInput("");
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="فتح مساعد مِنحة"
          className="fixed inset-e-4 bottom-4 z-50 inline-flex size-14 cursor-pointer items-center justify-center gap-2 rounded-full bg-pine font-semibold text-white shadow-lg hover:bg-forest sm:size-auto sm:min-h-14 sm:px-5"
        >
          <Icon name="chat" size={22} />
          <span className="max-sm:sr-only">اسأل مِنحة</span>
        </button>
      )}

      {open && (
        <section
          role="dialog"
          aria-label="مساعد مِنحة"
          className="fixed inset-x-3 bottom-3 z-50 flex h-[min(36rem,calc(100dvh-1.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl sm:inset-x-auto sm:inset-e-4 sm:bottom-4 sm:w-96"
        >
          <header className="flex items-center justify-between gap-2 bg-forest px-4 py-3 text-white">
            <div>
              <p className="font-bold">مساعد مِنحة</p>
              <p className="text-xs text-[#dae8dd]">
                اسأل عن المنح وخطوات التقديم
              </p>
            </div>
            <div className="flex items-center gap-1">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="min-h-9 cursor-pointer rounded-lg px-3 text-xs font-semibold hover:bg-white/10"
                >
                  محادثة جديدة
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="إغلاق"
                className="grid size-9 cursor-pointer place-items-center rounded-lg hover:bg-white/10"
              >
                <Icon name="close" size={20} />
              </button>
            </div>
          </header>

          <div
            role="log"
            aria-busy={busy}
            className="flex flex-1 flex-col gap-3 overflow-y-auto p-4 text-small"
          >
            {messages.length === 0 && (
              <div className="flex flex-col gap-3">
                <p className="text-muted">
                  أهلاً! أنا هنا لأساعدك تفهم المنح وتجهّز للتقديم. جرّب أحد
                  هالأسئلة أو اكتب سؤالك:
                </p>
                {SUGGESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => void send(q)}
                    className="cursor-pointer rounded-xl border border-line px-3 py-2 text-start font-medium text-pine hover:bg-mist"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {messages.map((m, i) =>
              m.role === "user" ? (
                <p
                  key={i}
                  className="max-w-[85%] self-start rounded-2xl bg-pine px-4 py-2 text-white"
                >
                  {m.content}
                </p>
              ) : (
                <div
                  key={i}
                  className="max-w-[92%] self-end rounded-2xl bg-mist px-4 py-2 leading-relaxed"
                >
                  {m.content ? (
                    <Markdown
                      text={m.content}
                      onNavigate={() => setOpen(false)}
                    />
                  ) : (
                    <span aria-label="جاري الكتابة">...</span>
                  )}
                </div>
              ),
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-[#feeee9] p-3 font-semibold text-[#a33532]"
              >
                {error}
              </p>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void send(input);
            }}
            className="flex gap-2 border-t border-line p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={1000}
              placeholder="اكتب سؤالك..."
              aria-label="رسالتك"
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-line px-3"
            />
            {busy ? (
              <button
                type="button"
                onClick={() => abortRef.current?.abort()}
                aria-label="إيقاف الرد"
                className="grid size-11 cursor-pointer place-items-center rounded-xl border border-line text-muted hover:bg-mist"
              >
                <Icon name="close" size={18} />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!input.trim()}
                aria-label="إرسال"
                className="grid size-11 cursor-pointer place-items-center rounded-xl bg-pine text-white hover:bg-forest disabled:cursor-not-allowed disabled:bg-[#e8ece5] disabled:text-muted"
              >
                <span className="-scale-x-100">
                  <Icon name="send" size={18} />
                </span>
              </button>
            )}
          </form>
          <p className="px-4 pb-3 text-xs text-muted">
            مساعد آلي وقد يخطئ. تأكد من الموقع الرسمي للمنحة، ولا تكتب بيانات
            شخصية حساسة.
          </p>
        </section>
      )}
    </>
  );
}
