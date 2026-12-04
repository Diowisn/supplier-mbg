"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionState } from "@/lib/action-state";
import { formCheckbox, formValue } from "@/lib/action-state";
import { getSession } from "@/modules/auth/session";
import { legalDocumentSchema } from "./legal.schema";
import {
  createLegalDocument,
  deleteLegalDocument,
  updateLegalDocument,
} from "./legal.repository";

async function assertAdmin() {
  const session = await getSession();
  if (!session) {
    return { ok: false as const, message: "Sesi admin sudah berakhir." };
  }
  return { ok: true as const };
}

export async function saveLegalDocumentAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const auth = await assertAdmin();
  if (!auth.ok) return { status: "error", message: auth.message };

  const idValue = formValue(formData, "id");
  const parsed = legalDocumentSchema.safeParse({
    id: idValue || undefined,
    name: formValue(formData, "name"),
    fileUrl: formValue(formData, "fileUrl"),
    sortOrder: formValue(formData, "sortOrder") || 0,
    isActive: formCheckbox(formData, "isActive"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa kembali data legalitas.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.id) {
    await updateLegalDocument(parsed.data.id, parsed.data);
  } else {
    await createLegalDocument(parsed.data);
  }

  revalidatePath("/", "layout");
  revalidatePath("/cetak");
  revalidatePath("/admin/legalitas");
  redirect("/admin/legalitas?status=saved");
}

export async function deleteLegalDocumentAction(formData: FormData) {
  const auth = await assertAdmin();
  if (!auth.ok) redirect("/admin/login");

  const id = formValue(formData, "id");
  if (!id) redirect("/admin/legalitas?status=invalid");

  await deleteLegalDocument(id);
  revalidatePath("/", "layout");
  revalidatePath("/cetak");
  revalidatePath("/admin/legalitas");
  redirect("/admin/legalitas?status=deleted");
}
