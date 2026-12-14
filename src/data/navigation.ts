export interface NavItem {
  name: string;
  href: string;
}

export const navItems: NavItem[] = [
  { name: "Beranda", href: "/" },
  { name: "Portfolio", href: "/#portfolio" },
  { name: "Layanan", href: "/services" },
  { name: "Artikel", href: "/artikel" },
];

export const techPills = [
  "Next.js 15",
  "React 19",
  "TypeScript",
  "Flutter",
  "Dart",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "Tailwind CSS",
  "Supabase",
  "Prisma ORM",
  "Figma",
  "Vercel",
  "Cloudinary",
];

export const WHATSAPP_NUMBER = "6283111030309";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const socialLinks = {
  github: "https://github.com/JulhanAbdulMalik",
  linkedin: "https://www.linkedin.com/in/julhan-abdul-malik/",
  credly: "https://www.credly.com/users/julhan-abdul-malik/",
  whatsapp: buildWhatsAppUrl(
    "Halo Julhan, saya tertarik untuk konsultasi pembuatan website/aplikasi."
  ),
  email: "julhanabdulmalik@gmail.com",
  instagram: "https://www.instagram.com/julhan_a_malik/",
};

