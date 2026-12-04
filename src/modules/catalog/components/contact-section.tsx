import Link from "next/link";
import {
  ArrowUpRight,
  AtSign,
  Building2,
  FileDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import type { Settings } from "@/db/schema";
import { whatsappHref } from "@/lib/utils";

export function ContactSection({ settings }: { settings: Settings }) {
  const wa = whatsappHref(
    settings.whatsapp,
    `Halo ${settings.companyName}, saya ingin memesan bahan baku untuk dapur SPPG.`,
  );
  const instagram = settings.instagram
    ? settings.instagram.startsWith("@")
      ? `https://instagram.com/${settings.instagram.slice(1)}`
      : settings.instagram
    : null;

  return (
    <section id="kontak" className="scroll-mt-36 px-4 pb-16 sm:px-8 sm:pb-20">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-ink px-6 py-12 text-white sm:px-10 sm:py-16">
        <div className="pointer-events-none absolute -right-20 -top-24 size-80 rounded-full bg-brand/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 size-96 rounded-full bg-leaf/20 blur-3xl" />
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/2 opacity-[0.07] lg:block">
          <BrandLogo
            variant="light"
            className="absolute left-20 top-1/2 w-[560px] -translate-y-1/2 rotate-[-8deg]"
          />
        </div>

        <div className="relative grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <span className="eyebrow text-brand-200">
              <MessageCircle className="size-4" />
              Hubungi kami
            </span>
            <h2 className="mt-4 max-w-2xl font-display text-3xl leading-tight sm:text-5xl">
              Siap menjadi mitra pengadaan bahan baku dapur SPPG Anda.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-white/65">
              Konsultasikan kebutuhan menu, volume, dan jadwal pengiriman. Tim
              kami akan membantu menyusun penawaran yang sesuai.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {wa ? (
                <a
                  href={wa}
                  target="_blank"
                  rel="noreferrer"
                  className="btn bg-white px-6 py-3 text-ink hover:-translate-y-0.5 hover:bg-brand-50"
                >
                  <MessageCircle className="size-4 text-brand" />
                  Chat WhatsApp
                </a>
              ) : (
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 text-xs font-semibold text-white/60">
                  Nomor WhatsApp belum diatur di panel admin
                </span>
              )}
              <Link
                href="/cetak"
                target="_blank"
                className="btn border border-white/15 bg-white/[0.06] px-6 py-3 text-white hover:bg-white/10"
              >
                <FileDown className="size-4" />
                Unduh PDF
              </Link>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <ContactItem
              icon={MapPin}
              label="Wilayah layanan"
              value={settings.address || settings.city || "Sragen, Jawa Tengah"}
            />
            {settings.phone ? (
              <ContactItem
                icon={Phone}
                label="Telepon"
                value={settings.phone}
                href={`tel:${settings.phone.replace(/\s/g, "")}`}
              />
            ) : null}
            {settings.email ? (
              <ContactItem
                icon={Mail}
                label="Email"
                value={settings.email}
                href={`mailto:${settings.email}`}
              />
            ) : null}
            {instagram ? (
              <ContactItem
                icon={AtSign}
                label="Instagram"
                value={settings.instagram}
                href={instagram}
              />
            ) : null}
            {settings.bankName ? (
              <ContactItem
                icon={Building2}
                label="Pembayaran"
                value={`${settings.bankName} · ${settings.bankAccountNumber}`}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <>
      <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-brand-200">
        <Icon className="size-4" />
      </div>
      <div className="min-w-0">
        <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-white/40">
          {label}
        </p>
        <p className="mt-1 break-words text-xs font-semibold leading-5 text-white/80 [overflow-wrap:anywhere]">
          {value}
        </p>
      </div>
      {href ? (
        <ArrowUpRight className="ml-auto size-3.5 shrink-0 text-white/30" />
      ) : null}
    </>
  );

  const className =
    "flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 transition hover:bg-white/[0.07]";

  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {content}
      </a>
    );
  }

  return <div className={className}>{content}</div>;
}
