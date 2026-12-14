export interface TOCItem {
  id: string;
  title: string;
  level: number;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface RelatedServiceCta {
  badge: string;
  title: string;
  description: string;
  href: string;
  buttonLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export interface Author {
  name: string;
  roleId: string;
  roleEn: string;
  avatar: string;
  bioId: string;
  bioEn: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  titleId: string;
  titleLine1?: string;
  titleHighlight?: string;
  titleEn: string;
  excerptId: string;
  excerptEn: string;
  category: "Tech Stack & Architecture" | "Code Review & Best Practice" | "Tutorial" | "Freelance & Business";
  publishedAt: string;
  readTimeMinutes: number;
  tags: string[];
  coverImage: string;
  author: Author;
  toc: TOCItem[];
  viewsCount: number;
  sections?: ArticleSection[];
  relatedServiceCta?: RelatedServiceCta;
}

export const blogCategories = [
  { key: "All", labelId: "Semua Kategori", labelEn: "All Categories" },
  { key: "Tech Stack & Architecture", labelId: "Arsitektur & Tech Stack", labelEn: "Tech Stack & Architecture" },
  { key: "Code Review & Best Practice", labelId: "Code Review & Clean Code", labelEn: "Code Review & Best Practice" },
  { key: "Tutorial", labelId: "Tutorial Praktis", labelEn: "Practical Tutorials" },
  { key: "Freelance & Business", labelId: "Bisnis & Freelance", labelEn: "Business & Freelance" },
];

export const defaultAuthor: Author = {
  name: "Julhan Abdul Malik",
  roleId: "Software Engineer",
  roleEn: "Software Engineer",
  avatar: "/julhan-foto-profile.jpg",
  bioId:
    "Software Engineer dengan fokus pada pembangunan arsitektur web modern performa tinggi (Next.js) dan aplikasi mobile (Flutter) berkualitas produksi.",
  bioEn:
    "Software Engineer focused on architecting modern high-performance web systems (Next.js) and production-grade mobile apps (Flutter).",
};

export const blogPosts: BlogPost[] = [
  {
    id: "tech-stack-guide",
    slug: "panduan-memilih-tech-stack-website-bisnis",
    titleId: "Panduan Memilih Tech Stack untuk Website Bisnis & UMKM: Next.js, Supabase, hingga Flutter",
    titleLine1: "Panduan Memilih Tech Stack untuk Website Bisnis & UMKM:",
    titleHighlight: "Next.js, Supabase, hingga Flutter",
    titleEn: "Tech Stack Selection Guide for Business & SMEs: Next.js, Supabase, to Flutter",
    excerptId:
      "Bingung memilih antara WordPress, platform No-Code, atau Custom Stack untuk website bisnis Anda? Artikel ini mengulas perbandingan performa, estimasi biaya server, dan skalabilitas jangka panjang berdasarkan pengalaman proyek nyata.",
    excerptEn:
      "Stuck choosing between WordPress, No-Code builders, or a Custom Stack for your business? This article examines real-world performance benchmarks, cloud hosting costs, and architectural scalability based on production client projects.",
    category: "Tech Stack & Architecture",
    publishedAt: "28 Oktober 2024",
    readTimeMinutes: 7,
    tags: ["Next.js 15", "Supabase", "Tech Stack", "Bisnis UMKM", "Arsitektur Web"],
    coverImage: "/images/blog/tech-stack-guide.svg",
    author: defaultAuthor,
    viewsCount: 1420,
    toc: [
      { id: "latar-belakang-bisnis", title: "1. Mengapa Tech Stack Berdampak Langsung ke Omzet?", level: 2 },
      { id: "perbandingan-stack", title: "2. Perbandingan: WordPress vs No-Code vs Custom Stack", level: 2 },
      { id: "anatomi-modern-stack", title: "3. Anatomi Custom Stack: Next.js + Supabase", level: 2 },
      { id: "kapan-butuh-flutter", title: "4. Kapan Bisnis Anda Butuh Mobile App Flutter?", level: 2 },
      { id: "analisis-biaya-cloud", title: "5. Analisis Biaya Server & Pemeliharaan", level: 2 },
      { id: "rekomendasi-matriks", title: "6. Rekomendasi Berdasarkan Model Bisnis", level: 2 },
      { id: "kesimpulan", title: "7. Kesimpulan & Tindakan Selanjutnya", level: 2 },
    ],
    relatedServiceCta: {
      badge: "Solusi Custom Stack",
      title: "Siap Membangun Website Premium atau Aplikasi Bisnis dengan Arsitektur Modern?",
      description:
        "Pelajari rincian cakupan fitur, timeline, dan estimasi investasi layanan website Next.js serta aplikasi web custom bergaransi resmi.",
      href: "/services/jasa-website-premium",
      buttonLabel: "Lihat Jasa Website Premium",
      secondaryHref: "/services/jasa-pembuatan-aplikasi",
      secondaryLabel: "Jasa Pembuatan Aplikasi",
    },
  },
  {
    id: "coffee-shop-cost-guide",
    slug: "estimasi-biaya-website-coffee-shop-dan-qr-menu",
    titleId: "Estimasi Biaya Website Coffee Shop & Sistem E-Menu QR Meja di 2026",
    titleLine1: "Estimasi Biaya Website Coffee Shop &",
    titleHighlight: "Sistem E-Menu QR Meja di 2026",
    titleEn: "Cost & Feature Breakdown for Coffee Shop Websites & QR Table Ordering in 2026",
    excerptId:
      "Berapa biaya realistis membangun website coffee shop lengkap dengan e-menu scan QR nomor meja, pembayaran QRIS otomatis, cetak struk thermal, dan dashboard omzet? Simak perbandingan SaaS vs sistem milik sendiri.",
    excerptEn:
      "What is the realistic budget for building a modern coffee shop website with table QR menus, automated QRIS checkout, thermal printing, and revenue dashboards?",
    category: "Freelance & Business",
    publishedAt: "10 Desember 2026",
    readTimeMinutes: 6,
    tags: ["Jasa Website Coffee Shop", "E-Menu QR", "QRIS Otomatis", "Bisnis F&B", "Next.js 15"],
    coverImage: "/images/projects/web-coffeshop.webp",
    author: defaultAuthor,
    viewsCount: 980,
    toc: [
      { id: "kenapa-coffee-shop-butuh-web", title: "1. Kenapa Coffee Shop Modern Butuh Website & QR Menu?", level: 2 },
      { id: "fitur-wajib-kafe", title: "2. 5 Fitur Wajib Sistem Digital Kafe & Resto", level: 2 },
      { id: "rincian-estimasi-biaya", title: "3. Rincian Estimasi Biaya: SaaS vs Custom Milik Sendiri", level: 2 },
      { id: "cara-balik-modal", title: "4. Strategi Balik Modal & Meningkatkan Order Meja", level: 2 },
    ],
    sections: [
      {
        id: "kenapa-coffee-shop-butuh-web",
        heading: "1. Kenapa Coffee Shop Modern Butuh Website & QR Menu?",
        paragraphs: [
          "Di era pelanggan mencari 'coffee shop terdekat' lewat Google Maps dan Instagram, kesan pertama ditentukan dalam hitungan detik. Website resmi yang cepat dan estetik menampilkan suasana kafe, daftar signature menu, jam buka, hingga lokasi peta secara rapi tanpa tercampur iklan kompetitor.",
          "Sementara di dalam kafe sendiri, antrean kasir saat jam sibuk (jam makan siang atau akhir pekan) sering menjadi titik bocornya omzet. Dengan sistem E-Menu QR per nomor meja, pelanggan bisa langsung duduk, memindai QR, memilih tingkat gula/es atau tambahan topping, dan menyelesaikan pembayaran lewat QRIS dari ponsel masing-masing.",
        ],
        callout: {
          title: "Efek Langsung ke Operasional:",
          body: "Pemilik kafe tidak perlu mencetak ulang buku menu setiap kali harga bahan baku berubah atau ada menu musiman baru. Anda cukup memperbaruinya dari dashboard admin dalam 10 detik.",
        },
      },
      {
        id: "fitur-wajib-kafe",
        heading: "2. 5 Fitur Wajib Sistem Digital Kafe & Resto",
        paragraphs: [
          "Agar sistem benar-benar meringankan kerja kasir dan barista (bukan malah merepotkan), pastikan lima fondasi fitur berikut tersedia sejak awal:",
        ],
        bullets: [
          "Landing Page Branding & SEO Lokal: Menampilkan foto suasana, cerita brand, jam operasional, dan tombol arah Google Maps.",
          "E-Menu QR Nomor Meja Interaktif: Mendukung varian (Hot/Iced, Oat Milk, Extra Shot) serta toggle stok habis real-time.",
          "Checkout QRIS Dinamis & Virtual Account: Pembayaran terverifikasi otomatis tanpa kasir harus mengecek mutasi transfer manual.",
          "Dukungan Printer Kasir Thermal & Nota PDF: Order masuk langsung tercetak rapi di meja barista/dapur (58mm/80mm).",
          "Dashboard Laporan Omzet Harian/Bulanan: Rekap menu terlaris dan ekspor laporan 1-klik ke Excel/PDF untuk pembukuan owner.",
        ],
      },
      {
        id: "rincian-estimasi-biaya",
        heading: "3. Rincian Estimasi Biaya: SaaS vs Custom Milik Sendiri",
        paragraphs: [
          "Banyak pemilik kafe terjebak memilih aplikasi kasir SaaS murah di bulan pertama, namun baru sadar di tahun ke-2 bahwa biaya langganan per cabang, biaya tambahan modul QR order, dan potongan biaya per transaksi jauh lebih mahal daripada memiliki sistem sendiri.",
          "Untuk sistem Website Coffee Shop + E-Menu QR + Kasir QRIS custom berbasis Next.js & PostgreSQL, investasi sekali bayar berkisar mulai Rp 5.500.000 dengan hak milik penuh 100% atas source code dan database. Tidak ada potongan komisi per gelas kopi yang Anda jual.",
        ],
      },
      {
        id: "cara-balik-modal",
        heading: "4. Strategi Balik Modal & Meningkatkan Order Meja",
        paragraphs: [
          "Keunggulan terbesar E-Menu digital adalah fitur rekomendasi upsell visual, misalnya otomatis menampilkan pairing croissant atau snack saat pelanggan memilih iced latte. Kenaikan rata-rata nilai transaksi (average order value) sebesar 10-15% saja biasanya sudah menutup seluruh biaya pembuatan sistem dalam beberapa bulan pertama.",
          "Jika Anda masih pada tahap merintis kedai pertama, Anda juga bisa memulai dari website profil & e-menu terlebih dahulu lalu menambahkan modul pembayaran QRIS otomatis secara bertahap.",
        ],
      },
    ],
    relatedServiceCta: {
      badge: "F&B & Coffee Shop System",
      title: "Ingin Membangun Website Coffee Shop & E-Menu QR Tanpa Potongan Komisi?",
      description:
        "Lihat rincian lengkap fitur scan QR meja, integrasi QRIS dinamis, cetak struk thermal, dan estimasi pengerjaan di halaman layanan khusus kami.",
      href: "/services/jasa-website-coffee-shop",
      buttonLabel: "Lihat Jasa Website Coffee Shop",
      secondaryHref: "/services/jasa-toko-online-qris",
      secondaryLabel: "Lihat Jasa Toko Online QRIS",
    },
  },
  {
    id: "school-digitalization-guide",
    slug: "panduan-digitalisasi-website-sistem-informasi-sekolah",
    titleId: "Panduan Digitalisasi Sekolah: Cara Punya Website & Portal Akademik Tanpa Biaya Awal Besar",
    titleLine1: "Panduan Digitalisasi Sekolah:",
    titleHighlight: "Cara Punya Website & Portal Akademik Tanpa Biaya Awal Besar",
    titleEn: "School Digitalization Guide: Modern Academic Portals Without Heavy Upfront Cost",
    excerptId:
      "Banyak sekolah, madrasah, dan pesantren menunda pembuatan website & sistem akademik karena anggaran pembuatan awal yang tinggi. Pelajari bagaimana skema kemitraan Rp 0,- pembuatan awal menyelesaikan kendala ini.",
    excerptEn:
      "How schools, madrasahs, and Islamic boarding schools can launch modern official websites and academic portals with zero upfront development cost.",
    category: "Freelance & Business",
    publishedAt: "12 Desember 2026",
    readTimeMinutes: 6,
    tags: ["Jasa Web Sekolah", "Sistem Informasi Sekolah", "PPDB Online", "Domain sch.id", "Pendidikan"],
    coverImage: "/images/projects/cdu-portal.webp",
    author: defaultAuthor,
    viewsCount: 845,
    toc: [
      { id: "tantangan-digitalisasi-sekolah", title: "1. Tantangan Nyata Website & Data di Sekolah", level: 2 },
      { id: "modul-prioritas-sekolah", title: "2. Modul Prioritas yang Paling Dibutuhkan Sekolah", level: 2 },
      { id: "skema-pembuatan-awal-nol", title: "3. Mengapa Skema Biaya Pembuatan Awal Rp 0,- Lebih Masuk Akal?", level: 2 },
      { id: "tips-keamanan-dan-domain", title: "4. Tips Keamanan Server & Penggunaan Domain Resmi .sch.id", level: 2 },
    ],
    sections: [
      {
        id: "tantangan-digitalisasi-sekolah",
        heading: "1. Tantangan Nyata Website & Data di Sekolah",
        paragraphs: [
          "Ketika orang tua calon siswa mencari sekolah terbaik di Google, website resmi sekolah adalah tolok ukur pertama profesionalitas lembaga pendidikan tersebut. Sayangnya, banyak website sekolah yang sudah dibuat mahal di awal justru terbengkalai, lambat, atau bahkan disusupi iklan/malware karena tidak ada staf IT khusus yang merawat servernya.",
          "Di sisi internal, operator Tata Usaha (TU) dan guru sering menghabiskan waktu berjam-jam merekap data pendaftaran PPDB, jadwal, dan arsip siswa secara manual di banyak file terpisah.",
        ],
      },
      {
        id: "modul-prioritas-sekolah",
        heading: "2. Modul Prioritas yang Paling Dibutuhkan Sekolah",
        paragraphs: [
          "Digitalisasi sekolah tidak harus langsung rumit. Mulai dari modul yang paling terasa manfaatnya bagi orang tua, guru, dan operator TU:",
        ],
        bullets: [
          "Website Profil Resmi Sekolah (.sch.id): Visi misi, program unggulan, galeri fasilitas, berita kegiatan, dan daftar prestasi siswa.",
          "Portal PPDB Online Terstruktur: Formulir pendaftaran dari HP orang tua lengkap dengan upload berkas dan pemantauan status seleksi.",
          "Database Terpusat Siswa, Guru & Kelas: Memudahkan pencarian riwayat data akademik dan ekspor laporan ke Excel/PDF.",
          "Panel Admin Sederhana Bahasa Indonesia: Dirancang ramah bagi operator TU tanpa latar belakang pemrograman.",
        ],
      },
      {
        id: "skema-pembuatan-awal-nol",
        heading: "3. Mengapa Skema Biaya Pembuatan Awal Rp 0,- Lebih Masuk Akal?",
        paragraphs: [
          "Membangun sistem informasi kustom secara putus di awal biasanya menelan anggaran belasan hingga puluhan juta rupiah, yang sering kali memberatkan pos anggaran tahunan sekolah atau yayasan.",
          "Melalui Program Kemitraan Pendidikan, biaya pembuatan awal dibuat Rp 0,- (Gratis). Sekolah cukup mengalokasikan biaya sewa & pemeliharaan bulanan yang fleksibel menyesuaikan kapasitas jumlah siswa, yang sudah mencakup Cloud VPS cepat, SSL, backup otomatis, pelatihan operator TU, hingga pemeliharaan teknis berkelanjutan.",
        ],
        callout: {
          title: "Keuntungan bagi Yayasan & Kepala Sekolah:",
          body: "Anggaran lebih terprediksi, risiko proyek mangkrak nol, dan seluruh kendala teknis server maupun update fitur ditangani langsung oleh tim software engineer berpengalaman.",
        },
      },
      {
        id: "tips-keamanan-dan-domain",
        heading: "4. Tips Keamanan Server & Penggunaan Domain Resmi .sch.id",
        paragraphs: [
          "Hindari penggunaan CMS gratis dengan puluhan plugin bajakan yang rawan celah keamanan (deface/slot). Arsitektur modern berbasis Next.js dan PostgreSQL jauh lebih tahan terhadap serangan otomatis dan memiliki kecepatan akses luar biasa di ponsel orang tua.",
          "Selain itu, gunakan domain resmi .sch.id (atau .ponpes.id / .or.id) serta pastikan sitemap website terdaftar di Google Search Console agar informasi PPDB sekolah langsung tampil di halaman pertama Google.",
        ],
      },
    ],
    relatedServiceCta: {
      badge: "Program Khusus Pendidikan",
      title: "Program Website & Sistem Informasi Sekolah - Biaya Pembuatan Awal Rp 0,-",
      description:
        "Konsultasikan kebutuhan portal sekolah, madrasah, atau pesantren Anda secara gratis dan dapatkan proposal resmi untuk diajukan ke yayasan.",
      href: "/services/jasa-web-sekolah",
      buttonLabel: "Pelajari Jasa Web Sekolah",
      secondaryHref: "/services/jasa-pembuatan-aplikasi",
      secondaryLabel: "Sistem Informasi Custom",
    },
  },
  {
    id: "web-vs-mobile-flutter-guide",
    slug: "website-bisnis-premium-vs-aplikasi-mobile-flutter",
    titleId: "Website Bisnis Premium vs Aplikasi Mobile Flutter: Mana yang Harus Dibangun Lebih Dulu?",
    titleLine1: "Website Bisnis Premium vs Aplikasi Mobile Flutter:",
    titleHighlight: "Mana yang Harus Dibangun Lebih Dulu?",
    titleEn: "Premium Business Website vs Flutter Mobile App: Which Should You Build First?",
    excerptId:
      "Bingung menentukan apakah bisnis Anda saat ini lebih membutuhkan Website Premium Next.js atau Aplikasi Mobile Android/iOS Flutter? Gunakan kerangka keputusan praktis ini agar anggaran digital Anda tepat sasaran.",
    excerptEn:
      "A practical decision framework for founders and SMEs deciding between launching a high-speed Next.js website, a Flutter mobile app, or a unified ecosystem.",
    category: "Tech Stack & Architecture",
    publishedAt: "14 Desember 2026",
    readTimeMinutes: 5,
    tags: ["Jasa Website Premium", "Jasa Aplikasi Mobile", "Flutter", "Next.js 15", "Strategi Digital"],
    coverImage: "/images/projects/web-bisnis.webp",
    author: defaultAuthor,
    viewsCount: 730,
    toc: [
      { id: "kapan-pilih-website-premium", title: "1. Kapan Bisnis Harus Memulai dari Website Premium?", level: 2 },
      { id: "kapan-wajib-aplikasi-flutter", title: "2. Kapan Bisnis Sudah Wajib Punya Aplikasi Mobile Flutter?", level: 2 },
      { id: "kekuatan-ekosistem-terpadu", title: "3. Opsi Bundle: Satu Database untuk Web & Mobile", level: 2 },
      { id: "checklist-keputusan-cepat", title: "4. Checklist Keputusan Cepat Sebelum Mulai Proyek", level: 2 },
    ],
    sections: [
      {
        id: "kapan-pilih-website-premium",
        heading: "1. Kapan Bisnis Harus Memulai dari Website Premium?",
        paragraphs: [
          "Jika target utama Anda saat ini adalah mendatangkan pelanggan baru dari pencarian Google (SEO), membangun kepercayaan profil perusahaan (company profile), atau menyediakan katalog pemesanan tanpa memaksa orang mengunduh aplikasi dulu, maka Website Premium berbasis Next.js adalah langkah pertama terbaik.",
          "Website bisa diakses instan lewat satu klik link dari Google, bio Instagram, maupun chat WhatsApp dengan hambatan (friction) nyaris nol.",
        ],
      },
      {
        id: "kapan-wajib-aplikasi-flutter",
        heading: "2. Kapan Bisnis Sudah Wajib Punya Aplikasi Mobile Flutter?",
        paragraphs: [
          "Aplikasi mobile menjadi sangat strategis ketika pengguna berinteraksi secara rutin/harian dengan bisnis Anda atau membutuhkan fitur perangkat keras smartphone:",
        ],
        bullets: [
          "Butuh Notifikasi Push Real-time (Firebase) untuk pengingat transaksi, promo member, atau status pengiriman langsung ke layar HP.",
          "Digunakan oleh petugas lapangan, kurir, petani, atau sales yang kadang bekerja di area sinyal lemah (butuh Mode Offline lokal).",
          "Membutuhkan akses kamera cepat, GPS/lokasi, pemindaian barcode/QR intensif, atau login biometrik.",
          "Ingin membangun loyalitas pelanggan berulang dengan ikon aplikasi brand Anda selalu tampil di layar utama ponsel mereka.",
        ],
        callout: {
          title: "Kenapa Flutter?",
          body: "Dengan satu basis kode Dart/Flutter, Anda mendapatkan aplikasi performa native 60fps untuk Android sekaligus siap ke iOS, sehingga menghemat biaya pengembangan hingga 40% dibanding membangun dua tim native terpisah.",
        },
      },
      {
        id: "kekuatan-ekosistem-terpadu",
        heading: "3. Opsi Bundle: Satu Database untuk Web & Mobile",
        paragraphs: [
          "Untuk startup atau perusahaan yang membutuhkan keduanya (misalnya pelanggan memakai aplikasi Android Flutter, sementara tim kantor memantau transaksi dan laporan dari Web Dashboard Admin), pendekatan terbaik adalah membangun satu Backend RESTful API & Database PostgreSQL terpadu.",
          "Dengan arsitektur ini, setiap transaksi di aplikasi mobile langsung muncul detik itu juga di dashboard web admin tanpa sinkronisasi manual.",
        ],
      },
      {
        id: "checklist-keputusan-cepat",
        heading: "4. Checklist Keputusan Cepat Sebelum Mulai Proyek",
        paragraphs: [
          "Tanyakan 3 hal sederhana: (1) Apakah pelanggan baru datang terutama dari pencarian Google? Pilih Website Premium. (2) Apakah pengguna aktif membukanya berkali-kali dalam seminggu dan butuh notifikasi/offline mode? Pilih Aplikasi Mobile Flutter. (3) Butuh keduanya berjalan serentak dengan panel kontrol kantor? Pilih paket Bundle Web + Mobile.",
        ],
      },
    ],
    relatedServiceCta: {
      badge: "Solusi Web & Mobile",
      title: "Diskusikan Pilihan Terbaik untuk Tahap Bisnis Anda Sekarang",
      description:
        "Lihat spesifikasi lengkap pembuatan aplikasi mobile Flutter siap Play Store maupun website bisnis premium Next.js.",
      href: "/services/jasa-aplikasi-mobile",
      buttonLabel: "Lihat Jasa Aplikasi Mobile",
      secondaryHref: "/services/jasa-website-premium",
      secondaryLabel: "Lihat Jasa Website Premium",
    },
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

