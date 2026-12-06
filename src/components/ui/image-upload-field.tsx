"use client";

import { useRef, useState } from "react";
import {
  FileText,
  ImagePlus,
  Link2,
  LoaderCircle,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { cn } from "@/lib/utils";

type ImageUploadFieldProps = {
  name: string;
  label: string;
  defaultValue?: string | null;
  accept?: string;
  helpText?: string;
  previewClassName?: string;
};

async function compressImage(file: File) {
  if (!file.type.startsWith("image/")) return file;

  try {
    const bitmap = await createImageBitmap(file);
    const maxWidth = 1400;
    const scale = Math.min(1, maxWidth / bitmap.width);
    const width = Math.round(bitmap.width * scale);
    const height = Math.round(bitmap.height * scale);
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) return file;
    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.82),
    );

    if (!blob) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, ".jpg"), {
      type: "image/jpeg",
    });
  } catch {
    return file;
  }
}

export function ImageUploadField({
  name,
  label,
  defaultValue = "",
  accept = "image/jpeg,image/png,image/webp,image/avif",
  helpText = "JPG, PNG, WEBP maksimal 6 MB. Gambar otomatis dikompres.",
  previewClassName,
}: ImageUploadFieldProps) {
  const [url, setUrl] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const isPdf =
    url.toLowerCase().includes(".pdf") ||
    url.startsWith("data:application/pdf");

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setError("");
    setUploading(true);

    try {
      const prepared = await compressImage(file);
      const formData = new FormData();
      formData.append("file", prepared);

      const response = await fetch("/api/admin/media", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) {
        throw new Error(data.error ?? "Gagal mengunggah file.");
      }

      setUrl(data.url);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Gagal mengunggah file.",
      );
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-3">
        <span className="admin-label mb-0">{label}</span>
        {url ? (
          <button
            type="button"
            onClick={() => setUrl("")}
            className="inline-flex items-center gap-1 text-[11px] font-semibold text-red-600 hover:text-red-700"
          >
            <Trash2 className="size-3" />
            Hapus
          </button>
        ) : null}
      </div>

      <div className="rounded-2xl border border-dashed border-black/15 bg-cream/70 p-3">
        <div className="flex items-start gap-3">
          <div
            className={cn(
              "relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-black/[0.06] bg-[#fff]",
              previewClassName,
            )}
          >
            {url ? (
              isPdf ? (
                <FileText className="size-8 text-brand" />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={url}
                  alt="Pratinjau"
                  className="size-full object-cover"
                />
              )
            ) : (
              <ImagePlus className="size-7 text-ink-soft/40" />
            )}
            {uploading ? (
              <div className="absolute inset-0 flex items-center justify-center bg-[#fff]/80">
                <LoaderCircle className="size-5 animate-spin text-brand" />
              </div>
            ) : null}
          </div>

          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                disabled={uploading}
                onClick={() => inputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-lg border border-black/10 bg-white px-3 py-2 text-xs font-bold text-ink hover:border-brand-200 hover:bg-brand-50 disabled:opacity-50"
              >
                <UploadCloud className="size-3.5" />
                {uploading ? "Mengunggah..." : "Pilih file"}
              </button>
              <span className="self-center text-[11px] text-ink-soft">
                atau tempel URL
              </span>
            </div>

            <div className="relative">
              <Link2 className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-ink-soft/50" />
              <input
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="/images/foto-produk.jpg atau https://..."
                className="admin-input py-2 pl-9 text-xs"
              />
            </div>

            <p className="text-[11px] leading-relaxed text-ink-soft">
              {helpText}
            </p>
            {error ? <p className="text-[11px] text-red-600">{error}</p> : null}
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={(event) => handleFile(event.target.files?.[0])}
        />
      </div>

      <input type="hidden" name={name} value={url} />
    </div>
  );
}
