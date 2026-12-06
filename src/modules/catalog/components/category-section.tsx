import Image from "next/image";
import { PackageSearch } from "lucide-react";
import type { CatalogCategory } from "../catalog.service";
import { ProductCard } from "./product-card";

export function CategorySection({
  category,
  showPrices,
}: {
  category: CatalogCategory;
  showPrices: boolean;
}) {
  return (
    <section id={category.slug} className="scroll-mt-36 py-7 sm:py-9">
      <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-ink lg:sticky lg:top-36 lg:self-start">
          {category.imageUrl ? (
            <Image
              src={category.imageUrl}
              alt={category.name}
              width={640}
              height={760}
              sizes="(max-width: 1024px) 100vw, 320px"
              className="h-56 w-full object-cover opacity-80 sm:h-72 lg:h-[390px]"
            />
          ) : (
            <div className="flex h-56 items-center justify-center text-white/30 sm:h-72 lg:h-[390px]">
              <PackageSearch className="size-12" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#281621] via-[#281621]/30 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <span className="flex size-8 items-center justify-center rounded-lg bg-brand text-xs font-black text-white">
                {category.code}
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/60">
                {category.products.length} produk
              </span>
            </div>
            <h2 className="mt-3 font-display text-2xl leading-tight text-white sm:text-3xl">
              {category.name}
            </h2>
            <p className="mt-2 line-clamp-3 text-xs leading-5 text-white/65">
              {category.description}
            </p>
          </div>
        </div>

        <div>
          {category.products.length > 0 ? (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {category.products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  showPrices={showPrices}
                />
              ))}
            </div>
          ) : (
            <div className="flex h-full min-h-48 flex-col items-center justify-center rounded-3xl border border-dashed border-black/10 bg-white/50 p-8 text-center">
              <PackageSearch className="size-9 text-brand-200" />
              <p className="mt-3 text-sm font-bold text-ink">
                Produk sedang disiapkan
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                Hubungi tim kami untuk ketersediaan kategori ini.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
