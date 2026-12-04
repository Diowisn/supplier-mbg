import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { settings } from "@/db/schema";
import { seedSettings } from "@/db/seed-data";
import type { SettingsFormValues } from "./settings.schema";
import { parseTermsText } from "./settings.schema";

export async function getSettings() {
  const db = await getDb();
  const [row] = await db
    .select()
    .from(settings)
    .where(eq(settings.id, 1))
    .limit(1);

  if (row) return row;

  const [created] = await db
    .insert(settings)
    .values(seedSettings)
    .onConflictDoNothing()
    .returning();

  if (created) return created;

  const [fallback] = await db
    .select()
    .from(settings)
    .where(eq(settings.id, 1))
    .limit(1);

  return fallback;
}

export async function updateSettings(values: SettingsFormValues) {
  const db = await getDb();
  const data = {
    catalogTitle: values.catalogTitle,
    catalogSubtitle: values.catalogSubtitle,
    companyName: values.companyName,
    tagline: values.tagline,
    description: values.description,
    logoUrl: values.logoUrl,
    city: values.city,
    address: values.address,
    phone: values.phone,
    whatsapp: values.whatsapp,
    email: values.email,
    instagram: values.instagram,
    validUntil: values.validUntil,
    poCutoff: values.poCutoff,
    deliveryWindow: values.deliveryWindow,
    paymentTerms: values.paymentTerms,
    returnPolicy: values.returnPolicy,
    priceValidity: values.priceValidity,
    bankName: values.bankName,
    bankAccountNumber: values.bankAccountNumber,
    bankAccountName: values.bankAccountName,
    showPrices: values.showPrices,
    legalNote: values.legalNote,
    terms: parseTermsText(values.termsText),
    updatedAt: new Date(),
  };

  await db
    .insert(settings)
    .values({ id: 1, ...data })
    .onConflictDoUpdate({ target: settings.id, set: data });

  return getSettings();
}
