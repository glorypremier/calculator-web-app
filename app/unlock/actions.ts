"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { GATE_COOKIE, gateToken, sha256 } from "@/lib/gate";

export async function unlock(
  _wrong: boolean,
  formData: FormData,
): Promise<boolean> {
  const token = await gateToken();
  if (!token) redirect("/");

  const submitted = await sha256(String(formData.get("password") ?? ""));
  if (submitted !== token) return true;

  (await cookies()).set(GATE_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  redirect("/");
}
