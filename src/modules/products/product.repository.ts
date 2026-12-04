import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { getDb } from "@/db";
import { categories, products } from "@/db/schema";
import type { ProductFormValues } from "./product.schema";

type ProductFilters = {
  search?: string;
  categoryId?: string;
  includeInactive?: boolean;
};

export async function listProducts(filters: ProductFilters = {}) {
  const db = await getDb();
  const conditions = [];

  if (!filters.includeInactive) {
    conditions.push(eq(products.isActive, true));
  }

  if (filters.categoryId) {
    conditions.push(eq(products.categoryId, filters.categoryId));
  }

  if (filters.search) {
    conditions.push(
      or(
        ilike(products.name, `%${filters.search}%`),
        ilike(products.specification, `%${filters.search}%`),
      ),
    );
  }

  return db
    .select({
      id: products.id,
      categoryId: products.categoryId,
      categoryName: categories.name,
      categoryCode: categories.code,
      name: products.name,
      specification: products.specification,
      price: products.price,
      priceUnit: products.priceUnit,
      imageUrl: products.imageUrl,
      isFeatured: products.isFeatured,
      isActive: products.isActive,
      sortOrder: products.sortOrder,
      updatedAt: products.updatedAt,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .where(conditions.length ? and(...conditions) : undefined)
    .orderBy(
      asc(categories.sortOrder),
      asc(products.sortOrder),
      asc(products.name),
    );
}

export async function listAllActiveProducts() {
  const db = await getDb();
  return db
    .select()
    .from(products)
    .where(eq(products.isActive, true))
    .orderBy(asc(products.sortOrder), asc(products.name));
}

export async function getProductById(id: string) {
  const db = await getDb();
  const [product] = await db
    .select()
    .from(products)
    .where(eq(products.id, id))
    .limit(1);
  return product ?? null;
}

export async function createProduct(values: ProductFormValues) {
  const db = await getDb();
  const [product] = await db
    .insert(products)
    .values({
      categoryId: values.categoryId,
      name: values.name,
      specification: values.specification,
      price: values.price,
      priceUnit: values.priceUnit,
      imageUrl: values.imageUrl,
      isFeatured: values.isFeatured,
      isActive: values.isActive,
      sortOrder: values.sortOrder,
    })
    .returning();
  return product;
}

export async function updateProduct(id: string, values: ProductFormValues) {
  const db = await getDb();
  const [product] = await db
    .update(products)
    .set({
      categoryId: values.categoryId,
      name: values.name,
      specification: values.specification,
      price: values.price,
      priceUnit: values.priceUnit,
      imageUrl: values.imageUrl,
      isFeatured: values.isFeatured,
      isActive: values.isActive,
      sortOrder: values.sortOrder,
      updatedAt: new Date(),
    })
    .where(eq(products.id, id))
    .returning();
  return product;
}

export async function deleteProduct(id: string) {
  const db = await getDb();
  await db.delete(products).where(eq(products.id, id));
}

export async function setProductActive(id: string, isActive: boolean) {
  const db = await getDb();
  await db
    .update(products)
    .set({ isActive, updatedAt: new Date() })
    .where(eq(products.id, id));
}

export async function getProductStats() {
  const db = await getDb();
  const [row] = await db
    .select({
      total: sql<number>`count(*)::int`,
      active: sql<number>`count(*) filter (where ${products.isActive} = true)::int`,
      featured: sql<number>`count(*) filter (where ${products.isFeatured} = true)::int`,
      withoutPrice: sql<number>`count(*) filter (where ${products.price} is null)::int`,
    })
    .from(products);
  return row ?? { total: 0, active: 0, featured: 0, withoutPrice: 0 };
}

export async function listRecentProducts(limit = 5) {
  const db = await getDb();
  return db
    .select({
      id: products.id,
      name: products.name,
      price: products.price,
      priceUnit: products.priceUnit,
      isActive: products.isActive,
      categoryName: categories.name,
      updatedAt: products.updatedAt,
    })
    .from(products)
    .innerJoin(categories, eq(products.categoryId, categories.id))
    .orderBy(desc(products.updatedAt))
    .limit(limit);
}
