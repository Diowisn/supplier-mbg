import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Tags } from "lucide-react";
import { ProductForm } from "@/modules/products/components/product-form";
import { listCategoriesWithCounts } from "@/modules/categories/category.repository";

export const metadata: Metadata = {
  title: "Tambah Produk",
};

export const dynamic = "force-dynamic";

export default async function NewProductPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const categories = await listCategoriesWithCounts();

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
          Tambah produk
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Masukkan produk baru ke katalog Dapur 25 Supplier.
        </p>
      </div>

      {categories.length === 0 ? (
        <div className="admin-card py-14 text-center">
          <Tags className="mx-auto size-10 text-brand-200" />
          <h2 className="mt-3 text-sm font-extrabold text-ink">
            Buat kategori terlebih dahulu
          </h2>
          <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-ink-soft">
            Produk harus berada dalam kategori. Tambahkan kategori, lalu kembali
            ke halaman ini.
          </p>
          <Link href="/admin/kategori/baru" className="btn-primary mt-5">
            Tambah kategori
          </Link>
        </div>
      ) : (
        <ProductForm
          categories={categories}
          defaultCategoryId={category}
        />
      )}
    </div>
  );
}
