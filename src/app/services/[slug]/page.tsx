import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Code2,
  MessageCircle,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import {
  nicheServicesData,
  getNicheServiceBySlug,
} from "@/data/nicheServicesData";
import { buildWhatsAppUrl } from "@/data/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { MotionFadeIn } from "@/components/motion/MotionFadeIn";
import { TrackedWhatsAppLink } from "@/components/analytics/TrackedWhatsAppLink";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export function generateStaticParams() {
  return nicheServicesData.map((niche) => ({
    slug: niche.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const niche = getNicheServiceBySlug(slug);

  if (!niche) {
    return {
      title: "Layanan Tidak Ditemukan",
    };
  }

  const canonicalUrl = `https://julhan.my.id/services/${niche.slug}`;

  return {
    title: niche.seoTitle,
    description: niche.seoDescription,
    keywords: niche.keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      locale: "id_ID",
      url: canonicalUrl,
      title: `${niche.seoTitle} | Julhan A Malik`,
      description: niche.seoDescription,
      siteName: "Julhan A Malik - Web & Mobile App Developer",
    },
    twitter: {
      card: "summary_large_image",
      title: `${niche.seoTitle} | Julhan A Malik`,
      description: niche.seoDescription,
    },
  };
}

export default async function NicheServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const niche = getNicheServiceBySlug(slug);

  if (!niche) {
    notFound();
  }

  const isEmerald = niche.accentTheme === "emerald";
  const pageUrl = `https://julhan.my.id/services/${niche.slug}`;
  const waHref = buildWhatsAppUrl(niche.waMessage);

  const nicheJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Beranda",
            item: "https://julhan.my.id",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Layanan",
            item: "https://julhan.my.id/services",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: niche.navLabel,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "Service",
        name: niche.seoTitle,
        serviceType: niche.navLabel,
        description: niche.seoDescription,
        url: pageUrl,
        provider: {
          "@type": "ProfessionalService",
          "@id": "https://julhan.my.id/#business",
          name: "Julhan A Malik",
          url: "https://julhan.my.id",
        },
        areaServed: {
          "@type": "Country",
          name: "Indonesia",
        },
        audience: {
          "@type": "Audience",
          audienceType: niche.targetAudience,
        },
        offers: {
          "@type": "Offer",
          priceCurrency: "IDR",
          description: `${niche.priceLabel} - ${niche.priceSubtext}`,
          url: pageUrl,
        },
      },
    ],
  };

  return (
    <main className="w-full min-h-screen bg-[#000519]">
      <JsonLd data={nicheJsonLd} />

      {/* ════════════════════════════════════════════════════════════════
          SECTION 1: DARK BLUEPRINT HERO (GOLDEN MASTER STANDARD)
      ════════════════════════════════════════════════════════════════ */}
      <section
        id="hero"
        className="pt-24 sm:pt-28 pb-0 px-6 sm:px-10 lg:px-16 xl:px-24 bg-[#000519] text-white relative overflow-hidden border-b border-dashed border-white/15"
      >
        <div
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[300px] rounded-full blur-[130px] opacity-25 -z-0"
          style={{
            background: isEmerald
              ? "radial-gradient(ellipse at center, #10b981 0%, transparent 70%)"
              : "radial-gradient(ellipse at center, #007FA1 0%, transparent 70%)",
          }}
        />

        <div className="max-w-[84rem] mx-auto w-full border-x border-t border-dashed border-white/15 relative z-10 bg-[#000519]/90">
          {/* Tier 1 - Bar Navigasi & Breadcrumb (Tinggi disamakan persis dengan kotak spacer: 48px mobile / 64px desktop) */}
          <MotionFadeIn
            direction="up"
            delay={0.05}
            className="px-6 sm:px-8 lg:px-12 py-2.5 min-h-[48px] lg:min-h-[64px] border-b border-dashed border-white/15 flex flex-wrap items-center justify-between gap-3"
          >
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#a1a1aa] hover:text-[#07DFFF] transition-colors group"
            >
              <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
              <span>Semua Layanan</span>
            </Link>

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs text-[#a1a1aa]"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Beranda
              </Link>
              <span className="text-white/30">/</span>
              <Link href="/services" className="hover:text-white transition-colors">
                Layanan
              </Link>
              <span className="text-white/30">/</span>
              <span className="text-white font-medium">{niche.navLabel}</span>
            </nav>
          </MotionFadeIn>

          {/* Tier 3 - Main Hero Editorial Block (Judul, Deskripsi Lebar Penuh, & 3 Info Terpadu) */}
          <MotionFadeIn
            direction="up"
            delay={0.1}
            className="p-8 sm:p-10 lg:p-12 xl:p-14 border-b border-dashed border-white/15 space-y-6"
          >
            <div className="space-y-4 w-full">
              <div
                className={`inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[11px] leading-none font-semibold w-fit border ${
                  isEmerald
                    ? "bg-emerald-500/15 text-emerald-300 border-emerald-500/35"
                    : "bg-[#007FA1]/20 text-[#07DFFF] border-[#007FA1]/40"
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>{niche.badge}</span>
              </div>

              <h1 className="text-[1.6rem] sm:text-[2.1rem] lg:text-[2.5rem] xl:text-[2.75rem] font-semibold text-white leading-[1.18] tracking-[-0.025em] w-full max-w-none">
                <span className="block">{niche.h1Main}</span>
                <span className={`block ${isEmerald ? "text-emerald-400" : "text-[#07DFFF]"}`}>
                  {niche.h1Highlight}
                </span>
              </h1>

              <p className="text-sm sm:text-[15px] text-[#a1a1aa] leading-relaxed font-normal w-full max-w-none">
                {niche.heroSubtitle}
              </p>
            </div>

            {/* 3-Column Trust Metadata Strip (Menyatu di kotak Hero, dipisahkan garis putus-putus) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6 border-t border-dashed border-white/15">
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-[#007FA1]/15 border border-[#007FA1]/35 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#07DFFF]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#71717a] block font-semibold">
                    Estimasi Pengerjaan
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {niche.timeline}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#71717a] block font-semibold">
                    Perlindungan Sistem
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {niche.warranty}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/15 flex items-center justify-center shrink-0">
                  <Code2 className="w-4 h-4 text-[#07DFFF]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#71717a] block font-semibold">
                    Kepemilikan Penuh
                  </span>
                  <span className="text-sm font-semibold text-white">
                    100% Hak Milik Source Code
                  </span>
                </div>
              </div>
            </div>
          </MotionFadeIn>

          {/* Standard Bottom Spacer Row (48px mobile / 64px desktop) */}
          <div className="w-full h-[48px] lg:h-[64px]" aria-hidden="true" />
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════════
          SECTION 2: WHITE GRID - TANTANGAN VS SOLUSI & SPESIFIKASI
      ════════════════════════════════════════════════════════════════ */}
      <section className="pt-0 pb-0 px-6 sm:px-10 lg:px-16 xl:px-24 bg-white text-[#000519] border-b border-dashed border-neutral-300">
        <div className="max-w-[84rem] mx-auto w-full border-x border-dashed border-neutral-300 bg-white">
          {/* Standard Top Spacer Row */}
          <div
            className="w-full border-b border-dashed border-neutral-300 h-[48px] lg:h-[64px]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-dashed border-b border-dashed border-neutral-300 divide-neutral-300">
            {/* Left: Pain Points */}
            <MotionFadeIn delay={0.06} className="p-8 sm:p-10 lg:p-12 space-y-5 bg-[#fafafa]/60">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-rose-600 block">
                  MASALAH YANG SERING TERJADI
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[#000519] leading-[1.2] tracking-[-0.025em]">
                  Kendala Sebelum Punya Sistem yang Tepat
                </h2>
              </div>

              <ul className="space-y-3.5 pt-1">
                {niche.painPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#52525b] leading-relaxed">
                    <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </MotionFadeIn>

            {/* Right: Solutions */}
            <MotionFadeIn delay={0.12} className="p-8 sm:p-10 lg:p-12 space-y-5 bg-white">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#007FA1] block">
                  SOLUSI YANG KAMI BANGUN
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[#000519] leading-[1.2] tracking-[-0.025em]">
                  Bagaimana Sistem Ini Membantu Bisnis Anda
                </h2>
              </div>

              <ul className="space-y-3.5 pt-1">
                {niche.solutions.map((solution, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm text-[#334155] leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{solution}</span>
                  </li>
                ))}
              </ul>
            </MotionFadeIn>
          </div>

          {/* SECTION 3: SPESIFIKASI FITUR & ESTIMASI INVESTASI */}
          <div
            id="spesifikasi"
            className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-dashed border-b border-dashed border-neutral-300 divide-neutral-300"
          >
            {/* Left 8 cols: Full Deliverables */}
            <MotionFadeIn delay={0.08} className="lg:col-span-8 p-8 sm:p-10 lg:p-12 space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#007FA1] block">
                  CAKUPAN DELIVERABLES LENGKAP
                </span>
                <h2 className="text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-[#000519] leading-[1.2] tracking-[-0.025em]">
                  Apa Saja yang Anda Dapatkan?
                </h2>
                <p className="text-sm text-[#52525b] leading-relaxed">
                  Ideal untuk: <strong className="text-[#000519] font-semibold">{niche.targetAudience}</strong>.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                {niche.deliverables.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-[#fafafa] border border-black/[0.06] flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span className="text-xs sm:text-sm text-[#18181b] leading-relaxed font-normal">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </MotionFadeIn>

            {/* Right 4 cols: Investment & Stack Card */}
            <MotionFadeIn
              delay={0.14}
              className="lg:col-span-4 p-8 sm:p-10 lg:p-12 bg-[#fafafa]/60 flex flex-col justify-between gap-8"
            >
              <div className="space-y-6">
                <div className="space-y-2 pb-6 border-b border-dashed border-neutral-300">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717a] block">
                    ESTIMASI INVESTASI
                  </span>
                  {niche.originalPrice && (
                    <span className="text-xs text-rose-500 line-through font-medium block">
                      {niche.originalPrice}
                    </span>
                  )}
                  <div
                    className={`text-2xl sm:text-[1.75rem] font-semibold tracking-tight ${
                      isEmerald ? "text-emerald-700" : "text-[#000519]"
                    }`}
                  >
                    {niche.priceLabel}
                  </div>
                  <p className="text-xs text-[#52525b] leading-relaxed pt-1">
                    {niche.priceSubtext}
                  </p>
                </div>

                <div className="space-y-3">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#71717a] block">
                    TEKNOLOGI YANG DIGUNAKAN
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {niche.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-white border border-black/[0.08] text-xs font-medium text-[#18181b]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-5 border-t border-dashed border-neutral-300">
                <Link
                  href="/services#maintenance"
                  className="inline-flex items-center justify-center gap-1.5 w-full h-9 px-3.5 sm:px-4 rounded-lg bg-transparent hover:bg-[#000519]/[0.05] border border-dashed border-[#000519]/35 hover:border-[#000519] text-[#000519] text-xs font-semibold transition-all duration-200 group"
                >
                  <span>Lihat Paket Maintenance Bulanan</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#000519] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </Link>
                <TrackedWhatsAppLink
                  href={waHref}
                  trackingLocation="niche_pricing"
                  trackingLabel={niche.slug}
                  className={`inline-flex items-center justify-center gap-1.5 w-full h-9 px-3.5 sm:px-4 rounded-lg text-white text-xs font-semibold transition-all duration-200 shadow-xs group ${
                    isEmerald
                      ? "bg-emerald-700 hover:bg-emerald-800"
                      : "bg-[#007FA1] hover:bg-[#006b88]"
                  }`}
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Minta Penawaran Gratis</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
                </TrackedWhatsAppLink>
              </div>
            </MotionFadeIn>
          </div>

          {/* Tier 2 - Final Action / CTA Strip Bar (Rapi & Proporsional) */}
          <MotionFadeIn
            delay={0.1}
            className="px-6 sm:px-8 lg:px-12 py-7 sm:py-8 border-b border-dashed border-neutral-300 flex flex-col md:flex-row md:items-center justify-between gap-5 bg-white"
          >
            <div className="space-y-1 max-w-2xl">
              <h3 className="text-base sm:text-lg font-semibold text-[#000519] tracking-tight">
                Siap Memulai Proyek {niche.navLabel} Anda?
              </h3>
              <p className="text-xs sm:text-sm text-[#52525b] leading-relaxed">
                Konsultasikan kebutuhan fitur dan alur bisnis Anda secara 100% gratis tanpa komitmen. Dapatkan saran arsitektur teknis serta estimasi biaya transparan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-lg bg-transparent hover:bg-[#000519]/[0.05] border border-dashed border-[#000519]/35 hover:border-[#000519] text-[#000519] text-xs font-semibold transition-all duration-200 group"
              >
                <span>Katalog Lengkap</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#000519] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
              <TrackedWhatsAppLink
                href={waHref}
                trackingLocation="niche_final_cta"
                trackingLabel={niche.slug}
                className={`inline-flex items-center justify-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-lg text-white text-xs font-semibold transition-all duration-200 shadow-xs group ${
                  isEmerald
                    ? "bg-emerald-700 hover:bg-emerald-800"
                    : "bg-[#007FA1] hover:bg-[#006b88]"
                }`}
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Konsultasi via WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </TrackedWhatsAppLink>
            </div>
          </MotionFadeIn>

          {/* Standard Bottom Spacer Row */}
          <div className="w-full h-[48px] lg:h-[64px]" aria-hidden="true" />
        </div>
      </section>
    </main>
  );
}
