import {
  BadgeCheck,
  HeartHandshake,
  Leaf,
  ShieldCheck,
  Truck,
  Wallet,
} from "lucide-react";
import type { Settings } from "@/db/schema";

const advantages = [
  {
    icon: BadgeCheck,
    title: "Produk berkualitas",
    body: "Bahan baku dipilih dari pemasok terpercaya dan melewati pemeriksaan kualitas.",
  },
  {
    icon: Leaf,
    title: "Segar & higienis",
    body: "Sayur, buah, ikan, dan ayam dipilih setiap hari dengan penanganan bersih.",
  },
  {
    icon: Wallet,
    title: "Harga kompetitif",
    body: "Harga estimasi transparan dan dapat disesuaikan dengan volume pesanan.",
  },
  {
    icon: Truck,
    title: "Pengiriman tepat waktu",
    body: "Jadwal pengiriman disesuaikan dengan jam operasional dapur SPPG.",
  },
];

export function AdvantagesSection({ settings }: { settings: Settings }) {
  return (
    <section id="keunggulan" className="scroll-mt-36 bg-cream-deep/60 py-16 sm:py-20">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div>
            <span className="eyebrow text-brand">Mengapa Dapur 25</span>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-5xl">
              Bukan sekadar supplier, tapi mitra dapur Anda.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-ink-soft">
              Kami memahami ritme dapur SPPG. Karena itu setiap pesanan
              disiapkan dengan standar kualitas, kebersihan, dan ketepatan waktu
              yang konsisten.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {advantages.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-black/[0.06] bg-white p-5"
              >
                <div className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand">
                  <item.icon className="size-5" />
                </div>
                <h3 className="mt-4 text-sm font-extrabold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-ink-soft">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-3 rounded-[1.75rem] border border-leaf/10 bg-white p-5 sm:grid-cols-3 sm:p-6">
          <div className="flex items-center gap-3">
            <ShieldCheck className="size-5 shrink-0 text-leaf" />
            <p className="text-xs font-semibold leading-5 text-ink">
              Menjaga kualitas dan kesegaran produk
            </p>
          </div>
          <div className="flex items-center gap-3">
            <HeartHandshake className="size-5 shrink-0 text-leaf" />
            <p className="text-xs font-semibold leading-5 text-ink">
              Melayani kebutuhan pengadaan MBG
            </p>
          </div>
          <div className="flex items-center gap-3">
            <BadgeCheck className="size-5 shrink-0 text-leaf" />
            <p className="text-xs font-semibold leading-5 text-ink">
              {settings.returnPolicy}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
