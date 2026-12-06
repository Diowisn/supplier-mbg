import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  BadgeCheck,
  CalendarClock,
  FileDown,
  Leaf,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";
import type { Settings } from "@/db/schema";
import type { CatalogData } from "../catalog.service";

type CatalogHeroProps = {
  settings: Settings;
  stats: CatalogData["stats"];
};

export function CatalogHero({ settings, stats }: CatalogHeroProps) {
  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -left-32 top-10 size-96 rounded-full bg-brand-100/70 blur-3xl" />
      <div className="pointer-events-none absolute right-0 top-0 size-[30rem] rounded-full bg-leaf-soft blur-3xl" />

      <div className="container-page relative grid gap-12 pb-16 pt-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:pb-24 lg:pt-16">
        <div className="animate-fade-up">
          <div className="flex flex-wrap items-center gap-2">
            <span className="badge border-brand-200 bg-brand-50 text-brand-700">
              <Sparkles className="size-3.5" />
              Katalog resmi {settings.validUntil}
            </span>
            <span className="badge border-leaf/15 bg-leaf-soft text-leaf">
              <BadgeCheck className="size-3.5" />
              Siap untuk MBG
            </span>
          </div>

          <h1 className="mt-6 max-w-2xl font-display text-[clamp(2rem,9vw,2.65rem)] leading-[1.05] tracking-[-0.02em] text-ink sm:text-6xl lg:text-[4.25rem]">
            Bahan baku{" "}
            <span className="relative whitespace-nowrap text-brand">
              segar
              <svg
                viewBox="0 0 200 18"
                className="absolute -bottom-1 left-0 h-3 w-full text-brand-200"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M3 12c42-9 100-11 194-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="7"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            untuk generasi sehat.
          </h1>

          <p className="mt-6 max-w-xl text-sm leading-7 text-ink-soft sm:text-base">
            {settings.catalogSubtitle}. {settings.description} Dapur 25 Supplier
            hadir sebagai mitra pengadaan bahan baku untuk dapur SPPG dengan
            produk pilihan, harga kompetitif, dan pengiriman terjadwal.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#kategori" className="btn-primary px-6 py-3">
              Lihat daftar harga
              <ArrowDown className="size-4" />
            </Link>
            <Link
              href="/cetak"
              target="_blank"
              className="btn-secondary px-6 py-3"
            >
              <FileDown className="size-4" />
              Unduh katalog PDF
            </Link>
          </div>

          <div className="mt-9 grid max-w-xl grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { icon: Leaf, label: "Segar", note: "Pilihan harian" },
              { icon: ShieldCheck, label: "Higienis", note: "Standar MBG" },
              { icon: CalendarClock, label: "H-1", note: "Batas PO" },
              { icon: Truck, label: "Tepat", note: "Jadwal kirim" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-black/[0.06] bg-white/70 p-3.5 backdrop-blur-sm"
              >
                <item.icon className="size-4 text-brand" />
                <p className="mt-2 text-xs font-extrabold text-ink">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[10px] text-ink-soft">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] lg:mr-0">
          <div className="relative aspect-[4/4.4] w-full">
            <div className="absolute inset-x-8 top-0 h-[86%] overflow-hidden rounded-[2.5rem] border-8 border-white bg-cream-deep shadow-[var(--shadow-soft)]">
              <Image
                src="/images/categories/ayam-fresh.jpg"
                alt="Ayam fresh berkualitas"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 45vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#281621]/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-white/70">
                  Fresh every day
                </p>
                <p className="mt-1 font-display text-2xl">
                  Kualitas yang bisa dipercaya.
                </p>
              </div>
            </div>

            <div className="absolute left-1 top-10 w-32 overflow-hidden rounded-2xl border-4 border-white shadow-[var(--shadow-card)] sm:-left-1 sm:w-44">
              <div className="relative aspect-square">
                <Image
                  src="/images/categories/sayuran.jpg"
                  alt="Sayuran segar"
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="animate-float-soft absolute right-1 bottom-8 w-36 overflow-hidden rounded-2xl border-4 border-white shadow-[var(--shadow-card)] sm:-right-1 sm:w-48">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/categories/ikan.jpg"
                  alt="Ikan segar"
                  fill
                  sizes="200px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="absolute -bottom-2 left-6 rounded-2xl border border-black/[0.06] bg-white px-5 py-4 shadow-[var(--shadow-soft)] sm:left-10">
              <div className="flex items-center gap-3">
                <div className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand">
                  <Sparkles className="size-5" />
                </div>
                <div>
                  <p className="text-xl font-extrabold leading-none text-ink">
                    {stats.productCount}+
                  </p>
                  <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                    Produk pilihan
                  </p>
                </div>
              </div>
            </div>

            <div className="absolute right-3 top-3 flex size-20 rotate-6 flex-col items-center justify-center rounded-full bg-brand text-center text-white shadow-lg sm:size-24">
              <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-white/70">
                Dapur
              </span>
              <span className="text-3xl font-black leading-none sm:text-4xl">
                25
              </span>
              <span className="text-[8px] font-bold uppercase tracking-[0.14em] text-white/70">
                Supplier
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
