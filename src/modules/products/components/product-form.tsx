"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AlertCircle, ArrowLeft, Info } from "lucide-react";
import { ImageUploadField } from "@/components/ui/image-upload-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { initialActionState } from "@/lib/action-state";
import type { Product } from "@/db/schema";
import type { CategoryWithCount } from "@/modules/categories/category.repository";
import { saveProductAction } from "../product.actions";

type ProductFormProps = {
  product?: Product | null;
  categories: CategoryWithCount[];
  defaultCategoryId?: string;
};

export function ProductForm({
  product,
  categories,
  defaultCategoryId,
}: ProductFormProps) {
  const [state, formAction] = useActionState(
    saveProductAction,
    initialActionState,
  );

  return (
    <form action={formAction} className="space-y-5">
      {product ? <input type="hidden" name="id" value={product.id} /> : null}

      {state.status === "error" ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.message}</span>
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.4fr_0.6fr]">
        <div className="space-y-5">
          <section className="admin-card space-y-4">
            <div>
              <h2 className="text-sm font-extrabold text-ink">
                Informasi produk
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Data ini akan tampil pada katalog dan halaman cetak.
              </p>
            </div>

            <div>
              <label htmlFor="name" className="admin-label">
                Nama produk
              </label>
              <input
                id="name"
                name="name"
                required
                maxLength={180}
                defaultValue={product?.name ?? ""}
                placeholder="Contoh: Bakso Ayam"
                className="admin-input"
              />
              {state.fieldErrors?.name ? (
                <p className="mt-1 text-[11px] text-red-600">
                  {state.fieldErrors.name[0]}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="categoryId" className="admin-label">
                Kategori
              </label>
              <select
                id="categoryId"
                name="categoryId"
                required
                defaultValue={
                  product?.categoryId ??
                  defaultCategoryId ??
                  categories[0]?.id ??
                  ""
                }
                className="admin-input"
              >
                <option value="" disabled>
                  Pilih kategori
                </option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.code} — {category.name}
                  </option>
                ))}
              </select>
              {state.fieldErrors?.categoryId ? (
                <p className="mt-1 text-[11px] text-red-600">
                  {state.fieldErrors.categoryId[0]}
                </p>
              ) : null}
            </div>

            <div>
              <label htmlFor="specification" className="admin-label">
                Spesifikasi
              </label>
              <textarea
                id="specification"
                name="specification"
                rows={3}
                maxLength={1000}
                defaultValue={product?.specification ?? ""}
                placeholder="Contoh: Full daging ayam, size standar MBG, isi 50 butir"
                className="admin-input resize-y"
              />
            </div>
          </section>

          <section className="admin-card space-y-4">
            <div>
              <h2 className="text-sm font-extrabold text-ink">Harga</h2>
              <p className="mt-1 text-xs text-ink-soft">
                Kosongkan harga jika masih menyesuaikan pasar. Katalog akan
                menampilkan “Tanya harga”.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="price" className="admin-label">
                  Harga (Rp)
                </label>
                <input
                  id="price"
                  name="price"
                  type="number"
                  min={0}
                  step={100}
                  defaultValue={product?.price ?? ""}
                  placeholder="26000"
                  className="admin-input"
                />
                {state.fieldErrors?.price ? (
                  <p className="mt-1 text-[11px] text-red-600">
                    {state.fieldErrors.price[0]}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="priceUnit" className="admin-label">
                  Satuan
                </label>
                <input
                  id="priceUnit"
                  name="priceUnit"
                  list="price-units"
                  maxLength={32}
                  defaultValue={product?.priceUnit ?? ""}
                  placeholder="pack"
                  className="admin-input"
                />
                <datalist id="price-units">
                  <option value="kg" />
                  <option value="pcs" />
                  <option value="pack" />
                  <option value="pouch" />
                  <option value="krat" />
                  <option value="karton" />
                </datalist>
              </div>
            </div>
          </section>

          <section className="admin-card">
            <ImageUploadField
              name="imageUrl"
              label="Foto produk (opsional)"
              defaultValue={product?.imageUrl}
              helpText="Foto asli sangat disarankan untuk beef slice, fillet ikan, dan roti. Maksimal 6 MB."
            />
          </section>
        </div>

        <aside className="space-y-5">
          <section className="admin-card space-y-4">
            <h2 className="text-sm font-extrabold text-ink">
              Pengaturan tampilan
            </h2>

            <div>
              <label htmlFor="sortOrder" className="admin-label">
                Urutan dalam kategori
              </label>
              <input
                id="sortOrder"
                name="sortOrder"
                type="number"
                min={0}
                max={9999}
                defaultValue={product?.sortOrder ?? 0}
                className="admin-input"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-black/[0.06] bg-cream/70 p-3.5">
              <input
                type="checkbox"
                name="isActive"
                defaultChecked={product?.isActive ?? true}
                className="mt-0.5 size-4 accent-[#E11D84]"
              />
              <span>
                <span className="block text-xs font-bold text-ink">
                  Tampilkan di katalog
                </span>
                <span className="mt-0.5 block text-[11px] leading-5 text-ink-soft">
                  Produk aktif akan muncul di halaman publik dan PDF.
                </span>
              </span>
            </label>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-black/[0.06] bg-cream/70 p-3.5">
              <input
                type="checkbox"
                name="isFeatured"
                defaultChecked={product?.isFeatured ?? false}
                className="mt-0.5 size-4 accent-[#E11D84]"
              />
              <span>
                <span className="block text-xs font-bold text-ink">
                  Produk unggulan
                </span>
                <span className="mt-0.5 block text-[11px] leading-5 text-ink-soft">
                  Beri penanda khusus agar lebih menarik perhatian.
                </span>
              </span>
            </label>
          </section>

          <div className="rounded-xl border border-sky-100 bg-sky-50 p-3.5 text-xs leading-5 text-sky-800">
            <Info className="mb-1 size-4" />
            Harga pada katalog bersifat estimasi. Cantumkan catatan fluktuasi
            harga di halaman pengaturan.
          </div>

          <div className="flex flex-col gap-2">
            <SubmitButton>
              {product ? "Simpan perubahan" : "Tambah produk"}
            </SubmitButton>
            <Link href="/admin/produk" className="btn-secondary w-full">
              <ArrowLeft className="size-4" />
              Batal
            </Link>
          </div>
        </aside>
      </div>
    </form>
  );
}
