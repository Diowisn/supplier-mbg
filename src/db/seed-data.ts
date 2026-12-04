import type { Term } from "./schema";

export type SeedProduct = {
  name: string;
  specification: string;
  price: number | null;
  priceUnit: string;
  isFeatured?: boolean;
};

export type SeedCategory = {
  code: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  products: SeedProduct[];
};

const terms: Term[] = [
  {
    title: "Sistem Pemesanan (PO)",
    body: "Pemesanan dilakukan maksimal H-1 pukul 15.00 WIB sebelum jadwal pengiriman ke dapur SPPG.",
  },
  {
    title: "Jadwal Pengiriman",
    body: "Pengiriman dilakukan setiap hari mulai pukul 18.00 WIB sampai selesai atau sesuai kesepakatan jadwal operasional dapur.",
  },
  {
    title: "Garansi Retur",
    body: "Barang yang tidak sesuai spesifikasi (rusak, busuk, atau timbangan kurang) dapat langsung ditukar pada saat serah terima barang (Berita Acara Serah Terima).",
  },
  {
    title: "Sistem Pembayaran",
    body: "Tempo 7 hari setelah tukar faktur dan dokumen lengkap diterima, melalui transfer bank ke rekening perusahaan.",
  },
  {
    title: "Validitas Harga",
    body: "Harga dapat berubah sewaktu-waktu mengikuti fluktuasi harga pasar komoditas pangan dengan pemberitahuan terlebih dahulu.",
  },
];

