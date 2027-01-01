"use server";

import { redirect } from "next/navigation";
import { removeAuthCookie, safeEqual, setAuthCookie } from "@/lib/auth";

export async function loginAction(
  _previous: { error?: string },
  formData: FormData
): Promise<{ error?: string }> {
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminPassword) {
    console.error("ADMIN_PASSWORD is not set in the environment variables");
    return { error: "The admin password is not set up on the server yet." };
  }

  if (!safeEqual(String(formData.get("password") ?? ""), adminPassword)) {
    // Slow down password guessing
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return { error: "Wrong password. Check it and try again." };
  }

  await setAuthCookie();
  redirect("/admin/helpers");
}

export async function logoutAction() {
  await removeAuthCookie();
  redirect("/admin");
}
