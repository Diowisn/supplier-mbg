import type { Metadata } from "next";
import Link from "next/link";
import { Database, ExternalLink, ShieldCheck } from "lucide-react";
import { usingLocalDatabase } from "@/db";
import { SettingsForm } from "@/modules/settings/components/settings-form";
import { getSettings } from "@/modules/settings/settings.repository";

export const metadata: Metadata = {
  title: "Pengaturan Katalog",
};

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  const settings = await getSettings();
  const localDatabase = usingLocalDatabase();

  if (!settings) {
    return (
      <div className="admin-card py-12 text-center">
        <p className="text-sm font-bold text-ink">
          Pengaturan katalog belum tersedia.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="eyebrow text-brand">Identitas & kebijakan</span>
          <h1 className="mt-2 font-display text-3xl text-ink sm:text-4xl">
            Pengaturan katalog
          </h1>
          <p className="mt-2 text-sm text-ink-soft">
            Sesuaikan identitas perusahaan, kontak, operasional, dan syarat
            kerja sama.
          </p>
        </div>
        <Link href="/" target="_blank" className="btn-secondary">
          <ExternalLink className="size-4" />
          Lihat katalog
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-black/[0.06] bg-white p-4">
          <div className="flex items-center gap-2 text-brand">
            <Database className="size-4" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.14em]">
              Mode database
            </span>
          </div>
          <p className="mt-2 text-sm font-bold text-ink">
            {localDatabase ? "PGlite lokal" : "Neon Postgres"}
          </p>
          <p className="mt-1 text-xs leading-5 text-ink-soft">
            {localDatabase
              ? "Belum ada DATABASE_URL. Data disimpan di folder .data/pglite untuk pengembangan. Hubungkan Neon sebelum deploy."
              : "Aplikasi terhubung ke Neon. Pastikan migrasi dan seed sudah dijalankan."}
          </p>
        </div>
        <div className="rounded-2xl border border-black/[0.06] bg-white p-4">
          <div className="flex items-center gap-2 text-leaf">
            <ShieldCheck className="size-4" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.14em]">
              Keamanan
            </span>
          </div>
          <p className="mt-2 text-sm font-bold text-ink">
            Sesi admin aktif
          </p>
          <p className="mt-1 text-xs leading-5 text-ink-soft">
            Ganti ADMIN_PASSWORD dan AUTH_SECRET sebelum aplikasi dipublikasikan.
          </p>
        </div>
      </div>

      <SettingsForm settings={settings} />
    </div>
  );
}