export const seedCategories: SeedCategory[] = [
  {
    code: "A",
    name: "Olahan Ayam Fresh",
    slug: "olahan-ayam-fresh",
    description:
      "Olahan ayam siap masak dari bahan fillet pilihan, praktis untuk menu MBG.",
    imageUrl: "/images/categories/olahan-ayam.jpg",
    products: [
      {
        name: "Bakso Ayam",
        specification:
          "Full daging ayam, size standar MBG, isi 50 butir per pack",
        price: 26000,
        priceUnit: "pack",
        isFeatured: true,
      },
      {
        name: "Galantin Ayam",
        specification: "Full fillet daging ayam 200 gr, jadi 8 potong",
        price: 17000,
        priceUnit: "pack",
      },
      {
        name: "Dimsum Ayam",
        specification: "Gramasi 20 gr",
        price: 1700,
        priceUnit: "pcs",
      },
      {
        name: "Bestik Ayam",
        specification: "Full daging ayam, berat 30 gr",
        price: 2800,
        priceUnit: "pcs",
      },
      {
        name: "Patty Ayam",
        specification:
          "Full daging ayam, marinasi, balut tepung panir halus 40 gr",
        price: 2800,
        priceUnit: "pcs",
      },
      {
        name: "Kaki Naga",
        specification: "Gramasi 50 gr",
        price: 2800,
        priceUnit: "pcs",
      },
      {
        name: "Katsu Ayam",
        specification:
          "Full daging ayam, marinasi, balut tepung panir halus 40 gr up",
        price: 3200,
        priceUnit: "pcs",
      },
      {
        name: "Rolade Ayam",
        specification: "Full fillet daging ayam dibalut telur 200 gr",
        price: 18000,
        priceUnit: "pack",
      },
      {
        name: "Tahu Bakso Ayam",
        specification: "Tahu bakso isi daging ayam",
        price: 1500,
        priceUnit: "pcs",
      },
      {
        name: "Tahu Bakso Sapi",
        specification: "Tahu bakso isi daging sapi",
        price: 1900,
        priceUnit: "pcs",
      },
      {
        name: "Ekado",
        specification: "Olahan ayam dengan kulit tahu, siap goreng",
        price: 3200,
        priceUnit: "pcs",
      },
      {
        name: "Gohyong",
        specification: "Olahan ayam gulung, siap goreng",
        price: 3200,
        priceUnit: "pcs",
      },
      {
        name: "Chicken Ball",
        specification: "Bola ayam, siap goreng",
        price: 3200,
        priceUnit: "pcs",
      },
    ],
  },
  {
    code: "B",
    name: "Aneka Ikan Fresh",
    slug: "aneka-ikan-fresh",
    description:
      "Ikan segar dan fillet beku, bersih, higienis, dan siap diolah dapur SPPG.",
    imageUrl: "/images/categories/ikan.jpg",
    products: [
      {
        name: "Ikan Nila Utuh",
        specification: "Segar, utuh, tanpa tulang",
        price: 38000,
        priceUnit: "kg",
        isFeatured: true,
      },
      {
        name: "Ikan Nila Filet",
        specification: "Segar, tanpa tulang",
        price: 75000,
        priceUnit: "kg",
      },
      {
        name: "Dori Filet",
        specification: "Frozen, tanpa tulang",
        price: 58000,
        priceUnit: "kg",
      },
      {
        name: "Patin",
        specification: "Segar, siap olah",
        price: 30000,
        priceUnit: "kg",
      },
      {
        name: "Lele",
        specification: "Segar, siap olah",
        price: 25000,
        priceUnit: "kg",
      },
      {
        name: "Bandeng Presto",
        specification: "Siap olah, tanpa duri",
        price: 35000,
        priceUnit: "kg",
      },
    ],
  },
  {
    code: "C",
    name: "Ayam Fresh",
    slug: "ayam-fresh",
    description:
      "Ayam broiler fresh dengan pilihan utuh, potong 10, dan fillet tanpa tulang.",
    imageUrl: "/images/categories/ayam-fresh.jpg",
    products: [
      {
        name: "Ayam Utuh Fresh",
        specification: "Broiler, fresh, bersih siap masak",
        price: 40000,
        priceUnit: "kg",
        isFeatured: true,
      },
      {
        name: "Ayam Dipotong 10",
        specification: "Fresh, potongan standar dapur MBG",
        price: 43000,
        priceUnit: "kg",
      },
      {
        name: "Ayam Filet",
        specification: "Boneless, tanpa tulang",
        price: 62000,
        priceUnit: "kg",
      },
    ],
  },
  {
    code: "D",
    name: "Daging Sapi",
    slug: "daging-sapi",
    description:
      "Beef slice rendah lemak untuk menu sehat bergizi. Harga mengikuti ketersediaan pasar.",
    imageUrl: "/images/categories/daging-sapi.jpg",
    products: [
      {
        name: "Beef Slice Lowfat A",
        specification: "Potongan slice tipis, rendah lemak, frozen",
        price: null,
        priceUnit: "kg",
        isFeatured: true,
      },
      {
        name: "Beef Slice Lowfat B",
        specification: "Potongan slice tipis, rendah lemak, frozen",
        price: null,
        priceUnit: "kg",
      },
    ],
  },
  {
    code: "E",
    name: "Telur",
    slug: "telur",
    description:
      "Telur ayam dan telur puyuh segar, tersedia utuh maupun kupas siap olah.",
    imageUrl: "/images/categories/telur.jpg",
    products: [
      {
        name: "Telur Ayam",
        specification: "Grade konsumsi, segar",
        price: 27000,
        priceUnit: "kg",
        isFeatured: true,
      },
      {
        name: "Telur Ayam 1 Krat",
        specification: "1 krat ±15 kg",
        price: 405000,
        priceUnit: "krat",
      },
      {
        name: "Telur Puyuh Utuh",
        specification: "Mentah, utuh",
        price: 450,
        priceUnit: "pcs",
      },
      {
        name: "Telur Puyuh Matang",
        specification: "Matang, siap saji",
        price: 550,
        priceUnit: "pcs",
      },
      {
        name: "Telur Puyuh Kupas",
        specification: "Sudah dikupas, siap olah",
        price: 600,
        priceUnit: "pcs",
      },
    ],
  },
  {
    code: "F",
    name: "Aneka Roti",
    slug: "aneka-roti",
    description:
      "Roti burger dan roti tawar untuk menu sarapan bergizi. Harga menyesuaikan volume pesanan.",
    imageUrl: "/images/categories/roti.jpg",
    products: [
      {
        name: "Roti Burger",
        specification: "Lembut, ukuran standar burger",
        price: null,
        priceUnit: "pack",
      },
      {
        name: "Roti Tawar dengan Kulit",
        specification: "Roti tawar lembut dengan kulit",
        price: null,
        priceUnit: "pack",
      },
      {
        name: "Roti Tawar tanpa Kulit",
        specification: "Roti tawar lembut tanpa kulit",
        price: null,
        priceUnit: "pack",
      },
    ],
  },
  {
    code: "G",
    name: "Aneka Sayuran",
    slug: "aneka-sayuran",
    description:
      "Sayuran segar dan frozen, praktis, higienis, serta tahan lama untuk stok dapur.",
    imageUrl: "/images/categories/sayuran.jpg",
    products: [
      {
        name: "Edamame Fresh",
        specification: "Polong segar",
        price: 25000,
        priceUnit: "kg",
        isFeatured: true,
      },
      {
        name: "Edamame Frozen",
        specification: "Frozen, siap olah",
        price: 48000,
        priceUnit: "kg",
      },
      {
        name: "Potato Wedges",
        specification: "Frozen, 1 kg",
        price: 38000,
        priceUnit: "pack",
      },
      {
        name: "Mix Vegetable 4-Way",
        specification: "Wortel, jagung, polong, buncis",
        price: 35000,
        priceUnit: "pack",
      },
      {
        name: "Mix Vegetable 3-Way",
        specification: "Wortel, jagung, kacang polong",
        price: 33000,
        priceUnit: "pack",
      },
      {
        name: "Mix Vegetable 2-Way",
        specification: "Wortel dan jagung",
        price: 30000,
        priceUnit: "pack",
      },
      {
        name: "Jagung Manis Pipil",
        specification: "Frozen",
        price: 25000,
        priceUnit: "kg",
      },
      {
        name: "Kacang Polong",
        specification: "Frozen",
        price: 25000,
        priceUnit: "kg",
      },
      {
        name: "French Fries",
        specification: "Frozen, 1 kg",
        price: 32000,
        priceUnit: "pack",
      },
      {
        name: "Janten",
        specification: "Segar, siap olah",
        price: null,
        priceUnit: "kg",
      },
    ],
  },
  {
    code: "H",
    name: "Aneka Buah",
    slug: "aneka-buah",
    description:
      "Buah segar pilihan dengan harga per kg, pcs, dan karton untuk kebutuhan harian.",
    imageUrl: "/images/categories/buah.jpg",
    products: [
      {
        name: "Semangka Red TB",
        specification: "Manis, segar",
        price: 9000,
        priceUnit: "kg",
        isFeatured: true,
      },
      {
        name: "Melon Pertiwi",
        specification: "Manis, segar",
        price: 10000,
        priceUnit: "kg",
      },
      {
        name: "Apel Fuji",
        specification: "Segar, ukuran sedang",
        price: 3300,
        priceUnit: "pcs",
      },
      {
        name: "Pir Yalie",
        specification: "Segar, ukuran sedang",
        price: 3400,
        priceUnit: "pcs",
      },
      {
        name: "Pisang Ambon",
        specification: "Manis, segar",
        price: 1300,
        priceUnit: "pcs",
      },
      {
        name: "Anggur Merah RRC",
        specification: "Segar, per karton",
        price: 260000,
        priceUnit: "karton",
      },
      {
        name: "Anggur Muscat",
        specification: "Segar, per karton",
        price: 250000,
        priceUnit: "karton",
      },
      {
        name: "Klengkeng Hijau Best",
        specification: "Segar, per karton",
        price: 415000,
        priceUnit: "karton",
      },
      {
        name: "Klengkeng Biru SH",
        specification: "Segar, per karton",
        price: 440000,
        priceUnit: "karton",
      },
      {
        name: "Klengkeng Emas Best",
        specification: "Segar, per karton",
        price: 450000,
        priceUnit: "karton",
      },
      {
        name: "Jeruk Jember Manis",
        specification: "Manis, isi ±10 buah per kg",
        price: 16000,
        priceUnit: "kg",
      },
      {
        name: "Buah Naga A",
        specification: "Segar, manis",
        price: 13000,
        priceUnit: "kg",
      },
    ],
  },
  {
    code: "I",
    name: "Minyak Goreng",
    slug: "minyak-goreng",
    description:
      "Minyak goreng kemasan untuk kebutuhan harian dapur SPPG.",
    imageUrl: "/images/categories/minyak.jpg",
    products: [
      {
        name: "Minyak Goreng 800 ml",
        specification: "Kemasan pouch 800 ml",
        price: null,
        priceUnit: "pouch",
      },
      {
        name: "Minyak Goreng 1 L",
        specification: "Kemasan botol/pouch 1 liter",
        price: 22000,
        priceUnit: "pcs",
        isFeatured: true,
      },
      {
        name: "Minyak Goreng 2 L",
        specification: "Kemasan botol/pouch 2 liter",
        price: 43000,
        priceUnit: "pcs",
      },
    ],
  },
];

