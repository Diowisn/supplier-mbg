import { ImageIcon, Sparkles } from "lucide-react";
import type { Product } from "@/db/schema";
import { formatRupiah } from "@/lib/utils";

export function ProductCard({
  product,
  showPrices,
}: {
  product: Product;
  showPrices: boolean;
}) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-black/[0.06] bg-white p-4 transition duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-[var(--shadow-card)]">
      {product.isFeatured ? (
        <span className="absolute right-3 top-3 z-10 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-[0.08em] text-amber-700">
          <Sparkles className="size-2.5" />
          Unggulan
        </span>
      ) : null}

      <div className="flex items-start gap-3">
        <div className="size-14 shrink-0 overflow-hidden rounded-xl bg-cream-deep">
          {product.imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.imageUrl}
              alt={product.name}
              className="size-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-brand-300">
              <ImageIcon className="size-5" />
            </div>
          )}
        </div>

        <div className="min-w-0 pt-0.5">
          <h3 className="pr-14 text-sm font-extrabold leading-snug text-ink">
            {product.name}
          </h3>
          <p className="mt-1 line-clamp-2 text-[11px] leading-5 text-ink-soft">
            {product.specification || "Spesifikasi sesuai kebutuhan dapur."}
          </p>
        </div>
      </div>

      <div className="mt-auto flex items-end justify-between gap-2 pt-4">
        <div>
          {showPrices ? (
            <>
              <p
                className={
                  product.price === null
                    ? "text-xs font-extrabold text-amber-700"
                    : "text-lg font-black tracking-tight text-brand-700"
                }
              >
                {formatRupiah(product.price)}
              </p>
              {product.price !== null ? (
                <p className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-ink-soft">
                  per {product.priceUnit || "unit"}
                </p>
              ) : (
                <p className="mt-0.5 text-[10px] text-ink-soft">
                  Harga menyesuaikan pasar
                </p>
              )}
            </>
          ) : (
            <p className="text-xs font-extrabold text-brand-700">
              Minta penawaran
            </p>
          )}
        </div>
        <span className="rounded-full bg-cream px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.08em] text-ink-soft">
          {product.priceUnit || "unit"}
        </span>
      </div>
    </article>
  );
}
