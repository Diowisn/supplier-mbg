import Link from "next/link";
import { FileDown, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";
import type { Settings } from "@/db/schema";
import { whatsappHref } from "@/lib/utils";

export function CatalogHeader({ settings }: { settings: Settings }) {
  const wa = whatsappHref(
    settings.whatsapp,
    `Halo ${settings.companyName}, saya ingin bertanya tentang katalog bahan baku MBG.`,
  );

  return (
    <header className="no-print sticky top-0 z-40 border-b border-black/[0.06] bg-cream/90 backdrop-blur-xl">
      <div className="container-page flex h-[74px] items-center justify-between gap-2">
        <Link href="/" aria-label={settings.companyName}>
          <BrandLogo className="w-[132px] min-[380px]:w-[150px] sm:w-[192px]" />
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-semibold text-ink-soft lg:flex">
          <Link href="#kategori" className="transition hover:text-brand">
            Kategori
          </Link>
          <Link href="#keunggulan" className="transition hover:text-brand">
            Keunggulan
          </Link>
          <Link href="#syarat" className="transition hover:text-brand">
            Syarat Kerja Sama
          </Link>
          <Link href="#kontak" className="transition hover:text-brand">
            Kontak
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle className="size-8 sm:size-9" />
          <Link
            href="/cetak"
            target="_blank"
            className="btn-secondary hidden sm:inline-flex"
          >
            <FileDown className="size-4" />
            PDF Katalog
          </Link>
          {wa ? (
            <a
              href={wa}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <MessageCircle className="size-4" />
              <span className="hidden sm:inline">Hubungi kami</span>
              <span className="sm:hidden">Chat</span>
            </a>
          ) : null}
        </div>
      </div>
    </header>
  );
}
