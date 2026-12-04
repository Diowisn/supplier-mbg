import type { LegalDocument } from "@/db/schema";
import type { CatalogData } from "../catalog.service";
import { formatRupiah, priceUnitLabel } from "@/lib/utils";

export function PrintCatalog({ data }: { data: CatalogData }) {
  return (
    <div className="mx-auto w-full max-w-[210mm] bg-white shadow-[0_20px_70px_-30px_rgba(40,22,33,0.45)] print:max-w-none print:shadow-none">
      <PrintCover data={data} />
      <PrintProducts data={data} />
      <PrintTermsAndLegal data={data} />
    </div>
  );
}

function PrintCover({ data }: { data: CatalogData }) {
  const { settings, stats } = data;

  return (
    <section className="print-page flex min-h-[297mm] flex-col justify-between bg-cream px-10 py-9 sm:px-14 sm:py-12 print:min-h-[297mm] print:px-[14mm] print:py-[14mm]">
      <div>
        <div className="flex items-start justify-between gap-6 border-b border-ink/10 pb-5">
          <PrintLogo />
          <div className="text-right">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-ink-soft">
              Katalog resmi
            </p>
            <p className="mt-1 text-sm font-extrabold text-ink">
              {settings.validUntil}
            </p>
            <p className="mt-1 text-[10px] text-ink-soft">{settings.city}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-[1fr_0.9fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-white px-3 py-1 text-[9px] font-extrabold uppercase tracking-[0.14em] text-brand">
              Bahan baku untuk kebutuhan MBG
            </span>
            <h1 className="mt-5 font-display text-5xl leading-[1.02] text-ink">
              Katalog
              <br />
              Produk
            </h1>
            <p className="mt-4 max-w-md text-sm leading-7 text-ink-soft">
              {settings.catalogSubtitle}. {settings.description}
            </p>

            <div className="mt-7 grid grid-cols-2 gap-2.5">
              <CoverStat value={`${stats.categoryCount}`} label="Kategori" />
              <CoverStat value={`${stats.productCount}+`} label="Produk" />
              <CoverStat value="H-1" label="Batas PO" />
              <CoverStat value="18.00" label="Mulai kirim" />
            </div>
          </div>

          <div className="relative">
            <div className="grid h-[300px] grid-cols-3 grid-rows-2 gap-2 overflow-hidden rounded-[1.5rem] border-4 border-white shadow-[var(--shadow-soft)]">
              <div className="relative col-span-2 row-span-2 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/categories/olahan-ayam.jpg"
                  alt=""
                  className="size-full object-cover"
                />
              </div>
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/categories/ikan.jpg"
                  alt=""
                  className="size-full object-cover"
                />
              </div>
              <div className="relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/categories/sayuran.jpg"
                  alt=""
                  className="size-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-brand px-4 py-3 text-white shadow-lg">
              <span className="text-2xl font-black leading-none">25</span>
              <span className="text-[8px] font-extrabold uppercase leading-4 tracking-[0.12em]">
                Dapur 25
                <br />
                Supplier
              </span>
            </div>
          </div>
        </div>

        <div className="mt-10 rounded-2xl border border-black/[0.07] bg-white p-5">
          <div className="grid grid-cols-3 gap-4 text-center">
            <CoverPill label="Produk segar" note="Pilihan harian" />
            <CoverPill label="Harga kompetitif" note="Sesuai volume" />
            <CoverPill label="Pengiriman terjadwal" note="Tepat waktu" />
          </div>
        </div>
      </div>

      <div>
        <div className="rounded-2xl bg-ink p-5 text-white">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[8px] font-extrabold uppercase tracking-[0.18em] text-brand-200">
                Mitra pengadaan bahan baku MBG
              </p>
              <p className="mt-2 font-display text-2xl">
                {settings.companyName}
              </p>
              <p className="mt-1 text-[10px] text-white/55">
                {settings.city}
                {settings.address ? ` · ${settings.address}` : ""}
              </p>
            </div>
            <div className="space-y-1 text-right text-[10px] text-white/65">
              {settings.whatsapp ? <p>WA {settings.whatsapp}</p> : null}
              {settings.phone ? <p>Telp. {settings.phone}</p> : null}
              {settings.email ? <p>{settings.email}</p> : null}
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between text-[8px] text-ink-soft">
          <span>Harga estimasi · dapat berubah mengikuti harga pasar</span>
          <span>Dapur 25 Supplier</span>
        </div>
      </div>
    </section>
  );
}

function PrintLogo() {
  return (
    <svg viewBox="0 0 400 112" className="w-[210px]" role="img" aria-label="Dapur 25 Supplier">
      <text
        x="0"
        y="70"
        fill="#E11D84"
        fontSize="82"
        fontWeight="900"
        letterSpacing="-9"
        fontFamily="Arial, sans-serif"
      >
        25
      </text>
      <circle cx="78" cy="17" r="7" fill="#4FA57B" />
      <text
        x="116"
        y="43"
        fill="#281621"
        fontSize="29"
        fontWeight="800"
        fontFamily="Arial, sans-serif"
      >
        DAPUR 25
      </text>
      <text
        x="119"
        y="71"
        fill="#E11D84"
        fontSize="15.5"
        fontWeight="600"
        letterSpacing="7.4"
        fontFamily="Arial, sans-serif"
      >
        SUPPLIER
      </text>
      <text
        x="119"
        y="96"
        fill="#5F4B57"
        fontSize="9.5"
        fontWeight="600"
        letterSpacing="1.3"
        fontFamily="Arial, sans-serif"
      >
        MITRA PENGADAAN BAHAN BAKU MBG
      </text>
    </svg>
  );
}

function CoverStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-xl border border-black/[0.06] bg-white px-3.5 py-3">
      <p className="text-xl font-black leading-none text-ink">{value}</p>
      <p className="mt-1 text-[8px] font-extrabold uppercase tracking-[0.12em] text-ink-soft">
        {label}
      </p>
    </div>
  );
}

