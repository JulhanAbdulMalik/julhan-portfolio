"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    // Hormati preferensi aksesibilitas reduced-motion & biarkan perangkat touch/mobile memakai native scroll agar hemat CPU/baterai
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const enableLenis = !prefersReducedMotion && !isCoarsePointer;

    let rafId: number | null = null;
    let lenis: Lenis | null = null;

    if (enableLenis) {
      // Inisialisasi Lenis dengan inertia & resistance physics ala wpu.id
      lenis = new Lenis({
        duration: 1.2, // durasi perlambatan (momentum)
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // curve easeOutExpo
        orientation: "vertical",
        gestureOrientation: "vertical",
        smoothWheel: true,
        wheelMultiplier: 0.95, // memberikan sensasi sedikit 'menahan' saat scroll cepat
        touchMultiplier: 1.5,
        lerp: 0.08, // faktor interpolasi (linear interpolation) yang halus
      });

      lenisRef.current = lenis;

      // Handle scroll RAF loop
      const activeLenis = lenis;
      const raf = (time: number) => {
        activeLenis.raf(time);
        rafId = requestAnimationFrame(raf);
      };
      rafId = requestAnimationFrame(raf);

      // Simpan instance ke window untuk integrasi dengan modal scroll lock
      (window as unknown as { __lenis?: Lenis }).__lenis = activeLenis;
    }

    // Tangani klik anchor link (#section, /#section) & klik link ke halaman yang sama (scroll ke atas)
    const handleLinkClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
        return;
      }

      const target = (e.target as HTMLElement).closest("a");
      if (!target) return;
      if (target.target === "_blank" || target.hasAttribute("download")) return;

      const href = target.getAttribute("href");
      if (!href || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      let url: URL;
      try {
        url = new URL(href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;

      const normalizePath = (p: string) => (p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p);
      const isSamePath = normalizePath(url.pathname) === normalizePath(window.location.pathname);

      // 1. Anchor hash di halaman yang sama (misal: #pricing atau /#portfolio saat di /)
      if (isSamePath && url.hash && url.hash.length > 1) {
        const element = document.querySelector(url.hash);
        if (element) {
          e.preventDefault();
          if (lenisRef.current) {
            lenisRef.current.scrollTo(element as HTMLElement, {
              offset: -70,
              duration: 1.2,
            });
          } else {
            element.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
          }
          window.history.replaceState(null, "", `${url.pathname}${url.hash}`);
        }
        return;
      }

      // 2. Klik link ke halaman yang sama tanpa hash -> gulir mulus kembali ke paling atas
      if (isSamePath && !url.hash) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(0, { duration: 0.8 });
        } else {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: prefersReducedMotion ? "auto" : "smooth",
          });
        }
      }
    };

    document.addEventListener("click", handleLinkClick);

    return () => {
      document.removeEventListener("click", handleLinkClick);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      if (lenis) {
        lenis.destroy();
        lenisRef.current = null;
        delete (window as unknown as { __lenis?: Lenis }).__lenis;
      }
    };
  }, []);

  // Otomatis scroll ke paling atas (atau ke target #hash) setiap kali berpindah halaman
  useEffect(() => {
    const scrollToTopInstant = () => {
      if (lenisRef.current) {
        lenisRef.current.resize();
        lenisRef.current.scrollTo(0, { immediate: true, force: true });
      }
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    const hash = window.location.hash;

    if (hash && hash.length > 1) {
      let innerRaf = 0;
      const outerRaf = requestAnimationFrame(() => {
        innerRaf = requestAnimationFrame(() => {
          const element = document.querySelector(hash);
          if (element) {
            if (lenisRef.current) {
              lenisRef.current.resize();
              lenisRef.current.scrollTo(element as HTMLElement, {
                offset: -70,
                immediate: true,
                force: true,
              });
            } else {
              element.scrollIntoView({ behavior: "auto" });
            }
          } else {
            scrollToTopInstant();
          }
        });
      });

      return () => {
        cancelAnimationFrame(outerRaf);
        if (innerRaf) cancelAnimationFrame(innerRaf);
      };
    }

    // Tanpa hash: langsung reset posisi scroll ke paling atas (0) dan kunci lagi setelah frame render
    scrollToTopInstant();
    const rafId = requestAnimationFrame(() => {
      scrollToTopInstant();
    });

    return () => {
      cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  return <>{children}</>;
}

