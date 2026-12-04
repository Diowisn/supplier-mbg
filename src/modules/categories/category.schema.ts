import { z } from "zod";

export const categoryFormSchema = z.object({
  id: z.string().uuid().optional(),
  code: z
    .string()
    .trim()
    .min(1, "Kode kategori wajib diisi.")
    .max(8, "Kode maksimal 8 karakter.")
    .transform((value) => value.toUpperCase()),
  name: z
    .string()
    .trim()
    .min(2, "Nama kategori minimal 2 karakter.")
    .max(140, "Nama kategori terlalu panjang."),
  description: z
    .string()
    .trim()
    .max(1000, "Deskripsi maksimal 1000 karakter."),
  imageUrl: z.string().trim().max(1000),
  sortOrder: z.coerce.number().int().min(0).max(999),
  isActive: z.boolean(),
});

export type CategoryFormValues = z.infer<typeof categoryFormSchema>;
