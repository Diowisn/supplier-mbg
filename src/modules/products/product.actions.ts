"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { ActionState } from "@/lib/action-state";
import { formCheckbox, formValue } from "@/lib/action-state";
import { getSession } from "@/modules/auth/session";
import { productFormSchema } from "./product.schema";
import {
  createProduct,
  deleteProduct,
  setProductActive,
  updateProduct,
} from "./product.repository";

function refreshCatalog() {
  revalidatePath("/", "layout");
  revalidatePath("/cetak");
  revalidatePath("/admin");
  revalidatePath("/admin/produk");
  revalidatePath("/admin/kategori");
}

async function assertAdmin() {
  const session = await getSession();
  if (!session) {
    return { ok: false as const, message: "Sesi admin sudah berakhir." };
  }
  return { ok: true as const };
}

export async function saveProductAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const auth = await assertAdmin();
  if (!auth.ok) return { status: "error", message: auth.message };

  const idValue = formValue(formData, "id");
  const parsed = productFormSchema.safeParse({
    id: idValue || undefined,
    categoryId: formValue(formData, "categoryId"),
    name: formValue(formData, "name"),
    specification: formValue(formData, "specification"),
    price: formValue(formData, "price"),
    priceUnit: formValue(formData, "priceUnit"),
    imageUrl: formValue(formData, "imageUrl"),
    isFeatured: formCheckbox(formData, "isFeatured"),
    isActive: formCheckbox(formData, "isActive"),
    sortOrder: formValue(formData, "sortOrder") || 0,
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa kembali data produk.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.id) {
    await updateProduct(parsed.data.id, parsed.data);
  } else {
    await createProduct(parsed.data);
  }

  refreshCatalog();
  redirect(`/admin/produk?status=${parsed.data.id ? "updated" : "created"}`);
}

export async function deleteProductAction(formData: FormData) {
  const auth = await assertAdmin();
  if (!auth.ok) redirect("/admin/login");

  const id = formValue(formData, "id");
  if (!id) redirect("/admin/produk?status=invalid");

  await deleteProduct(id);
  refreshCatalog();
  redirect("/admin/produk?status=deleted");
}

export async function toggleProductAction(formData: FormData) {
  const auth = await assertAdmin();
  if (!auth.ok) redirect("/admin/login");

  const id = formValue(formData, "id");
  const next = formValue(formData, "next") === "true";
  if (!id) redirect("/admin/produk?status=invalid");

  await setProductActive(id, next);
  refreshCatalog();
  redirect("/admin/produk?status=updated");
}
