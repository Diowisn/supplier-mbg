const pptxgen = require("C:/Users/hp/AppData/Local/Temp/opencode/dapur25-pptx-tools/node_modules/pptxgenjs");
const { readFileSync } = require("node:fs");
const path = require("node:path");

const out = path.resolve("client-presentation");
const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "Dapur 25 Supplier";
pres.subject = "Ringkasan perkembangan katalog dan panel admin";
pres.title = "Dapur 25 Supplier — Ringkasan Progres";
pres.company = "Dapur 25 Supplier";
pres.lang = "id-ID";
pres.theme = {
  headFontFace: "Cambria",
  bodyFontFace: "Arial",
  lang: "id-ID",
};
pres.defineSlideMaster({
  title: "LIGHT",
  background: { color: "FFFCFA" },
  objects: [
    { rect: { x: 0, y: 0, w: 13.333, h: 7.5, line: { color: "FFFCFA", transparency: 100 }, fill: { color: "FFFCFA" } } },
    { line: { x: 0.8, y: 7.05, w: 11.75, h: 0, line: { color: "E9E1E5", width: 1 } } },
    { text: { text: "DAPUR 25 SUPPLIER  ·  RINGKASAN PERKEMBANGAN", options: { x: 0.8, y: 7.13, w: 8, h: 0.18, fontFace: "Arial", fontSize: 8, bold: true, color: "927F89", charSpacing: 1.1, margin: 0, isTextBox: true } } },
    { slideNumber: { x: 11.75, y: 7.12, w: 0.75, h: 0.2, color: "927F89", fontFace: "Arial", fontSize: 8, align: "right", margin: 0 } },
  ],
  slideNumber: { x: 11.75, y: 7.12, w: 0.75, h: 0.2, color: "927F89", fontFace: "Arial", fontSize: 8, align: "right", margin: 0 },
});
pres.defineSlideMaster({
  title: "DARK",
  background: { color: "27151F" },
  objects: [
    { rect: { x: 0, y: 0, w: 13.333, h: 7.5, line: { color: "27151F", transparency: 100 }, fill: { color: "27151F" } } },
  ],
});
pres.addSection({ title: "Progress Overview" });
pres.addSection({ title: "Screens" });
pres.addSection({ title: "Delivery" });
const C = { ink: "27151F", text: "5C4B54", pink: "E81783", muted: "927F89", white: "FFFFFF", line: "E9E1E5", rose: "FFF1F7", mint: "EAF5EE", green: "187756", paper: "FFFCFA" };
const screen = (name) => {
  const [file] = {
    "catalog-desktop.png": ["01-katalog-desktop.png", "catalog-desktop-full.png"],
    "catalog-desktop-full.png": ["01-katalog-desktop.png", "catalog-desktop-full.png"],
    "catalog-mobile.png": ["02-katalog-mobile.png", "catalog-mobile-after.png"],
    "catalog-mobile-after.png": ["02-katalog-mobile.png", "catalog-mobile-after.png"],
    "print-catalog.png": ["03-cetak-katalog.png", "print-catalog.png"],
    "admin-login.png": ["04-admin-login.png", "admin-login.png"],
    "admin-dashboard.png": ["05-admin-dashboard.png", "admin-dashboard.png"],
    "admin-products.png": ["06-admin-produk.png", "admin-products.png"],
    "admin-categories.png": ["07-admin-kategori.png", "admin-categories.png"],
    "admin-legal.png": ["08-admin-legalitas.png", "admin-legal.png"],
    "admin-settings.png": ["09-admin-pengaturan.png", "admin-settings.png"],
  }[name];
  return readFileSync(path.join(out, file));
};
function addText(slide, value, x, y, w, h, options = {}) {
  slide.addText(value, { x, y, w, h, margin: 0, breakLine: false, fit: "shrink", isTextBox: true, fontFace: "Arial", color: C.ink, ...options });
}
function addCard(slide, x, y, w, h, fill = "FFFFFF", radius = 0.18) {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: radius, line: { color: C.line, width: 0.7 }, fill: { color: fill } });
}
function addShot(slide, buffer, x, y, w, h, radius = 0.16) {
  slide.addShape(pres.ShapeType.roundRect, { x, y, w, h, rectRadius: radius, line: { color: C.line, width: 0.7 }, fill: { color: "FFFFFF" }, shadow: { type: "outer", color: "27151F", blur: 7, angle: 45, distance: 2, opacity: 0.12 } });
  slide.addImage({ data: `image/png;base64,${buffer.toString("base64")}`, x: x + 0.03, y: y + 0.03, w: w - 0.06, h: h - 0.06, sizing: "contain" });
}
function baseSlide(kicker, title, subtitle, section = "Progress Overview") {
  const slide = pres.addSlide({ masterName: "LIGHT", sectionTitle: section });
  addText(slide, kicker.toUpperCase(), 0.8, 0.42, 11.7, 0.22, { fontSize: 10, bold: true, color: C.pink, charSpacing: 2.5 });
  addText(slide, title, 0.8, 0.75, 11.9, 0.48, { fontFace: "Cambria", fontSize: 27, bold: true });
  addText(slide, subtitle, 0.8, 1.3, 11.7, 0.27, { fontSize: 11.5, color: C.muted });
  return slide;
}

