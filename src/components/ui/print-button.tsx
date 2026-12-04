"use client";

import { useEffect } from "react";
import { Printer } from "lucide-react";

export function PrintButton({
  className,
  auto = false,
}: {
  className?: string;
  auto?: boolean;
}) {
  useEffect(() => {
    if (!auto) return;
    const timeout = window.setTimeout(() => window.print(), 800);
    return () => window.clearTimeout(timeout);
  }, [auto]);

  return (
    <button
      type="button"
      className={className ?? "btn-primary"}
      onClick={() => window.print()}
      data-auto-print={auto ? "true" : undefined}
    >
      <Printer className="size-4" />
      Cetak / Simpan PDF
    </button>
  );
}
