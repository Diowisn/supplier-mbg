import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const display = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  title: {
    default: "Dapur 25 Supplier | Katalog Bahan Baku MBG",
    template: "%s | Dapur 25 Supplier",
  },
  description:
    "Katalog bahan baku makanan bergizi untuk kebutuhan MBG: olahan ayam, ikan, daging sapi, telur, roti, sayuran, buah, dan minyak goreng.",
  keywords: [
    "Dapur 25 Supplier",
    "supplier MBG",
    "bahan baku MBG",
    "katalog bahan makanan",
    "SPPG",
  ],
  openGraph: {
    title: "Dapur 25 Supplier | Katalog Bahan Baku MBG",
    description:
      "Mitra pengadaan bahan baku MBG. Produk segar, harga kompetitif, pengiriman terjadwal.",
    type: "website",
    locale: "id_ID",
    images: ["/images/categories/olahan-ayam.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#E11D84",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${sans.variable} ${display.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col">
        <Script id="theme-init" strategy="beforeInteractive">
          {`try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`}
        </Script>
        {children}
      </body>
    </html>
  );
}
