"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionState } from "@/lib/action-state";
import { formCheckbox, formValue } from "@/lib/action-state";
import { getSession } from "@/modules/auth/session";
import { categoryFormSchema } from "./category.schema";
import {
  countProductsInCategory,
  createCategory,
  deleteCategory,
  setCategoryActive,
  updateCategory,
} from "./category.repository";

function refreshCatalog() {
  revalidatePath("/", "layout");
  revalidatePath("/cetak");
  revalidatePath("/admin");
  revalidatePath("/admin/kategori");
  revalidatePath("/admin/produk");
}

async function assertAdmin() {
  const session = await getSession();
  if (!session) {
    return { ok: false as const, message: "Sesi admin sudah berakhir." };
  }
  return { ok: true as const };
}

export async function saveCategoryAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const auth = await assertAdmin();
  if (!auth.ok) return { status: "error", message: auth.message };

  const idValue = formValue(formData, "id");
  const parsed = categoryFormSchema.safeParse({
    id: idValue || undefined,
    code: formValue(formData, "code"),
    name: formValue(formData, "name"),
    description: formValue(formData, "description"),
    imageUrl: formValue(formData, "imageUrl"),
    sortOrder: formValue(formData, "sortOrder") || 0,
    isActive: formCheckbox(formData, "isActive"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa kembali data kategori.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.id) {
    await updateCategory(parsed.data.id, parsed.data);
  } else {
    await createCategory(parsed.data);
  }

  refreshCatalog();
  redirect(
    `/admin/kategori?status=${parsed.data.id ? "updated" : "created"}`,
  );
}

export async function deleteCategoryAction(formData: FormData) {
  const auth = await assertAdmin();
  if (!auth.ok) redirect("/admin/login");

  const id = formValue(formData, "id");
  if (!id) redirect("/admin/kategori?status=invalid");

  const total = await countProductsInCategory(id);
  if (total > 0) {
    redirect("/admin/kategori?status=has-products");
  }

  await deleteCategory(id);
  refreshCatalog();
  redirect("/admin/kategori?status=deleted");
}

export async function toggleCategoryAction(formData: FormData) {
  const auth = await assertAdmin();
  if (!auth.ok) redirect("/admin/login");

  const id = formValue(formData, "id");
  const next = formValue(formData, "next") === "true";
  if (!id) redirect("/admin/kategori?status=invalid");

  await setCategoryActive(id, next);
  refreshCatalog();
  redirect("/admin/kategori?status=updated");
}
