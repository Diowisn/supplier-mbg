"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, TriangleAlert, X } from "lucide-react";

const MESSAGES: Record<
  string,
  { type: "success" | "error"; message: string }
> = {
  created: { type: "success", message: "Data berhasil ditambahkan." },
  updated: { type: "success", message: "Perubahan berhasil disimpan." },
  deleted: { type: "success", message: "Data berhasil dihapus." },
  saved: { type: "success", message: "Data berhasil disimpan." },
  "has-products": {
    type: "error",
    message:
      "Kategori masih memiliki produk. Pindahkan atau hapus produknya terlebih dahulu.",
  },
  invalid: { type: "error", message: "Permintaan tidak valid." },
};

function clearStatusParam() {
  const url = new URL(window.location.href);
  url.searchParams.delete("status");
  window.history.replaceState(null, "", url);
}

export function StatusBanner({ status }: { status?: string }) {
  const item = status ? MESSAGES[status] : undefined;
  const [dismissed, setDismissed] = useState<string | null>(null);

  useEffect(() => {
    if (!item || !status) return;

    const timer = setTimeout(() => {
      setDismissed(status);
      clearStatusParam();
    }, 6000);

    return () => clearTimeout(timer);
  }, [item, status]);

  if (!item || dismissed === status) return null;

  function dismiss() {
    if (status) setDismissed(status);
    clearStatusParam();
  }

  const success = item.type === "success";

  return (
    <div
      role="status"
      className={
        success
          ? "animate-fade-up mb-5 flex items-start gap-3 rounded-2xl border border-leaf/20 bg-leaf-soft px-4 py-3 text-sm text-leaf"
          : "animate-fade-up mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
      }
    >
      {success ? (
        <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
      ) : (
        <TriangleAlert className="mt-0.5 size-4 shrink-0" />
      )}
      <span className="flex-1 font-medium">{item.message}</span>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Tutup notifikasi"
        className="rounded-md p-0.5 opacity-70 transition hover:opacity-100"
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
