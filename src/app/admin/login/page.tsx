import type { Metadata } from "next";
import { BackLink } from "@/components/admin/BackLink";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "دخول الأدمن" };

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-md pt-2 sm:pt-8">
      <BackLink href="/">العودة إلى الموقع</BackLink>
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h1 className="mb-6 text-heading font-bold">دخول الأدمن</h1>
        <LoginForm />
      </div>
    </div>
  );
}