function CoverPill({ label, note }: { label: string; note: string }) {
  return (
    <div>
      <p className="text-[10px] font-extrabold text-ink">{label}</p>
      <p className="mt-0.5 text-[8px] text-ink-soft">{note}</p>
    </div>
  );
}

function PrintProducts({ data }: { data: CatalogData }) {
  const { settings, categories } = data;
  const categoryRows = categories.map((category, index) => ({
    category,
    offset: categories
      .slice(0, index)
      .reduce((total, item) => total + item.products.length, 0),
  }));

  return (
    <section className="print-page px-10 py-9 sm:px-14 sm:py-12 print:px-[14mm] print:py-[12mm]">
      <div className="flex items-end justify-between gap-4 border-b-2 border-brand pb-4">
        <div>
          <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-brand">
            Daftar harga
          </p>
          <h2 className="mt-1 font-display text-4xl text-ink">
            {settings.catalogTitle}
          </h2>
          <p className="mt-1 text-[10px] text-ink-soft">
            {settings.catalogSubtitle} · berlaku sampai {settings.validUntil}
          </p>
        </div>
        <div className="text-right text-[9px] leading-5 text-ink-soft">
          <p>{settings.companyName}</p>
          <p>{settings.city}</p>
        </div>
      </div>

      <div className="mt-5 space-y-5">
        {categoryRows.map(({ category, offset }) => (
          <div key={category.id} className="print-break-avoid">
            <div className="flex items-center gap-3 border-b border-ink/15 pb-2">
              <span className="flex size-7 items-center justify-center rounded-md bg-brand text-[11px] font-black text-white">
                {category.code}
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-sm font-extrabold text-ink">
                    {category.name}
                  </h3>
                  <span className="shrink-0 text-[8px] font-bold uppercase tracking-[0.1em] text-ink-soft">
                    {category.products.length} produk
                  </span>
                </div>
                {category.description ? (
                  <p className="mt-0.5 line-clamp-1 text-[8px] text-ink-soft">
                    {category.description}
                  </p>
                ) : null}
              </div>
            </div>

            <table className="mt-1.5 w-full border-collapse text-left">
              <thead>
                <tr className="bg-cream-deep text-[8px] font-extrabold uppercase tracking-[0.08em] text-ink-soft">
                  <th className="w-8 px-2 py-1.5">No</th>
                  <th className="w-[31%] px-2 py-1.5">Produk</th>
                  <th className="px-2 py-1.5">Spesifikasi</th>
                  <th className="w-[17%] px-2 py-1.5 text-right">Harga</th>
                </tr>
              </thead>
              <tbody>
                {category.products.map((product, productIndex) => {
                  const rowNumber = offset + productIndex + 1;
                  return (
                    <tr
                      key={product.id}
                      className="border-b border-ink/[0.07] text-[9px] leading-4"
                    >
                      <td className="px-2 py-1.5 text-ink-soft">
                        {String(rowNumber).padStart(2, "0")}
                      </td>
                      <td className="px-2 py-1.5">
                        <span className="font-extrabold text-ink">
                          {product.name}
                        </span>
                        {product.isFeatured ? (
                          <span className="ml-1.5 rounded-sm bg-amber-100 px-1 py-0.5 text-[6px] font-extrabold uppercase text-amber-700">
                            Unggulan
                          </span>
                        ) : null}
                      </td>
                      <td className="px-2 py-1.5 text-ink-soft">
                        {product.specification || "-"}
                      </td>
                      <td className="whitespace-nowrap px-2 py-1.5 text-right">
                        {settings.showPrices ? (
                          <span className="font-extrabold text-brand-700">
                            {formatRupiah(product.price)}
                            {product.price !== null ? (
                              <span className="font-medium text-ink-soft">
                                {priceUnitLabel(product.priceUnit)}
                              </span>
                            ) : null}
                          </span>
                        ) : (
                          <span className="font-semibold text-ink-soft">
                            Penawaran
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 bg-brand-50/70 px-4 py-3 text-[8px] leading-4 text-brand-800">
        <strong className="font-extrabold">Catatan harga:</strong>{" "}
        {settings.priceValidity}
      </div>
    </section>
  );
}

function PrintTermsAndLegal({ data }: { data: CatalogData }) {
  const { settings, legalDocuments } = data;

  return (
    <section className="print-page px-10 py-9 sm:px-14 sm:py-12 print:px-[14mm] print:py-[14mm]">
      <div className="flex items-end justify-between gap-4 border-b-2 border-brand pb-4">
        <div>
          <p className="text-[9px] font-extrabold uppercase tracking-[0.18em] text-brand">
            Ketentuan kerja sama
          </p>
          <h2 className="mt-1 font-display text-4xl text-ink">
            Syarat & Ketentuan
          </h2>
        </div>
        <PrintLogoMini />
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-[1.2fr_0.8fr]">
        <div>
          <ol className="space-y-3">
            {settings.terms.map((term, index) => (
              <li
                key={`${term.title}-${index}`}
                className="flex gap-3 border-b border-ink/[0.07] pb-3"
              >
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[8px] font-black text-brand">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-[10px] font-extrabold text-ink">
                    {term.title}
                  </p>
                  <p className="mt-1 text-[9px] leading-4 text-ink-soft">
                    {term.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-5 rounded-xl bg-cream-deep p-4">
            <p className="text-[8px] font-extrabold uppercase tracking-[0.14em] text-ink-soft">
              Pembayaran
            </p>
            <p className="mt-2 text-[9px] leading-4 text-ink-soft">
              {settings.paymentTerms}
            </p>
            {settings.bankName ? (
              <p className="mt-2 text-[10px] font-extrabold text-ink">
                {settings.bankName} · {settings.bankAccountNumber} a.n.{" "}
                {settings.bankAccountName}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <h3 className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-ink">
            Legalitas & dokumen pendukung
          </h3>
          <p className="mt-1 text-[8px] leading-4 text-ink-soft">
            {settings.legalNote}
          </p>

          {legalDocuments.length > 0 ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {legalDocuments.map((document) => (
                <LegalThumb key={document.id} document={document} />
              ))}
            </div>
          ) : (
            <div className="mt-3 rounded-xl border border-dashed border-ink/15 p-5 text-center text-[9px] leading-4 text-ink-soft">
              Dokumen legalitas dapat dilampirkan melalui panel admin.
            </div>
          )}

          <div className="mt-6 rounded-xl border border-black/[0.07] bg-white p-4">
            <p className="text-[8px] text-ink-soft">Hormat kami,</p>
            <div className="mt-8 border-b border-ink/20" />
            <p className="mt-2 text-[10px] font-extrabold text-ink">
              {settings.companyName}
            </p>
            <p className="text-[8px] text-ink-soft">
              Direktur / Marketing Manager
            </p>
          </div>
        </div>
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-ink/10 pt-3 text-[8px] text-ink-soft">
        <span>{settings.companyName}</span>
        <span>
          {settings.whatsapp ? `WA ${settings.whatsapp}` : settings.city}
        </span>
        <span>Berlaku sampai {settings.validUntil}</span>
      </div>
    </section>
  );
}

function PrintLogoMini() {
  return (
    <svg viewBox="0 0 400 80" className="w-[120px]" aria-hidden>
      <text
        x="0"
        y="58"
        fill="#E11D84"
        fontSize="66"
        fontWeight="900"
        letterSpacing="-8"
        fontFamily="Arial, sans-serif"
      >
        25
      </text>
      <text
        x="100"
        y="37"
        fill="#281621"
        fontSize="25"
        fontWeight="800"
        fontFamily="Arial, sans-serif"
      >
        DAPUR 25
      </text>
      <text
        x="102"
        y="59"
        fill="#E11D84"
        fontSize="12"
        fontWeight="600"
        letterSpacing="6"
        fontFamily="Arial, sans-serif"
      >
        SUPPLIER
      </text>
    </svg>
  );
}

function LegalThumb({ document }: { document: LegalDocument }) {
  const isImage =
    document.fileUrl &&
    !document.fileUrl.toLowerCase().includes(".pdf") &&
    !document.fileUrl.startsWith("data:application/pdf");

  return (
    <div className="overflow-hidden rounded-lg border border-black/[0.08] bg-white">
      <div className="flex aspect-[4/3] items-center justify-center bg-cream-deep">
        {isImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={document.fileUrl ?? ""}
            alt={document.name}
            className="size-full object-cover"
          />
        ) : (
          <span className="text-[8px] font-extrabold uppercase tracking-[0.1em] text-ink-soft">
            {document.fileUrl ? "PDF" : "Belum ada file"}
          </span>
        )}
      </div>
      <p className="truncate px-2 py-1.5 text-[7px] font-bold text-ink">
        {document.name}
      </p>
    </div>
  );
}
