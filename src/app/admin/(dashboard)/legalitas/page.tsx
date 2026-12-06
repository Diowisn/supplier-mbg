import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  ExternalLink,
  FileText,
  Pencil,
  Trash2,
} from "lucide-react";
import { ConfirmSubmit } from "@/components/ui/confirm-submit";
import { StatusBanner } from "@/components/ui/status-banner";
import type { LegalDocument } from "@/db/schema";
import {
  deleteLegalDocumentAction,
} from "@/modules/legal/legal.actions";
import { LegalForm } from "@/modules/legal/components/legal-form";
import { listLegalDocuments } from "@/modules/legal/legal.repository";

export const metadata: Metadata = {
  title: "Legalitas",
};

export const dynamic = "force-dynamic";

export default async function LegalPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; edit?: string }>;
}) {
  const { status, edit } = await searchParams;
  const documents = await listLegalDocuments(true);
  const selected = edit
    ? (documents.find((document) => document.id === edit) ?? null)
    : null;

  return (
    <div className="space-y-6">
      <div>
        <span className="eyebrow text-brand">Dokumen pendukung</span>
        <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
          Legalitas perusahaan
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-soft">
          Lampirkan NIB, sertifikat halal, NPWP, dan dokumen lain. Dokumen akan
          tampil di halaman terakhir katalog cetak agar SPPG tidak perlu meminta
          berkas terpisah.
        </p>
      </div>

      <StatusBanner status={status} />

      <div className="grid gap-5 xl:grid-cols-[0.8fr_1.2fr]">
        <div>
          <LegalForm key={selected?.id ?? "new"} document={selected} />
        </div>

        <section className="admin-card">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-brand" />
              <h2 className="text-sm font-extrabold text-ink">
                {documents.length} dokumen
              </h2>
            </div>
            <Link
              href="/cetak"
              target="_blank"
              className="inline-flex items-center gap-1 text-xs font-bold text-brand hover:text-brand-700"
            >
              Lihat halaman cetak
              <ExternalLink className="size-3" />
            </Link>
          </div>

          {documents.length === 0 ? (
            <div className="py-14 text-center">
              <FileText className="mx-auto size-10 text-brand-200" />
              <p className="mt-3 text-sm font-bold text-ink">
                Belum ada dokumen
              </p>
              <p className="mx-auto mt-1 max-w-sm text-xs leading-5 text-ink-soft">
                Tambahkan minimal NIB dan sertifikat halal untuk meningkatkan
                kepercayaan tim pengadaan SPPG.
              </p>
            </div>
          ) : (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {documents.map((document) => (
                <DocumentCard key={document.id} document={document} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function DocumentCard({ document }: { document: LegalDocument }) {
  const isImage =
    document.fileUrl &&
    !document.fileUrl.toLowerCase().includes(".pdf") &&
    !document.fileUrl.startsWith("data:application/pdf");

  return (
    <article className="rounded-2xl border border-black/[0.06] bg-cream/50 p-3">
      <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#fff]">
        {document.fileUrl && isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={document.fileUrl}
            alt={document.name}
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full flex-col items-center justify-center gap-2 text-ink-soft">
            <FileText className="size-8 text-brand-300" />
            <span className="text-[10px] font-bold uppercase tracking-[0.1em]">
              {document.fileUrl ? "Dokumen PDF" : "Belum ada file"}
            </span>
          </div>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs font-extrabold text-ink">
            {document.name}
          </p>
          <span
            className={
              document.isActive
                ? "mt-1 inline-block text-[10px] font-bold text-leaf"
                : "mt-1 inline-block text-[10px] font-bold text-ink-soft"
            }
          >
            {document.isActive ? "Tampil" : "Disembunyikan"}
          </span>
        </div>
        <div className="flex shrink-0 gap-0.5">
          {document.fileUrl ? (
            <a
              href={document.fileUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-ghost p-1.5"
              title="Buka dokumen"
            >
              <ExternalLink className="size-3.5" />
            </a>
          ) : null}
          <Link
            href={`/admin/legalitas?edit=${document.id}`}
            className="btn-ghost p-1.5"
            title="Edit"
          >
            <Pencil className="size-3.5" />
          </Link>
          <form action={deleteLegalDocumentAction}>
            <input type="hidden" name="id" value={document.id} />
            <ConfirmSubmit
              message={`Hapus dokumen "${document.name}"?`}
              className="btn-ghost p-1.5 hover:bg-red-50 hover:text-red-600"
              title="Hapus"
            >
              <Trash2 className="size-3.5" />
            </ConfirmSubmit>
          </form>
        </div>
      </div>
    </article>
  );
}
