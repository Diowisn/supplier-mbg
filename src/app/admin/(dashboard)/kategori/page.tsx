import type { Metadata } from "next";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Pencil,
  Plus,
  Tags,
  Trash2,
} from "lucide-react";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { StatusBanner } from "@/components/ui/status-banner";
import {
  deleteCategoryAction,
  toggleCategoryAction,
} from "@/modules/categories/category.actions";
import { listCategoriesWithCounts } from "@/modules/categories/category.repository";

export const metadata: Metadata = {
  title: "Kategori Produk",
};

export const dynamic = "force-dynamic";

export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const categories = await listCategoriesWithCounts();

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow text-brand">Struktur katalog</span>
          <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            Kategori produk
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Kelompokkan produk agar katalog mudah dipindai tim pengadaan SPPG.
          </p>
        </div>
        <Link href="/admin/kategori/baru" className="btn-primary">
          <Plus className="size-4" />
          Tambah kategori
        </Link>
      </div>

      <StatusBanner status={status} />

      <div className="admin-card overflow-hidden p-0">
        <div className="flex items-center justify-between gap-3 border-b border-black/[0.06] px-5 py-4">
          <div className="flex items-center gap-2">
            <Tags className="size-4 text-brand" />
            <h2 className="text-sm font-extrabold text-ink">
              {categories.length} kategori
            </h2>
          </div>
          <Link
            href="/"
            target="_blank"
            className="text-xs font-bold text-brand hover:text-brand-700"
          >
            Preview katalog
          </Link>
        </div>

        {categories.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <Tags className="mx-auto size-10 text-brand-200" />
            <p className="mt-3 text-sm font-bold text-ink">
              Belum ada kategori
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              Tambahkan kategori pertama untuk mulai menyusun katalog.
            </p>
            <Link
              href="/admin/kategori/baru"
              className="btn-primary mt-5"
            >
              <Plus className="size-4" />
              Tambah kategori
            </Link>
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto overscroll-x-contain">
            <table className="admin-table w-full min-w-[780px]">
              <thead>
                <tr>
                  <th>Kategori</th>
                  <th>Produk</th>
                  <th>Urutan</th>
                  <th>Status</th>
                  <th className="text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {categories.map((category) => (
                  <tr key={category.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
                          {category.imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={category.imageUrl}
                              alt=""
                              className="size-full object-cover"
                            />
                          ) : (
                            <div className="flex size-full items-center justify-center text-brand-300">
                              <Tags className="size-5" />
                            </div>
                          )}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="flex size-6 items-center justify-center rounded-md bg-brand-50 text-[11px] font-extrabold text-brand">
                              {category.code}
                            </span>
                            <Link
                              href={`/admin/kategori/${category.id}`}
                              className="font-bold text-ink hover:text-brand"
                            >
                              {category.name}
                            </Link>
                          </div>
                          <p className="mt-1 line-clamp-1 max-w-md text-xs text-ink-soft">
                            {category.description || "Tanpa deskripsi"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="font-bold text-ink">
                        {category.productCount}
                      </span>{" "}
                      <span className="text-xs text-ink-soft">produk</span>
                    </td>
                    <td className="text-ink-soft">{category.sortOrder}</td>
                    <td>
                      <span
                        className={
                          category.isActive
                            ? "badge border-leaf/15 bg-leaf-soft text-leaf"
                            : "badge border-black/10 bg-cream-deep text-ink-soft"
                        }
                      >
                        {category.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-1">
                        <form action={toggleCategoryAction}>
                          <input
                            type="hidden"
                            name="id"
                            value={category.id}
                          />
                          <input
                            type="hidden"
                            name="next"
                            value={String(!category.isActive)}
                          />
                          <button
                            type="submit"
                            className="btn-ghost p-2"
                            title={
                              category.isActive
                                ? "Sembunyikan dari katalog"
                                : "Tampilkan di katalog"
                            }
                          >
                            {category.isActive ? (
                              <EyeOff className="size-4" />
                            ) : (
                              <Eye className="size-4" />
                            )}
                          </button>
                        </form>
                        <Link
                          href={`/admin/kategori/${category.id}`}
                          className="btn-ghost p-2"
                          title="Edit kategori"
                        >
                          <Pencil className="size-4" />
                        </Link>
                        <form action={deleteCategoryAction}>
                          <input
                            type="hidden"
                            name="id"
                            value={category.id}
                          />
                          <ConfirmSubmit
                            message={`Hapus kategori "${category.name}"? Tindakan ini tidak dapat dibatalkan.`}
                            className="btn-ghost p-2 hover:bg-red-50 hover:text-red-600"
                            title="Hapus kategori"
                          >
                            <Trash2 className="size-4" />
                          </ConfirmSubmit>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
