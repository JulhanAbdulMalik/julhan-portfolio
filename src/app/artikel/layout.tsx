import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Artikel Rekayasa Web, Tech Stack & Digitalisasi Bisnis",
  description:
    "Panduan praktis memilih tech stack website bisnis, arsitektur Next.js & Flutter, estimasi biaya pembuatan website, dan tips clean code dari pengalaman review 258+ proyek.",
  keywords: [
    "Artikel Programming Indonesia",
    "Panduan Website Bisnis",
    "Tips Clean Code React",
    "Panduan Next.js App Router",
    "Reviewer Dicoding Indonesia",
    "Arsitektur Web Modern",
  ],
  alternates: {
    canonical: "https://julhan.my.id/artikel",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://julhan.my.id/artikel",
    title: "Artikel Rekayasa Web & Digitalisasi Bisnis | Julhan A Malik",
    description:
      "Panduan arsitektur web modern, pemilihan tech stack bisnis & UMKM, hingga strategi digitalisasi sistem.",
  },
};

export default function ArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

