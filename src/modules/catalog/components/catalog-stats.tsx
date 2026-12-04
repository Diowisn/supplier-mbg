import { CalendarClock, Package, Tags, Truck } from "lucide-react";
import type { Settings } from "@/db/schema";
import type { CatalogData } from "../catalog.service";

export function CatalogStats({
  settings,
  stats,
}: {
  settings: Settings;
  stats: CatalogData["stats"];
}) {
  const items = [
    {
      icon: Tags,
      value: `${stats.categoryCount}`,
      label: "Kategori produk",
      note: "Dari olahan hingga buah segar",
    },
    {
      icon: Package,
      value: `${stats.productCount}+`,
      label: "Pilihan produk",
      note: "Siap memenuhi kebutuhan MBG",
    },
    {
      icon: CalendarClock,
      value: "H-1",
      label: "Batas pemesanan",
      note: settings.poCutoff,
    },
    {
      icon: Truck,
      value: "18.00",
      label: "Mulai pengiriman",
      note: settings.deliveryWindow,
    },
  ];

  return (
    <section className="relative z-10 border-y border-black/[0.06] bg-white">
      <div className="container-page grid divide-y divide-black/[0.06] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
        {items.map((item) => (
          <div key={item.label} className="flex items-start gap-3.5 px-5 py-5 sm:px-6">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand">
              <item.icon className="size-5" />
            </div>
            <div>
              <p className="text-lg font-extrabold leading-tight text-ink">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs font-bold text-ink">{item.label}</p>
              <p className="mt-0.5 text-[10px] leading-4 text-ink-soft">
                {item.note}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
