import type { Metadata } from "next";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "دخول الأدمن" };

export default function AdminLoginPage() {
  return (
    <div className="mx-auto max-w-md pt-6 sm:pt-12">
      <div className="rounded-2xl border border-line bg-white p-6 sm:p-8">
        <h1 className="mb-6 text-heading font-bold">دخول الأدمن</h1>
        <LoginForm />
      </div>
    </div>
  );
}