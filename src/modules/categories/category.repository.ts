import { asc, eq, getTableColumns, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { categories, products } from "@/db/schema";
import type { CategoryFormValues } from "./category.schema";

export type CategoryWithCount = Awaited<
  ReturnType<typeof listCategoriesWithCounts>
>[number];

export async function listCategories(includeInactive = false) {
  const db = await getDb();
  const query = db.select().from(categories);

  if (!includeInactive) {
    return query
      .where(eq(categories.isActive, true))
      .orderBy(asc(categories.sortOrder), asc(categories.code));
  }

  return query.orderBy(asc(categories.sortOrder), asc(categories.code));
}

export async function listCategoriesWithCounts() {
  const db = await getDb();
  const counts = db
    .select({
      categoryId: products.categoryId,
      total: sql<number>`count(*)::int`.as("total"),
    })
    .from(products)
    .groupBy(products.categoryId)
    .as("counts");

  return db
    .select({
      ...getTableColumns(categories),
      productCount: sql<number>`coalesce(${counts.total}, 0)::int`,
    })
    .from(categories)
    .leftJoin(counts, eq(categories.id, counts.categoryId))
    .orderBy(asc(categories.sortOrder), asc(categories.code));
}

export async function getCategoryById(id: string) {
  const db = await getDb();
  const [category] = await db
    .select()
    .from(categories)
    .where(eq(categories.id, id))
    .limit(1);
  return category ?? null;
}

export async function createCategory(values: CategoryFormValues) {
  const db = await getDb();
  const [category] = await db
    .insert(categories)
    .values({
      code: values.code,
      name: values.name,
      slug: `${values.code.toLowerCase()}-${Date.now().toString(36)}`,
      description: values.description,
      imageUrl: values.imageUrl,
      sortOrder: values.sortOrder,
      isActive: values.isActive,
    })
    .returning();
  return category;
}

export async function updateCategory(id: string, values: CategoryFormValues) {
  const db = await getDb();
  const [category] = await db
    .update(categories)
    .set({
      code: values.code,
      name: values.name,
      description: values.description,
      imageUrl: values.imageUrl,
      sortOrder: values.sortOrder,
      isActive: values.isActive,
      updatedAt: new Date(),
    })
    .where(eq(categories.id, id))
    .returning();
  return category;
}

export async function deleteCategory(id: string) {
  const db = await getDb();
  await db.delete(categories).where(eq(categories.id, id));
}

export async function countProductsInCategory(id: string) {
  const db = await getDb();
  const [result] = await db
    .select({ total: sql<number>`count(*)::int` })
    .from(products)
    .where(eq(products.categoryId, id));
  return result?.total ?? 0;
}

export async function setCategoryActive(id: string, isActive: boolean) {
  const db = await getDb();
  await db
    .update(categories)
    .set({ isActive, updatedAt: new Date() })
    .where(eq(categories.id, id));
}
