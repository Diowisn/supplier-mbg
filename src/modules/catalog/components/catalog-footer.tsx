import Link from "next/link";
import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import type { Settings } from "@/db/schema";

export function CatalogFooter({ settings }: { settings: Settings }) {
  return (
    <footer className="border-t border-black/[0.06] bg-white">
      <div className="container-page grid gap-8 py-10 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div>
          <BrandLogo className="w-[190px]" showTagline />
          <p className="mt-4 max-w-sm text-xs leading-6 text-ink-soft">
            {settings.description} Melayani pengadaan bahan baku untuk dapur
            SPPG di {settings.city}.
          </p>
        </div>

        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
            Katalog
          </p>
          <div className="mt-3 space-y-2 text-xs font-semibold text-ink">
            <Link href="#kategori" className="block hover:text-brand">
              Daftar produk
            </Link>
            <Link href="#syarat" className="block hover:text-brand">
              Syarat kerja sama
            </Link>
            <Link href="/cetak" target="_blank" className="block hover:text-brand">
              Unduh PDF
            </Link>
          </div>
        </div>

        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-ink-soft">
            Informasi
          </p>
          <div className="mt-3 space-y-2 text-xs font-semibold text-ink">
            <p>Berlaku hingga {settings.validUntil}</p>
            <p>Harga estimasi, dapat berubah</p>
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1.5 text-ink-soft hover:text-brand"
            >
              <LockKeyhole className="size-3" />
              Panel admin
              <ArrowUpRight className="size-3" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-black/[0.06]">
        <div className="container-page flex flex-col justify-between gap-2 py-4 text-[10px] text-ink-soft sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {settings.companyName}. Hak cipta
            dilindungi.
          </p>
          <p>{settings.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
