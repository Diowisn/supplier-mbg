import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { ThemeToggle } from "@/components/theme-toggle";

export function AdminShellHeader({ username }: { username: string }) {
  return (
    <header className="sticky top-0 z-30 border-b border-black/[0.06] bg-cream/90 backdrop-blur-xl lg:hidden">
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <Link href="/admin" aria-label="Dashboard admin">
          <BrandLogo className="w-[142px]" />
        </Link>
        <div className="flex items-center gap-2">
          <span className="hidden text-xs font-semibold text-ink-soft sm:block">
            {username}
          </span>
          <ThemeToggle />
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-bold text-ink"
          >
            Katalog
            <ExternalLink className="size-3" />
          </Link>
        </div>
      </div>
    </header>
  );
}
