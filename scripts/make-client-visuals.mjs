import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("C:/Users/hp/Documents/supplier-mbg");
const sourceDir = path.resolve("C:/Users/hp/AppData/Local/Temp/opencode/dapur25-client/screens");
const outputDir = path.join(root, "client-presentation");
mkdirSync(outputDir, { recursive: true });

const files = {
  desktop: "01-public-desktop.png",
  mobile: "02-public-mobile.png",
  print: "03-print-catalog.png",
  login: "04-admin-login.png",
  dashboard: "05-admin-dashboard.png",
  products: "06-admin-products.png",
  categories: "07-admin-categories.png",
  legal: "08-admin-legal.png",
  settings: "09-admin-settings.png",
};
const image = (name) => readFileSync(path.join(sourceDir, name));
const esc = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const rgba = (buffer) => `data:image/png;base64,${buffer.toString("base64")}`;
const pdfText = [
  "Perkembangan aplikasi Dapur 25 Supplier",
  "Aplikasi ini membantu calon pembeli melihat produk, dan membantu pengelola memperbarui katalog.",
  "57 produk telah dimasukkan sebagai data awal.",
  "Produk dikelompokkan ke dalam 9 kategori bahan baku MBG.",
  "Katalog dapat dibuka melalui komputer maupun telepon genggam.",
  "Pengunjung dapat melihat daftar produk, harga, informasi perusahaan, dan cara menghubungi supplier.",
  "Panel admin adalah halaman khusus bagi pengelola untuk memperbarui isi katalog.",
  "Nama, keterangan, harga, kategori, dan status produk dapat dikelola dari panel admin.",
  "Halaman kategori membantu pengelola menata kelompok produk.",
  "Informasi perusahaan, kontak, alamat, dan syarat kerja sama dapat dilengkapi di halaman pengaturan.",
  "Tempat untuk mengunggah dokumen usaha sudah tersedia. Dokumen asli perlu diberikan oleh pemilik usaha.",
  "Katalog memiliki tampilan khusus untuk dicetak di kertas A4 atau disimpan sebagai PDF.",
  "Data katalog disimpan pada Neon, yaitu layanan database online.",
  "Pemeriksaan kode dan pembuatan versi aplikasi siap pakai telah lulus.",
  "Data yang perlu dilengkapi bersama: harga final, foto produk, logo, alamat, nomor telepon, rekening, dan dokumen legalitas.",
  "Setelah data tersebut ditinjau dan disetujui, aplikasi dapat disiapkan untuk digunakan secara online.",
];
const font = "Arial, 'Segoe UI', sans-serif";
const C = { ink: "#27151F", text: "#5C4B54", pink: "#E81783", muted: "#927F89", paper: "#FFFCFA", line: "#E9E1E5", green: "#187756", mint: "#EAF5EE", rose: "#FFF1F7" };

