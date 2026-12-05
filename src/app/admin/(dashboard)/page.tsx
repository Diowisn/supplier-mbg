import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Boxes,
  CalendarDays,
  CheckCircle2,
  Circle,
  ExternalLink,
  Package,
  Plus,
  Sparkles,
  Tags,
  TrendingUp,
} from "lucide-react";
import { usingLocalDatabase } from "@/db";
import { formatDate, formatRupiah } from "@/lib/utils";
import { getDashboardData } from "@/modules/dashboard/dashboard.service";

export const metadata: Metadata = {
  title: "Dashboard Admin",
};

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const data = await getDashboardData();
  const localDatabase = usingLocalDatabase();
  const completion = Math.round(
    (data.completedChecks / data.completeness.length) * 100,
  );

  const stats = [
    {
      label: "Total produk",
      value: data.productStats.total,
      note: `${data.productStats.active} aktif`,
      icon: Package,
      color: "bg-brand-50 text-brand-700",
    },
    {
      label: "Kategori",
      value: data.categories.length,
      note: `${data.categories.filter((category) => category.isActive).length} tampil di katalog`,
      icon: Tags,
      color: "bg-leaf-soft text-leaf",
    },
    {
      label: "Produk unggulan",
      value: data.productStats.featured,
      note: "Tampil lebih menonjol",
      icon: Sparkles,
      color: "bg-amber-50 text-amber-700",
    },
    {
      label: "Harga menyusul",
      value: data.productStats.withoutPrice,
      note: "Perlu dilengkapi",
      icon: TrendingUp,
      color: "bg-sky-50 text-sky-700",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow text-brand">Ringkasan operasional</span>
          <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            Dashboard katalog
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Pantau kesiapan katalog dan lengkapi informasi kerja sama SPPG.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link href="/" target="_blank" className="btn-secondary">
            <ExternalLink className="size-4" />
            Lihat katalog
          </Link>
          <Link href="/admin/produk/baru" className="btn-primary">
            <Plus className="size-4" />
            Tambah produk
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="admin-card">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-ink-soft">
                    {stat.label}
                  </p>
                  <p className="mt-3 text-3xl font-extrabold tracking-tight text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-ink-soft">{stat.note}</p>
                </div>
                <div className={`rounded-xl p-2.5 ${stat.color}`}>
                  <Icon className="size-5" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="admin-card min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-base font-extrabold text-ink">
                Produk terbaru
              </h2>
              <p className="mt-1 text-xs text-ink-soft">
                Perubahan terakhir pada katalog.
              </p>
            </div>
            <Link
              href="/admin/produk"
              className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-brand hover:text-brand-700"
            >
              Semua produk
              <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <ul className="mt-4 divide-y divide-black/[0.05] sm:hidden">
            {data.recentProducts.map((product) => (
              <li key={product.id} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/admin/produk/${product.id}`}
                    className="text-sm font-bold leading-snug text-ink hover:text-brand"
                  >
                    {product.name}
                  </Link>
                  <span
                    className={
                      product.isActive
                        ? "badge shrink-0 border-leaf/15 bg-leaf-soft px-2 py-0.5 text-[9px] text-leaf"
                        : "badge shrink-0 border-black/10 bg-cream-deep px-2 py-0.5 text-[9px] text-ink-soft"
                    }
                  >
                    {product.isActive ? "Aktif" : "Nonaktif"}
                  </span>
                </div>
                <p className="mt-0.5 whitespace-nowrap text-xs font-semibold text-ink">
                  {formatRupiah(product.price)}
                  {product.price && product.priceUnit
                    ? `/${product.priceUnit}`
                    : ""}
                </p>
                <p className="mt-0.5 text-[11px] text-ink-soft">
                  {product.categoryName} &middot; {formatDate(product.updatedAt)}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-4 hidden max-w-full overflow-x-auto overscroll-x-contain sm:block">
            <table className="admin-table w-full min-w-[560px]">
              <thead>
                <tr>
                  <th>Produk</th>
                  <th>Kategori</th>
                  <th>Harga</th>
                  <th>Diperbarui</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.recentProducts.map((product) => (
                  <tr key={product.id}>
                    <td>
                      <Link
                        href={`/admin/produk/${product.id}`}
                        className="font-bold text-ink hover:text-brand"
                      >
                        {product.name}
                      </Link>
                    </td>
                    <td className="text-ink-soft">{product.categoryName}</td>
                    <td className="whitespace-nowrap font-semibold text-ink">
                      {formatRupiah(product.price)}
                      {product.price && product.priceUnit
                        ? `/${product.priceUnit}`
                        : ""}
                    </td>
                    <td className="whitespace-nowrap text-xs text-ink-soft">
                      {formatDate(product.updatedAt)}
                    </td>
                    <td>
                      <span
                        className={
                          product.isActive
                            ? "badge border-leaf/15 bg-leaf-soft text-leaf"
                            : "badge border-black/10 bg-cream-deep text-ink-soft"
                        }
                      >
                        {product.isActive ? "Aktif" : "Nonaktif"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="space-y-5">
          <section className="admin-card">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-ink">
                  Kelengkapan katalog
                </h2>
                <p className="mt-1 text-xs text-ink-soft">
                  {data.completedChecks} dari {data.completeness.length} poin
                  siap.
                </p>
              </div>
              <span className="text-lg font-extrabold text-brand">
                {completion}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-cream-deep">
              <div
                className="h-full rounded-full bg-gradient-to-r from-brand to-brand-400 transition-all"
                style={{ width: `${completion}%` }}
              />
            </div>

            <ul className="mt-4 space-y-2.5">
              {data.completeness.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="flex items-center gap-2.5 rounded-lg px-1 py-0.5 text-xs font-semibold text-ink-soft hover:text-brand"
                  >
                    {item.done ? (
                      <CheckCircle2 className="size-4 text-leaf" />
                    ) : (
                      <Circle className="size-4 text-ink-soft/35" />
                    )}
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl bg-ink p-5 text-white shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-2 text-brand-200">
              <BadgeCheck className="size-4" />
              <span className="text-[10px] font-bold uppercase tracking-[0.16em]">
                Status database
              </span>
            </div>
            <p className="mt-3 text-lg font-extrabold">
              {localDatabase ? "Database lokal aktif" : "Neon terhubung"}
            </p>
            <p className="mt-1.5 text-xs leading-5 text-white/60">
              {localDatabase
                ? "Data tersimpan di PGlite lokal. Atur DATABASE_URL untuk memakai Neon di produksi."
                : "Semua perubahan tersimpan aman di database Neon."}
            </p>
            {localDatabase ? (
              <Link
                href="/admin/pengaturan"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-200 hover:text-white"
              >
                Panduan koneksi
                <ArrowRight className="size-3.5" />
              </Link>
            ) : null}
          </section>

          <section className="admin-card">
            <div className="flex items-center gap-2">
              <Boxes className="size-4 text-brand" />
              <h2 className="text-sm font-extrabold text-ink">
                Kategori aktif
              </h2>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {data.categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/admin/produk?category=${category.id}`}
                  className="badge hover:border-brand-200 hover:text-brand"
                >
                  {category.code} · {category.name}
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <section className="rounded-2xl border border-brand-100 bg-brand-50 p-5">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white p-2.5 text-brand shadow-sm">
              <CalendarDays className="size-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-ink">
                Katalog berlaku sampai {data.settings?.validUntil || "-"}
              </p>
              <p className="mt-1 text-xs text-ink-soft">
                Perbarui masa berlaku dan syarat kerja sama di menu pengaturan.
              </p>
            </div>
          </div>
          <Link href="/admin/pengaturan" className="btn-secondary shrink-0">
            Buka pengaturan
          </Link>
        </div>
      </section>
    </div>
  );
}
