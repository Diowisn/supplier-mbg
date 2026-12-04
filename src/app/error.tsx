"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-red-50 text-red-600">
        <AlertTriangle className="size-8" />
      </div>
      <h1 className="mt-6 font-display text-4xl text-ink">
        Katalog belum dapat dimuat.
      </h1>
      <p className="mt-3 max-w-lg text-sm leading-6 text-ink-soft">
        Periksa koneksi database atau pengaturan lingkungan. Jika Anda baru
        menghubungkan Neon, pastikan migrasi dan seed sudah dijalankan.
      </p>
      <button type="button" onClick={() => reset()} className="btn-primary mt-7">
        <RotateCcw className="size-4" />
        Coba lagi
      </button>
    </main>
  );
}
