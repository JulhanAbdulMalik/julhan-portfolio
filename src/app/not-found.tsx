"use client";

import React from "react";
import Link from "next/link";
import { Terminal, Home, Briefcase, Layers, ArrowRight, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/navigation";

export default function NotFoundPage() {
  return (
    <div
      id="hero"
      data-full-dark="true"
      className="min-h-screen bg-[#000519] text-white pt-32 pb-20 px-6 sm:px-10 lg:px-16 xl:px-24 relative overflow-hidden flex items-center justify-center"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-rose-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-2/3 right-1/4 w-[400px] h-[400px] bg-[#007FA1]/50 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 relative z-10 space-y-8 text-center">
        {/* Terminal Window Box */}
        <div className="rounded-3xl bg-[#020c24] border border-white/[0.08] shadow-2xl overflow-hidden text-left">
          {/* Terminal Title Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#020c24] border-b border-white/[0.08] select-none">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-xs text-[#71717a] ml-2 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#07DFFF]" />
                <span>bash - 404 Route Not Found - 80x24</span>
              </span>
            </div>
            <span className="text-[10px] text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20">
              STATUS: 404
            </span>
          </div>

          {/* Terminal Body */}
          <div className="p-5 sm:p-7 text-xs sm:text-[13px] leading-relaxed space-y-3 select-text">
            <div className="text-[#71717a]">
              <span className="text-emerald-400">julhan@production-server</span>
              :<span className="text-[#07DFFF]">~</span>$ curl -i
              https://julhan.my.id/requested-url
            </div>

            <div className="text-rose-400">
              HTTP/2 404 Not Found
              <br />
              content-type: text/plain; charset=utf-8
              <br />
              x-error-code: ROUTE_NOT_FOUND_IN_MANIFEST
            </div>

            <div className="text-[#a1a1aa] pt-1">
              [Info]: Halaman yang Anda tuju tidak ditemukan atau URL mungkin salah ketik.
            </div>

            <div className="text-[#71717a] pt-2">
              <span className="text-emerald-400">julhan@production-server</span>
              :<span className="text-[#07DFFF]">~</span>$ git checkout main
            </div>

            <div className="text-cyan-300">
              Switched to branch &apos;main&apos;. Gunakan salah satu navigasi aman berikut untuk melanjutkan:
            </div>
          </div>
        </div>

        {/* Big 404 Heading & Subtitle */}
        <div className="space-y-3">
          <h1 className="text-6xl sm:text-7xl font-semibold tracking-tight text-white">
            4<span className="text-[#07DFFF]">0</span>4
          </h1>
          <h2 className="text-xl sm:text-2xl font-semibold text-white">
            Jalur URL Tersesat di Luar Manifest
          </h2>
          <p className="text-[#a1a1aa] text-xs sm:text-sm max-w-lg mx-auto">
            Jangan khawatir, kode kami tidak rusak. Anda bisa kembali ke Beranda atau menjelajahi karya dan solusi yang tersedia.
          </p>
        </div>

        {/* Quick Navigation Action Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 max-w-2xl mx-auto">
          <Link
            href="/"
            className="h-9 px-3.5 rounded-lg bg-transparent hover:bg-white/10 border border-dashed border-white/40 hover:border-white text-white text-xs font-semibold transition-all duration-200 inline-flex items-center justify-center gap-1.5 group"
          >
            <Home className="w-3.5 h-3.5 text-[#07DFFF]" />
            <span>Ke Beranda</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>

          <Link
            href="/#portfolio"
            className="h-9 px-3.5 rounded-lg bg-transparent hover:bg-white/10 border border-dashed border-white/40 hover:border-white text-white text-xs font-semibold transition-all duration-200 inline-flex items-center justify-center gap-1.5 group"
          >
            <Briefcase className="w-3.5 h-3.5 text-[#07DFFF]" />
            <span>Lihat Portfolio</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>

          <Link
            href="/services"
            className="h-9 px-3.5 rounded-lg bg-transparent hover:bg-white/10 border border-dashed border-white/40 hover:border-white text-white text-xs font-semibold transition-all duration-200 inline-flex items-center justify-center gap-1.5 group"
          >
            <Layers className="w-3.5 h-3.5 text-[#07DFFF]" />
            <span>Daftar Layanan</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
          </Link>
        </div>

        {/* WhatsApp direct help */}
        <div className="pt-4">
          <a
            href={buildWhatsAppUrl(
              "Halo Mas Julhan, saya menemukan broken link di website Anda."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#71717a] hover:text-[#07DFFF] transition-colors"
          >
            <span>
              Perlu bantuan atau menemukan link rusak? Lapor via WhatsApp
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
