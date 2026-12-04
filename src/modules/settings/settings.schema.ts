import { z } from "zod";

export const settingsFormSchema = z.object({
  catalogTitle: z.string().trim().min(2).max(180),
  catalogSubtitle: z.string().trim().min(2).max(240),
  companyName: z.string().trim().min(2).max(140),
  tagline: z.string().trim().min(2).max(180),
  description: z.string().trim().max(1000),
  logoUrl: z.string().trim().max(1000),
  city: z.string().trim().max(120),
  address: z.string().trim().max(1000),
  phone: z.string().trim().max(40),
  whatsapp: z.string().trim().max(40),
  email: z.string().trim().max(140),
  instagram: z.string().trim().max(140),
  validUntil: z.string().trim().max(80),
  poCutoff: z.string().trim().max(120),
  deliveryWindow: z.string().trim().max(180),
  paymentTerms: z.string().trim().max(240),
  returnPolicy: z.string().trim().max(1000),
  priceValidity: z.string().trim().max(1000),
  bankName: z.string().trim().max(100),
  bankAccountNumber: z.string().trim().max(60),
  bankAccountName: z.string().trim().max(140),
  showPrices: z.boolean(),
  legalNote: z.string().trim().max(1000),
  termsText: z.string().max(5000),
});

export type SettingsFormValues = z.infer<typeof settingsFormSchema>;

export function parseTermsText(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [title, ...rest] = line.split("|");
      return {
        title: title.trim(),
        body: rest.join("|").trim(),
      };
    })
    .filter((term) => term.title.length > 0 && term.body.length > 0);
}

export function termsToText(terms: { title: string; body: string }[]) {
  return terms.map((term) => `${term.title} | ${term.body}`).join("\n");
}
