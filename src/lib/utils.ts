import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatRupiah(value: number | null | undefined) {
  if (value === null || value === undefined) {
    return "Tanya harga";
  }

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDate(value: Date | string | null | undefined) {
  if (!value) return "-";

  return new Intl.DateTimeFormat("id-ID", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export function priceUnitLabel(unit: string | null | undefined) {
  if (!unit) return "";

  const normalized = unit.trim().toLowerCase();
  if (normalized === "pcs") return "/pcs";
  if (normalized === "pack") return "/pack";
  if (normalized === "pouch") return "/pouch";
  if (normalized === "karton") return "/karton";
  if (normalized === "krat") return "/krat";
  if (normalized === "kg") return "/kg";
  return `/${normalized}`;
}

export function whatsappHref(number: string, message?: string) {
  const cleaned = number.replace(/[^\d]/g, "").replace(/^0/, "62");
  if (!cleaned) return null;

  const params = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${cleaned}${params}`;
}
