"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon, InstagramIcon, CredlyIcon } from "@/components/ui/Icons";
import { socialLinks } from "@/data/navigation";
import { servicesList } from "@/data/servicesData";
import { nicheServicesData } from "@/data/nicheServicesData";
import { MotionFadeIn } from "@/components/motion/MotionFadeIn";
import { trackWhatsAppClick } from "@/lib/analytics";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="pt-0 pb-0 px-6 sm:px-10 lg:px-16 xl:px-24 bg-[#000519] text-white relative">
      {/* ── Main Unified Architectural Grid Table (Kotak Siku 90° + Garis Strip Putus-Putus Dark Blueprint) ── */}
      <div className="max-w-[84rem] mx-auto w-full border-x border-dashed border-white/15 bg-[#000519] rounded-none shadow-none">
        
        {/* ════════════════════════════════════════════════════════════════
            ROW 0: Top Spacer Row (Golden Master: 48px mobile / 64px desktop)
        ════════════════════════════════════════════════════════════════ */}
        <div
          className="w-full border-b border-dashed border-white/15 h-[48px] lg:h-[64px]"
          aria-hidden="true"
        />

        {/* ════════════════════════════════════════════════════════════════
            ROW 1: Main Footer Content Columns
            Dipisahkan rapi dengan garis vertikal strip putus-putus
        ════════════════════════════════════════════════════════════════ */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 divide-y md:divide-y-0 lg:divide-x divide-dashed divide-white/15 border-b border-dashed border-white/15">

          {/* Col 1 — Brand & Contact Primary (6 columns on lg) */}
          <MotionFadeIn
            direction="up"
            delay={0.08}
            className="md:col-span-2 lg:col-span-6 p-8 sm:p-10 lg:p-12 space-y-6 flex flex-col justify-between border-b md:border-b lg:border-b-0 border-dashed border-white/15"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[11px] leading-none font-semibold bg-[#007FA1]/20 text-[#07DFFF] border border-[#007FA1]/40 w-fit">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>Available for New Projects</span>
              </div>

              <p className="text-lg sm:text-xl font-semibold leading-snug tracking-tight max-w-none">
                <span className="block text-white">Membangun website &amp; aplikasi mobile</span>
                <span className="block text-[#07DFFF]">yang benar-benar bekerja untuk bisnis nyata.</span>
              </p>
            </div>

            {/* Big Email & WhatsApp Fast Track */}
            <div className="space-y-2 pt-2">
              <span className="text-[10px] uppercase tracking-wider text-[#71717a] block font-semibold">
                SALURAN KOMUNIKASI RESMI
              </span>
              <Link
                href="mailto:julhanabdulmalik@gmail.com"
                className="text-xl sm:text-2xl lg:text-[1.75rem] font-semibold text-white hover:text-[#07DFFF] transition-colors tracking-tight leading-none block break-all sm:break-normal"
              >
                julhanabdulmalik<span className="text-[#07DFFF]">@gmail.com</span>
              </Link>
              <Link
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm text-[#a1a1aa] hover:text-white transition-colors block pt-1"
              >
                +62 831-1103-0309
              </Link>
            </div>

            {/* Social Icons (Standar Golden Master: tinggi h-9 & border dashed seragam dengan button) */}
            <div className="flex items-center gap-2 pt-2">
              <Link
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Julhan Abdul Malik"
                className="w-9 h-9 rounded-lg bg-transparent hover:bg-white/10 border border-dashed border-white/35 hover:border-white text-[#a1a1aa] hover:text-white inline-flex items-center justify-center transition-all duration-200"
              >
                <GithubIcon className="w-4 h-4" />
              </Link>
              <Link
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Julhan Abdul Malik"
                className="w-9 h-9 rounded-lg bg-transparent hover:bg-white/10 border border-dashed border-white/35 hover:border-white text-[#a1a1aa] hover:text-[#07DFFF] inline-flex items-center justify-center transition-all duration-200"
              >
                <LinkedinIcon className="w-4 h-4" />
              </Link>
              <Link
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Julhan Abdul Malik"
                className="w-9 h-9 rounded-lg bg-transparent hover:bg-white/10 border border-dashed border-white/35 hover:border-white text-[#a1a1aa] hover:text-[#E1306C] inline-flex items-center justify-center transition-all duration-200"
              >
                <InstagramIcon className="w-4 h-4" />
              </Link>
              <Link
                href={socialLinks.credly}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Credly Julhan Abdul Malik"
                title="Credly Verified Credentials & Badges"
                className="w-9 h-9 rounded-lg bg-transparent hover:bg-white/10 border border-dashed border-white/35 hover:border-white text-[#a1a1aa] hover:text-[#FF6B00] inline-flex items-center justify-center transition-all duration-200"
              >
                <CredlyIcon className="w-4 h-4" />
              </Link>
            </div>
          </MotionFadeIn>

          {/* Col 2 — Main Navigation Menu (3 columns on lg, sejajar presisi dengan Col 1 & Col 3) */}
          <MotionFadeIn
            direction="up"
            delay={0.16}
            className="md:col-span-1 lg:col-span-3 p-8 sm:p-10 lg:py-12 lg:px-8 xl:px-10 space-y-8 flex flex-col justify-between border-b md:border-b-0 border-dashed border-white/15 md:border-r lg:border-r-0"
          >
            {/* Primary Navigation */}
            <div className="space-y-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#71717a] block">
                NAVIGATION
              </span>
              <nav className="flex flex-col space-y-2">
                {[
                  { name: "Beranda", href: "/" },
                  { name: "Portfolio", href: "/#portfolio" },
                  { name: "Layanan", href: "/services" },
                  { name: "Artikel", href: "/artikel" },
                ].map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="flex items-center justify-between w-full text-lg sm:text-xl font-semibold tracking-tight text-[#8a8a93] hover:text-white transition-all duration-200 group/nav py-0.5"
                  >
                    <span className="transition-colors duration-200 group-hover/nav:text-white">
                      {item.name}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-white opacity-0 -translate-x-1.5 translate-y-1.5 group-hover/nav:opacity-100 group-hover/nav:translate-x-0 group-hover/nav:translate-y-0 transition-all duration-200 shrink-0" />
                  </Link>
                ))}
              </nav>
            </div>

            {/* Support / Legalitas */}
            <div className="space-y-3 pt-6 border-t border-dashed border-white/15">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#71717a] block">
                SUPPORT
              </span>
              <div className="flex flex-col space-y-1.5">
                <Link
                  href="/privacy"
                  className="flex items-center justify-between w-full text-xs sm:text-sm text-[#8a8a93] hover:text-white transition-all duration-200 group/sup py-0.5"
                >
                  <span className="transition-colors duration-200 group-hover/sup:text-white">
                    Terms of Service
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white opacity-0 -translate-x-1.5 translate-y-1.5 group-hover/sup:opacity-100 group-hover/sup:translate-x-0 group-hover/sup:translate-y-0 transition-all duration-200 shrink-0" />
                </Link>
                <Link
                  href="/privacy"
                  className="flex items-center justify-between w-full text-xs sm:text-sm text-[#8a8a93] hover:text-white transition-all duration-200 group/sup py-0.5"
                >
                  <span className="transition-colors duration-200 group-hover/sup:text-white">
                    Privacy Policy
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-white opacity-0 -translate-x-1.5 translate-y-1.5 group-hover/sup:opacity-100 group-hover/sup:translate-x-0 group-hover/sup:translate-y-0 transition-all duration-200 shrink-0" />
                </Link>
              </div>
            </div>
          </MotionFadeIn>

          {/* Col 3 — Layanan Saya (3 columns on lg, sejajar presisi dengan Col 1 & Col 2) */}
          <MotionFadeIn
            direction="up"
            delay={0.24}
            className="md:col-span-1 lg:col-span-3 p-8 sm:p-10 lg:py-12 lg:px-8 xl:px-10 space-y-6 flex flex-col justify-between"
          >
            {/* Our Services */}
            <div className="space-y-3">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-[#71717a] block">
                OUR SERVICES
              </span>
              <nav className="flex flex-col space-y-1.5">
                {nicheServicesData.slice(0, 6).map((niche) => (
                  <Link
                    key={niche.slug}
                    href={`/services/${niche.slug}`}
                    className="flex items-center justify-between w-full text-xs sm:text-sm text-[#8a8a93] hover:text-white transition-all duration-200 group/srv py-1"
                  >
                    <span className="transition-colors duration-200 group-hover/srv:text-white pr-2 leading-snug">
                      {niche.navLabel}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-white opacity-0 -translate-x-1.5 translate-y-1.5 group-hover/srv:opacity-100 group-hover/srv:translate-x-0 group-hover/srv:translate-y-0 transition-all duration-200 shrink-0" />
                  </Link>
                ))}
              </nav>
            </div>

            {/* Tombol Lihat Seluruh Layanan (Standar Golden Master) */}
            <div className="pt-4 border-t border-dashed border-white/15">
              <Link
                href="/services"
                className="w-full h-9 px-3.5 rounded-lg bg-transparent hover:bg-white/10 border border-dashed border-white/40 hover:border-white text-xs font-semibold text-white inline-flex items-center justify-center gap-1.5 transition-all duration-200 group/more"
              >
                <span>Semua Layanan ({servicesList.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover/more:translate-x-0.5 group-hover/more:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </div>
          </MotionFadeIn>

        </div>

        {/* ════════════════════════════════════════════════════════════════
            ROW 2: Divider + Bottom Copyright Bar
            Menampilkan hak cipta & tombol CTA konsisten
        ════════════════════════════════════════════════════════════════ */}
        <MotionFadeIn
          direction="up"
          delay={0.1}
          className="px-6 sm:px-8 lg:px-12 py-7 sm:py-8 border-b border-dashed border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left bg-[#020c24]/30"
        >
          <p className="text-xs text-[#71717a]">
            © {year} Julhan Abdul Malik. Semua hak dilindungi.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-2.5 shrink-0">
            <Link
              href="/privacy"
              className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-lg bg-transparent hover:bg-white/10 border border-dashed border-white/40 hover:border-white text-xs font-semibold text-white transition-all duration-200 group shrink-0"
            >
              <span>Kebijakan Privasi</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
            <Link
              href={socialLinks.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick("footer_cta", "mulai_proyek")}
              className="inline-flex items-center justify-center gap-1.5 h-9 px-3.5 sm:px-4 rounded-lg bg-[#007FA1] hover:bg-[#006b88] text-xs font-semibold text-white transition-all duration-200 shadow-xs group shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Mulai Proyek</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
            </Link>
          </div>
        </MotionFadeIn>

        {/* ════════════════════════════════════════════════════════════════
            ROW 3: Signature Watermark
            Watermark tipografi arsitektur besar
        ════════════════════════════════════════════════════════════════ */}
        <MotionFadeIn
          direction="up"
          delay={0.15}
          className="overflow-hidden py-4 sm:py-6 text-center select-none bg-[#000519]"
        >
          <p className="footer-watermark text-[3rem] sm:text-[5rem] lg:text-[7rem] leading-none text-center tracking-[0.05em] text-white/10">
            JULHAN A MALIK
          </p>
        </MotionFadeIn>

      </div>
    </footer>
  );
}
