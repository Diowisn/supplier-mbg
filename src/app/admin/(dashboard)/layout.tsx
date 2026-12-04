import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { AdminNav } from "@/components/admin/admin-nav";
import { AdminShellHeader } from "@/components/admin/admin-shell-header";
import { LogoutButton } from "@/components/admin/logout-button";
import { BrandLogo } from "@/components/brand-logo";
import { requireAdmin } from "@/modules/auth/session";
import { usingLocalDatabase } from "@/db";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdmin();
  const localDatabase = usingLocalDatabase();

  return (
    <div className="min-h-screen bg-[#f7f2ee] lg:grid lg:grid-cols-[264px_minmax(0,1fr)]">
      <aside className="no-print sticky top-0 hidden h-screen flex-col border-r border-black/[0.06] bg-white px-4 py-5 lg:flex">
        <Link href="/admin" className="px-2">
          <BrandLogo className="w-[184px]" showTagline />
        </Link>

        <div className="mt-6 flex items-center gap-2 rounded-xl border border-brand-100 bg-brand-50 px-3 py-2 text-[11px] font-bold text-brand-700">
          <ShieldCheck className="size-4" />
          Panel Admin
        </div>

        <div className="mt-5 flex-1">
          <AdminNav />
        </div>

        <div className="space-y-2 border-t border-black/[0.06] pt-3">
          <div className="flex items-center gap-2 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft/70">
            <span
              className={`size-1.5 rounded-full ${localDatabase ? "bg-amber-500" : "bg-leaf"}`}
            />
            {localDatabase ? "Database lokal" : "Neon connected"}
          </div>
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-ink-soft transition hover:bg-brand-50 hover:text-brand-700"
          >
            <ExternalLink className="size-[18px]" />
            Lihat katalog
          </Link>
          <LogoutButton />
        </div>
      </aside>

      <div className="min-w-0">
        <AdminShellHeader username={session.username} />
        <div className="no-print border-b border-black/[0.06] bg-white px-4 py-2.5 lg:hidden">
          <AdminNav />
        </div>
        <main className="mx-auto w-full max-w-[1400px] p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