function text(x, y, str, size, color = C.ink, weight = 400, extra = "") {
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${color}" ${extra}>${esc(str)}</text>`;
}
function roundedImage(src, x, y, w, h, r = 18, shadow = true) {
  const id = `clip${x}${y}`;
  return `<defs><clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/></clipPath></defs>${shadow ? `<rect x="${x}" y="${y + 8}" width="${w}" height="${h}" rx="${r}" fill="#2B1622" opacity=".13"/>` : ""}<image href="${rgba(src)}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"/>`;
}
function card(x, y, w, h, fill = "#FFFFFF", r = 22) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${C.line}"/>`;
}
function header(kicker, title, subtitle) {
  return `<rect width="1600" height="900" fill="${C.paper}"/><circle cx="1510" cy="5" r="300" fill="${C.rose}" opacity=".62"/><circle cx="1450" cy="875" r="245" fill="${C.mint}" opacity=".55"/>${text(96,92,kicker.toUpperCase(),15,C.pink,700,'letter-spacing="3"')}${text(96,150,title,40,C.ink,700)}${text(96,188,subtitle,18,C.muted)}`;
}
function footer(n, section) {
  return `<line x1="96" y1="846" x2="1504" y2="846" stroke="${C.line}"/>${text(96,876,"DAPUR 25 SUPPLIER  ·  RINGKASAN PERKEMBANGAN",12,C.muted,700,'letter-spacing="1.2"')}${text(1430,876,`${section}  /  ${n}`,12,C.muted,700,'text-anchor="end"')}`;
}
function svgDoc(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="900" viewBox="0 0 1600 900">${body}</svg>`;
}
async function saveSlide(name, body) {
  await sharp(Buffer.from(svgDoc(body))).png().toFile(path.join(outputDir, name));
}

const desktop = image(files.desktop);
const mobile = image(files.mobile);
const print = image(files.print);
const login = image(files.login);
const dashboard = image(files.dashboard);
const products = image(files.products);
const categories = image(files.categories);
const legal = image(files.legal);
const settings = image(files.settings);

// Individual screens, exported separately for client review.
const screenMeta = [
  ["01-katalog-desktop.png", desktop, "KATALOG PUBLIK · DESKTOP"],
  ["02-katalog-mobile.png", mobile, "KATALOG PUBLIK · MOBILE"],
  ["03-cetak-katalog.png", print, "PRATINJAU CETAK / SIMPAN PDF"],
  ["04-admin-login.png", login, "HALAMAN LOGIN ADMIN"],
  ["05-admin-dashboard.png", dashboard, "DASHBOARD ADMIN"],
  ["06-admin-produk.png", products, "CRUD DAN HARGA PRODUK"],
  ["07-admin-kategori.png", categories, "PENGELOLAAN KATEGORI"],
  ["08-admin-legalitas.png", legal, "UPLOAD DOKUMEN LEGALITAS"],
  ["09-admin-pengaturan.png", settings, "IDENTITAS DAN PENGATURAN KATALOG"],
];
for (const [name, buffer, title] of screenMeta) {
  const resized = await sharp(buffer).resize({ width: 1120, height: 1120, fit: "inside", background: "#ffffff" }).png().toBuffer();
  const md = await sharp({ create: { width: 1200, height: 1200, channels: 4, background: "#F7F2EF" } }).png().toBuffer();
  const meta = await sharp(md).metadata();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${meta.width}" height="${meta.height}"><rect width="1200" height="1200" fill="#F7F2EF"/><text x="48" y="65" font-family="${font}" font-size="18" font-weight="700" fill="${C.pink}" letter-spacing="2">${esc(title)}</text></svg>`;
  const base = await sharp(Buffer.from(svg)).png().toBuffer();
  await sharp(base).composite([{ input: resized, gravity: "centre", top: 100, left: 0 }]).png().toFile(path.join(outputDir, name));
}

