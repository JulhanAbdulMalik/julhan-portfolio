import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesHubSection } from "@/components/sections/ServicesHubSection";
import { PortfolioPreviewSection } from "@/components/sections/PortfolioPreviewSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { socialLinks } from "@/data/navigation";

const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://julhan.my.id/#website",
      url: "https://julhan.my.id",
      name: "Julhan A Malik - Jasa Website Premium & Aplikasi Mobile",
      description:
        "Jasa pembuatan website premium, website coffee shop, web sekolah, toko online QRIS, dan aplikasi mobile Android/iOS Flutter.",
      inLanguage: "id-ID",
      publisher: { "@id": "https://julhan.my.id/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://julhan.my.id/#person",
      name: "Julhan Abdul Malik",
      alternateName: "Julhan A Malik",
      url: "https://julhan.my.id",
      image: "https://julhan.my.id/julhan-foto-profile.jpg",
      jobTitle: "Full-Stack Web & Mobile App Developer",
      email: `mailto:${socialLinks.email}`,
      telephone: "+62-831-1103-0309",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sukabumi",
        addressRegion: "Jawa Barat",
        addressCountry: "ID",
      },
      sameAs: [
        socialLinks.github,
        socialLinks.linkedin,
        socialLinks.instagram,
        socialLinks.credly,
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Flutter",
        "PostgreSQL",
        "Prisma ORM",
        "Web Development",
        "Mobile App Development",
      ],
    },
    {
      "@type": "ProfessionalService",
      "@id": "https://julhan.my.id/#business",
      name: "Julhan A Malik - Jasa Website Premium & Aplikasi Mobile",
      url: "https://julhan.my.id",
      image: "https://julhan.my.id/opengraph-image",
      telephone: "+62-831-1103-0309",
      email: socialLinks.email,
      priceRange: "Rp 785.000 - Rp 19.500.000",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Sukabumi",
        addressRegion: "Jawa Barat",
        addressCountry: "ID",
      },
      areaServed: {
        "@type": "Country",
        name: "Indonesia",
      },
      founder: { "@id": "https://julhan.my.id/#person" },
      sameAs: [
        socialLinks.github,
        socialLinks.linkedin,
        socialLinks.instagram,
        socialLinks.credly,
      ],
    },
  ],
};

export default function Home() {
  return (
    <div className="w-full">
      <JsonLd data={homeJsonLd} />

      {/* 1. Hero Section (Dark) */}
      <HeroSection />

      {/* 2. About & Stats Section (Light Mode + Thin Grid Lines - wpu.id style) */}
      <AboutSection />

      {/* 3. Portfolio Section (Dark Blueprint - Horizontal Rows) */}
      <PortfolioPreviewSection />

      {/* 4. Services Section (Light Grid - 3 Columns) */}
      <ServicesHubSection />

      {/* 5. Contact Section (Light + Grid) */}
      <ContactSection />
    </div>
  );
}
