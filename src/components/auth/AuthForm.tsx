"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
import { authClient } from "@/lib/auth-client";

const inputClass = "min-h-12 w-full rounded-xl border border-line bg-white px-4 font-medium";

function translateError(error: { message?: string; status?: number }, register: boolean) {
  const msg = (error.message ?? "").toLowerCase();
  if (error.status === 429) return "محاولات كثيرة، انتظر قليلاً ثم أعد المحاولة.";
  if (msg.includes("exist")) return "هذا البريد مسجّل مسبقاً. جرّب تسجيل الدخول.";
  if (msg.includes("short")) return "كلمة المرور قصيرة، لازم 8 أحرف على الأقل.";
  if (msg.includes("invalid")) {
    return register ? "تحقق من البريد وكلمة المرور." : "البريد الإلكتروني أو كلمة المرور غير صحيحة.";
  }
  return register ? "تعذّر إنشاء الحساب، أعد المحاولة." : "تعذّر تسجيل الدخول، أعد المحاولة.";
}

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const router = useRouter();
  const { data: session } = authClient.useSession();
  const isRegister = mode === "register";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  // إذا كان مسجّل دخول أصلاً ما في داعي للصفحة
  useEffect(() => {
    if (session) router.replace("/");
  }, [session, router]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setPending(true);

    const result = isRegister
      ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
      : await authClient.signIn.email({ email: email.trim(), password });

    setPending(false);
    if (result.error) {
      setError(translateError(result.error, isRegister));
      return;
    }
    router.replace("/");
    router.refresh();
  }

  return (
    <div className="mx-auto max-w-md pt-4 sm:pt-10">
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h1 className="mb-2 text-heading font-bold">{isRegister ? "إنشاء حساب" : "تسجيل الدخول"}</h1>
        <p className="mb-6 text-muted">
          {isRegister
            ? "احفظ المنح المفضلة وارجع لها من أي جهاز."
            : "أهلاً بعودتك! سجّل دخولك لتصل لمحفوظاتك."}
        </p>

        <form onSubmit={onSubmit} className="grid gap-4">
          {isRegister && (
            <label className="flex flex-col gap-2 text-small font-semibold">
              الاسم
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                maxLength={80}
                autoComplete="name"
                className={inputClass}
              />
            </label>
          )}
          <label className="flex flex-col gap-2 text-small font-semibold">
            البريد الإلكتروني
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              dir="ltr"
              className={inputClass}
            />
          </label>
          <label className="flex flex-col gap-2 text-small font-semibold">
            كلمة المرور
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={8}
              autoComplete={isRegister ? "new-password" : "current-password"}
              dir="ltr"
              className={inputClass}
            />
            {isRegister && <span className="font-normal text-muted">8 أحرف على الأقل.</span>}
          </label>

          {error && (
            <p role="alert" className="text-small font-semibold text-[#a33532]">
              {error}
            </p>
          )}

          <button type="submit" disabled={pending} className={buttonClass("primary")}>
            {pending ? "لحظة..." : isRegister ? "إنشاء الحساب" : "دخول"}
          </button>
        </form>

        <p className="mt-6 text-center text-small text-muted">
          {isRegister ? "هل لديك حساب؟" : "لا تملك حساباً؟"}{" "}
          <Link href={isRegister ? "/login" : "/register"} className="font-semibold text-pine hover:underline">
            {isRegister ? "سجّل دخولك" : "أنشئ حساباً"}
          </Link>
        </p>
      </div>
    </div>
  );
}