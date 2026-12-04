import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-cream px-6 text-center">
      <BrandLogo className="w-52" />
      <div className="mt-10 flex size-16 items-center justify-center rounded-2xl bg-brand-50 text-brand">
        <SearchX className="size-8" />
      </div>
      <h1 className="mt-6 font-display text-4xl text-ink">
        Halaman tidak ditemukan.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-6 text-ink-soft">
        Halaman yang Anda cari mungkin sudah dipindahkan atau alamatnya salah.
      </p>
      <Link href="/" className="btn-primary mt-7">
        <ArrowLeft className="size-4" />
        Kembali ke katalog
      </Link>
    </main>
  );
}
