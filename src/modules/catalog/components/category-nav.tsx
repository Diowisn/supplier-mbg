import type { CatalogCategory } from "../catalog.service";

export function CategoryNav({
  categories,
}: {
  categories: CatalogCategory[];
}) {
  return (
    <div className="no-print sticky top-[74px] z-30 border-b border-black/[0.06] bg-cream/95 backdrop-blur-xl">
      <div className="container-page flex min-w-0 items-center gap-3 py-3">
        <span className="hidden shrink-0 text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-soft sm:block">
          Kategori
        </span>
        <nav
          aria-label="Kategori produk"
          className="flex min-w-0 flex-1 gap-2 overflow-x-auto overscroll-x-contain pb-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => (
            <a
              key={category.id}
              href={`#${category.slug}`}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-black/[0.07] bg-white px-3.5 py-2 text-xs font-bold text-ink-soft transition hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
            >
              <span className="flex size-5 items-center justify-center rounded-full bg-brand-50 text-[9px] font-extrabold text-brand group-hover:bg-brand group-hover:text-white">
                {category.code}
              </span>
              {category.name}
            </a>
          ))}
        </nav>
      </div>
    </div>
  );
}