const slides = [];
// 1: Cover.
slides.push(`<rect width="1600" height="900" fill="${C.ink}"/><circle cx="1390" cy="130" r="390" fill="${C.pink}" opacity=".11"/><circle cx="1220" cy="780" r="300" fill="#1D7A57" opacity=".2"/>${roundedImage(desktop,800,115,570,320,28)}${roundedImage(mobile,1140,365,220,390,24)}<rect x="96" y="122" width="65" height="65" rx="20" fill="${C.pink}"/>${text(128,168,"25",30,"#FFFFFF",700,'text-anchor="middle"')}${text(96,275,"DAPUR 25 SUPPLIER",17,"#F9B8D8",700,'letter-spacing="3"')}${text(96,365,"Katalog dan panel",51,"#FFFFFF",700)}${text(96,426,"pengelolaan bahan baku MBG",51,"#FFFFFF",700)}${text(96,492,"Ringkasan perkembangan produk digital",22,"#D4C4CD")}${text(96,590,"9 kategori  ·  57 produk  ·  Neon Postgres",17,"#FFFFFF",600)}${text(96,835,"PRESENTASI PROGRES",13,"#D4C4CD",700,'letter-spacing="2"')}`);
// 2: Summary.
slides.push(`${header("Ringkasan progres","Katalog siap ditinjau klien","Satu aplikasi untuk memperkenalkan produk dan mengelola operasional katalog.")}${card(96,240,450,185,C.rose)}${text(130,294,"57",42,C.pink,700)}${text(130,332,"produk awal",18,C.ink,700)}${text(130,367,"Tersusun dalam kategori bahan baku MBG",15,C.muted)}${card(575,240,450,185,"#FFFFFF")}${text(609,294,"9",42,C.green,700)}${text(609,332,"kategori produk",18,C.ink,700)}${text(609,367,"Dari olahan ayam sampai minyak goreng",15,C.muted)}${card(1054,240,450,185,"#FFFFFF")}${text(1088,294,"4",42,C.ink,700)}${text(1088,332,"area kerja utama",18,C.ink,700)}${text(1088,367,"Katalog · admin · PDF · database",15,C.muted)}${roundedImage(desktop,100,465,850,290,24)}${card(1000,465,504,290,"#FFFFFF")}${text(1040,525,"SUDAH DIBANGUN",14,C.pink,700,'letter-spacing="2"')}${text(1040,575,"Katalog publik responsif",19,C.ink,700)}${text(1040,612,"Panel admin untuk data katalog",19,C.ink,700)}${text(1040,649,"Cetak / simpan PDF ukuran A4",19,C.ink,700)}${text(1040,686,"Database Neon dan seed awal",19,C.ink,700)}${footer(2,"RINGKASAN")}`);
// 3: Public catalog.
slides.push(`${header("Pengalaman publik","Katalog produk untuk tim pengadaan","Halaman depan menampilkan kategori, harga, syarat kerja sama, dan kontak supplier.")}${roundedImage(desktop,96,238,1000,555,24)}${roundedImage(mobile,1140,238,300,555,24)}${card(96,810,1408,0,"#FFFFFF")}${footer(3,"KATALOG")}`);
// 4: Product catalog and categories.
slides.push(`${header("Struktur katalog","Produk mudah ditinjau dan dikelola","Kategori bisa disusun; produk memuat spesifikasi, harga, status, dan penanda unggulan.")}${roundedImage(products,96,230,890,570,22)}${roundedImage(categories,1030,230,474,570,22)}${text(96,824,"57 produk awal  ·  9 kategori  ·  Harga belum tersedia ditandai “Tanya harga”",16,C.text,600)}${footer(4,"KATALOG")}`);
// 5: Admin.
slides.push(`${header("Panel pengelola","Kontrol katalog dari satu tempat","Admin dapat mengelola data tanpa perubahan kode untuk pembaruan harian.")}${roundedImage(dashboard,96,230,875,565,22)}${roundedImage(login,1015,230,489,565,22)}${text(96,823,"Dashboard merangkum jumlah produk, kategori, kelengkapan informasi, dan status Neon.",16,C.text,600)}${footer(5,"ADMIN")}`);
// 6: Admin submodules.
slides.push(`${header("Pengelolaan mandiri","Informasi perusahaan bisa diperbarui","Form admin mencakup legalitas, identitas supplier, kontak, kebijakan, dan syarat kerja sama.")}${roundedImage(settings,96,230,760,565,22)}${roundedImage(legal,900,230,604,565,22)}${text(96,823,"Scan NIB, sertifikat halal, NPWP, nomor kontak, alamat, dan logo asli dapat dilengkapi pemilik.",16,C.text,600)}${footer(6,"ADMIN")}`);
// 7: Printable catalog.
slides.push(`${header("Dokumen siap dibagikan","Katalog A4 dapat dicetak atau disimpan PDF","Layout khusus memisahkan halaman sampul, tabel harga, syarat, dan dokumen legalitas.")}${roundedImage(print,170,230,610,575,18)}${card(850,250,654,530,"#FFFFFF")}${text(900,315,"FORMAT KATALOG",14,C.pink,700,'letter-spacing="2"')}${text(900,375,"A4",46,C.ink,700)}${text(900,415,"Siap cetak",17,C.text)}<line x1="900" y1="455" x2="1440" y2="455" stroke="${C.line}"/>${text(900,510,"57 produk",22,C.ink,700)}${text(900,545,"Tabel daftar harga terstruktur",15,C.muted)}${text(900,605,"Syarat kerja sama",22,C.ink,700)}${text(900,640,"Termasuk batas PO dan jadwal kirim",15,C.muted)}${text(900,700,"Halaman legalitas",22,C.ink,700)}${text(900,735,"Tempat dokumen pendukung di bagian akhir",15,C.muted)}${footer(7,"PDF")}`);
// 8: Tech readiness.
slides.push(`${header("Kesiapan teknis","Aplikasi terhubung ke Neon Postgres","Stack dan pemeriksaan teknis mendukung penggunaan lokal serta persiapan deploy.")}${card(96,240,685,245,"#FFFFFF")}${text(138,294,"STACK APLIKASI",14,C.pink,700,'letter-spacing="2"')}${text(138,346,"Next.js 16  ·  TypeScript",22,C.ink,700)}${text(138,389,"Drizzle ORM  ·  Neon Postgres",22,C.ink,700)}${text(138,432,"PGlite untuk mode lokal",17,C.muted)}${card(819,240,685,245,C.mint)}${text(861,294,"CHECK SELESAI",14,C.green,700,'letter-spacing="2"')}${text(861,346,"Migrasi dan seed Neon",22,C.ink,700)}${text(861,389,"9 kategori dan 57 produk diverifikasi",17,C.text)}${text(861,432,"typecheck · lint · build lulus",17,C.text)}${card(96,530,1408,232,"#FFFFFF")}${text(138,585,"KEAMANAN & PENGOPERASIAN",14,C.pink,700,'letter-spacing="2"')}${text(138,637,"Login admin memakai cookie bertanda tangan",20,C.ink,700)}${text(138,677,"Upload gambar dan PDF masuk database",18,C.text)}${text(138,717,"Environment lokal tidak disertakan dalam materi ini",16,C.muted)}${footer(8,"TEKNIS")}`);
// 9: Handover / next steps.
slides.push(`<rect width="1600" height="900" fill="${C.ink}"/><circle cx="1390" cy="80" r="370" fill="${C.pink}" opacity=".12"/>${roundedImage(dashboard,830,140,585,420,24)}${text(96,130,"LANGKAH BERIKUTNYA",15,"#F9B8D8",700,'letter-spacing="3"')}${text(96,230,"Siap untuk",53,"#FFFFFF",700)}${text(96,294,"review bersama",53,"#FFFFFF",700)}${text(96,358,"dan pelengkapan data",53,"#FFFFFF",700)}${text(96,458,"Yang perlu dikonfirmasi bersama:",19,"#D4C4CD",400)}${text(112,520,"• Nomor WhatsApp, telepon, alamat, dan rekening",18,"#FFFFFF",500)}${text(112,565,"• Logo asli dan scan dokumen legalitas",18,"#FFFFFF",500)}${text(112,610,"• Foto produk asli dan harga final",18,"#FFFFFF",500)}${text(112,690,"Setelah review, katalog siap disesuaikan untuk operasional.",16,"#D4C4CD",400)}${text(96,835,"DAPUR 25 SUPPLIER  ·  KATALOG BAHAN BAKU MBG",13,"#D4C4CD",700,'letter-spacing="1.2"')}`);

