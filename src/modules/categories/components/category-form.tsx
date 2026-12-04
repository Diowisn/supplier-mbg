"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { ImageUploadField } from "@/components/ui/image-upload-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { initialActionState } from "@/lib/action-state";
import type { Category } from "@/db/schema";
import { saveCategoryAction } from "../category.actions";

export function CategoryForm({ category }: { category?: Category | null }) {
  const [state, formAction] = useActionState(
    saveCategoryAction,
    initialActionState,
  );

  return (
    <form action={formAction} className="space-y-5">
      {category ? <input type="hidden" name="id" value={category.id} /> : null}

      {state.status === "error" ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.message}</span>
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.35fr_0.65fr]">
        <div className="space-y-5">
          <section className="admin-card space-y-4">
            <div>
              <h2 className="text-sm font-extrabold text-ink">
                Informasi kategori
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Nama kategori tampil sebagai judul bagian di katalog publik.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-[120px_1fr]">
              <div>
                <label htmlFor="code" className="admin-label">
                  Kode
                </label>
                <input
                  id="code"
                  name="code"
                  required
                  maxLength={8}
                  defaultValue={category?.code ?? ""}
                  placeholder="A"
                  className="admin-input uppercase"
                />
                {state.fieldErrors?.code ? (
                  <p className="mt-1 text-[11px] text-red-600">
                    {state.fieldErrors.code[0]}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="name" className="admin-label">
                  Nama kategori
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  maxLength={140}
                  defaultValue={category?.name ?? ""}
                  placeholder="Contoh: Aneka Sayuran"
                  className="admin-input"
                />
                {state.fieldErrors?.name ? (
                  <p className="mt-1 text-[11px] text-red-600">
                    {state.fieldErrors.name[0]}
                  </p>
                ) : null}
              </div>
            </div>

            <div>
              <label htmlFor="description" className="admin-label">
                Deskripsi singkat
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                maxLength={1000}
                defaultValue={category?.description ?? ""}
                placeholder="Jelaskan isi kategori ini untuk memudahkan tim pengadaan SPPG."
                className="admin-input resize-y"
              />
            </div>
          </section>

          <section className="admin-card">
            <ImageUploadField
              name="imageUrl"
              label="Foto kategori"
              defaultValue={category?.imageUrl}
              helpText="Gunakan foto asli produk atau suasana dapur. Rasio ideal 16:9, maksimal 6 MB."
            />
          </section>
        </div>

        <aside className="space-y-5">
          <section className="admin-card space-y-4">
            <h2 className="text-sm font-extrabold text-ink">Pengaturan tampilan</h2>

            <div>
              <label htmlFor="sortOrder" className="admin-label">
                Urutan tampil
              </label>
              <input
                id="sortOrder"
                name="sortOrder"
                type="number"
                min={0}
                max={999}
                defaultValue={category?.sortOrder ?? 0}
                className="admin-input"
              />
              <p className="mt-1.5 text-[11px] leading-5 text-ink-soft">
                Angka lebih kecil tampil lebih dahulu.
              </p>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-black/[0.06] bg-cream/70 p-3.5">
              <input
                type="checkbox"
                name="isActive"
                defaultChecked={category?.isActive ?? true}
                className="mt-0.5 size-4 accent-[#E11D84]"
              />
              <span>
                <span className="block text-xs font-bold text-ink">
                  Tampilkan di katalog
                </span>
                <span className="mt-0.5 block text-[11px] leading-5 text-ink-soft">
                  Jika dimatikan, kategori dan produknya tidak tampil di
                  katalog publik.
                </span>
              </span>
            </label>
          </section>

          <div className="flex flex-col gap-2">
            <SubmitButton>
              {category ? "Simpan perubahan" : "Tambah kategori"}
            </SubmitButton>
            <Link
              href="/admin/kategori"
              className="btn-secondary w-full"
            >
              <ArrowLeft className="size-4" />
              Batal
            </Link>
          </div>
        </aside>
      </div>
    </form>
  );
}
