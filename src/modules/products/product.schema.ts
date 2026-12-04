import { z } from "zod";

const priceSchema = z.preprocess(
  (value) => {
    if (value === null || value === undefined || value === "") return null;
    if (typeof value === "number") return value;
    const digits = String(value).replace(/[^\d]/g, "");
    return digits ? Number(digits) : null;
  },
  z
    .number()
    .int("Harga harus berupa angka bulat.")
    .min(0, "Harga tidak boleh negatif.")
    .max(1_000_000_000, "Harga terlalu besar.")
    .nullable(),
);

export const productFormSchema = z.object({
  id: z.string().uuid().optional(),
  categoryId: z.string().uuid("Pilih kategori yang valid."),
  name: z
    .string()
    .trim()
    .min(2, "Nama produk minimal 2 karakter.")
    .max(180, "Nama produk terlalu panjang."),
  specification: z
    .string()
    .trim()
    .max(1000, "Spesifikasi maksimal 1000 karakter."),
  price: priceSchema,
  priceUnit: z
    .string()
    .trim()
    .max(32, "Satuan maksimal 32 karakter."),
  imageUrl: z.string().trim().max(1000),
  isFeatured: z.boolean(),
  isActive: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(9999),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
