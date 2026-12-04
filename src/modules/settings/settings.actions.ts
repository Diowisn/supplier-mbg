"use server";

import { revalidatePath } from "next/cache";
import type { ActionState } from "@/lib/action-state";
import { formCheckbox, formValue } from "@/lib/action-state";
import { getSession } from "@/modules/auth/session";
import { settingsFormSchema } from "./settings.schema";
import { updateSettings } from "./settings.repository";

export async function saveSettingsAction(
  _previousState: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const session = await getSession();
  if (!session) {
    return { status: "error", message: "Sesi admin sudah berakhir." };
  }

  const parsed = settingsFormSchema.safeParse({
    catalogTitle: formValue(formData, "catalogTitle"),
    catalogSubtitle: formValue(formData, "catalogSubtitle"),
    companyName: formValue(formData, "companyName"),
    tagline: formValue(formData, "tagline"),
    description: formValue(formData, "description"),
    logoUrl: formValue(formData, "logoUrl"),
    city: formValue(formData, "city"),
    address: formValue(formData, "address"),
    phone: formValue(formData, "phone"),
    whatsapp: formValue(formData, "whatsapp"),
    email: formValue(formData, "email"),
    instagram: formValue(formData, "instagram"),
    validUntil: formValue(formData, "validUntil"),
    poCutoff: formValue(formData, "poCutoff"),
    deliveryWindow: formValue(formData, "deliveryWindow"),
    paymentTerms: formValue(formData, "paymentTerms"),
    returnPolicy: formValue(formData, "returnPolicy"),
    priceValidity: formValue(formData, "priceValidity"),
    bankName: formValue(formData, "bankName"),
    bankAccountNumber: formValue(formData, "bankAccountNumber"),
    bankAccountName: formValue(formData, "bankAccountName"),
    showPrices: formCheckbox(formData, "showPrices"),
    legalNote: formValue(formData, "legalNote"),
    termsText: formValue(formData, "termsText"),
  });

  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa kembali data pengaturan.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  await updateSettings(parsed.data);
  revalidatePath("/", "layout");
  revalidatePath("/cetak");
  revalidatePath("/admin");
  revalidatePath("/admin/pengaturan");

  return {
    status: "success",
    message: "Pengaturan katalog berhasil disimpan.",
  };
}
