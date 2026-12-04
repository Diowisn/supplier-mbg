import type { Metadata } from "next";
import { MessageCircle, Sparkles } from "lucide-react";
import { whatsappHref } from "@/lib/utils";
import { getCatalogData } from "@/modules/catalog/catalog.service";
import { AdvantagesSection } from "@/modules/catalog/components/advantages-section";
import { CatalogFooter } from "@/modules/catalog/components/catalog-footer";
import { CatalogHeader } from "@/modules/catalog/components/catalog-header";
import { CatalogHero } from "@/modules/catalog/components/catalog-hero";
import { CatalogStats } from "@/modules/catalog/components/catalog-stats";
import { CategoryNav } from "@/modules/catalog/components/category-nav";
import { CategorySection } from "@/modules/catalog/components/category-section";
import { ContactSection } from "@/modules/catalog/components/contact-section";
import { TermsSection } from "@/modules/catalog/components/terms-section";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Katalog Bahan Baku MBG",
  description:
    "Katalog harga bahan baku Dapur 25 Supplier untuk kebutuhan MBG: olahan ayam, ikan, daging sapi, telur, roti, sayuran, buah, dan minyak goreng.",
};

export default async function CatalogPage() {
  const data = await getCatalogData();
  const { settings, stats, categories } = data;
  const wa = whatsappHref(
    settings.whatsapp,
    `Halo ${settings.companyName}, saya ingin bertanya tentang katalog bahan baku MBG.`,
  );

  return (
    <>
      <CatalogHeader settings={settings} />

      <main className="flex-1">
        <CatalogHero settings={settings} stats={stats} />
        <CatalogStats settings={settings} stats={stats} />

        <section id="kategori" className="scroll-mt-28">
          <div className="container-page pb-2 pt-14 sm:pt-20">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow text-brand">
                  <Sparkles className="size-4" />
                  Daftar harga {settings.validUntil}
                </span>
                <h2 className="mt-3 font-display text-4xl leading-tight text-ink sm:text-5xl">
                  Pilihan bahan baku untuk dapur MBG.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-ink-soft">
                  Harga di bawah merupakan estimasi per {settings.validUntil}.
                  Harga dapat menyesuaikan volume pesanan dan fluktuasi pasar.
                </p>
              </div>
              <div className="rounded-2xl border border-brand-100 bg-brand-50 px-4 py-3 text-xs leading-5 text-brand-800 sm:max-w-xs">
                <strong className="block text-[10px] font-extrabold uppercase tracking-[0.12em] text-brand">
                  Catatan
                </strong>
                {settings.priceValidity}
              </div>
            </div>
          </div>

          <CategoryNav categories={categories} />

          <div className="container-page">
            {categories.map((category) => (
              <CategorySection
                key={category.id}
                category={category}
                showPrices={settings.showPrices}
              />
            ))}
          </div>
        </section>

        <AdvantagesSection settings={settings} />
        <TermsSection settings={settings} />
        <ContactSection settings={settings} />
      </main>

      <CatalogFooter settings={settings} />

      {wa ? (
        <a
          href={wa}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat WhatsApp"
          className="no-print fixed bottom-5 right-5 z-40 flex size-13 items-center justify-center rounded-full bg-leaf text-white shadow-[0_14px_30px_-10px_rgba(34,107,75,0.7)] transition hover:-translate-y-1 hover:bg-leaf/90"
        >
          <MessageCircle className="size-6" />
        </a>
      ) : null}
    </>
  );
}
