"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/actions";
import { buttonClass } from "@/components/ui/Button";

const inputClass = "min-h-12 w-full rounded-xl border border-line bg-white px-4 font-medium";

export function LoginForm() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, {});

  return (
    <form action={action} className="grid gap-4">
      <label className="flex flex-col gap-2 text-small font-semibold">
        البريد الإلكتروني
        <input name="email" type="email" required autoComplete="username" dir="ltr" className={inputClass} />
      </label>
      <label className="flex flex-col gap-2 text-small font-semibold">
        كلمة المرور
        <input name="password" type="password" required autoComplete="current-password" dir="ltr" className={inputClass} />
      </label>
      {state.error && (
        <p role="alert" className="text-small font-semibold text-[#a33532]">
          {state.error}
        </p>
      )}
      <button type="submit" disabled={pending} className={buttonClass("primary")}>
        {pending ? "جاري الدخول..." : "دخول"}
      </button>
    </form>
  );
}