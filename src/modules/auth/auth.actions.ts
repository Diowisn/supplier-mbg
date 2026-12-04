"use server";

import { redirect } from "next/navigation";
import type { ActionState } from "@/lib/action-state";
import { authenticate } from "./auth.service";
import { createSession, destroySession } from "./session";

export async function loginAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");

  const result = authenticate(username, password);

  if (!result.ok) {
    return { status: "error", message: result.message };
  }

  await createSession(result.username);
  redirect("/admin");
}

export async function logoutAction() {
  await destroySession();
  redirect("/admin/login");
}