// 1. Cover
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Progress Overview" });
  s.addShape(pres.ShapeType.ellipse, { x: 9.4, y: -1.1, w: 5.8, h: 5.8, line: { color: C.pink, transparency: 100 }, fill: { color: C.pink, transparency: 86 } });
  s.addShape(pres.ShapeType.ellipse, { x: 9.6, y: 4.9, w: 3.6, h: 3.6, line: { color: C.green, transparency: 100 }, fill: { color: C.green, transparency: 82 } });
  s.addShape(pres.ShapeType.roundRect, { x: 0.8, y: 0.95, w: 0.58, h: 0.58, rectRadius: 0.12, line: { color: C.pink, transparency: 100 }, fill: { color: C.pink } });
  addText(s, "25", 0.84, 1.05, 0.5, 0.28, { fontSize: 23, bold: true, color: C.white, align: "center", valign: "mid" });
  addText(s, "DAPUR 25 SUPPLIER", 0.8, 1.9, 5.5, 0.3, { fontSize: 13, bold: true, color: "F9B8D8", charSpacing: 2.5 });
  addText(s, "Katalog dan panel", 0.8, 2.55, 6.5, 0.68, { fontFace: "Cambria", fontSize: 34, bold: true, color: C.white });
  addText(s, "pengelolaan bahan baku MBG", 0.8, 3.22, 7.2, 0.68, { fontFace: "Cambria", fontSize: 34, bold: true, color: C.white });
  addText(s, "Ringkasan perkembangan produk digital", 0.8, 4.05, 6.2, 0.34, { fontSize: 16, color: "D4C4CD" });
  addText(s, "9 kategori  ·  57 produk  ·  Neon Postgres", 0.8, 4.85, 6.4, 0.35, { fontSize: 13, bold: true, color: C.white });
  addShot(s, screen("catalog-desktop.png"), 7.2, 0.8, 4.85, 2.75, 0.18);
  addShot(s, screen("catalog-mobile.png"), 10.5, 3.05, 1.85, 3.5, 0.18);
  addText(s, "PRESENTASI PROGRES", 0.8, 6.85, 4.5, 0.22, { fontSize: 9, bold: true, color: "D4C4CD", charSpacing: 1.6 });
  s.addNotes("Ringkasan tampilan aplikasi katalog dan panel pengelolaan Dapur 25 Supplier untuk kebutuhan pengadaan MBG.");
}
// 2. Executive summary
{
  const s = baseSlide("Ringkasan progres", "Katalog siap ditinjau klien", "Satu aplikasi untuk memperkenalkan produk dan mengelola operasional katalog.");
  const stat = (x, n, label, note, color, fill) => { addCard(s, x, 2.0, 3.65, 1.45, fill); addText(s, n, x + 0.28, 2.24, 2.9, 0.46, { fontSize: 34, bold: true, color }); addText(s, label, x + 0.28, 2.76, 3.0, 0.24, { fontSize: 13, bold: true }); addText(s, note, x + 0.28, 3.08, 3.1, 0.2, { fontSize: 10, color: C.muted }); };
  stat(0.8, "57", "produk awal", "Tersusun dalam katalog bahan baku MBG", C.pink, C.rose);
  stat(4.84, "9", "kategori produk", "Dari olahan ayam sampai minyak goreng", C.green, C.mint);
  stat(8.88, "4", "area kerja utama", "Katalog · admin · PDF · database", C.ink, "FFFFFF");
  addShot(s, screen("catalog-desktop.png"), 0.8, 3.85, 6.9, 2.45, 0.18);
  addCard(s, 8.0, 3.85, 4.53, 2.45, "FFFFFF");
  addText(s, "SUDAH DIBANGUN", 8.35, 4.15, 3.7, 0.22, { fontSize: 10, bold: true, color: C.pink, charSpacing: 1.8 });
  ["Katalog publik responsif", "Panel admin data katalog", "Cetak / simpan PDF A4", "Database Neon dan seed awal"].forEach((t, i) => addText(s, t, 8.35, 4.6 + i * 0.36, 3.8, 0.23, { fontSize: 13, bold: true }));
  s.addNotes("Katalog publik dan panel admin sudah terhubung ke Neon Postgres. Konten awal berisi sembilan kategori dan 57 produk.");
}
// 3. Public catalog
{
  const s = baseSlide("Pengalaman publik", "Katalog produk untuk tim pengadaan", "Kategori, harga, syarat kerja sama, dan kontak supplier ditampilkan di halaman publik.", "Screens");
  addShot(s, screen("catalog-desktop-full.png"), 0.8, 1.85, 8.25, 4.55, 0.16);
  addShot(s, screen("catalog-mobile-after.png"), 9.55, 1.85, 2.25, 4.55, 0.16);
  addText(s, "DESKTOP", 0.8, 6.5, 2.0, 0.2, { fontSize: 9, bold: true, color: C.muted, charSpacing: 1.5 });
  addText(s, "MOBILE", 9.55, 6.5, 2.0, 0.2, { fontSize: 9, bold: true, color: C.muted, charSpacing: 1.5 });
  s.addNotes("Halaman katalog publik responsif. Menampilkan hero, daftar produk, kategori, keunggulan, ketentuan kerja sama, dan kontak.");
}
// 4. Catalog structure
{
  const s = baseSlide("Struktur katalog", "Produk mudah ditinjau dan dikelola", "Data produk memuat kategori, spesifikasi, harga, status, dan penanda produk unggulan.", "Screens");
  addShot(s, screen("admin-products.png"), 0.8, 1.9, 7.35, 4.55, 0.16);
  addShot(s, screen("admin-categories.png"), 8.55, 1.9, 3.98, 4.55, 0.16);
  addText(s, "57 produk awal  ·  9 kategori  ·  Harga kosong tampil sebagai “Tanya harga”", 0.8, 6.6, 11.7, 0.24, { fontSize: 12, bold: true, color: C.text });
  s.addNotes("Halaman produk punya pencarian, filter kategori dan status, serta aksi edit, aktif/nonaktif, hapus. Kategori bisa diubah secara mandiri.");
}
// 5. Admin dashboard and login
{
  const s = baseSlide("Panel pengelola", "Kontrol katalog dari satu tempat", "Dashboard merangkum jumlah produk, kategori, kelengkapan informasi, dan status database.", "Screens");
  addShot(s, screen("admin-dashboard.png"), 0.8, 1.9, 7.35, 4.55, 0.16);
  addShot(s, screen("admin-login.png"), 8.55, 1.9, 3.98, 4.55, 0.16);
  addText(s, "Akses pengelola dilindungi halaman login admin.", 0.8, 6.6, 8.5, 0.24, { fontSize: 12, bold: true, color: C.text });
  s.addNotes("Dashboard memudahkan pemilik melihat kondisi katalog dan data yang belum lengkap. Login admin memakai cookie sesi bertanda tangan.");
}
// 6. Settings and legal docs
{
  const s = baseSlide("Pengelolaan mandiri", "Informasi supplier bisa diperbarui", "Pengaturan perusahaan, kontak, kebijakan, syarat kerja sama, serta berkas legalitas dikelola dari admin.", "Screens");
  addShot(s, screen("admin-settings.png"), 0.8, 1.9, 6.35, 4.55, 0.16);
  addShot(s, screen("admin-legal.png"), 7.65, 1.9, 4.88, 4.55, 0.16);
  addText(s, "Lengkapi nomor kontak, alamat, rekening, logo asli, dan scan dokumen saat review.", 0.8, 6.6, 11.7, 0.24, { fontSize: 12, bold: true, color: C.text });
  s.addNotes("Halaman pengaturan dan legalitas sudah siap. Data nyata perusahaan dan berkas legal belum diunggah.");
}
// 7. Print PDF
{
  const s = baseSlide("Dokumen siap dibagikan", "Katalog A4 dapat dicetak atau disimpan PDF", "Layout khusus untuk cover, daftar harga, syarat kerja sama, dan halaman legalitas.", "Screens");
  addShot(s, screen("print-catalog.png"), 1.35, 1.8, 4.35, 4.8, 0.14);
  addCard(s, 6.35, 2.1, 5.7, 4.2, "FFFFFF");
  addText(s, "FORMAT KATALOG", 6.8, 2.5, 4.4, 0.24, { fontSize: 10, bold: true, color: C.pink, charSpacing: 1.8 });
  [["A4", "Siap cetak"], ["57 produk", "Tabel daftar harga terstruktur"], ["Syarat kerja sama", "Batas PO dan jadwal kirim"], ["Halaman legalitas", "Dokumen pendukung di bagian akhir"]].forEach(([a,b], i) => { const y = 3.0 + i * 0.78; addText(s, a, 6.8, y, 4.5, 0.28, { fontSize: 18, bold: true }); addText(s, b, 6.8, y + 0.34, 4.7, 0.22, { fontSize: 11, color: C.muted }); });
  s.addNotes("Halaman cetak khusus sudah dibuat untuk A4. PDF bisa dibuat melalui tombol cetak/simpan PDF di browser.");
}
// 8. Tech readiness
{
  const s = baseSlide("Kesiapan teknis", "Aplikasi terhubung ke Neon Postgres", "Stack dan pemeriksaan teknis mendukung penggunaan lokal serta persiapan deployment.", "Delivery");
  addCard(s, 0.8, 2.0, 5.65, 1.9, "FFFFFF");
  addText(s, "STACK APLIKASI", 1.15, 2.35, 4.6, 0.23, { fontSize: 10, bold: true, color: C.pink, charSpacing: 1.8 });
  addText(s, "Next.js 16  ·  TypeScript", 1.15, 2.82, 4.7, 0.3, { fontSize: 16, bold: true });
  addText(s, "Drizzle ORM  ·  Neon Postgres", 1.15, 3.22, 4.7, 0.3, { fontSize: 16, bold: true });
  addCard(s, 6.8, 2.0, 5.73, 1.9, C.mint);
  addText(s, "CHECK SELESAI", 7.15, 2.35, 4.6, 0.23, { fontSize: 10, bold: true, color: C.green, charSpacing: 1.8 });
  addText(s, "Migrasi dan seed Neon", 7.15, 2.82, 4.7, 0.3, { fontSize: 16, bold: true });
  addText(s, "9 kategori · 57 produk terverifikasi", 7.15, 3.22, 4.9, 0.3, { fontSize: 13, color: C.text });
  addCard(s, 0.8, 4.3, 11.73, 1.65, "FFFFFF");
  addText(s, "VERIFIKASI", 1.15, 4.68, 3.2, 0.23, { fontSize: 10, bold: true, color: C.pink, charSpacing: 1.8 });
  addText(s, "typecheck  ·  lint  ·  production build lulus", 1.15, 5.15, 9.9, 0.32, { fontSize: 17, bold: true });
  addText(s, "Upload media, migrasi, dan CRUD diuji.", 1.15, 5.56, 8.9, 0.23, { fontSize: 12, color: C.muted });
  s.addNotes("Aplikasi telah lolos typecheck, ESLint, production build. Migrasi dan seed Neon sukses; CRUD, upload gambar/PDF, dan halaman admin telah diuji.");
}
// 9. Next steps
{
  const s = pres.addSlide({ masterName: "DARK", sectionTitle: "Delivery" });
  s.addShape(pres.ShapeType.ellipse, { x: 9.2, y: -1.3, w: 5.7, h: 5.7, line: { color: C.pink, transparency: 100 }, fill: { color: C.pink, transparency: 86 } });
  addText(s, "LANGKAH BERIKUTNYA", 0.8, 0.9, 5.8, 0.25, { fontSize: 10, bold: true, color: "F9B8D8", charSpacing: 2.2 });
  addText(s, "Siap untuk", 0.8, 1.62, 6.2, 0.7, { fontFace: "Cambria", fontSize: 35, bold: true, color: C.white });
  addText(s, "review bersama", 0.8, 2.3, 6.8, 0.7, { fontFace: "Cambria", fontSize: 35, bold: true, color: C.white });
  addText(s, "dan pelengkapan data", 0.8, 2.98, 7.0, 0.7, { fontFace: "Cambria", fontSize: 35, bold: true, color: C.white });
  addText(s, "Konfirmasi bersama:", 0.8, 4.05, 5.8, 0.3, { fontSize: 14, color: "D4C4CD" });
  ["Nomor WhatsApp, telepon, alamat, rekening", "Logo asli dan scan dokumen legalitas", "Foto produk asli dan harga final"].forEach((item, i) => addText(s, `•  ${item}`, 1.0, 4.55 + i * 0.43, 7.2, 0.27, { fontSize: 13, bold: true, color: C.white }));
  addText(s, "Setelah review, katalog siap disesuaikan untuk operasional.", 0.8, 6.1, 7.4, 0.32, { fontSize: 12, color: "D4C4CD" });
  addShot(s, screen("admin-dashboard.png"), 8.05, 1.3, 4.0, 3.0, 0.18);
  s.addNotes("Data perusahaan dan konten final dilengkapi bersama klien setelah review. Setelah itu katalog siap dipersiapkan untuk deployment.");
}

pres.writeFile({ fileName: path.join(out, "Dapur-25-Ringkasan-Progres.pptx") });
