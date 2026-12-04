import type { LegalDocument, Product, Settings } from "@/db/schema";
import { listCategories } from "@/modules/categories/category.repository";
import { listLegalDocuments } from "@/modules/legal/legal.repository";
import { listAllActiveProducts } from "@/modules/products/product.repository";
import { getSettings } from "@/modules/settings/settings.repository";

export type CatalogCategory = {
  id: string;
  code: string;
  name: string;
  slug: string;
  description: string | null;
  imageUrl: string | null;
  products: Product[];
};

export type CatalogData = {
  settings: Settings;
  categories: CatalogCategory[];
  legalDocuments: LegalDocument[];
  stats: {
    categoryCount: number;
    productCount: number;
    featuredCount: number;
    priceRange: { min: number; max: number } | null;
  };
  updatedAt: Date | null;
};

export async function getCatalogData(): Promise<CatalogData> {
  const [categories, products, settings, legalDocuments] = await Promise.all([
    listCategories(),
    listAllActiveProducts(),
    getSettings(),
    listLegalDocuments(),
  ]);

  if (!settings) {
    throw new Error("Pengaturan katalog tidak ditemukan.");
  }

  const grouped = new Map<string, Product[]>();
  for (const product of products) {
    grouped.set(product.categoryId, [
      ...(grouped.get(product.categoryId) ?? []),
      product,
    ]);
  }

  const catalogCategories = categories.map((category) => ({
    id: category.id,
    code: category.code,
    name: category.name,
    slug: category.slug,
    description: category.description,
    imageUrl: category.imageUrl,
    products: grouped.get(category.id) ?? [],
  }));

  const prices = products
    .map((product) => product.price)
    .filter((price): price is number => price !== null);

  return {
    settings,
    categories: catalogCategories,
    legalDocuments,
    stats: {
      categoryCount: catalogCategories.length,
      productCount: products.length,
      featuredCount: products.filter((product) => product.isFeatured).length,
      priceRange: prices.length
        ? { min: Math.min(...prices), max: Math.max(...prices) }
        : null,
    },
    updatedAt:
      products
        .map((product) => product.updatedAt)
        .sort((a, b) => b.getTime() - a.getTime())[0] ?? null,
  };
}
