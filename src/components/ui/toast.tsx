"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, TriangleAlert, X } from "lucide-react";

export function Toast({
  type,
  message,
  onClose,
}: {
  type: "success" | "error";
  message: string;
  onClose?: () => void;
}) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(false);
      onClose?.();
    }, 4000);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!open) return null;

  const success = type === "success";

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] grid place-items-center p-4">
      <div
        role="status"
        aria-live="polite"
        className="animate-fade-up pointer-events-auto relative w-full max-w-xs rounded-2xl border border-black/[0.06] bg-white p-5 text-center shadow-[0_30px_80px_-30px_rgba(40,22,33,0.55)]"
      >
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            onClose?.();
          }}
          aria-label="Tutup notifikasi"
          className="absolute right-3 top-3 rounded-md p-0.5 text-ink-soft/60 transition hover:text-ink"
        >
          <X className="size-3.5" />
        </button>

        <span
          className={
            success
              ? "mx-auto grid size-12 place-items-center rounded-full bg-leaf-soft text-leaf"
              : "mx-auto grid size-12 place-items-center rounded-full bg-red-50 text-red-600"
          }
        >
          {success ? (
            <CheckCircle2 className="size-7" />
          ) : (
            <TriangleAlert className="size-6" />
          )}
        </span>

        <p
          className={
            success
              ? "mt-3 text-sm font-extrabold text-leaf"
              : "mt-3 text-sm font-extrabold text-red-600"
          }
        >
          {success ? "Berhasil" : "Gagal"}
        </p>
        <p className="mt-1 text-xs leading-5 text-ink-soft">{message}</p>
      </div>
    </div>
  );
}
