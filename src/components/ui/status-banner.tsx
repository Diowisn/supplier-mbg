"use client";

import { Toast } from "@/components/ui/toast";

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
  if (!item) return null;

  return (
    <Toast
      key={status}
      type={item.type}
      message={item.message}
      onClose={clearStatusParam}
    />
  );
}
