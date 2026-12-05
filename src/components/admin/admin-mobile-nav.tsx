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

export function AdminMobileNav() {
  const pathname = usePathname();
  const found = items.findIndex((item) =>
    item.href === "/admin"
      ? pathname === "/admin"
      : pathname.startsWith(item.href),
  );
  const activeIndex = found === -1 ? 0 : found;
  const notchX = ((activeIndex + 0.5) / items.length) * 100;
  const notch = `radial-gradient(circle 23px at ${notchX}% 0px, transparent 21px, #000 22.5px)`;

  return (
    <nav
      aria-label="Menu admin"
      className="no-print fixed inset-x-0 bottom-0 z-40 px-2 pb-[env(safe-area-inset-bottom)] lg:hidden"
    >
      <div className="relative h-[56px] w-full">
        <div
          aria-hidden
          className="absolute inset-0 rounded-t-[24px] border-t border-black/[0.06] bg-cream/85 shadow-[0_-10px_40px_-20px_rgba(62,19,43,0.45)] backdrop-blur-xl"
          style={{ maskImage: notch, WebkitMaskImage: notch }}
        />
        <ul className="relative flex h-full items-stretch">
          {items.map((item, index) => {
            const active = index === activeIndex;
            const Icon = item.icon;

            return (
              <li key={item.href} className="flex-1">
                <Link
                  href={item.href}
                  aria-label={item.label}
                  aria-current={active ? "page" : undefined}
                  className="relative flex h-full items-center justify-center rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-200"
                >
                  {active && (
                    <span className="absolute -top-[19px] left-1/2 grid size-[40px] -translate-x-1/2 place-items-center rounded-full bg-brand text-white shadow-[0_10px_22px_-8px_rgba(225,29,132,0.9)] ring-[3px] ring-cream">
                      <Icon className="size-[19px]" strokeWidth={2.4} />
                    </span>
                  )}
                  <Icon
                    aria-hidden
                    className={cn(
                      "size-[21px] -translate-y-2",
                      active ? "opacity-0" : "text-ink-soft",
                    )}
                  />
                  {active && (
                    <span className="absolute bottom-3.5 left-1/2 w-max -translate-x-1/2 px-1 text-center text-[8px] font-bold uppercase leading-none tracking-[0.04em] text-brand">
                      {item.label}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
