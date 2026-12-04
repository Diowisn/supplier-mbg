import { CheckCircle2, TriangleAlert } from "lucide-react";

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

export function StatusBanner({ status }: { status?: string }) {
  if (!status || !MESSAGES[status]) return null;

  const item = MESSAGES[status];

  return (
    <div
      className={
        item.type === "success"
          ? "mb-5 flex items-start gap-3 rounded-2xl border border-leaf/15 bg-leaf-soft px-4 py-3 text-sm text-leaf"
          : "mb-5 flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
      }
    >
      {item.type === "success" ? (
        <CheckCircle2 className="mt-0.5 size-4 shrink-0" />
      ) : (
        <TriangleAlert className="mt-0.5 size-4 shrink-0" />
      )}
      <span className="font-medium">{item.message}</span>
    </div>
  );
}
