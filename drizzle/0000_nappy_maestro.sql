CREATE TABLE "categories" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" varchar(8) NOT NULL,
	"name" varchar(140) NOT NULL,
	"slug" varchar(180) NOT NULL,
	"description" text,
	"image_url" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "legal_documents" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" varchar(140) NOT NULL,
	"file_url" text,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "media" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"filename" varchar(240) NOT NULL,
	"mime_type" varchar(100) NOT NULL,
	"size" integer NOT NULL,
	"data" text NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "products" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"category_id" uuid NOT NULL,
	"name" varchar(180) NOT NULL,
	"specification" text,
	"price" integer,
	"price_unit" varchar(32),
	"image_url" text,
	"is_featured" boolean DEFAULT false NOT NULL,
	"is_active" boolean DEFAULT true NOT NULL,
	"sort_order" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "settings" (
	"id" integer PRIMARY KEY DEFAULT 1 NOT NULL,
	"catalog_title" varchar(180) DEFAULT 'Katalog Produk' NOT NULL,
	"catalog_subtitle" varchar(240) DEFAULT 'Bahan Baku Berkualitas untuk Kebutuhan MBG' NOT NULL,
	"company_name" varchar(140) DEFAULT 'Dapur 25 Supplier' NOT NULL,
	"tagline" varchar(180) DEFAULT 'Mitra Pengadaan Bahan Baku MBG' NOT NULL,
	"description" text DEFAULT 'Solusi terbaik untuk pemenuhan gizi Anak Bangsa.' NOT NULL,
	"logo_url" text DEFAULT '/logo.svg' NOT NULL,
	"city" varchar(120) DEFAULT 'Sragen, Jawa Tengah' NOT NULL,
	"address" text DEFAULT '' NOT NULL,
	"phone" varchar(40) DEFAULT '' NOT NULL,
	"whatsapp" varchar(40) DEFAULT '' NOT NULL,
	"email" varchar(140) DEFAULT '' NOT NULL,
	"instagram" varchar(140) DEFAULT '' NOT NULL,
	"valid_until" varchar(80) DEFAULT '31 Desember 2026' NOT NULL,
	"po_cutoff" varchar(120) DEFAULT 'H-1 pukul 15.00 WIB' NOT NULL,
	"delivery_window" varchar(180) DEFAULT 'Setiap hari, 18.00 WIB - selesai' NOT NULL,
	"payment_terms" varchar(240) DEFAULT 'Tempo 7 hari setelah tukar faktur dan dokumen lengkap diterima' NOT NULL,
	"return_policy" text DEFAULT 'Barang tidak sesuai spesifikasi dapat ditukar saat serah terima barang.' NOT NULL,
	"price_validity" text DEFAULT 'Harga dapat berubah sewaktu-waktu mengikuti fluktuasi harga pasar komoditas pangan dengan pemberitahuan terlebih dahulu.' NOT NULL,
	"bank_name" varchar(100) DEFAULT '' NOT NULL,
	"bank_account_number" varchar(60) DEFAULT '' NOT NULL,
	"bank_account_name" varchar(140) DEFAULT '' NOT NULL,
	"show_prices" boolean DEFAULT true NOT NULL,
	"terms" jsonb DEFAULT '[]'::jsonb NOT NULL,
	"legal_note" text DEFAULT 'Dokumen legalitas perusahaan tersedia untuk diverifikasi oleh tim pengadaan SPPG.' NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "products" ADD CONSTRAINT "products_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");