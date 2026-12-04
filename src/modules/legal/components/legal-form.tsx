"use client";

import Link from "next/link";
import { useActionState } from "react";
import { AlertCircle, ArrowLeft } from "lucide-react";
import { ImageUploadField } from "@/components/ui/image-upload-field";
import { SubmitButton } from "@/components/ui/submit-button";
import { initialActionState } from "@/lib/action-state";
import type { LegalDocument } from "@/db/schema";
import { saveLegalDocumentAction } from "../legal.actions";

export function LegalForm({ document }: { document?: LegalDocument | null }) {
  const [state, formAction] = useActionState(
    saveLegalDocumentAction,
    initialActionState,
  );

  return (
    <form action={formAction} className="admin-card space-y-4">
      {document ? <input type="hidden" name="id" value={document.id} /> : null}

      {state.status === "error" ? (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle className="mt-0.5 size-4 shrink-0" />
          <span>{state.message}</span>
        </div>
      ) : null}

      <div>
        <h2 className="text-sm font-extrabold text-ink">
          {document ? "Edit dokumen" : "Tambah dokumen legalitas"}
        </h2>
        <p className="mt-1 text-xs text-ink-soft">
          Unggah scan NIB, sertifikat halal, NPWP, atau dokumen pendukung lainnya.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-[1fr_130px]">
        <div>
          <label htmlFor="name" className="admin-label">
            Nama dokumen
          </label>
          <input
            id="name"
            name="name"
            required
            defaultValue={document?.name ?? ""}
            placeholder="Sertifikat Halal"
            className="admin-input"
          />
          {state.fieldErrors?.name ? (
            <p className="mt-1 text-[11px] text-red-600">
              {state.fieldErrors.name[0]}
            </p>
          ) : null}
        </div>
        <div>
          <label htmlFor="sortOrder" className="admin-label">
            Urutan
          </label>
          <input
            id="sortOrder"
            name="sortOrder"
            type="number"
            min={0}
            max={999}
            defaultValue={document?.sortOrder ?? 0}
            className="admin-input"
          />
        </div>
      </div>

      <ImageUploadField
        name="fileUrl"
        label="File dokumen"
        defaultValue={document?.fileUrl}
        accept="image/jpeg,image/png,image/webp,application/pdf"
        helpText="PDF atau gambar, maksimal 6 MB. Dokumen gambar akan ditampilkan di halaman akhir PDF katalog."
      />

      <label className="flex cursor-pointer items-center gap-3 text-xs font-semibold text-ink">
        <input
          type="checkbox"
          name="isActive"
          defaultChecked={document?.isActive ?? true}
          className="size-4 accent-[#E11D84]"
        />
        Tampilkan di katalog
      </label>

      <div className="flex flex-wrap gap-2">
        <SubmitButton>
          {document ? "Simpan dokumen" : "Tambah dokumen"}
        </SubmitButton>
        {document ? (
          <Link href="/admin/legalitas" className="btn-secondary">
            <ArrowLeft className="size-4" />
            Batal
          </Link>
        ) : null}
      </div>
    </form>
  );
}
