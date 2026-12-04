import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CategoryForm } from "@/modules/categories/components/category-form";

export const metadata: Metadata = {
  title: "Tambah Kategori",
};

export default function NewCategoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/kategori"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft hover:text-brand"
        >
          <ArrowLeft className="size-3.5" />
          Kembali ke kategori
        </Link>
        <h1 className="mt-3 font-display text-3xl text-ink sm:text-4xl">
          Tambah kategori
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Buat kelompok produk baru untuk katalog Dapur 25 Supplier.
        </p>
      </div>

      <CategoryForm />
    </div>
  );
}