for (let i = 0; i < slides.length; i++) {
  await saveSlide(`${String(i + 1).padStart(2, "0")}-preview.png`, slides[i]);
}

// Contact sheet: one-page visual overview for quick client sharing.
const thumbW = 640;
const thumbH = 360;
const tileW = 704;
const tileH = 420;
const gap = 28;
const cols = 2;
const rows = Math.ceil(slides.length / cols);
const sheetW = cols * tileW + gap;
const sheetH = rows * tileH + gap;
const composites = [];
for (let i = 0; i < slides.length; i++) {
  const thumb = await sharp(Buffer.from(svgDoc(slides[i]))).resize(thumbW, thumbH, { fit: "inside" }).png().toBuffer();
  const x = gap + (i % cols) * tileW;
  const y = gap + Math.floor(i / cols) * tileH;
  composites.push({ input: { create: { width: tileW, height: tileH, channels: 4, background: "#FFFFFF" } }, left: x, top: y });
  composites.push({ input: thumb, left: x + Math.round((tileW - thumbW) / 2), top: y });
  const label = `<svg xmlns="http://www.w3.org/2000/svg" width="${tileW}" height="54"><text x="22" y="36" font-family="${font}" font-size="18" font-weight="700" fill="${C.ink}">${String(i + 1).padStart(2, "0")}  ${esc(["Ringkasan", "Status progres", "Katalog publik", "Produk & kategori", "Panel admin", "Pengaturan & legalitas", "Cetak PDF", "Teknis", "Langkah berikutnya"][i])}</text></svg>`;
  composites.push({ input: Buffer.from(label), left: x + 18, top: y + thumbH + 10 });
}
await sharp({ create: { width: sheetW, height: sheetH, channels: 4, background: "#F7F2EF" } }).composite(composites).png().toFile(path.join(outputDir, "10-kolase-ringkasan.png"));

