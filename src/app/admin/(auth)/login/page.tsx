import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, BadgeCheck, Leaf, PackageCheck } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { getSession } from "@/modules/auth/session";
import { LoginForm } from "@/modules/auth/components/login-form";

export const metadata: Metadata = {
  title: "Masuk Admin",
};

export const dynamic = "force-dynamic";

export default async function LoginPage() {
  const session = await getSession();
  if (session) redirect("/admin");

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-[1.1fr_0.9fr]">
      <section className="relative hidden overflow-hidden bg-ink lg:block">
        <Image
          src="/images/categories/sayuran.jpg"
          alt="Sayuran segar"
          fill
          priority
          className="object-cover opacity-35"
          sizes="55vw"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#281621]/90 via-[#281621]/65 to-brand-900/70" />
        <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
          <BrandLogo variant="light" className="w-[220px]" showTagline />

          <div className="max-w-xl">
            <span className="eyebrow text-brand-200">
              <Leaf className="size-4" />
              Panel pengelola katalog
            </span>
            <h1 className="mt-5 font-display text-4xl leading-tight text-white xl:text-5xl">
              Kelola katalog bahan baku dalam satu tempat.
            </h1>
            <p className="mt-5 text-sm leading-7 text-white/70 xl:text-base">
              Perbarui produk, harga, kategori, kontak, dan syarat kerja sama.
              Perubahan langsung tampil di katalog publik dan siap dicetak
              menjadi PDF.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                {
                  icon: PackageCheck,
                  title: "CRUD produk",
                  body: "Tambah, ubah, urutkan, dan nonaktifkan produk.",
                },
                {
                  icon: BadgeCheck,
                  title: "Legalitas",
                  body: "Kelola dokumen pendukung untuk verifikasi SPPG.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 backdrop-blur-sm"
                >
                  <item.icon className="size-5 text-brand-200" />
                  <p className="mt-3 text-sm font-bold text-white">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-white/60">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-white/40">
            Dapur 25 Supplier · Mitra Pengadaan Bahan Baku MBG
          </p>
        </div>
      </section>

      <section className="flex min-h-screen flex-col bg-cream">
        <div className="flex items-center justify-between px-5 py-5 sm:px-8">
          <BrandLogo className="w-[160px]" />
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-ink-soft hover:text-brand"
          >
            <ArrowLeft className="size-3.5" />
            Kembali ke katalog
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-center px-5 pb-12 sm:px-8">
          <div className="w-full max-w-md">
            <span className="eyebrow text-brand">Area terbatas</span>
            <h2 className="mt-3 font-display text-4xl text-ink">
              Selamat datang kembali.
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink-soft">
              Masuk untuk mengelola katalog Dapur 25 Supplier. Gunakan akun
              admin yang tercantum pada variabel lingkungan.
            </p>

            <div className="mt-8 rounded-3xl border border-black/[0.06] bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
              <LoginForm />
            </div>

            <p className="mt-5 text-center text-[11px] leading-5 text-ink-soft/70">
              Keamanan sesi menggunakan cookie terenkripsi. Jangan bagikan
              password admin kepada pihak yang tidak berwenang.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
