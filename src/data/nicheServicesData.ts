export interface NicheFaqItem {
  q: string;
  a: string;
}

export interface NicheServicePageData {
  slug: string;
  serviceId?: string;
  navLabel: string;
  badge: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  h1Main: string;
  h1Highlight: string;
  heroSubtitle: string;
  targetAudience: string;
  priceLabel: string;
  priceSubtext: string;
  originalPrice?: string;
  timeline: string;
  warranty: string;
  painPoints: string[];
  solutions: string[];
  deliverables: string[];
  techStack: string[];
  relatedProjectIds: string[];
  faqs: NicheFaqItem[];
  waMessage: string;
  accentTheme?: "cyan" | "emerald";
}

export const nicheServicesData: NicheServicePageData[] = [
  {
    slug: "jasa-website-coffee-shop",
    serviceId: "coffee-shop",
    navLabel: "Jasa Website Coffee Shop",
    badge: "F&B & Coffee Shop Digital System",
    seoTitle: "Jasa Website Coffee Shop, E-Menu QR Meja & Kasir QRIS",
    seoDescription:
      "Jasa pembuatan website coffee shop, kafe, dan restoran modern: landing page estetik, e-menu scan QR meja, pemesanan dine-in & takeaway, pembayaran QRIS otomatis, cetak struk thermal, dan dashboard laporan omzet.",
    keywords: [
      "Jasa Website Coffee Shop",
      "Jasa Website Kafe",
      "Jasa E-Menu QR Meja",
      "Sistem Kasir Coffee Shop QRIS",
      "Website Restoran Modern Indonesia",
      "Pembuatan Website F&B",
    ],
    h1Main: "Jasa Website Coffee Shop &",
    h1Highlight: "Sistem E-Menu QR Meja Terpadu.",
    heroSubtitle:
      "Bangun citra kafe yang estetik sekaligus percepat layanan operasional: pelanggan scan QR di meja, pesan langsung dari HP, bayar via QRIS otomatis, pesanan masuk ke layar kasir/dapur, lengkap dengan rekap omzet harian.",
    targetAudience: "Coffee Shop, Kafe Modern, Restoran, Bistro, Kedai Kopi & Bisnis Kuliner F&B",
    priceLabel: "Mulai Rp 5.500.000",
    originalPrice: "Rp 9.000.000",
    priceSubtext: "Sekali bayar, 100% hak milik source code tanpa potongan komisi per transaksi",
    timeline: "30 - 60 Hari Kerja",
    warranty: "Garansi Resmi 60 Hari",
    painPoints: [
      "Antrean kasir menumpuk di jam ramai sehingga pelanggan baru batal masuk atau menunggu terlalu lama.",
      "Biaya cetak ulang buku menu fisik mahal setiap kali ada perubahan harga, menu baru, atau menu habis.",
      "Pencatatan order manual rawan salah menu antara kasir dan barista/dapur serta sulit merekap omzet harian.",
      "Ketergantungan penuh pada platform pihak ketiga yang memotong komisi besar di setiap pesanan.",
    ],
    solutions: [
      "Sistem E-Menu QR per nomor meja: pelanggan cukup scan, lihat foto menu menggugah selera, dan pesan mandiri dari HP.",
      "Update harga, promo, dan status stok habis langsung dari dashboard admin dalam hitungan detik.",
      "Integrasi pembayaran QRIS dinamis & Virtual Account otomatis yang langsung memverifikasi pesanan masuk ke dapur/kasir.",
      "Landing page brand kafe teroptimasi Google Maps & SEO lokal agar calon pengunjung sekitar langsung menemukan kafe Anda.",
    ],
    deliverables: [
      "Landing Page Publik Estetik Coffee Shop (Profil Brand, Galeri Suasana, Jam Operasional, & Integrasi Google Maps)",
      "Katalog E-Menu Digital Interaktif dengan Kategori, Varian (Hot/Iced, Sugar Level, Topping), & Scan QR Nomor Meja",
      "Alur Pemesanan Mandiri Dine-In & Takeaway yang Ringan dan Cepat di Semua Smartphone",
      "Integrasi Payment Gateway QRIS Dinamis & Transfer Bank Virtual Account Otomatis",
      "Penerbitan Nota Digital (PDF) & Dukungan Cetak Struk ke Printer Kasir Thermal",
      "Dashboard Admin Kasir & Dapur Real-time (Order Masuk, Status Penyajian, & Kontrol Stok Menu)",
      "Laporan Penjualan Harian, Mingguan, & Bulanan dengan Ekspor 1-Klik ke Excel & PDF",
      "Setup Domain Resmi (.com / .id / .web.id), Cloud VPS Aman, SSL, & Pelatihan Barista/Kasir",
    ],
    techStack: ["Next.js 15", "TypeScript", "PostgreSQL", "Prisma ORM", "QRIS Gateway", "Tailwind CSS"],
    relatedProjectIds: ["yuwanyie-picnic", "cdu-portal"],
    faqs: [
      {
        q: "Apakah sistem e-menu QR coffee shop ini bisa berjalan tanpa biaya langganan per transaksi?",
        a: "Ya, 100% milik bisnis Anda. Tidak ada potongan komisi bulanan atau komisi per pesanan dari kami, sehingga Anda hanya membayar biaya gateway pembayaran resmi (QRIS) sesuai tarif standar penyedia payment gateway.",
      },
      {
        q: "Apakah bisa mencetak struk ke printer kasir thermal yang sudah ada di kafe kami?",
        a: "Bisa. Sistem kami mendukung pencetakan struk format thermal (58mm/80mm) sekaligus menyediakan nota digital PDF yang bisa dikirim langsung ke pelanggan.",
      },
      {
        q: "Bagaimana jika menu atau harga kopi berubah sewaktu-waktu?",
        a: "Anda atau staf kasir bisa mengubah harga, menambah menu musiman, atau menandai menu 'Habis' langsung dari Dashboard Admin kapan saja tanpa perlu coding.",
      },
      {
        q: "Apakah bisa memulai dari website profil & e-menu dulu, lalu upgrade fitur kasir di kemudian hari?",
        a: "Sangat bisa. Arsitektur sistem kami dibangun modular menggunakan Next.js dan PostgreSQL sehingga sangat mudah dikembangkan bertahap sesuai pertumbuhan omzet kafe Anda.",
      },
    ],
    waMessage:
      "Halo Mas Julhan, saya tertarik konsultasi Jasa Website Coffee Shop & Sistem E-Menu QR Meja untuk kafe/resto saya.",
  },
  {
    slug: "jasa-web-sekolah",
    serviceId: "school-program",
    navLabel: "Jasa Web Sekolah",
    badge: "Program Khusus Sekolah & Yayasan Pendidikan",
    seoTitle: "Jasa Web Sekolah & Sistem Informasi Akademik - Pembuatan Awal Rp 0,-",
    seoDescription:
      "Jasa pembuatan website sekolah, madrasah, dan pesantren modern dengan program khusus biaya pembuatan awal Rp 0,- (Gratis). Dilengkapi portal profil, PPDB online, data siswa/guru, cloud hosting, domain .sch.id, dan pelatihan operator.",
    keywords: [
      "Jasa Web Sekolah",
      "Jasa Website Sekolah",
      "Sistem Informasi Sekolah",
      "Website Sekolah Gratis Pembuatan Awal",
      "Portal Akademik Sekolah Madrasah Pesantren",
      "PPDB Online Sekolah",
    ],
    h1Main: "Jasa Web Sekolah & Sistem Akademik",
    h1Highlight: "Biaya Pembuatan Awal Rp 0,-.",
    heroSubtitle:
      "Program kemitraan khusus untuk Sekolah, Madrasah, dan Pesantren di seluruh Indonesia. Kami bangunkan website resmi dan portal data sekolah kustom tanpa biaya pembuatan di awal, cukup dengan skema sewa dan pemeliharaan yang fleksibel.",
    targetAudience: "SD, SMP, SMA, SMK, Madrasah (MI/MTs/MA), Pesantren, & Yayasan Pendidikan",
    priceLabel: "Rp 0,- Pembuatan Awal",
    priceSubtext: "Skema sewa dan pemeliharaan bulanan terjangkau sesuai kapasitas siswa, sudah termasuk server & domain.",
    timeline: "15 - 30 Hari Kerja",
    warranty: "Pemeliharaan Penuh Selama Kerja Sama",
    accentTheme: "emerald",
    painPoints: [
      "Anggaran sekolah terbatas untuk membayar biaya pembuatan website & sistem akademik kustom puluhan juta rupiah di awal.",
      "Website sekolah lama sering error, terkena hack/slot, lambat dibuka orang tua, atau terbengkalai karena tidak ada tim IT khusus.",
      "Data siswa, jadwal, pengumuman, dan pendaftaran PPDB masih tersebar di banyak file Excel dan chat WhatsApp.",
      "Staf Tata Usaha (TU) dan guru kesulitan mengoperasikan panel admin yang terlalu rumit dan tidak sesuai alur sekolah.",
    ],
    solutions: [
      "Investasi awal Rp 0,- (Gratis biaya pembuatan sistem) agar sekolah bisa langsung bertransformasi digital tanpa membebani kas awal.",
      "Sistem dirancang kustom mengikuti alur kerja nyata di sekolah Anda, mulai dari profil sekolah, berita dan prestasi, PPDB online, hingga portal data akademik.",
      "Seluruh urusan teknis (Cloud Hosting cepat, SSL keamanan, backup data otomatis, & perbaikan bug) ditangani penuh oleh tim IT kami.",
      "Pendampingan dan pelatihan langsung untuk operator TU serta guru hingga benar-benar mahir mengoperasikan sistem.",
    ],
    deliverables: [
      "Biaya Pembuatan Software Awal Rp 0,- (Tanpa Beban Investasi Awal Besar)",
      "Website Profil Resmi Sekolah Modern & Responsif (Visi Misi, Galeri, Berita, Prestasi, & Kontak)",
      "Modul Kustom Sesuai Kebutuhan Sekolah (PPDB Online, Portal Data Siswa/Guru, Monitoring Jadwal/Presensi, atau E-Pengumuman)",
      "Gratis Cloud Hosting VPS Berkecepatan Tinggi, Setup Domain Sekolah (.sch.id / .id), & Sertifikat Keamanan SSL",
      "Optimasi SEO Google agar Nama Sekolah & Informasi PPDB Tampil Teratas Saat Dicari Orang Tua",
      "Backup Data Otomatis & Perlindungan Keamanan Server 24/7 (Anti Deface / Anti Malware)",
      "Pelatihan & Pendampingan Operator TU serta Guru sampai Mahir Mengelola Konten",
      "Dukungan Teknis, Update Rutin, & Pemeliharaan Berkelanjutan Selama Masa Kemitraan",
    ],
    techStack: ["Next.js 15", "TypeScript", "PostgreSQL", "Prisma ORM", "Cloud VPS", "Tailwind CSS"],
    relatedProjectIds: ["cdu-portal", "bhumi"],
    faqs: [
      {
        q: "Apakah benar biaya pembuatan awal website & sistem sekolahnya Rp 0,- (Gratis)?",
        a: "Benar sekali. Melalui Program Kemitraan Pendidikan kami, sekolah tidak perlu mengeluarkan biaya pembuatan awal yang besar. Sekolah cukup membayar biaya langganan/pemeliharaan bulanan yang sangat terjangkau dan sudah mencakup server cloud, domain, keamanan, serta support tim IT.",
      },
      {
        q: "Berapa biaya sewa/pemeliharaan bulanannya untuk sekolah?",
        a: "Besaran biaya pemeliharaan disesuaikan secara fleksibel dengan skala kebutuhan fitur dan kapasitas jumlah siswa sekolah Anda. Silakan konsultasi gratis via WhatsApp untuk mendapatkan proposal resmi yang bisa diajukan ke kepala sekolah atau yayasan.",
      },
      {
        q: "Apakah sekolah kami bisa menggunakan domain resmi .sch.id?",
        a: "Ya, kami membantu seluruh proses pendaftaran dan konfigurasi DNS untuk domain resmi sekolah (.sch.id, .or.id, atau .ponpes.id) selama dokumen persyaratan standar sekolah tersedia.",
      },
      {
        q: "Bagaimana jika operator TU sekolah belum familiar dengan teknologi web?",
        a: "Antarmuka admin kami buat sesederhana mungkin dalam Bahasa Indonesia, disertai sesi pelatihan langsung (online/onsite) dan panduan tertulis agar operator TU maupun guru dapat mengelola berita dan data dengan mudah.",
      },
    ],
    waMessage:
      "Halo Mas Julhan & Tim, saya dari pihak Sekolah/Yayasan Pendidikan ingin konsultasi mengenai Jasa Web Sekolah dengan Program Biaya Pembuatan Awal Rp 0,-.",
  },
  {
    slug: "jasa-website-premium",
    serviceId: "landing-page",
    navLabel: "Jasa Website Premium",
    badge: "High-Performance Business Website",
    seoTitle: "Jasa Website Premium & Company Profile Bisnis Modern (Next.js)",
    seoDescription:
      "Jasa pembuatan website premium eksklusif dan company profile bisnis berbasis Next.js & TypeScript. Loading super cepat, desain elegan tanpa template pasaran, optimasi SEO Google teknis, dan garansi resmi.",
    keywords: [
      "Jasa Website Premium",
      "Jasa Pembuatan Website Profesional",
      "Jasa Company Profile Perusahaan",
      "Jasa Website Bisnis Next.js",
      "Jasa Website Sukabumi",
      "Web Developer Profesional Indonesia",
    ],
    h1Main: "Jasa Website Premium untuk",
    h1Highlight: "Meningkatkan Kredibilitas Bisnis.",
    heroSubtitle:
      "Bukan template murahan yang lambat. Kami bangun website bisnis dan company profile kustom berbasis Next.js berkecepatan tinggi, tampilan eksklusif, ramah Google SEO, dan dirancang fokus mengubah pengunjung menjadi calon klien.",
    targetAudience: "Perusahaan Jasa, UMKM Naik Kelas, Konsultan, Agensi, Kontraktor, & Personal Brand",
    priceLabel: "Mulai Rp 2.500.000",
    originalPrice: "Rp 4.000.000",
    priceSubtext: "Termasuk desain eksklusif, domain, deployment Cloud VPS cepat, SEO teknis & garansi 30 hari",
    timeline: "± 15 Hari Kerja",
    warranty: "Garansi Resmi 30 Hari",
    painPoints: [
      "Calon klien ragu menghubungi karena bisnis belum memiliki website resmi atau tampilan website lama terlihat jadul.",
      "Website berbasis template berat sering lemot saat dibuka di HP sehingga pengunjung langsung menutup halaman.",
      "Website sudah jadi tapi tidak pernah muncul di pencarian Google karena struktur SEO teknis dan metadata tidak diatur.",
      "Pengunjung bingung harus berbuat apa setelah membuka website karena alur informasi dan tombol WhatsApp kurang strategis.",
    ],
    solutions: [
      "Desain antarmuka premium yang dibangun kustom (clean, modern, responsif) menyesuaikan identitas brand perusahaan Anda.",
      "Dibangun dengan Next.js 15 & TypeScript untuk skor Google Core Web Vitals tinggi dan loading instan di jaringan mobile.",
      "Optimasi SEO on-page menyeluruh: struktur heading semantik, meta tags, JSON-LD Schema, sitemap, dan Google Search Console.",
      "Copywriting terarah dengan tombol WhatsApp interaktif & formulir penawaran agar rasio konversi prospek meningkat.",
    ],
    deliverables: [
      "Desain Antarmuka Premium Kustom & Responsif Sempurna di Desktop, Tablet, hingga Smartphone",
      "Halaman Terstruktur Lengkap (Beranda, Profil Perusahaan, Katalog Layanan, Portofolio Karya, & Kontak)",
      "Setup Domain Resmi (.com / .id / .co.id / .my.id) & Deployment Cloud VPS Berkecepatan Tinggi + SSL",
      "Tombol WhatsApp Floating & Formulir Penawaran dengan Pesan Otomatis Terarah",
      "Optimasi SEO Google Teknis (Metadata, Canonical, JSON-LD Schema, Sitemap XML, & Search Console)",
      "Integrasi Google Analytics 4 untuk Memantau Jumlah Pengunjung & Sumber Traffic",
      "100% Hak Milik Source Code (GitHub Repository & Aset Diserahkan Penuh)",
      "Garansi Resmi Perbaikan Bug 30 Hari Kalender Penuh",
    ],
    techStack: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Cloud VPS", "SEO Schema"],
    relatedProjectIds: ["yuwanyie-picnic", "bhumi"],
    faqs: [
      {
        q: "Apa bedanya Jasa Website Premium dengan jasa website murah berbasis WordPress template?",
        a: "Website kami dibangun menggunakan stack modern Next.js & TypeScript tanpa plugin berlebihan yang rentan diretas atau lemot. Hasilnya jauh lebih cepat dibuka di HP, desain lebih eksklusif, skor SEO Google lebih kuat, dan mudah dikembangkan menjadi aplikasi bisnis di masa depan.",
      },
      {
        q: "Apakah saya sudah harus menyiapkan teks dan foto sebelum memesan?",
        a: "Tidak wajib sempurna di awal. Cukup kirimkan profil singkat usaha, daftar layanan atau produk, serta foto yang tersedia, lalu kami bantu menyusun struktur teks (copywriting) agar lebih profesional dan menjual.",
      },
      {
        q: "Bagaimana skema pembayaran pembuatannya?",
        a: "Tersedia skema 2 tahap yang aman dan transparan: DP 50% di awal setelah ruang lingkup disepakati, dan pelunasan 50% setelah website selesai diuji di server staging serta disetujui oleh Anda.",
      },
      {
        q: "Apakah setelah selesai saya mendapatkan akses penuh ke website dan source code?",
        a: "Ya, 100% hak milik Anda. Seluruh kode sumber, akun domain, dan aset desain diserahkan penuh tanpa biaya royalti terikat.",
      },
    ],
    waMessage:
      "Halo Mas Julhan, saya tertarik konsultasi Jasa Website Premium untuk company profile / bisnis saya.",
  },
  {
    slug: "jasa-pembuatan-aplikasi",
    serviceId: "dashboard",
    navLabel: "Jasa Pembuatan Aplikasi",
    badge: "Custom Web App, POS & Operations System",
    seoTitle: "Jasa Pembuatan Aplikasi Web Custom, Sistem Kasir & Dashboard Operasional",
    seoDescription:
      "Jasa pembuatan aplikasi web custom sesuai alur bisnis: sistem kasir (POS), manajemen inventaris & stok, portal instansi, dashboard analitik real-time, integrasi API, dan ekspor laporan Excel/PDF otomatis.",
    keywords: [
      "Jasa Pembuatan Aplikasi",
      "Jasa Pembuatan Aplikasi Web",
      "Jasa Sistem Informasi Custom",
      "Jasa Aplikasi Kasir dan Inventaris",
      "Dashboard Operasional Perusahaan",
      "Full Stack Developer Indonesia",
    ],
    h1Main: "Jasa Pembuatan Aplikasi Web Custom",
    h1Highlight: "Sesuai Alur Operasional Bisnis.",
    heroSubtitle:
      "Gantikan pencatatan Excel yang tercecer menjadi satu aplikasi web terpusat, aman, dan real-time. Berpengalaman membangun sistem skala kampus yang mengelola 25.000+ baris data aktif secara stabil.",
    targetAudience: "Perusahaan Menengah, Distributor, Kantor Operasional, Instansi, & Startup Berkembang",
    priceLabel: "Mulai Rp 6.000.000",
    originalPrice: "Rp 10.000.000",
    priceSubtext: "Skema termin 2 atau 3 tahap milestone, arsitektur scalable & pelatihan staf lengkap",
    timeline: "30 - 60 Hari Kerja",
    warranty: "Garansi Resmi 60 Hari",
    painPoints: [
      "Proses kerja harian masih mengandalkan banyak file spreadsheet terpisah yang rawan salah input dan selisih stok/keuangan.",
      "Software siap pakai (SaaS) di pasaran fiturnya terlalu kaku, tidak cocok dengan SOP perusahaan, dan biaya per user makin mahal.",
      "Pimpinan kesulitan memantau laporan penjualan, kinerja tim, atau data operasional secara real-time tanpa menunggu rekap manual.",
      "Tidak ada pembagian hak akses yang jelas antar admin, kasir, staf gudang, dan manajer.",
    ],
    solutions: [
      "Aplikasi dibangun 100% mengikuti SOP dan alur bisnis unik perusahaan Anda tanpa fitur mubazir.",
      "Arsitektur database relasional PostgreSQL + Prisma ORM yang kokoh menangani puluhan ribu transaksi dan data tanpa lambat.",
      "Sistem Hak Akses Bertingkat (RBAC) sehingga tiap divisi hanya bisa melihat dan mengubah data sesuai kewenangannya.",
      "Dashboard grafik analitik real-time + ekspor laporan otomatis sekali klik ke format Excel dan PDF resmi.",
    ],
    deliverables: [
      "Riset Alur Kerja & Perancangan Skema Database Relasional (PostgreSQL + Prisma ORM)",
      "Aplikasi Web Custom Berkecepatan Tinggi dengan Tabel Data Pencarian, Sorting & Filter Canggih",
      "Sistem Autentikasi Aman & Manajemen Hak Akses Bertingkat (Super Admin, Manajer, Staf/Kasir)",
      "Dashboard Analitik & Grafik Visual Real-time (Omzet, Stok, Kinerja Operasional)",
      "Fitur Ekspor Laporan Otomatis ke Format Excel (.xlsx) & Dokumen PDF Resmi",
      "Integrasi API Eksternal (Payment Gateway QRIS/VA, Notifikasi Email/WhatsApp, atau Sistem Lain)",
      "Pelatihan Langsung Pengoperasian Sistem untuk Staf & Dokumentasi Teknis Lengkap",
      "Garansi Resmi Perbaikan Bug & Keandalan Sistem 60 Hari Kalender Penuh",
    ],
    techStack: ["Next.js 15", "TypeScript", "PostgreSQL", "Prisma ORM", "TanStack Table", "Recharts"],
    relatedProjectIds: ["cdu-portal", "panenkita"],
    faqs: [
      {
        q: "Apakah bisa membangun aplikasi yang terhubung sekaligus antara Web Admin dan Aplikasi Mobile?",
        a: "Bisa. Kami juga menyediakan paket Bundle Ekosistem Web + Aplikasi Mobile Flutter yang berjalan pada satu database PostgreSQL dan backend REST API terpadu secara real-time.",
      },
      {
        q: "Bagaimana jika kebutuhan fitur perusahaan kami cukup kompleks?",
        a: "Kami menerapkan skema pengerjaan bertahap (Milestone: 30% DP, 40% setelah demo fitur inti disetujui, 30% saat serah terima) sehingga Anda dapat memantau progres aplikasi secara transparan di setiap tahap.",
      },
      {
        q: "Apakah kerahasiaan data perusahaan kami terjamin?",
        a: "Sangat terjamin. Kami siap menandatangani perjanjian kerahasiaan (NDA) sebelum akses data diberikan, dan seluruh database maupun source code menjadi 100% hak milik perusahaan Anda.",
      },
      {
        q: "Bagaimana jika ke depannya kami butuh penambahan modul fitur baru?",
        a: "Kode kami tulis dengan standar arsitektur bersih (clean code) dan TypeScript strict sehingga sangat mudah di-maintain atau ditambahkan modul baru, baik oleh tim kami melalui paket Dedicated Care maupun tim internal Anda.",
      },
    ],
    waMessage:
      "Halo Mas Julhan, saya ingin konsultasi Jasa Pembuatan Aplikasi Web Custom untuk kebutuhan operasional bisnis/instansi kami.",
  },
  {
    slug: "jasa-aplikasi-mobile",
    serviceId: "mobile-app",
    navLabel: "Jasa Aplikasi Mobile",
    badge: "Cross-Platform Mobile App (Flutter)",
    seoTitle: "Jasa Aplikasi Mobile Android & iOS (Flutter) - Siap Rilis Play Store",
    seoDescription:
      "Jasa pembuatan aplikasi mobile Android & iOS berbasis Flutter dengan performa native 60fps, UI/UX modern, notifikasi push Firebase, mode offline, integrasi REST API, hingga publikasi ke Google Play Store.",
    keywords: [
      "Jasa Aplikasi Mobile",
      "Jasa Pembuatan Aplikasi Android",
      "Jasa Aplikasi Flutter Indonesia",
      "Developer Flutter Profesional",
      "Jasa Buat Aplikasi Play Store",
      "Mobile App Developer Sukabumi",
    ],
    h1Main: "Jasa Aplikasi Mobile Android & iOS",
    h1Highlight: "Berbasis Flutter Performa Native.",
    heroSubtitle:
      "Hadirkan bisnis Anda langsung di genggaman pelanggan dengan aplikasi smartphone modern berbasis Flutter. Dilengkapi animasi mulus 60fps, notifikasi push real-time, dukungan mode offline, dan siap rilis ke Google Play Store.",
    targetAudience: "Startup Digital, Aplikasi Konsumen/Member, Petugas Lapangan, Komunitas, & Agritech/Commerce",
    priceLabel: "Mulai Rp 7.500.000",
    originalPrice: "Rp 12.000.000",
    priceSubtext: "Termasuk desain UI/UX mobile, integrasi API, build APK/AAB produksi & panduan rilis Play Store",
    timeline: "30 - 60 Hari Kerja",
    warranty: "Garansi Resmi 60 Hari",
    painPoints: [
      "Biaya pengembangan membengkak 2x lipat jika harus membuat dua kode terpisah untuk Android dan iOS.",
      "Aplikasi mobile terasa patah-patah (lag), tampilan tidak konsisten di berbagai ukuran layar HP, atau sering force-close.",
      "Kesulitan menghubungkan aplikasi HP dengan server backend, database, atau notifikasi real-time ke pengguna.",
      "Bingung melewati proses review dan kebijakan publikasi aplikasi di Google Play Console.",
    ],
    solutions: [
      "Satu basis kode Flutter modern untuk Android & iOS sehingga hemat waktu dan biaya hingga 40% dengan performa tetap mulus 60fps.",
      "State management terstruktur (Provider / BLoC) dan pengujian di berbagai rasio layar smartphone agar bebas crash.",
      "Integrasi penuh dengan RESTful API backend, Firebase Push Notification, pembayaran digital, serta penyimpanan lokal (offline mode).",
      "Pendampingan menyeluruh mulai dari pembuatan bundle produksi (APK/AAB) hingga rilis resmi di Google Play Store.",
    ],
    deliverables: [
      "Desain UI/UX Mobile Modern yang Diimplementasikan Langsung dengan Tampilan Native & Mulus 60fps",
      "Build Produksi Android Lengkap (APK Testing & Android App Bundle / AAB Siap Publikasi)",
      "Pendampingan Pendaftaran Akun Developer & Publikasi ke Google Play Store",
      "Sistem Autentikasi Akun (Login, Register, Profil) & Koneksi RESTful API Backend",
      "Integrasi Firebase Push Notifications Real-time (Notifikasi Transaksi, Promo, & Pengingat ke HP)",
      "Mode Akses Offline (Caching Data Lokal) agar Aplikasi Tetap Responsif Saat Sinyal Lemah",
      "Pengujian Fungsionalitas Menyeluruh di Berbagai Tipe & Ukuran Layar Smartphone",
      "100% Hak Milik Source Code Repository & Garansi Resmi Perbaikan Bug 60 Hari Kalender",
    ],
    techStack: ["Flutter", "Dart", "Firebase", "REST API", "Provider / BLoC", "PostgreSQL"],
    relatedProjectIds: ["panenkita", "cdu-portal"],
    faqs: [
      {
        q: "Kenapa menggunakan Flutter untuk pembuatan aplikasi mobile?",
        a: "Flutter (dikembangkan oleh Google) memungkinkan kami membangun aplikasi Android dan iOS dari satu codebase dengan performa kompilasi native 60fps, tampilan modern, serta biaya pengembangan dan perawatan yang jauh lebih efisien.",
      },
      {
        q: "Apakah termasuk pembuatan backend API dan dashboard admin web?",
        a: "Jika Anda sudah memiliki backend API sendiri, aplikasi Flutter bisa langsung dihubungkan ke sana. Jika belum punya, kami juga bisa membangunnya sekalian melalui paket Bundle Ekosistem Web + Mobile App agar semua terintegrasi penuh.",
      },
      {
        q: "Apakah dibantu sampai aplikasi tampil di Google Play Store?",
        a: "Ya! Kami bantu menyiapkan aset store, file AAB produksi bertanda tangan (signed bundle), kebijakan privasi aplikasi, hingga proses submit ke Google Play Console milik Anda.",
      },
      {
        q: "Apakah tersedia layanan pemeliharaan & update versi Play Store setelah rilis?",
        a: "Tersedia. Melalui layanan Virtual IT Department kami, update kompatibilitas SDK Android, pemeliharaan Flutter, perbaikan bug, dan rilis versi baru ke Play Store dapat ditangani secara rutin setiap bulan.",
      },
    ],
    waMessage:
      "Halo Mas Julhan, saya ingin konsultasi Jasa Aplikasi Mobile (Android/iOS Flutter) untuk proyek aplikasi saya.",
  },
  {
    slug: "jasa-toko-online-qris",
    serviceId: "ecommerce",
    navLabel: "Jasa Toko Online QRIS",
    badge: "Independent E-Commerce & Auto Checkout",
    seoTitle: "Jasa Pembuatan Toko Online Mandiri dengan Pembayaran QRIS Otomatis",
    seoDescription:
      "Jasa pembuatan website toko online e-commerce mandiri tanpa potongan komisi marketplace. Dilengkapi katalog produk & varian, keranjang belanja, pembayaran QRIS & Virtual Account otomatis, serta dashboard stok.",
    keywords: [
      "Jasa Toko Online QRIS",
      "Jasa Website Toko Online",
      "Pembuatan E-Commerce Mandiri",
      "Website Jualan Online Tanpa Komisi",
      "Integrasi Payment Gateway Midtrans Xendit",
      "Toko Online Next.js Indonesia",
    ],
    h1Main: "Jasa Toko Online Mandiri dengan",
    h1Highlight: "Checkout QRIS Otomatis.",
    heroSubtitle:
      "Miliki website toko online brand Anda sendiri tanpa potongan biaya admin marketplace yang makin tinggi. Pelanggan pilih varian produk, checkout cepat via QRIS & Transfer Bank otomatis, stok langsung terpotong akurat.",
    targetAudience: "Brand Fashion, Kuliner Kemasan, Skincare, Retail, Produk Digital, & UMKM Berkembang",
    priceLabel: "Mulai Rp 5.800.000",
    originalPrice: "Rp 9.500.000",
    priceSubtext: "Tanpa potongan komisi per produk dari kami, dilengkapi database PostgreSQL & SEO tiap halaman produk.",
    timeline: "30 - 60 Hari Kerja",
    warranty: "Garansi Resmi 60 Hari",
    painPoints: [
      "Margin keuntungan terus tergerus oleh biaya admin dan potongan komisi marketplace yang terus naik.",
      "Admin CS kewalahan membalas chat satu per satu untuk cek stok, hitung total belanja, dan cek mutasi transfer manual.",
      "Di marketplace, produk Anda langsung disandingkan dengan kompetitor banting harga di halaman yang sama.",
      "Data pelanggan sepenuhnya dikuasai platform sehingga sulit melakukan promosi ulang (repeat order) ke pembeli lama.",
    ],
    solutions: [
      "Etalase toko online eksklusif milik brand Anda sendiri dengan domain resmi, bebas dari perang harga di halaman produk Anda.",
      "Checkout otomatis 24 jam via QRIS, Virtual Account Bank, dan E-Wallet (Midtrans / Xendit) tanpa perlu cek bukti transfer manual.",
      "Katalog produk dinamis lengkap dengan varian ukuran/warna, filter cepat, keranjang belanja, dan notifikasi email pesanan.",
      "Optimasi Meta SEO di setiap halaman produk agar produk unggulan Anda mudah ditemukan calon pembeli langsung dari Google.",
    ],
    deliverables: [
      "Katalog Produk Dinamis dengan Kategori, Filter Harga/Varian, & Pencarian Instan",
      "Halaman Detail Produk Lengkap (Galeri Foto Tajam, Pilihan Varian, Deskripsi, & Stok Real-time)",
      "Sistem Keranjang Belanja (Cart) & Formulir Checkout Pengiriman yang Ringkas di Smartphone",
      "Integrasi Payment Gateway Otomatis (QRIS Dinamis, Virtual Account Bank, & E-Wallet)",
      "Notifikasi Status Pesanan Otomatis ke Email Pelanggan & Dashboard Admin",
      "Dashboard Admin Toko (Kelola Produk, Update Stok, Proses Pesanan, & Rekap Pendapatan)",
      "Optimasi Meta SEO Tiap Halaman Produk & Verifikasi Google Search Console",
      "Database Cloud PostgreSQL Aman, Pelatihan Admin Toko, & Garansi Bug 60 Hari Kalender",
    ],
    techStack: ["Next.js 15", "TypeScript", "PostgreSQL", "Prisma ORM", "Midtrans / Xendit", "Tailwind CSS"],
    relatedProjectIds: ["yuwanyie-picnic", "panenkita"],
    faqs: [
      {
        q: "Payment gateway apa saja yang didukung untuk pembayaran QRIS otomatis?",
        a: "Kami mendukung integrasi resmi dengan Midtrans maupun Xendit (QRIS, BCA/Mandiri/BNI/BRI Virtual Account, GoPay, ShopeePay, OVO, hingga Kartu Kredit) yang langsung masuk ke rekening bisnis Anda.",
      },
      {
        q: "Apakah saya bisa menambah atau mengedit ratusan produk sendiri nanti?",
        a: "Tentu saja. Dashboard Admin kami lengkapi dengan formulir manajemen produk, upload foto, pengaturan varian, dan kontrol stok yang sangat mudah digunakan tanpa keahlian teknis.",
      },
      {
        q: "Apakah toko online ini bisa dipadukan dengan tombol order via WhatsApp juga?",
        a: "Bisa sekali. Selain checkout pembayaran otomatis QRIS, kita dapat menambahkan opsi 'Tanya / Pesan via WhatsApp' pada halaman produk bagi pelanggan yang ingin berkonsultasi lebih dulu.",
      },
      {
        q: "Berapa lama proses pembuatan website toko online mandiri?",
        a: "Estimasi pengerjaan berkisar antara 30 hingga 60 hari kerja tergantung kompleksitas fitur (seperti integrasi ongkir otomatis, voucher diskon, atau sistem reseller/member).",
      },
    ],
    waMessage:
      "Halo Mas Julhan, saya tertarik konsultasi Jasa Pembuatan Toko Online Mandiri dengan pembayaran QRIS otomatis untuk brand saya.",
  },
  {
    slug: "bundle-web-dan-aplikasi-mobile",
    serviceId: "bundle-app",
    navLabel: "Bundle Web + Mobile App",
    badge: "Unified Ecosystem: Web Portal + Flutter Mobile",
    seoTitle: "Jasa Bundle Website + Aplikasi Mobile Flutter dalam Satu Database Terpadu",
    seoDescription:
      "Paket all-in-one pembuatan website Next.js, dashboard admin operasional, dan aplikasi mobile Android Flutter dalam satu backend API dan database PostgreSQL terpadu dengan garansi resmi 90 hari.",
    keywords: [
      "Paket Website dan Aplikasi Mobile",
      "Jasa Web dan Aplikasi Android",
      "Ekosistem Web Mobile Flutter",
      "Jasa Aplikasi Startup Indonesia",
      "Full Stack Web and Mobile Developer",
    ],
    h1Main: "Bundle Ekosistem Website &",
    h1Highlight: "Aplikasi Mobile Flutter Terpadu.",
    heroSubtitle:
      "Solusi terlengkap dari satu tim terpadu: website publik, dashboard admin web, dan aplikasi mobile Android Flutter yang saling tersinkronisasi secara real-time dalam satu backend API dan database cloud.",
    targetAudience: "Bisnis Berkembang, Startup Agritech/Fintech/F&B, & Perusahaan Komersial",
    priceLabel: "Mulai Rp 13.000.000",
    originalPrice: "Rp 19.500.000",
    priceSubtext: "Lebih hemat dibanding memesan terpisah, dilengkapi sistem desain konsisten & garansi resmi 90 hari.",
    timeline: "45 - 90 Hari Kerja",
    warranty: "Garansi Resmi 90 Hari",
    painPoints: [
      "Menggunakan vendor web dan vendor aplikasi mobile yang berbeda sering membuat integrasi API bentrok dan jadwal proyek molor.",
      "Data transaksi antara aplikasi HP pelanggan dan panel admin kantor tidak sinkron secara real-time.",
      "Tampilan visual website dan aplikasi mobile terlihat tidak seragam sehingga menurunkan kesan profesional brand.",
      "Biaya pengembangan membengkak jika harus membangun dua backend dan dua database secara terpisah.",
    ],
    solutions: [
      "Satu arsitektur RESTful API dan database PostgreSQL terpadu untuk melayani website publik, dashboard admin, sekaligus aplikasi Flutter.",
      "Unified Design System memastikan identitas visual, warna, dan pengalaman pengguna 100% konsisten di web maupun smartphone.",
      "Integrasi pembayaran QRIS dinamis, Virtual Account, dan notifikasi in-app real-time berjalan serentak di kedua platform.",
      "Dikerjakan oleh satu tim terpadu dengan skema milestone transparan, pelatihan staf, dan garansi bug penuh 90 hari kalender.",
    ],
    deliverables: [
      "Website Publik Modern (Next.js 15) + Aplikasi Mobile Android (Flutter) Siap Produksi",
      "Satu Backend RESTful API Terpadu & Database Cloud PostgreSQL (Prisma ORM / Supabase)",
      "Dashboard Admin Web untuk Memantau Seluruh Transaksi, Pengguna, & Analitik Real-time",
      "Unified Design System (UI/UX Konsisten antara Aplikasi Mobile dan Website)",
      "Setup Domain Resmi, Cloud VPS Deployment, & Pendampingan Rilis ke Google Play Store",
      "Integrasi Payment Gateway QRIS Dinamis & Transfer Bank Otomatis di Web & Mobile",
      "Sistem Notifikasi In-App & Push Notification Real-time untuk Update Transaksi",
      "Pelatihan Tim Operasional, 100% Hak Milik Source Code, & Garansi Resmi 90 Hari Kalender",
    ],
    techStack: ["Next.js 15", "Flutter", "Express.js", "PostgreSQL", "Supabase", "Prisma ORM"],
    relatedProjectIds: ["panenkita", "cdu-portal"],
    faqs: [
      {
        q: "Mengapa paket bundle lebih hemat dibanding membuat website dan aplikasi secara terpisah?",
        a: "Karena backend server, skema database, sistem autentikasi, dan integrasi pembayaran cukup dibangun sekali lalu dipakai bersama oleh website dan aplikasi Flutter. Selain lebih hemat biaya, integrasinya juga jauh lebih stabil.",
      },
      {
        q: "Bagaimana alur pengerjaan dan pembayarannya untuk proyek skala bundle ini?",
        a: "Kami menggunakan skema 3 tahap milestone yang aman: 30% DP awal setelah kesepakatan spesifikasi, 40% setelah demo fitur inti web dan mobile disetujui, serta 30% pelunasan saat serah terima dan rilis produksi.",
      },
      {
        q: "Apakah setelah rilis tim kami akan diajari cara mengelola sistemnya?",
        a: "Ya, sudah termasuk sesi pelatihan operasional untuk admin web dan aplikasi mobile, dokumentasi panduan, serta garansi resmi perbaikan bug selama 90 hari kalender penuh.",
      },
    ],
    waMessage:
      "Halo Mas Julhan & Tim, saya tertarik konsultasi paket Bundle Ekosistem Website + Aplikasi Mobile Flutter untuk bisnis kami.",
  },
  {
    slug: "jasa-redesign-optimasi-website",
    serviceId: "redesign-opt",
    navLabel: "Renovasi & Optimasi Website",
    badge: "Website Redesign & Speed Optimization",
    seoTitle: "Jasa Redesign & Optimasi Kecepatan Website Lama ke Next.js",
    seoDescription:
      "Jasa renovasi tampilan website lama (WordPress/PHP jadul) menjadi modern, responsif di smartphone, bebas lemot dengan skor Core Web Vitals tinggi, serta struktur SEO Google yang rapi.",
    keywords: [
      "Jasa Redesign Website",
      "Jasa Optimasi Kecepatan Website",
      "Migrasi WordPress ke Next.js",
      "Perbaikan Tampilan Website Lama",
      "Optimasi SEO Website Bisnis",
    ],
    h1Main: "Renovasi & Optimasi Kecepatan",
    h1Highlight: "Website Lama Anda.",
    heroSubtitle:
      "Website lama terasa lambat, tampilan berantakan di HP, atau sulit muncul di Google? Kami rombak total menggunakan arsitektur Next.js modern agar tampil segar, loading instan, dan jauh lebih mudah menghasilkan prospek.",
    targetAudience: "Pemilik Website Lama (WordPress/PHP Jadul) yang Ingin Tampil Modern & Cepat",
    priceLabel: "Mulai Rp 2.000.000",
    originalPrice: "Rp 3.500.000",
    priceSubtext: "Tanpa mengganti nama domain lama Anda, migrasi aman tanpa kehilangan trafik yang sudah ada.",
    timeline: "± 15 Hari Kerja",
    warranty: "Garansi Resmi 30 Hari",
    painPoints: [
      "Website lama memuat lebih dari 5 detik di smartphone sehingga calon pelanggan langsung pergi sebelum halaman terbuka.",
      "Desain terlihat ketinggalan zaman, teks terlalu kecil atau terpotong saat dibuka di layar HP.",
      "Website berbasis CMS lama penuh plugin berat yang sering error, rentan diretas, atau muncul pesan peringatan keamanan SSL.",
      "Struktur metadata SEO dan link halaman berantakan sehingga peringkat di Google terus turun.",
    ],
    solutions: [
      "Redesign antarmuka total menjadi bersih, elegan, dan responsif sempurna di seluruh ukuran layar.",
      "Migrasi kode usang ke framework modern Next.js 15 & Tailwind CSS dengan optimasi aset gambar WebP/AVIF.",
      "Perbaikan penuh SEO teknis (Metadata, Canonical URL, Redirect 301 agar peringkat lama tidak hilang, Sitemap, & JSON-LD).",
      "Deployment ke Cloud VPS cepat lengkap dengan sertifikat keamanan SSL aktif dan garansi perbaikan bug 30 hari.",
    ],
    deliverables: [
      "Redesign Antarmuka Visual Modern, Bersih, & Nyaman Diakses di Smartphone",
      "Pembersihan Kode Usang & Migrasi ke Stack Modern (Next.js 15 & TypeScript)",
      "Optimasi Total Kecepatan Muat & Aset Gambar WebP/AVIF (Target Core Web Vitals 95+)",
      "Perbaikan Struktur SEO Teknis (Meta Tags, Canonical, OpenGraph PNG, Sitemap, & Redirect Aman)",
      "Pembaruan Konten, Foto, & Copywriting Bisnis Sesuai Penawaran Terkini",
      "Pemasangan Sertifikat SSL Aktif & Konfigurasi Security Headers Standar Produksi",
      "Pengujian Lintas Browser (Chrome, Safari, Edge) & Berbagai Perangkat Mobile",
      "Migrasi Aman ke Cloud VPS Cepat & Garansi Resmi Perbaikan Bug 30 Hari Kalender",
    ],
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Google Lighthouse", "Cloud VPS"],
    relatedProjectIds: ["yuwanyie-picnic", "bhumi"],
    faqs: [
      {
        q: "Apakah nama domain lama dan link yang sudah terindeks Google akan hilang saat migrasi?",
        a: "Tidak. Kami tetap menggunakan domain resmi Anda dan memasang aturan redirect permanen (301/308) untuk URL lama yang berubah agar peringkat SEO dan pengunjung lama tetap terjaga.",
      },
      {
        q: "Apakah website WordPress lama saya bisa dimigrasikan seluruh kontennya?",
        a: "Bisa. Seluruh teks profil, katalog layanan, foto produk, hingga artikel penting akan kami pindahkan dan rapikan ke struktur baru yang jauh lebih cepat.",
      },
      {
        q: "Berapa lama estimasi proses redesign dan optimasi website?",
        a: "Rata-rata selesai dalam ± 15 hari kerja tergantung jumlah halaman dan pembaruan konten yang diinginkan.",
      },
    ],
    waMessage:
      "Halo Mas Julhan, saya ingin konsultasi Jasa Redesign & Optimasi Kecepatan untuk website lama bisnis saya.",
  },
  {
    slug: "jasa-backend-api-integrasi",
    serviceId: "backend-api",
    navLabel: "Backend API & Integrasi",
    badge: "Backend API & System Integration",
    seoTitle: "Jasa Pembuatan RESTful API Backend & Integrasi Payment Gateway",
    seoDescription:
      "Jasa pengembangan arsitektur RESTful API backend aman dan cepat menggunakan Node.js, Express.js, PostgreSQL, Prisma ORM, autentikasi JWT, integrasi QRIS Midtrans/Xendit, serta dokumentasi Swagger/Postman.",
    keywords: [
      "Jasa Pembuatan API Backend",
      "Jasa Integrasi Payment Gateway QRIS",
      "Backend Developer Node.js PostgreSQL",
      "Jasa Integrasi Sistem Midtrans Xendit",
      "RESTful API Developer Indonesia",
    ],
    h1Main: "Pembuatan API Backend &",
    h1Highlight: "Integrasi Sistem Aman.",
    heroSubtitle:
      "Bangun fondasi server dan database yang tangguh, cepat, serta terukur. Siap dihubungkan ke aplikasi mobile Flutter, website frontend, sistem kasir, hingga integrasi otomatis payment gateway dan cloud storage.",
    targetAudience: "Tim Frontend/Mobile, Perusahaan yang Butuh Integrasi Pembayaran, & Startup Digital",
    priceLabel: "Mulai Rp 4.500.000",
    originalPrice: "Rp 7.500.000",
    priceSubtext: "Termasuk desain skema PostgreSQL, dokumentasi Swagger/Postman lengkap & garansi 60 hari.",
    timeline: "15 - 30 Hari Kerja",
    warranty: "Garansi Resmi 60 Hari",
    painPoints: [
      "Endpoint API lambat saat data mulai menumpuk karena query database tidak teroptimasi dan kurang indexing.",
      "Celah keamanan pada autentikasi token, validasi input lemah, atau webhook pembayaran rawan dimanipulasi.",
      "Tim frontend atau mobile kesulitan mengintegrasikan API karena tidak ada dokumentasi endpoint yang jelas dan konsisten.",
      "Kesulitan menghubungkan pembayaran QRIS/Virtual Account otomatis atau upload file aman ke cloud storage.",
    ],
    solutions: [
      "Perancangan skema database relasional PostgreSQL + Prisma ORM dengan indexing presisi agar latensi API tetap rendah.",
      "Keamanan berlapis mencakup autentikasi JWT + Refresh Token, validasi skema ketat, rate limiting, CORS, dan verifikasi signature webhook.",
      "Integrasi rapi dengan payment gateway (Midtrans/Xendit: QRIS, VA, E-Wallet) serta layanan cloud storage/CDN.",
      "Dokumentasi API interaktif (Swagger / Postman Collection) sehingga tim frontend atau mobile dapat langsung melakukan integrasi tanpa hambatan.",
    ],
    deliverables: [
      "Arsitektur RESTful API Terstruktur (Node.js / Express.js / TypeScript) dengan Validasi Ketat",
      "Desain Skema Database Relasional PostgreSQL / Supabase + Optimasi Indeks Query",
      "Sistem Autentikasi JWT Aman (Login, Register, Refresh Token, & Role-Based Access Control)",
      "Integrasi Payment Gateway Otomatis (QRIS, Virtual Account Bank, E-Wallet, & Webhook Verifikasi)",
      "Integrasi Cloud Storage & CDN untuk Upload, Kompresi, & Distribusi File Aman",
      "Middleware Keamanan Produksi (Rate Limiting, CORS Policy, Helmet, & Sanitasi Input)",
      "Dokumentasi Endpoint Lengkap & Interaktif (Postman Collection / Swagger OpenAPI)",
      "100% Hak Milik Source Code & Garansi Keandalan Sistem 60 Hari Kalender Penuh",
    ],
    techStack: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "Prisma ORM", "Supabase", "Redis"],
    relatedProjectIds: ["cdu-portal", "panenkita"],
    faqs: [
      {
        q: "Apakah bisa hanya memesan integrasi Payment Gateway (QRIS/Midtrans/Xendit) ke sistem kami yang sudah ada?",
        a: "Bisa. Kami melayani baik pembuatan backend API dari nol maupun penambahan modul integrasi pembayaran, webhook, dan optimasi database pada sistem yang sudah berjalan.",
      },
      {
        q: "Apakah tim developer internal kami akan mendapatkan dokumentasi API lengkap?",
        a: "Ya, setiap endpoint dilengkapi dokumentasi Swagger / Postman Collection lengkap dengan contoh request, response sukses, hingga format error agar langsung siap pakai.",
      },
      {
        q: "Bagaimana standar keamanan yang diterapkan pada backend API?",
        a: "Kami menerapkan enkripsi password standar industri (bcrypt/argon2), proteksi JWT + Refresh Token, validasi input (Zod), pembatasan request (rate limiting), serta validasi cryptographic signature pada setiap webhook pembayaran.",
      },
    ],
    waMessage:
      "Halo Mas Julhan, saya ingin konsultasi Jasa Pembuatan API Backend & Integrasi Sistem untuk proyek kami.",
  },
];

export function getNicheServiceBySlug(slug: string): NicheServicePageData | undefined {
  return nicheServicesData.find((item) => item.slug === slug);
}

export function getNicheSlugByServiceId(serviceId: string): string | undefined {
  return nicheServicesData.find((item) => item.serviceId === serviceId)?.slug;
}
