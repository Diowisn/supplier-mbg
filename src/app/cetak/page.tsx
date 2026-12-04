import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";
import { PrintButton } from "@/components/ui/print-button";
import { getCatalogData } from "@/modules/catalog/catalog.service";
import { PrintCatalog } from "@/modules/catalog/components/print-catalog";

export const metadata: Metadata = {
  title: "Cetak Katalog",
};

export const dynamic = "force-dynamic";

export default async function PrintPage({
  searchParams,
}: {
  searchParams: Promise<{ auto?: string }>;
}) {
  const { auto } = await searchParams;
  const data = await getCatalogData();

  return (
    <main className="min-h-screen bg-[#e9e3de] py-0 print:bg-white print:py-0">
      <div className="no-print sticky top-0 z-40 border-b border-black/[0.07] bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft hover:text-brand"
          >
            <ArrowLeft className="size-3.5" />
            Kembali ke katalog
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 text-xs text-ink-soft sm:flex">
              <FileText className="size-4 text-brand" />
              Pratinjau A4 · {data.stats.productCount} produk
            </div>
            <PrintButton auto={auto === "1"} />
          </div>
        </div>
      </div>

      <div className="py-6 print:py-0">
        <PrintCatalog data={data} />
      </div>
    </main>
  );
}
