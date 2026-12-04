import { asc, eq } from "drizzle-orm";
import { getDb } from "@/db";
import { legalDocuments } from "@/db/schema";
import type { LegalDocumentValues } from "./legal.schema";

export async function listLegalDocuments(includeInactive = false) {
  const db = await getDb();
  const query = db.select().from(legalDocuments);

  if (!includeInactive) {
    return query
      .where(eq(legalDocuments.isActive, true))
      .orderBy(asc(legalDocuments.sortOrder), asc(legalDocuments.name));
  }

  return query.orderBy(
    asc(legalDocuments.sortOrder),
    asc(legalDocuments.name),
  );
}

export async function createLegalDocument(values: LegalDocumentValues) {
  const db = await getDb();
  const [document] = await db
    .insert(legalDocuments)
    .values({
      name: values.name,
      fileUrl: values.fileUrl,
      sortOrder: values.sortOrder,
      isActive: values.isActive,
    })
    .returning();
  return document;
}

export async function updateLegalDocument(
  id: string,
  values: LegalDocumentValues,
) {
  const db = await getDb();
  const [document] = await db
    .update(legalDocuments)
    .set({
      name: values.name,
      fileUrl: values.fileUrl,
      sortOrder: values.sortOrder,
      isActive: values.isActive,
    })
    .where(eq(legalDocuments.id, id))
    .returning();
  return document;
}

export async function deleteLegalDocument(id: string) {
  const db = await getDb();
  await db.delete(legalDocuments).where(eq(legalDocuments.id, id));
}
