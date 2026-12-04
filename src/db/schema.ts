import {
  boolean,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export type Term = {
  title: string;
  body: string;
};

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    code: varchar("code", { length: 8 }).notNull(),
    name: varchar("name", { length: 140 }).notNull(),
    slug: varchar("slug", { length: 180 }).notNull(),
    description: text("description"),
    imageUrl: text("image_url"),
    sortOrder: integer("sort_order").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [uniqueIndex("categories_slug_idx").on(table.slug)],
);

export const products = pgTable("products", {
  id: uuid("id").defaultRandom().primaryKey(),
  categoryId: uuid("category_id")
    .notNull()
    .references(() => categories.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 180 }).notNull(),
  specification: text("specification"),
  price: integer("price"),
  priceUnit: varchar("price_unit", { length: 32 }),
  imageUrl: text("image_url"),
  isFeatured: boolean("is_featured").notNull().default(false),
  isActive: boolean("is_active").notNull().default(true),
  sortOrder: integer("sort_order").notNull().default(0),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const settings = pgTable("settings", {
  id: integer("id").primaryKey().default(1),
  catalogTitle: varchar("catalog_title", { length: 180 })
    .notNull()
    .default("Katalog Produk"),
  catalogSubtitle: varchar("catalog_subtitle", { length: 240 })
    .notNull()
    .default("Bahan Baku Berkualitas untuk Kebutuhan MBG"),
  companyName: varchar("company_name", { length: 140 })
    .notNull()
    .default("Dapur 25 Supplier"),
  tagline: varchar("tagline", { length: 180 })
    .notNull()
    .default("Mitra Pengadaan Bahan Baku MBG"),
  description: text("description")
    .notNull()
    .default("Solusi terbaik untuk pemenuhan gizi Anak Bangsa."),
  logoUrl: text("logo_url").notNull().default("/logo.svg"),
  city: varchar("city", { length: 120 }).notNull().default("Sragen, Jawa Tengah"),
  address: text("address").notNull().default(""),
  phone: varchar("phone", { length: 40 }).notNull().default(""),
  whatsapp: varchar("whatsapp", { length: 40 }).notNull().default(""),
  email: varchar("email", { length: 140 }).notNull().default(""),
  instagram: varchar("instagram", { length: 140 }).notNull().default(""),
  validUntil: varchar("valid_until", { length: 80 })
    .notNull()
    .default("31 Desember 2026"),
  poCutoff: varchar("po_cutoff", { length: 120 })
    .notNull()
    .default("H-1 pukul 15.00 WIB"),
  deliveryWindow: varchar("delivery_window", { length: 180 })
    .notNull()
    .default("Setiap hari, 18.00 WIB - selesai"),
  paymentTerms: varchar("payment_terms", { length: 240 })
    .notNull()
    .default("Tempo 7 hari setelah tukar faktur dan dokumen lengkap diterima"),
  returnPolicy: text("return_policy")
    .notNull()
    .default(
      "Barang tidak sesuai spesifikasi dapat ditukar saat serah terima barang.",
    ),
  priceValidity: text("price_validity")
    .notNull()
    .default(
      "Harga dapat berubah sewaktu-waktu mengikuti fluktuasi harga pasar komoditas pangan dengan pemberitahuan terlebih dahulu.",
    ),
  bankName: varchar("bank_name", { length: 100 }).notNull().default(""),
  bankAccountNumber: varchar("bank_account_number", { length: 60 })
    .notNull()
    .default(""),
  bankAccountName: varchar("bank_account_name", { length: 140 })
    .notNull()
    .default(""),
  showPrices: boolean("show_prices").notNull().default(true),
  terms: jsonb("terms").$type<Term[]>().notNull().default([]),
  legalNote: text("legal_note")
    .notNull()
    .default(
      "Dokumen legalitas perusahaan tersedia untuk diverifikasi oleh tim pengadaan SPPG.",
    ),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const legalDocuments = pgTable("legal_documents", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 140 }).notNull(),
  fileUrl: text("file_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const media = pgTable("media", {
  id: uuid("id").defaultRandom().primaryKey(),
  filename: varchar("filename", { length: 240 }).notNull(),
  mimeType: varchar("mime_type", { length: 100 }).notNull(),
  size: integer("size").notNull(),
  data: text("data").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export type Category = typeof categories.$inferSelect;
export type NewCategory = typeof categories.$inferInsert;
export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
export type Settings = typeof settings.$inferSelect;
export type LegalDocument = typeof legalDocuments.$inferSelect;
export type Media = typeof media.$inferSelect;
