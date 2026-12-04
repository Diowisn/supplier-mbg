import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/modules/products/components/product-form";
import { getProductById } from "@/modules/products/product.repository";
import { listCategoriesWithCounts } from "@/modules/categories/category.repository";

export const metadata: Metadata = {
  title: "Edit Produk",
};

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [product, categories] = await Promise.all([
    getProductById(id),
    listCategoriesWithCounts(),
  ]);

  if (!product) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/produk"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft hover:text-brand"
        >
          <ArrowLeft className="size-3.5" />
          Kembali ke produk
        </Link>
        <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
          Edit produk
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Perbarui data {product.name} di katalog.
        </p>
      </div>

      <ProductForm product={product} categories={categories} />
    </div>
  );
}
