import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jasa Pembuatan Website Premium, Coffee Shop, Sekolah & Aplikasi Mobile",
  description:
    "Katalog lengkap jasa pembuatan website Next.js berkecepatan tinggi, website coffee shop (QR Menu & QRIS), web sistem sekolah Rp 0 pembuatan awal, toko online, dan aplikasi mobile Android/iOS Flutter.",
  keywords: [
    "Jasa Website Premium",
    "Jasa Pembuatan Website",
    "Jasa Pembuatan Aplikasi",
    "Jasa Aplikasi Mobile",
    "Jasa Website Coffee Shop",
    "Jasa Web Sekolah",
    "Jasa Toko Online QRIS",
    "Web Developer Sukabumi",
    "Next.js Developer Indonesia",
  ],
  alternates: {
    canonical: "https://julhan.my.id/services",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://julhan.my.id/services",
    title: "Jasa Pembuatan Website Premium & Aplikasi Mobile | Julhan A Malik",
    description:
      "Layanan pembuatan website bisnis, website coffee shop & QR menu, web sekolah, toko online QRIS, dashboard operasional, hingga aplikasi mobile Flutter.",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

