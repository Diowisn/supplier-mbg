import { listCategoriesWithCounts } from "@/modules/categories/category.repository";
import { listLegalDocuments } from "@/modules/legal/legal.repository";
import {
  getProductStats,
  listRecentProducts,
} from "@/modules/products/product.repository";
import { getSettings } from "@/modules/settings/settings.repository";

export async function getDashboardData() {
  const [categories, productStats, recentProducts, legalDocuments, settings] =
    await Promise.all([
      listCategoriesWithCounts(),
      getProductStats(),
      listRecentProducts(6),
      listLegalDocuments(),
      getSettings(),
    ]);

  const completeness = [
    {
      label: "Nomor WhatsApp aktif",
      done: Boolean(settings?.whatsapp),
      href: "/admin/pengaturan#kontak",
    },
    {
      label: "Alamat / wilayah layanan",
      done: Boolean(settings?.address || settings?.city),
      href: "/admin/pengaturan#kontak",
    },
    {
      label: "Rekening pembayaran",
      done: Boolean(
        settings?.bankName &&
          settings?.bankAccountNumber &&
          settings?.bankAccountName,
      ),
      href: "/admin/pengaturan#pembayaran",
    },
    {
      label: "Dokumen legalitas",
      done: legalDocuments.length > 0,
      href: "/admin/legalitas",
    },
    {
      label: "Syarat & ketentuan",
      done: Boolean(settings?.terms.length),
      href: "/admin/pengaturan#syarat",
    },
    {
      label: "Kategori & produk aktif",
      done: productStats.active > 0,
      href: "/admin/produk",
    },
  ];

  return {
    categories,
    productStats,
    recentProducts,
    legalDocuments,
    settings,
    completeness,
    completedChecks: completeness.filter((item) => item.done).length,
  };
}
