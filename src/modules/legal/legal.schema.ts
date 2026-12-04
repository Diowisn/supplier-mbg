import { z } from "zod";

export const legalDocumentSchema = z.object({
  id: z.string().uuid().optional(),
  name: z
    .string()
    .trim()
    .min(2, "Nama dokumen minimal 2 karakter.")
    .max(140, "Nama dokumen terlalu panjang."),
  fileUrl: z.string().trim().max(1000),
  sortOrder: z.coerce.number().int().min(0).max(999),
  isActive: z.boolean(),
});

export type LegalDocumentValues = z.infer<typeof legalDocumentSchema>;
