# Dapur 25 Supplier — Katalog Bahan Baku MBG

Aplikasi katalog dan panel admin untuk supplier bahan baku dapur SPPG/MBG.
Dibangun dengan Next.js 16, TypeScript, Tailwind CSS, Drizzle ORM, dan Neon
Postgres. Tersedia katalog publik, CRUD produk/kategori/legalitas, pengaturan
perusahaan, serta halaman cetak A4 yang bisa disimpan sebagai PDF.

## Fitur

- Katalog publik responsif: hero, statistik, navigasi kategori, daftar harga,
  keunggulan, syarat kerja sama, dan kontak.
- Panel admin dengan autentikasi cookie terenkripsi.
- CRUD kategori, produk, legalitas, dan pengaturan katalog.
- Upload foto produk/kategori/logo/dokumen (disimpan di tabel `media` Neon).
- Urutan tampil, status aktif/nonaktif, penanda produk unggulan.
- Harga opsional: produk tanpa harga tampil sebagai “Tanya harga”.
- Halaman cetak A4: cover, daftar harga, syarat, dan halaman legalitas.
- Seed 9 kategori dan 57 produk awal.
- Database lokal PGlite otomatis saat `DATABASE_URL` kosong, sehingga aplikasi
  bisa langsung dijalankan tanpa kredensial Neon.

## Menjalankan secara lokal

```bash
npm install
copy .env.example .env.local   # Windows
# cp .env.example .env.local    # macOS / Linux
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Login admin: [http://localhost:3000/admin/login](http://localhost:3000/admin/login)

Salin `.env.example` menjadi `.env.local`, lalu sesuaikan nilainya. Untuk lokal,
minimal isi:

```env
ADMIN_USERNAME=admin
ADMIN_PASSWORD=ganti-password-aman-minimal-8-karakter
AUTH_SECRET=ganti-dengan-secret-acak-minimal-32-karakter
```

> Ganti password dan `AUTH_SECRET` sebelum aplikasi dipublikasikan.

Tanpa `DATABASE_URL`, aplikasi memakai PGlite di `.data/pglite` dan otomatis
menjalankan migrasi serta seed. Data lokal tidak dipakai di Vercel.

## Menghubungkan Neon

1. Buat project di [Neon](https://neon.tech) dan salin connection string
   (`postgresql://...?sslmode=require`).
2. Salin `.env.example` menjadi `.env.local`, lalu isi:

```env
DATABASE_URL=postgresql://user:password@ep-xxx.neon.tech/neondb?sslmode=require
ADMIN_USERNAME=admin
ADMIN_PASSWORD=password-kuat-anda
AUTH_SECRET=secret-acak-minimal-32-karakter
NEXT_PUBLIC_SITE_URL=https://domain-anda.com
```

3. Jalankan migrasi dan seed:

```bash
npm run db:migrate
npm run db:seed
```

4. Jalankan aplikasi:

```bash
npm run dev
```

Perintah database lain:

```bash
npm run db:generate   # generate migrasi baru setelah mengubah schema
npm run db:push       # sinkronkan schema langsung ke Neon (alternatif migrate)
npm run db:studio     # buka Drizzle Studio
```

## Deploy ke Vercel

1. Import repository ini ke Vercel.
2. Tambahkan environment variable: `DATABASE_URL`, `ADMIN_USERNAME`,
   `ADMIN_PASSWORD`, `AUTH_SECRET`, dan `NEXT_PUBLIC_SITE_URL`.
3. Jalankan `npm run db:migrate` dan `npm run db:seed` dari mesin lokal yang
   terhubung ke Neon sebelum atau saat pertama kali deploy.
4. Deploy.

Catatan:

- `@electric-sql/pglite` hanya fallback pengembangan. Di produksi wajib ada
  `DATABASE_URL`.
- File upload disimpan sebagai base64 di tabel `media` (maksimal 6 MB per file).
  Untuk volume besar, ganti modul media ke Vercel Blob/S3 tanpa mengubah modul
  produk.
- Autentikasi saat ini menggunakan satu akun admin dari environment variable.
  Jika nanti butuh banyak pengguna/role, tambahkan tabel `users` dan ganti
  `auth.service.ts`.

## Struktur modul

```
src/
  app/
    page.tsx                    # katalog publik
    cetak/page.tsx              # halaman cetak / simpan PDF
    admin/
      (auth)/login              # login admin
      (dashboard)/              # dashboard, kategori, produk, legalitas, pengaturan
    api/
      admin/media               # upload media (dilindungi sesi)
      media/[id]                # serve media
  db/
    schema.ts                   # tabel Drizzle
    index.ts                    # koneksi Neon / fallback PGlite
    seed.ts                     # CLI seed
    seed-database.ts            # logika seed
    seed-data.ts                # data awal katalog
  modules/
    auth/                       # sesi, login, logout
    catalog/                    # service + komponen katalog publik & cetak
    categories/                 # schema, repository, actions, form
    products/                   # schema, repository, actions, form
    settings/                   # pengaturan katalog
    legal/                      # dokumen legalitas
    media/                      # penyimpanan media
    dashboard/                  # agregasi data dashboard
  components/
    admin/                      # navigasi & header admin
    ui/                         # tombol, upload, banner, print
  lib/                          # util format, slug, action state
drizzle/                        # migrasi SQL
```

Setiap modul memisahkan schema validasi, repository database, server action,
dan komponen UI. Halaman hanya mengorkestrasi service/repository, sehingga
perubahan aturan bisnis cukup dilakukan di modul terkait.

## Data awal

Kategori awal: olahan ayam fresh, aneka ikan fresh, ayam fresh, daging sapi,
telur, aneka roti, aneka sayuran, aneka buah, dan minyak goreng.

Harga yang tidak dicantumkan dalam brief tidak dikarang. Produk seperti beef
slice, roti, janten, dan minyak 800 ml ditampilkan sebagai “Tanya harga” sampai
Anda mengisinya di panel admin.

Kontak, rekening, dan dokumen legalitas sengaja dikosongkan agar Anda mengisi
data resmi perusahaan melalui menu **Pengaturan** dan **Legalitas**.

## Cetak PDF

Buka `/cetak`, lalu klik **Cetak / Simpan PDF**. Pada dialog browser pilih
“Save as PDF”, ukuran A4, dan aktifkan opsi background graphics agar warna
katalog tercetak.
