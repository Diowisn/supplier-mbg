"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Info,
  Save,
} from "lucide-react";
import { ImageUploadField } from "@/components/ui/image-upload-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { initialActionState } from "@/lib/action-state";
import type { Settings } from "@/db/schema";
import { saveSettingsAction } from "../settings.actions";
import { termsToText } from "../settings.schema";

export function SettingsForm({ settings }: { settings: Settings }) {
  const [state, formAction] = useActionState(
    saveSettingsAction,
    initialActionState,
  );

  return (
    <form action={formAction} className="space-y-5">
      {state.status === "error" ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.message}</span>
        </div>
      ) : null}
      {state.status === "success" ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-leaf/20 bg-leaf-soft px-4 py-3 text-sm text-leaf">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
          <span>{state.message}</span>
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="space-y-5">
          <section className="admin-card space-y-4" id="identitas">
            <div>
              <h2 className="text-sm font-extrabold text-ink">
                Identitas katalog
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Tampil pada hero, header cetak, dan metadata halaman.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="companyName" className="admin-label">
                  Nama perusahaan
                </label>
                <input
                  id="companyName"
                  name="companyName"
                  required
                  defaultValue={settings.companyName}
                  className="admin-input"
                />
              </div>
              <div>
                <label htmlFor="tagline" className="admin-label">
                  Tagline
                </label>
                <input
                  id="tagline"
                  name="tagline"
                  required
                  defaultValue={settings.tagline}
                  className="admin-input"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="catalogTitle" className="admin-label">
                  Judul katalog
                </label>
                <input
                  id="catalogTitle"
                  name="catalogTitle"
                  required
                  defaultValue={settings.catalogTitle}
                  className="admin-input"
                />
              </div>
              <div>
                <label htmlFor="catalogSubtitle" className="admin-label">
                  Subjudul katalog
                </label>
                <input
                  id="catalogSubtitle"
                  name="catalogSubtitle"
                  required
                  defaultValue={settings.catalogSubtitle}
                  className="admin-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="description" className="admin-label">
                Deskripsi perusahaan
              </label>
              <textarea
                id="description"
                name="description"
                rows={3}
                defaultValue={settings.description}
                className="admin-input resize-y"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="city" className="admin-label">
                  Kota / wilayah
                </label>
                <input
                  id="city"
                  name="city"
                  defaultValue={settings.city}
                  className="admin-input"
                />
              </div>
              <div>
                <label htmlFor="validUntil" className="admin-label">
                  Katalog berlaku sampai
                </label>
                <input
                  id="validUntil"
                  name="validUntil"
                  defaultValue={settings.validUntil}
                  placeholder="31 Desember 2026"
                  className="admin-input"
                />
              </div>
            </div>
          </section>

          <section className="admin-card space-y-4" id="kontak">
            <div>
              <h2 className="text-sm font-extrabold text-ink">
                Kontak & alamat
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Nomor WhatsApp akan menjadi tombol pemesanan di katalog.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="whatsapp" className="admin-label">
                  WhatsApp
                </label>
                <input
                  id="whatsapp"
                  name="whatsapp"
                  defaultValue={settings.whatsapp}
                  placeholder="0812 3456 7890"
                  className="admin-input"
                />
              </div>
              <div>
                <label htmlFor="phone" className="admin-label">
                  Telepon
                </label>
                <input
                  id="phone"
                  name="phone"
                  defaultValue={settings.phone}
                  placeholder="021 1234567"
                  className="admin-input"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="admin-label">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  defaultValue={settings.email}
                  placeholder="marketing@dapur25.id"
                  className="admin-input"
                />
              </div>
              <div>
                <label htmlFor="instagram" className="admin-label">
                  Instagram
                </label>
                <input
                  id="instagram"
                  name="instagram"
                  defaultValue={settings.instagram}
                  placeholder="@dapur25supplier"
                  className="admin-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="address" className="admin-label">
                Alamat lengkap
              </label>
              <textarea
                id="address"
                name="address"
                rows={3}
                defaultValue={settings.address}
                placeholder="Alamat gudang / kantor pemasaran"
                className="admin-input resize-y"
              />
            </div>
          </section>

          <section className="admin-card space-y-4" id="operasional">
            <div>
              <h2 className="text-sm font-extrabold text-ink">
                Operasional & kebijakan
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Informasi ini muncul pada bagian keunggulan dan syarat kerja
                sama.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="poCutoff" className="admin-label">
                  Batas pemesanan (PO)
                </label>
                <input
                  id="poCutoff"
                  name="poCutoff"
                  defaultValue={settings.poCutoff}
                  className="admin-input"
                />
              </div>
              <div>
                <label htmlFor="deliveryWindow" className="admin-label">
                  Jadwal pengiriman
                </label>
                <input
                  id="deliveryWindow"
                  name="deliveryWindow"
                  defaultValue={settings.deliveryWindow}
                  className="admin-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="returnPolicy" className="admin-label">
                Garansi retur
              </label>
              <textarea
                id="returnPolicy"
                name="returnPolicy"
                rows={2}
                defaultValue={settings.returnPolicy}
                className="admin-input resize-y"
              />
            </div>

            <div>
              <label htmlFor="priceValidity" className="admin-label">
                Catatan validitas harga
              </label>
              <textarea
                id="priceValidity"
                name="priceValidity"
                rows={3}
                defaultValue={settings.priceValidity}
                className="admin-input resize-y"
              />
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-black/[0.06] bg-cream/70 p-3.5">
              <input
                type="checkbox"
                name="showPrices"
                defaultChecked={settings.showPrices}
                className="mt-0.5 size-4 accent-[#E11D84]"
              />
              <span>
                <span className="block text-xs font-bold text-ink">
                  Tampilkan harga di katalog
                </span>
                <span className="mt-0.5 block text-[11px] leading-5 text-ink-soft">
                  Jika dimatikan, seluruh harga diganti tombol “Minta penawaran”.
                </span>
              </span>
            </label>
          </section>

          <section className="admin-card space-y-4" id="pembayaran">
            <div>
              <h2 className="text-sm font-extrabold text-ink">
                Pembayaran
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Informasi rekening tampil pada halaman syarat dan kontak.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="bankName" className="admin-label">
                  Nama bank
                </label>
                <input
                  id="bankName"
                  name="bankName"
                  defaultValue={settings.bankName}
                  placeholder="Bank Central Asia (BCA)"
                  className="admin-input"
                />
              </div>
              <div>
                <label htmlFor="bankAccountNumber" className="admin-label">
                  Nomor rekening
                </label>
                <input
                  id="bankAccountNumber"
                  name="bankAccountNumber"
                  defaultValue={settings.bankAccountNumber}
                  placeholder="1234567890"
                  className="admin-input"
                />
              </div>
            </div>

            <div>
              <label htmlFor="bankAccountName" className="admin-label">
                Atas nama
              </label>
              <input
                id="bankAccountName"
                name="bankAccountName"
                defaultValue={settings.bankAccountName}
                placeholder="PT / CV Dapur 25 Supplier"
                className="admin-input"
              />
            </div>

            <div>
              <label htmlFor="paymentTerms" className="admin-label">
                Ketentuan pembayaran
              </label>
              <input
                id="paymentTerms"
                name="paymentTerms"
                defaultValue={settings.paymentTerms}
                className="admin-input"
              />
            </div>
          </section>

          <section className="admin-card space-y-4" id="syarat">
            <div>
              <h2 className="text-sm font-extrabold text-ink">
                Syarat & ketentuan
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Satu baris = satu poin. Format:{" "}
                <code className="rounded bg-cream-deep px-1.5 py-0.5 text-[11px] text-brand-700">
                  Judul | Isi ketentuan
                </code>
              </p>
            </div>

            <textarea
              id="termsText"
              name="termsText"
              rows={10}
              defaultValue={termsToText(settings.terms)}
              className="admin-input font-mono text-xs leading-6"
              placeholder="Sistem Pemesanan | PO maksimal H-1 pukul 15.00 WIB..."
            />

            <div>
              <label htmlFor="legalNote" className="admin-label">
                Catatan legalitas
              </label>
              <textarea
                id="legalNote"
                name="legalNote"
                rows={2}
                defaultValue={settings.legalNote}
                className="admin-input resize-y"
              />
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="admin-card">
            <ImageUploadField
              name="logoUrl"
              label="Logo perusahaan"
              defaultValue={settings.logoUrl}
              accept="image/jpeg,image/png,image/webp,image/avif"
              helpText="Disarankan PNG transparan atau SVG. Maksimal 6 MB."
            />
          </section>

          <section className="admin-card space-y-3">
            <h2 className="text-sm font-extrabold text-ink">Simpan perubahan</h2>
            <p className="text-xs leading-5 text-ink-soft">
              Perubahan langsung tampil di katalog publik setelah disimpan.
            </p>
            <SubmitButton className="w-full">
              <Save className="size-4" />
              Simpan pengaturan
            </SubmitButton>
            <Link
              href="/"
              target="_blank"
              className="btn-secondary w-full"
            >
              <ExternalLink className="size-4" />
              Preview katalog
            </Link>
          </section>

          <section className="rounded-2xl border border-sky-100 bg-sky-50 p-4 text-xs leading-5 text-sky-800">
            <Info className="mb-1.5 size-4" />
            Anda dapat mengunggah scan NIB, sertifikat halal, dan dokumen lain
            melalui menu <strong>Legalitas</strong> agar tersedia di halaman
            akhir PDF.
          </section>
        </aside>
      </div>
    </form>
  );
}
