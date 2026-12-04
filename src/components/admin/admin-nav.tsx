"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BadgeCheck,
  LayoutDashboard,
  Package,
  Settings,
  Tags,
} from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/kategori", label: "Kategori", icon: Tags },
  { href: "/admin/produk", label: "Produk", icon: Package },
  { href: "/admin/legalitas", label: "Legalitas", icon: BadgeCheck },
  { href: "/admin/pengaturan", label: "Pengaturan", icon: Settings },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Menu admin" className="flex min-w-0 gap-1.5 overflow-x-auto overscroll-x-contain lg:flex-col lg:overflow-visible">
      {items.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex shrink-0 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition",
              active
                ? "bg-brand text-white shadow-[0_8px_20px_-10px_rgba(225,29,132,0.8)]"
                : "text-ink-soft hover:bg-brand-50 hover:text-brand-700",
            )}
          >
            <Icon className="size-[18px]" />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
