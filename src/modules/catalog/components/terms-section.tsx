import {
  Building2,
  CalendarClock,
  CreditCard,
  FileCheck2,
  RotateCcw,
  Truck,
} from "lucide-react";
import type { Settings } from "@/db/schema";

export function TermsSection({ settings }: { settings: Settings }) {
  return (
    <section id="syarat" className="scroll-mt-36 py-16 sm:py-20">
      <div className="container-page">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="eyebrow text-brand">Syarat & ketentuan</span>
            <h2 className="mt-3 font-display text-3xl leading-tight text-ink sm:text-5xl">
              Kerja sama yang jelas, dari PO sampai pembayaran.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-ink-soft">
              Ketentuan berikut menjadi acuan kerja sama pengadaan bahan baku
              antara Dapur 25 Supplier dan dapur SPPG.
            </p>

            <ol className="mt-8 space-y-3">
              {settings.terms.map((term, index) => (
                <li
                  key={`${term.title}-${index}`}
                  className="flex gap-4 rounded-2xl border border-black/[0.06] bg-white p-4"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-xs font-black text-brand">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-sm font-extrabold text-ink">
                      {term.title}
                    </h3>
                    <p className="mt-1 text-xs leading-6 text-ink-soft">
                      {term.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:pt-14">
            <div className="sticky top-36 overflow-hidden rounded-[1.75rem] border border-black/[0.06] bg-ink text-white shadow-[var(--shadow-soft)]">
              <div className="border-b border-white/10 p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-brand-200">
                  Ringkasan kerja sama
                </p>
                <h3 className="mt-2 font-display text-2xl">
                  Siap memenuhi kebutuhan dapur SPPG.
                </h3>
              </div>

              <div className="space-y-4 p-6">
                <InfoRow
                  icon={CalendarClock}
                  label="Batas PO"
                  value={settings.poCutoff}
                />
                <InfoRow
                  icon={Truck}
                  label="Pengiriman"
                  value={settings.deliveryWindow}
                />
                <InfoRow
                  icon={RotateCcw}
                  label="Garansi retur"
                  value={settings.returnPolicy}
                />
                <InfoRow
                  icon={FileCheck2}
                  label="Validitas harga"
                  value={settings.priceValidity}
                />
              </div>

              <div className="border-t border-white/10 bg-white/[0.04] p-6">
                <div className="flex items-center gap-2 text-brand-200">
                  <CreditCard className="size-4" />
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em]">
                    Pembayaran
                  </p>
                </div>
                <p className="mt-2 text-xs leading-6 text-white/70">
                  {settings.paymentTerms}
                </p>

                {settings.bankName || settings.bankAccountNumber ? (
                  <div className="mt-3 rounded-xl border border-white/10 bg-white/[0.05] p-3">
                    <div className="flex items-center gap-2 text-xs font-bold text-white">
                      <Building2 className="size-3.5 text-brand-200" />
                      {settings.bankName || "Bank"}
                    </div>
                    <p className="mt-1 text-sm font-extrabold tracking-wide text-white">
                      {settings.bankAccountNumber || "-"}
                    </p>
                    <p className="text-[10px] text-white/50">
                      a.n. {settings.bankAccountName || "-"}
                    </p>
                  </div>
                ) : null}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof CalendarClock;
  label: string;
  value: string;
}) {
  return (
    <div className="flex gap-3">
      <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.07] text-brand-200">
        <Icon className="size-4" />
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/40">
          {label}
        </p>
        <p className="mt-0.5 text-xs leading-5 text-white/80">{value}</p>
      </div>
    </div>
  );
}
