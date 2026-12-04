import { sql } from "drizzle-orm";
import { categories, products, settings } from "./schema";
import { seedCategories, seedSettings } from "./seed-data";
import type { AppDatabase } from "./index";

export async function seedDatabase(db: AppDatabase) {
  const [{ total }] = await db
    .select({ total: sql<number>`count(*)::int` })
    .from(categories);

  await db.insert(settings).values(seedSettings).onConflictDoNothing();

  if (total > 0) {
    return;
  }

  for (const category of seedCategories) {
    const [createdCategory] = await db
      .insert(categories)
      .values({
        code: category.code,
        name: category.name,
        slug: category.slug,
        description: category.description,
        imageUrl: category.imageUrl,
      })
      .returning({ id: categories.id });

    if (!createdCategory) {
      continue;
    }

    await db.insert(products).values(
      category.products.map((product, index) => ({
        categoryId: createdCategory.id,
        name: product.name,
        specification: product.specification,
        price: product.price,
        priceUnit: product.priceUnit,
        isFeatured: product.isFeatured ?? false,
        sortOrder: index + 1,
      })),
    );
  }
}