// PDF uses large, plain-language pages; each screenshot is embedded once as a valid JPEG image.
const PAGE_W = 1600;
const PAGE_H = 1131;
const pdfFont = "Arial, 'Segoe UI', sans-serif";
function wrapLines(value, max = 85) {
  const words = value.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if (line && `${line} ${word}`.length > max) { lines.push(line); line = word; }
    else line += `${line ? " " : ""}${word}`;
  }
  if (line) lines.push(line);
  return lines;
}
async function pdfSvg(title, kicker, paragraphs = [], imageBuffers = []) {
  let body = `<rect width="1600" height="1131" fill="#FFFCFA"/><circle cx="1530" cy="40" r="250" fill="#FFF1F7"/><text x="100" y="100" font-family="${pdfFont}" font-size="22" font-weight="700" letter-spacing="3" fill="#E81783">${esc(kicker.toUpperCase())}</text><text x="100" y="175" font-family="${pdfFont}" font-size="48" font-weight="700" fill="#27151F">${esc(title)}</text>`;
  let y = 245;
  for (const paragraph of paragraphs) {
    const lines = wrapLines(paragraph, 70);
    body += `<text x="105" y="${y}" font-family="${pdfFont}" font-size="25" fill="#433640">${lines.map((line, j) => `<tspan x="105" dy="${j ? 34 : 0}">${esc(line)}</tspan>`).join("")}</text>`;
    y += lines.length * 34 + 15;
  }
  const imageTop = Math.min(Math.max(y + 22, 275), 585);
  const imageHeight = Math.max(220, 1040 - imageTop);
  if (imageBuffers.length === 1) {
    const imageMeta = await sharp(imageBuffers[0]).metadata();
    const width = Math.min(1390, imageHeight * imageMeta.width / imageMeta.height);
    const x = (PAGE_W - width) / 2;
    body += `<rect x="${x - 12}" y="${imageTop - 12}" width="${width + 24}" height="${imageHeight + 24}" rx="18" fill="#FFFFFF" stroke="#E9E1E5"/><image href="${rgba(imageBuffers[0])}" x="${x}" y="${imageTop}" width="${width}" height="${imageHeight}" preserveAspectRatio="xMidYMid meet"/>`;
  } else if (imageBuffers.length > 1) {
    const width = (1390 - (imageBuffers.length - 1) * 36) / imageBuffers.length;
    for (let index = 0; index < imageBuffers.length; index++) {
      const imageMeta = await sharp(imageBuffers[index]).metadata();
      const x = 105 + index * (width + 36);
      const imageScale = Math.min((width - 28) / imageMeta.width, (imageHeight - 28) / imageMeta.height);
      const imageWidth = imageMeta.width * imageScale;
      const actualHeight = imageMeta.height * imageScale;
      const imageX = x + (width - imageWidth) / 2;
      const imageY = imageTop + (imageHeight - actualHeight) / 2;
      body += `<rect x="${x}" y="${imageTop}" width="${width}" height="${imageHeight}" rx="18" fill="#FFFFFF" stroke="#E9E1E5"/><image href="${rgba(imageBuffers[index])}" x="${imageX}" y="${imageY}" width="${imageWidth}" height="${actualHeight}"/>`;
    }
  }
  body += `<line x1="100" y1="1070" x2="1500" y2="1070" stroke="#E9E1E5"/><text x="100" y="1105" font-family="${pdfFont}" font-size="17" font-weight="700" letter-spacing="1.2" fill="#927F89">DAPUR 25 SUPPLIER · RINGKASAN PERKEMBANGAN</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${PAGE_W}" height="${PAGE_H}">${body}</svg>`;
}
const pdfPages = await Promise.all([
  pdfSvg("Katalog Dapur 25 Supplier", "Ringkasan untuk ditinjau", ["Katalog online membantu pembeli melihat produk dan memudahkan pengelola memperbarui informasi.", "Halaman ini menampilkan tampilan katalog melalui komputer."], [desktop]),
  pdfSvg("Tampilan katalog di telepon", "Halaman untuk pembeli", ["Susunan halaman menyesuaikan layar telepon genggam.", "Pembeli dapat melihat informasi utama dan membuka daftar produk."], [mobile]),
  pdfSvg("Isi katalog saat ini", "Ringkasan produk", ["57 produk awal sudah dimasukkan.", "Produk disusun dalam 9 kelompok agar mudah dicari.", "Harga dapat diperiksa dan dilengkapi sebelum katalog dibagikan."], [desktop]),
  pdfSvg("Daftar produk", "Halaman admin", ["Admin adalah halaman khusus untuk pengelola.", "Di sini pengelola mencari produk, memeriksa harga, dan memperbarui keterangan."], [products]),
  pdfSvg("Kelompok produk", "Halaman admin", ["Produk dikelompokkan agar pembeli lebih mudah menemukan barang yang dicari.", "Pengelola dapat menambah atau memperbarui nama kelompok."], [categories]),
  pdfSvg("Ringkasan pengelola", "Halaman admin", ["Dashboard adalah halaman ringkasan.", "Pengelola dapat melihat jumlah produk, kelompok, dan informasi yang masih perlu dilengkapi."], [dashboard]),
  pdfSvg("Informasi perusahaan", "Halaman admin", ["Halaman pengaturan menyimpan nama usaha, alamat, nomor kontak, dan syarat kerja sama.", "Informasi ini dapat dilengkapi oleh pemilik usaha."], [settings]),
  pdfSvg("Dokumen usaha", "Halaman admin", ["Tempat untuk menambahkan dokumen usaha sudah tersedia.", "Dokumen asli, seperti izin usaha, perlu disiapkan oleh pemilik sebelum ditampilkan."], [legal]),
  pdfSvg("Katalog siap dicetak", "Cetak atau simpan PDF", ["Tampilan khusus sudah tersedia untuk mencetak katalog pada kertas A4 atau menyimpannya sebagai PDF.", "Periksa harga dan keterangan produk sebelum katalog dibagikan."], [print]),
  pdfSvg("Akses admin", "Halaman masuk pengelola", ["Halaman masuk melindungi bagian pengelolaan katalog.", "Nama pengguna dan kata sandi hanya digunakan oleh pengelola yang berwenang."], [login]),
  pdfSvg("Penyimpanan dan pemeriksaan", "Kesiapan aplikasi", ["Data katalog disimpan secara online.", "Pemeriksaan teknis aplikasi telah lulus.", "Harga final, foto, logo, alamat, nomor kontak, dan dokumen asli tetap perlu diperiksa bersama."], [dashboard]),
  pdfSvg("Langkah berikutnya", "Persiapan bersama", ["Periksa nama, foto, dan harga setiap produk.", "Lengkapi logo, alamat, nomor telepon, dan nomor WhatsApp.", "Siapkan dokumen usaha yang akan ditampilkan.", "Setelah semua informasi disetujui, aplikasi siap disiapkan untuk digunakan secara online."], [dashboard]),
]);
const pageImages = await Promise.all(pdfPages.map((svg, index) => sharp(Buffer.from(svg)).flatten({ background: "#FFFCFA" }).jpeg({ quality: 92, chromaSubsampling: "4:4:4" }).toBuffer()));
const proofTiles = [];
for (let index = 0; index < pageImages.length; index++) {
  const preview = await sharp(pageImages[index]).png().toBuffer();
  const name = `pdf-preview-${String(index + 1).padStart(2, "0")}.png`;
  writeFileSync(path.join(outputDir, name), preview);
  const tile = await sharp(preview).resize(640, 453, { fit: "inside" }).png().toBuffer();
  const x = 24 + (index % 2) * 664;
  const y = 24 + Math.floor(index / 2) * 490;
  proofTiles.push({ input: { create: { width: 640, height: 453, channels: 4, background: "#FFFFFF" } }, left: x, top: y });
  proofTiles.push({ input: tile, left: x, top: y });
}
await sharp({ create: { width: 1328, height: 24 + Math.ceil(pageImages.length / 2) * 490, channels: 4, background: "#F1EAE7" } }).composite(proofTiles).png().toFile(path.join(outputDir, "pdf-proof-contact-sheet.png"));
const objects = [Buffer.from("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n")];
const offsets = [0];
let position = objects[0].length;
function addObject(content) {
  offsets.push(position);
  const object = Buffer.concat([Buffer.from(`${offsets.length - 1} 0 obj\n`), content, Buffer.from("\nendobj\n")]);
  objects.push(object);
  position += object.length;
}
const pageIds = pageImages.map((_, i) => 4 + i * 3);
addObject(Buffer.from("<< /Type /Catalog /Pages 2 0 R >>"));
addObject(Buffer.from(`<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`));
for (let i = 0; i < pageImages.length; i++) {
  const pageId = pageIds[i];
  const imageId = pageId + 1;
  const contentId = pageId + 2;
  const meta = await sharp(pageImages[i]).metadata();
  addObject(Buffer.from(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 842 595] /Resources << /XObject << /Im${i + 1} ${imageId} 0 R >> >> /Contents ${contentId} 0 R >>`));
  addObject(Buffer.concat([
    Buffer.from(`<< /Type /XObject /Subtype /Image /Width ${meta.width} /Height ${meta.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pageImages[i].length} >>\nstream\n`),
    pageImages[i], Buffer.from("\nendstream"),
  ]));
  const stream = Buffer.from(`q\n842 0 0 595 0 0 cm\n/Im${i + 1} Do\nQ\n`);
  addObject(Buffer.concat([Buffer.from(`<< /Length ${stream.length} >>\nstream\n`), stream, Buffer.from("endstream")]));
}
const xrefOffset = position;
const xref = [Buffer.from(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`)];
for (const offset of offsets.slice(1)) xref.push(Buffer.from(`${String(offset).padStart(10, "0")} 00000 n \n`));
const trailer = Buffer.from(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);
const pdf = Buffer.concat([...objects, ...xref, trailer]);
writeFileSync(path.join(outputDir, "Dapur-25-Ringkasan-Progres.pdf"), pdf);
const verify = pdf.toString("latin1");
const xrefPosition = Number(verify.match(/startxref\n(\d+)/)?.[1]);
if (!verify.startsWith("%PDF-1.4") || (verify.match(/\/Type \/Page\b/g) ?? []).length !== pdfPages.length || verify.slice(xrefPosition, xrefPosition + 4) !== "xref") {
  throw new Error("Generated PDF validation failed");
}
console.log(`Created and validated ${pdfPages.length}-page plain-language PDF in ${outputDir}`);
