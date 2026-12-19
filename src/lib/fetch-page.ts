import "server-only";
import { lookup } from "node:dns/promises";
import { isIP } from "node:net";

export class UserError extends Error {}

const MAX_BYTES = 1_500_000;
const MAX_REDIRECTS = 3;
export const MAX_TEXT_CHARS = 40_000;

function isPrivateIp(ip: string): boolean {
  if (isIP(ip) === 4) {
    const [a, b] = ip.split(".").map(Number);
    return (
      a === 0 ||
      a === 10 ||
      a === 127 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      a >= 224
    );
  }
  const v6 = ip.toLowerCase();
  return v6 === "::" || v6 === "::1" || v6.startsWith("fc") || v6.startsWith("fd") || v6.startsWith("fe80") || v6.startsWith("::ffff:");
}

async function assertPublic(url: URL) {
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new UserError("الرابط لازم يبدأ بـ http أو https.");
  }
  const host = url.hostname.replace(/^\[|\]$/g, "").toLowerCase();
  if (host === "localhost" || host.endsWith(".local") || host.endsWith(".internal")) {
    throw new UserError("هذا الرابط غير مسموح.");
  }
  const addresses = isIP(host) ? [{ address: host }] : await lookup(host, { all: true }).catch(() => []);
  if (!addresses.length) throw new UserError("تعذّر الوصول لهذا الموقع. تأكد من الرابط.");
  if (addresses.some((a) => isPrivateIp(a.address))) throw new UserError("هذا الرابط غير مسموح.");
}

export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style|noscript|svg|template)[\s\S]*?<\/\1>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|tr|h[1-6]|section|article)>/gi, "\n")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/[ \t\f\r]+/g, " ")
    .replace(/\n\s*\n+/g, "\n")
    .trim();
}

async function readLimited(res: Response): Promise<string> {
  const reader = res.body?.getReader();
  if (!reader) return "";
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      break;
    }
  }
  return new TextDecoder("utf-8").decode(Buffer.concat(chunks));
}

export async function fetchPageText(raw: string): Promise<string> {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new UserError("الرابط غير صالح.");
  }

  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    await assertPublic(url);

    const res = await fetch(url, {
      redirect: "manual", // نتبع التحويلات بأنفسنا ونفحص كل عنوان
      signal: AbortSignal.timeout(10_000),
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; MinhaImporter/1.0)",
        accept: "text/html,text/plain;q=0.9,*/*;q=0.5",
        "accept-language": "en,ar;q=0.8",
      },
    }).catch(() => {
      throw new UserError("تعذّر فتح الصفحة (انتهت المهلة أو الموقع لا يرد).");
    });

    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get("location");
      if (!location) throw new UserError("الصفحة حوّلت لعنوان غير صالح.");
      url = new URL(location, url);
      continue;
    }
    if (!res.ok) throw new UserError(`الموقع رد برمز ${res.status}. جرّب لصق نص الصفحة بدل الرابط.`);

    const type = res.headers.get("content-type") ?? "";
    if (type.includes("pdf")) throw new UserError("الرابط ملف PDF. افتحيه وانسخي النص والصقيه بالحقل الثاني.");
    if (!/text\/|html|xml/i.test(type)) throw new UserError("نوع الصفحة غير مدعوم.");

    return htmlToText(await readLimited(res)).slice(0, MAX_TEXT_CHARS);
  }

  throw new UserError("الرابط يحوّل عدة مرات، جرّب الرابط النهائي مباشرة.");
}