"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { checkCredentials, createSession, destroySession, requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseScholarshipForm, type FormState } from "@/lib/scholarship-form";

export type LoginState = { error?: string };

export async function login(_prev: LoginState, formData: FormData): Promise<LoginState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  if (!checkCredentials(email, password)) {
    await new Promise((resolve) => setTimeout(resolve, 800)); // إبطاء محاولات التخمين
    return { error: "البريد الإلكتروني أو كلمة المرور غير صحيحة." };
  }

  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

// id = null للإضافة، ومعرّف المنحة للتعديل
export async function saveScholarship(
  id: string | null,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireAdmin();

  const { errors, values, data } = parseScholarshipForm(formData);
  if (!data) return { errors, values };

  const clash = await prisma.scholarship.findUnique({
    where: { slug: data.slug },
    select: { id: true },
  });
  if (clash && clash.id !== id) {
    return { errors: { slug: "هذا الرابط مستخدم لمنحة أخرى." }, values };
  }

  if (id) await prisma.scholarship.update({ where: { id }, data });
  else await prisma.scholarship.create({ data });

  updateTag("scholarships");
  redirect("/admin");
}

export async function setPublished(id: string, published: boolean) {
  await requireAdmin();
  await prisma.scholarship.update({ where: { id }, data: { published } });
  updateTag("scholarships");
}

export async function deleteScholarship(id: string) {
  await requireAdmin();
  await prisma.scholarship.delete({ where: { id } });
  updateTag("scholarships");
}