export const seedSettings = {
  id: 1,
  catalogTitle: "Katalog Produk",
  catalogSubtitle: "Bahan Baku Berkualitas untuk Kebutuhan MBG",
  companyName: "Dapur 25 Supplier",
  tagline: "Mitra Pengadaan Bahan Baku MBG",
  description: "Solusi terbaik untuk pemenuhan gizi Anak Bangsa.",
  logoUrl: "/logo.svg",
  city: "Sragen, Jawa Tengah",
  address: "",
  phone: "",
  whatsapp: "",
  email: "",
  instagram: "",
  validUntil: "31 Desember 2026",
  poCutoff: "H-1 pukul 15.00 WIB",
  deliveryWindow: "Setiap hari, 18.00 WIB - selesai",
  paymentTerms:
    "Tempo 7 hari setelah tukar faktur dan dokumen lengkap diterima",
  returnPolicy:
    "Barang yang tidak sesuai spesifikasi dapat ditukar saat serah terima barang.",
  priceValidity:
    "Harga dapat berubah sewaktu-waktu mengikuti fluktuasi harga pasar komoditas pangan dengan pemberitahuan terlebih dahulu.",
  bankName: "",
  bankAccountNumber: "",
  bankAccountName: "",
  showPrices: true,
  terms,
  legalNote:
    "Dokumen legalitas perusahaan tersedia untuk diverifikasi oleh tim pengadaan SPPG.",
};
