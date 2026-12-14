import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";

const plusJakartaSans = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: "300 800",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://julhan.my.id"),
  title: {
    default: "Jasa Website Premium & Aplikasi Mobile | Julhan A Malik",
    template: "%s | Julhan A Malik",
  },
  description:
    "Jasa pembuatan website premium, website coffee shop (QR Menu & QRIS), sistem informasi sekolah, toko online, dan aplikasi mobile Android/iOS Flutter berstandar industri oleh Julhan Abdul Malik.",
  keywords: [
    "Jasa Website Premium",
    "Jasa Pembuatan Website",
    "Jasa Pembuatan Aplikasi",
    "Jasa Aplikasi Mobile",
    "Jasa Website Coffee Shop",
    "Jasa Web Sekolah",
    "Jasa Toko Online QRIS",
    "Web Developer Sukabumi",
    "Mobile Developer Flutter Indonesia",
    "Next.js Developer Indonesia",
    "Julhan Abdul Malik",
  ],
  authors: [{ name: "Julhan Abdul Malik", url: "https://julhan.my.id" }],
  creator: "Julhan Abdul Malik",
  publisher: "Julhan Abdul Malik",
  alternates: {
    canonical: "https://julhan.my.id",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://julhan.my.id",
    title: "Jasa Website Premium & Aplikasi Mobile | Julhan A Malik",
    description:
      "Jasa pembuatan website bisnis, website coffee shop, web sekolah, toko online QRIS, dan aplikasi mobile Flutter siap scale-up.",
    siteName: "Julhan A Malik - Web & Mobile App Developer",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jasa Website Premium & Aplikasi Mobile | Julhan A Malik",
    description:
      "Jasa pembuatan website bisnis, coffee shop, web sekolah, toko online QRIS, dan aplikasi mobile Flutter berstandar industri.",
    creator: "@julhan_a_malik",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${plusJakartaSans.variable} font-sans antialiased min-h-screen flex flex-col`}
        style={{ backgroundColor: "#000519", color: "#ffffff" }}
      >
        <MotionProvider>
          <GoogleAnalytics />
          <SmoothScrollProvider>
            <Navbar />
            <div className="flex-1">{children}</div>
            <Footer />
            <BackToTop />
          </SmoothScrollProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
