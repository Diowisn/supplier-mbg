import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { CategoryForm } from "@/modules/categories/components/category-form";
import { getCategoryById } from "@/modules/categories/category.repository";

export const metadata: Metadata = {
  title: "Edit Kategori",
};

export const dynamic = "force-dynamic";

export default async function EditCategoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const category = await getCategoryById(id);

  if (!category) notFound();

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
          Edit kategori
        </h1>
        <p className="mt-2 text-sm text-ink-soft">
          Perbarui informasi kategori {category.name}.
        </p>
      </div>

      <CategoryForm category={category} />
    </div>
  );
}
