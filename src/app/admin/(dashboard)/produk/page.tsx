import type { Metadata } from "next";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Package,
  Pencil,
  Plus,
  Search,
  SlidersHorizontal,
  Trash2,
} from "lucide-react";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { StatusBanner } from "@/components/ui/status-banner";
import { formatRupiah, priceUnitLabel } from "@/lib/utils";
import { listCategoriesWithCounts } from "@/modules/categories/category.repository";
import {
  deleteProductAction,
  toggleProductAction,
} from "@/modules/products/product.actions";
import { listProducts } from "@/modules/products/product.repository";

export const metadata: Metadata = {
  title: "Produk",
};

export const dynamic = "force-dynamic";

type SearchParams = {
  q?: string;
  category?: string;
  status?: string;
  state?: string;
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;
  const search = params.q?.trim() ?? "";
  const categoryId = params.category ?? "";
  const state = params.state ?? "";

  const [categories, products] = await Promise.all([
    listCategoriesWithCounts(),
    listProducts({
      search,
      categoryId: categoryId || undefined,
      includeInactive: true,
    }),
  ]);

  const filtered = products.filter((product) => {
    if (state === "active") return product.isActive;
    if (state === "inactive") return !product.isActive;
    if (state === "no-price") return product.price === null;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow text-brand">Daftar harga</span>
          <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            Produk
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            {filtered.length} produk ditemukan. Kelola harga, spesifikasi, dan
            status tampil.
          </p>
        </div>
        <Link href="/admin/produk/baru" className="btn-primary">
          <Plus className="size-4" />
          Tambah produk
        </Link>
      </div>

      <StatusBanner status={params.status} />

      <form
        method="GET"
        className="admin-card grid gap-3 md:grid-cols-[1.4fr_0.8fr_0.8fr_auto]"
      >
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-soft/50" />
          <input
            name="q"
            defaultValue={search}
            placeholder="Cari nama atau spesifikasi..."
            className="admin-input pl-10"
          />
        </div>
        <select
          name="category"
          defaultValue={categoryId}
          className="admin-input"
        >
          <option value="">Semua kategori</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.code} — {category.name}
            </option>
          ))}
        </select>
        <select name="state" defaultValue={state} className="admin-input">
          <option value="">Semua status</option>
          <option value="active">Aktif</option>
          <option value="inactive">Nonaktif</option>
          <option value="no-price">Harga menyusul</option>
        </select>
        <button type="submit" className="btn-dark">
          <SlidersHorizontal className="size-4" />
          Terapkan
        </button>
      </form>

      <div className="admin-card overflow-hidden p-0">
        {filtered.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <Package className="mx-auto size-10 text-brand-200" />
            <p className="mt-3 text-sm font-bold text-ink">
              Produk tidak ditemukan
            </p>
            <p className="mt-1 text-xs text-ink-soft">
              Ubah kata kunci atau tambahkan produk baru.
            </p>
            <Link href="/admin/produk/baru" className="btn-primary mt-5">
              <Plus className="size-4" />
              Tambah produk
            </Link>
          </div>
        ) : (
          <div className="max-w-full overflow-x-auto overscroll-x-contain">
            <table className="admin-table w-full min-w-[900px]">
              <thead>
                <tr>
                  <th>Produk</th>
                  <th>Kategori</th>
                  <th>Harga</th>
                  <th>Urutan</th>
                  <th>Status</th>
                  <th className="text-right">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <div className="flex items-center gap-3">
                        <div className="size-12 shrink-0 overflow-hidden rounded-lg bg-cream-deep">
                          {product.imageUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={product.imageUrl}
                              alt=""
                              className="size-full object-cover"
                            />
                          ) : (
                            <div className="flex size-full items-center justify-center text-brand-300">
                              <Package className="size-4" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <Link
                              href={`/admin/produk/${product.id}`}
                              className="font-bold text-ink hover:text-brand"
                            >
                              {product.name}
                            </Link>
                            {product.isFeatured ? (
                              <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-amber-700">
                                Unggulan
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-0.5 line-clamp-1 max-w-sm text-xs text-ink-soft">
                            {product.specification || "Tanpa spesifikasi"}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="whitespace-nowrap text-ink-soft">
                      <span className="mr-1.5 inline-flex size-5 items-center justify-center rounded bg-brand-50 text-[10px] font-extrabold text-brand">
                        {product.categoryCode}
                      </span>
                      {product.categoryName}
                    </td>
                    <td className="whitespace-nowrap">
                      <span
                        className={
                          product.price === null
                            ? "text-xs font-semibold text-amber-700"
                            : "font-extrabold text-ink"
                        }
                      >
                        {formatRupiah(product.price)}
                      </span>
                      <span className="text-[11px] text-ink-soft">
                        {product.price
                          ? priceUnitLabel(product.priceUnit)
                          : ""}
                      </span>
                    </td>
                    <td className="text-ink-soft">{product.sortOrder}</td>
                    <td>
                      <span
                        className={
                          product.isActive
                            ? "badge border-leaf/15 bg-leaf-soft text-leaf"
                            : "badge border-black/10 bg-cream-deep text-ink-soft"
                        }
                      >
                        {product.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>
                    <td>
                      <div className="flex items-center justify-end gap-1">
                        <form action={toggleProductAction}>
                          <input type="hidden" name="id" value={product.id} />
                          <input
                            type="hidden"
                            name="next"
                            value={String(!product.isActive)}
                          />
                          <button
                            type="submit"
                            className="btn-ghost p-2"
                            title={
                              product.isActive
                                ? "Nonaktifkan produk"
                                : "Aktifkan produk"
                            }
                          >
                            {product.isActive ? (
                              <EyeOff className="size-4" />
                            ) : (
                              <Eye className="size-4" />
                            )}
                          </button>
                        </form>
                        <Link
                          href={`/admin/produk/${product.id}`}
                          className="btn-ghost p-2"
                          title="Edit produk"
                        >
                          <Pencil className="size-4" />
                        </Link>
                        <form action={deleteProductAction}>
                          <input type="hidden" name="id" value={product.id} />
                          <ConfirmSubmit
                            message={`Hapus produk "${product.name}"? Tindakan ini tidak dapat dibatalkan.`}
                            className="btn-ghost p-2 hover:bg-red-50 hover:text-red-600"
                            title="Hapus produk"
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
