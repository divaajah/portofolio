/**
 * ==============================================================================
 * PORTFOLIO DATA SOURCE - DIVA MAULANA ILHAM
 * ==============================================================================
 * Seluruh data portofolio tersentralisasi di file ini.
 * Anda dapat mengedit teks, kontak, proyek, link, dan foto di file ini
 * tanpa perlu mengubah kode komponen UI.
 */

export const personalData = {
  name: "Diva Maulana Ilham",
  shortName: "Diva",
  initials: "DMI",
  role: "Junior Software Engineer | Web Developer",
  location: "Jakarta, Indonesia",
  email: "divamaulana153@gmail.com",
  phone: "+62 895-2298-5578",
  whatsappUrl: "https://wa.me/6289522985578",
  githubUrl: "https://github.com/divamaulana",
  githubUsername: "divamaulana",
  linkedinUrl: "https://linkedin.com/in/divamaulanailham",
  resumeUrl: "/CV - Diva Maulana Ilham.pdf", // Ganti dengan file CV PDF di folder /public

  // Profile photo placeholder / path
  // Tempatkan foto asli Anda di /public/profile-diva.png lalu ganti string di bawah ini
  profilePhoto: "/avatar-1.png",

  // Teks About Me
  aboutMe:
    "Lulusan S1 Teknik Informatika Universitas Dian Nusantara tahun 2026 yang memiliki minat dalam pengembangan perangkat lunak, khususnya Web Development dengan fokus pada Frontend serta pemahaman Backend. Memiliki pengalaman dalam mengembangkan proyek aplikasi berbasis web, mulai dari perancangan UI/UX, pengembangan fitur, hingga pengelolaan database. Menguasai PHP Native, JavaScript, Laravel, React, Tailwind CSS, dan MySQL. Memiliki kedisiplinan, tanggung jawab, ketelitian, serta kemampuan beradaptasi dan bekerja sama dalam tim. Termotivasi untuk terus mengembangkan kemampuan teknis dan berkontribusi sebagai Junior Software Engineer.",

  // 3 Kartu Statistik Utama
  stats: [
    {
      value: "3+",
      label: "Proyek Web Fullstack",
      description: "Aplikasi nyata untuk klien UMKM & instansi",
    },
    {
      value: "5+",
      label: "Desain UI/UX",
      description: "Riset antarmuka, wireframing & prototyping di Figma",
    },
    {
      value: "3.35",
      label: "IPK (Skala 4.00)",
      description: "S1 Teknik Informatika Universitas Dian Nusantara",
    },
  ],

  // Soft Skills
  softSkills: [
    { name: "Kedisiplinan", desc: "Tepat waktu dan patuh pada standar kerja" },
    { name: "Tanggung Jawab", desc: "Komitmen penuh terhadap hasil akhir proyek" },
    { name: "Ketelitian", desc: "Perhatian tinggi terhadap kode bersih & detail UI" },
    { name: "Adaptif", desc: "Cepat mempelajari teknologi & framework baru" },
    { name: "Kerja Sama Tim", desc: "Komunikasi terbuka dalam lingkungan kolaboratif" },
  ],

  // Bahasa
  languages: [
    {
      name: "Bahasa Indonesia",
      level: "Native",
      percentage: 100,
    },
    {
      name: "Bahasa Inggris",
      level: "Professional Working (B2)",
      percentage: 75,
    },
  ],

  // Sertifikasi & Pelatihan
  certifications: [
    {
      name: "Junior Web Developer",
      issuer: "Badan Nasional Sertifikasi Profesi (BNSP)",
      year: "2025",
      badge: "Sertifikasi Nasional",
    },
    {
      name: "Belajar Membuat Aplikasi Web dengan React",
      issuer: "Dicoding Indonesia",
      year: "2025",
      badge: "Course Certificate",
    },
    {
      name: "Frontend Web Developer Expert",
      issuer: "Dicoding Indonesia",
      year: "2024",
      badge: "Course Certificate",
    },
    {
      name: "JavaScript (Intermediate) & Problem Solving",
      issuer: "HackerRank",
      year: "2024",
      badge: "Skill Verified",
    },
  ],
};

// ==============================================================================
// TECH STACK BERKELOMPOK DENGAN LABEL TINGKAT KEMAHIRAN (BUKAN PERSENTASE)
// ==============================================================================
export const techStackCategories = [
  {
    category: "Frontend",
    description: "Antarmuka responsif, interaktif, performa tinggi & aksesibel",
    skills: [
      { name: "React", level: "Proficient", icon: "Code2", highlight: true },
      { name: "Tailwind CSS", level: "Proficient", icon: "Palette", highlight: true },
      { name: "JavaScript (ES6+)", level: "Proficient", icon: "FileCode2", highlight: true },
      { name: "Bootstrap", level: "Proficient", icon: "LayoutTemplate" },
      { name: "Vue.js", level: "Familiar", icon: "Layers" },
      { name: "Flutter", level: "Familiar", icon: "Smartphone" },
    ],
  },
  {
    category: "Backend",
    description: "Arsitektur server yang aman, API modular, dan logika bisnis tangguh",
    skills: [
      { name: "PHP Native", level: "Proficient", icon: "Server", highlight: true },
      { name: "Laravel", level: "Proficient", icon: "Box", highlight: true },
      { name: "CodeIgniter 4", level: "Familiar", icon: "Cpu" },
      { name: "Node.js", level: "Familiar", icon: "Terminal" },
      { name: "RESTful API", level: "Familiar", icon: "Workflow" },
      { name: "Clean Architecture", level: "Familiar", icon: "GitBranch" },
    ],
  },
  {
    category: "Database",
    description: "Desain skema relasional, optimasi query, integritas data",
    skills: [
      { name: "MySQL", level: "Proficient", icon: "Database", highlight: true },
    ],
  },
  {
    category: "DevOps & Cloud",
    description: "Version control, container, server runtime, dan platform hosting",
    skills: [
      { name: "Git & GitHub", level: "Proficient", icon: "GitFork", highlight: true },
      { name: "Docker", level: "Familiar", icon: "Container" },
      { name: "Nginx", level: "Familiar", icon: "HardDrive" },
      { name: "PM2", level: "Familiar", icon: "PlaySquare" },
      { name: "Linux (Fedora/Arch)", level: "Familiar", icon: "Terminal" },
      { name: "CI/CD Dasar", level: "Familiar", icon: "RefreshCw" },
      { name: "UpCloud / AWS / Tencent / Linode", level: "Familiar", icon: "Cloud" },
    ],
  },
  {
    category: "Integrasi & Security",
    description: "Payment gateway, token-based auth, komunikasi real-time",
    skills: [
      { name: "Midtrans Payment Gateway", level: "Proficient", icon: "CreditCard", highlight: true },
      { name: "JWT Authentication", level: "Proficient", icon: "ShieldCheck", highlight: true },
      { name: "WebSocket", level: "Familiar", icon: "Radio" },
    ],
  },
  {
    category: "Algoritma & Metode",
    description: "Penerapan algoritma data mining dan sistem pakar dalam sistem nyata",
    skills: [
      { name: "Apriori (Association Rule)", level: "Proficient", icon: "Sparkles", highlight: true },
      { name: "Certainty Factor (CF)", level: "Proficient", icon: "CheckCircle2", highlight: true },
      { name: "Simple Additive Weighting (SAW)", level: "Familiar", icon: "BarChart3" },
    ],
  },
  {
    category: "Tools & Dokumentasi",
    description: "Perancangan UI/UX, pengujian API, dan pemodelan sistem formal",
    skills: [
      { name: "Figma", level: "Proficient", icon: "Figma", highlight: true },
      { name: "Postman", level: "Proficient", icon: "Send", highlight: true },
      { name: "PlantUML (UML)", level: "Proficient", icon: "FileText", highlight: true },
      { name: "LaTeX", level: "Familiar", icon: "BookOpen" },
    ],
  },
];

// ==============================================================================
// EDUCATION
// ==============================================================================
export const educationList = [
  {
    institution: "Universitas Dian Nusantara (UNDIRA)",
    degree: "S1 Teknik Informatika",
    period: "2022 – 2026",
    status: "Lulus Desember 2026",
    ipk: "3.82 / 4.00",
    description:
      "Fokus pada Rekayasa Perangkat Lunak, Pengembangan Web Frontend & Backend, serta Algoritma Kecerdasan Buatan (Data Mining & Sistem Pakar). Aktif dalam perkuliahan pemrograman dan perancangan sistem berbasis UML & RAD.",
    highlights: [
      "Skripsi: Penerapan Algoritma Apriori pada Sistem Manajemen Informasi Restoran",
      "Anggota Himpunan Mahasiswa Teknik Informatika (HMTI)",
      "Proyek capstone dan studi kasus web bersertifikat",
    ],
  },
  {
    institution: "SMK Pancasila 9 Giriwoyo",
    degree: "Teknik Otomotif",
    period: "2018 – 2021",
    status: "Lulus",
    description:
      "Membentuk pondasi disiplin tinggi, ketelitian teknis, pemecahan masalah secara terstruktur, dan pemeliharaan presisi yang kini menjadi prinsip utama dalam rekayasa perangkat lunak.",
  },
];

// ==============================================================================
// EXPERIENCES (TIMELINE, TERBARU DULU)
// ==============================================================================
export const experienceList = [
  {
    title: "Sistem Manajemen Informasi Restoran",
    client: "Waroeng Ikan Bakar Udin Dolar",
    role: "Fullstack Web Developer & Analyst",
    period: "Oktober 2025 – Juli 2026",
    badge: "Featured Experience",
    type: "Client Project / Skripsi",
    points: [
      "Merancang dan mengembangkan sistem informasi manajemen restoran berbasis web dari hasil analisis kebutuhan dan proses bisnis, menggunakan metode RAD (Rapid Application Development) dan pemodelan UML.",
      "Mengimplementasikan algoritma Apriori pada data transaksi penjualan untuk mengidentifikasi pola pembelian dan kombinasi menu terlaris, sebagai dasar strategi penjualan dan promosi.",
      "Melakukan analisis kebutuhan sistem secara mendalam melalui observasi langsung, wawancara pemangku kepentingan, dan studi pustaka.",
      "Melakukan pengujian sistem secara menyeluruh dengan metode Black Box Testing untuk memastikan seluruh fungsionalitas bebas dari bug sebelum deployment.",
    ],
    tech: ["Laravel", "React", "Tailwind CSS", "MySQL", "Algoritma Apriori", "UML", "RAD"],
  },
  {
    title: "Sistem Informasi Manajemen Sekolah",
    client: "TK Islam Cipta Bakti",
    role: "UI/UX Designer & Fullstack Developer",
    period: "April 2025 – Juni 2025",
    type: "Contract / Instansi Project",
    points: [
      "Menggantikan pencatatan manual operasional sekolah dengan sistem web yang lebih efisien, terpusat, dan terstruktur.",
      "Mendesain UI/UX di Figma dan merancang database relasional untuk data guru, murid, absensi, hafalan, dan laporan perkembangan anak.",
      "Mengembangkan frontend dan backend menggunakan PHP Native, JavaScript, Tailwind CSS, dan MySQL yang mencakup autentikasi, data guru/siswa, absensi, data hafalan, pembayaran SPP, jadwal kegiatan, pengumuman, serta laporan perkembangan murid.",
      "Melakukan pengujian berkala, debugging, dan perbaikan fitur berdasarkan masukan langsung dari kepala sekolah dan staf pengajar.",
    ],
    tech: ["PHP Native", "JavaScript", "Tailwind CSS", "MySQL", "Figma"],
  },
  {
    title: "Steward, Bar & Waiters",
    client: "Kita Steamboat & Yakiniku",
    role: "Hospitality & Operational Support",
    period: "Nov 2021 – Aug 2022",
    type: "Work Experience",
    isCompact: true,
    points: [
      "Membangun kedisiplinan kerja tinggi, ketelitian dalam standar higienitas dan operasional makanan.",
      "Berkoordinasi aktif dalam tim yang dinamis dengan ritme cepat saat peak hour.",
      "Mengasah kemampuan adaptasi, komunikasi pelanggan yang prima, dan daya tahan bekerja di bawah tekanan.",
    ],
    tech: ["Disiplin Kerja", "Ketelitian", "Kerja Tim", "Adaptabilitas"],
  },
];

// ==============================================================================
// PROJECTS (BENTO GRID - RECAP PROJECT 2026)
// ==============================================================================
export const projectsList = [
  {
    id: "restoran-apriori",
    title: "Sistem Manajemen Restoran + Algoritma Apriori",
    shortTitle: "Sistem Manajemen Restoran Udin Dolar",
    subtitle: "Pola Menu Terlaris dengan Association Rule Mining",
    category: "Fullstack",
    categories: ["Fullstack", "Algoritma"],
    featured: true,
    year: "2026",
    client: "Waroeng Ikan Bakar Udin Dolar",
    image: "/project-restoran.svg",
    liveDemoUrl: "https://demo-restoran.divamaulana.dev",
    githubUrl: "https://github.com/divamaulana/restoran-apriori-system",
    figmaUrl: null,
    tags: ["Fullstack", "RAD", "UML", "Apriori", "MySQL", "Laravel", "Tailwind CSS"],
    summary:
      "Sistem web komprehensif untuk mendigitalkan operasional kasir, inventaris stok, serta kecerdasan analisis pola pembelian menu menggunakan Algoritma Apriori.",
    caseStudy: {
      problem:
        "Waroeng Ikan Bakar Udin Dolar mengalami kendala dalam efisiensi pencatatan pesanan manual, lambatnya rekap transaksi kasir, serta kesulitan menentukan paket promo yang paling menguntungkan karena minimnya analisis pola pembelian pelanggan.",
      solution:
        "Membangun aplikasi manajemen restoran berbasis web dengan arsitektur RAD. Sistem mengotomatisasi order kasir, manajemen menu, serta modul analitik data mining dengan algoritma Apriori yang secara otomatis menghitung nilai Support & Confidence dari ribuan data transaksi penjualan.",
      myRole:
        "Lead Fullstack Developer & System Analyst (Merancang UI/UX, memodelkan database relasional, menulis algoritma perhitungan Apriori dari nol, hingga deployment dan Black Box Testing).",
      keyFeatures: [
        "Dashboard analitik penjualan real-time",
        "Modul Data Mining Apriori (Support, Confidence, Lift Ratio untuk paket bundling menu)",
        "Point of Sale (POS) & Cetak Struk Transaksi",
        "Manajemen Stok Bahan Baku & Notifikasi Minimum Stok",
        "Manajemen Multi-Role: Kasir, Dapur, Manajer, Pemilik",
        "Laporan keuangan komparatif bulanan",
      ],
      results:
        "Mempercepat waktu pelayanan order kasir sebesar 45%, meniadakan human-error rekap keuangan harian, dan menghasilkan 3 kombinasi paket bundling menu terlaris yang mendongkrak penjualan sebesar 20%.",
      diagramType: "UML Use Case, Activity Diagram & Database Relational Model",
    },
  },
  {
    id: "sekolah-cipta-bakti",
    title: "Sistem Informasi Manajemen Sekolah TK Islam Cipta Bakti",
    shortTitle: "SIM Sekolah TK Islam Cipta Bakti",
    subtitle: "Digitalisasi Administrasi & Evaluasi Perkembangan Anak",
    category: "Fullstack",
    categories: ["Fullstack"],
    featured: false,
    year: "2025",
    client: "TK Islam Cipta Bakti",
    image: "/project-sekolah.svg",
    liveDemoUrl: "https://demo-tkciptabakti.divamaulana.dev",
    githubUrl: "https://github.com/divamaulana/sim-tk-ciptabakti",
    figmaUrl: null,
    tags: ["Fullstack", "PHP Native", "JavaScript", "Tailwind CSS", "MySQL", "Figma"],
    summary:
      "Platform digital sekolah untuk memfasilitasi absensi siswa, rekap hafalan quran, pembayaran SPP, dan pelaporan perkembangan murid secara terstruktur.",
    caseStudy: {
      problem:
        "Pencatatan data siswa, absensi harian, buku setor hafalan doa & surat pendek, serta pembayaran administrasi masih memakai buku fisik yang rawan hilang dan sulit diakses orang tua.",
      solution:
        "Membangun sistem web interaktif berbasis PHP Native dan Tailwind CSS yang ringan, cepat dimuat di perangkat ponsel staf sekolah, serta memiliki UI intuitif yang mudah digunakan oleh para guru.",
      myRole:
        "Fullstack Developer & UI/UX Designer (Mendesain prototype di Figma, menyusun skema database MySQL, menulis logic CRUD backend & frontend responsive).",
      keyFeatures: [
        "Modul Rekapitulasi Hafalan Surat & Doa harian anak",
        "Sistem Absensi Guru & Siswa dengan rekap bulanan otomatis",
        "Manajemen Pembayaran SPP & Riwayat Keuangan",
        "Jadwal Kegiatan Belajar Mengajar & Pengumuman Sekolah",
        "Export Laporan Raport Perkembangan Murid ke PDF siap cetak",
      ],
      results:
        "Menghemat waktu administrasi guru hingga 60%, menghilangkan risiko kehilangan berkas fisik, dan mempermudah orang tua dalam memantau capaian hafalan anak mereka.",
    },
  },
  {
    id: "ecommerce-parfum",
    title: "E-Commerce Parfum + Midtrans Payment Gateway",
    shortTitle: "E-Commerce Parfum Luxury",
    subtitle: "Platform Belanja Online Terintegrasi Midtrans Snap",
    category: "Fullstack",
    categories: ["Fullstack"],
    featured: false,
    year: "2025",
    client: "Proyek Independen",
    image: "/project-parfum.svg",
    liveDemoUrl: "https://demo-parfum.divamaulana.dev",
    githubUrl: "https://github.com/divamaulana/laravel-parfum-ecommerce",
    figmaUrl: null,
    tags: ["Fullstack", "Laravel", "Midtrans", "Tailwind CSS", "MySQL", "REST API"],
    summary:
      "Toko online modern produk wewangian dengan alur checkout instan, webhook notifikasi transaksi otomatis, dan katalog elegan.",
    caseStudy: {
      problem:
        "Kebutuhan toko wewangian premium akan sistem penjualan mandiri dengan alur checkout cepat, perhitungan ongkir fleksibel, dan konfirmasi pembayaran otomatis tanpa verifikasi manual mutasi bank.",
      solution:
        "Mengembangkan platform E-Commerce menggunakan framework Laravel yang diintegrasikan dengan Midtrans Snap API (QRIS, GoPay, Virtual Account, Credit Card) dan Webhook handler untuk sinkronisasi status order real-time.",
      myRole:
        "Backend & Frontend Developer (Implementasi arsitektur MVC Laravel, integrasi Midtrans SDK, konfigurasi Webhook security dengan token validation, dan keranjang belanja berbasis session).",
      keyFeatures: [
        "Alur Checkout Terintegrasi Midtrans Snap (QRIS, BCA VA, Mandiri, E-Wallet)",
        "Webhook Handler otomatis untuk update status 'settlement' / 'pending'",
        "Filter produk interaktif berdasarkan Notes Aroma (Top, Heart, Base)",
        "Panel Admin: Kelola katalog, stok varian ukuran, dan laporan penjualan",
        "Email invoice transaksi otomatis kepada pelanggan",
      ],
      results:
        "Alur pembayaran 100% otomatis tanpa campur tangan admin kasir, meningkatkan kenyamanan checkout pelanggan dengan tingkat keberhasilan transaksi tinggi.",
    },
  },
  {
    id: "sistem-pakar-tbc",
    title: "Website Sistem Pakar Diagnosis TBC Paru (Certainty Factor)",
    shortTitle: "Sistem Pakar Diagnosis TBC Paru",
    subtitle: "Kalkulasi Derajat Kepastian dengan Certainty Factor (CF)",
    category: "Algoritma",
    categories: ["Fullstack", "Algoritma"],
    featured: false,
    year: "2025",
    client: "Proyek Akademik & Kesehatan",
    image: "/project-tbc.svg",
    liveDemoUrl: "https://demo-tbc-expert.divamaulana.dev",
    githubUrl: "https://github.com/divamaulana/sistem-pakar-tbc-cf",
    figmaUrl: null,
    tags: ["Fullstack", "Sistem Pakar", "Certainty Factor", "PHP", "Laravel", "MySQL"],
    summary:
      "Aplikasi pakar medis berbasis web yang membantu deteksi dini gejala TBC Paru berdasarkan bobot pakar dan keyakinan pengguna.",
    caseStudy: {
      problem:
        "Tingginya kasus keterlambatan pemeriksaan TBC Paru pada masyarakat awam akibat ketidaktahuan akan gejala awal dan terbatasnya waktu konsultasi langsung dengan dokter spesialis paru.",
      solution:
        "Membangun aplikasi sistem pakar berbasis web yang mengadopsi pengetahuan dokter spesialis paru menggunakan metode Certainty Factor (CF), menghasilkan persentase keyakinan diagnosis beserta anjuran tindakan medis.",
      myRole:
        "System Developer & Knowledge Engineer (Mengumpulkan basis aturan pakar medis, merumuskan formula CF kombinasi, dan membangun frontend kuesioner interaktif).",
      keyFeatures: [
        "Kuesioner gejala interaktif dengan pilihan derajat keyakinan pengguna",
        "Mesin Inferensi Certainty Factor (CF User × CF Pakar & Kombinasi CF)",
        "Hasil diagnosis lengkap dengan tingkat akurasi persentase",
        "Rekomendasi penanganan medis pertama dan kontak rujukan faskes",
        "Riwayat konsultasi pengguna dan print out hasil diagnosis",
      ],
      results:
        "Tingkat kesesuaian diagnosis sistem dengan hasil analisa dokter spesialis mencapai 92% pada sampel data uji klinis.",
    },
  },
  // KELOMPOK 5 DESAIN UI/UX FIGMA
  {
    id: "uiux-parfum",
    title: "UI/UX Design: E-Commerce Parfum Luxury",
    shortTitle: "E-Commerce Parfum UI/UX",
    subtitle: "Wireframing, High-Fidelity UI & User Flow",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2025",
    client: "Figma Prototype",
    image: "/uiux-parfum.svg",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: "https://figma.com/@divamaulana/ecommerce-parfum",
    tags: ["UI/UX", "Figma", "User Flow", "Design System", "Wireframe"],
    summary:
      "Perancangan antarmuka toko online wewangian mewah dengan tone elegan, navigasi eksplorasi aroma, dan alur checkout minim friksi.",
    caseStudy: {
      problem:
        "Banyak antarmuka toko parfum terlalu berantakan sehingga pelanggan bingung memahami piramida aroma tanpa mencoba langsung secara fisik.",
      solution:
        "Mendesain user experience dengan visual aroma pyramid (Top, Middle, Base notes), palet warna gelap berkelas (black & champagne gold), dan micro-interactions pada tombol pemilihan ukuran botol.",
      myRole: "UI/UX Designer (Design System, Wireframing, Hi-Fi Prototype)",
      keyFeatures: [
        "Interactive Fragrance Scent Wheel Navigator",
        "3-Step Seamless Checkout Flow",
        "Mobile-first responsive design system",
      ],
      results: "Mendapat feedback usability testing 'Sangat Mudah' dari 15 responden.",
    },
  },
  {
    id: "uiux-music",
    title: "UI/UX Design: Aplikasi Musik Streamify",
    shortTitle: "Aplikasi Musik UI/UX",
    subtitle: "Fokus Kemudahan Navigasi & Pengalaman Pengguna",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2025",
    client: "Figma Prototype",
    image: "/uiux-music.svg",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: "https://figma.com/@divamaulana/music-app-ui",
    tags: ["UI/UX", "Figma", "Mobile App", "Audio UI", "Interaction"],
    summary:
      "Desain antarmuka pemutar musik seluler dengan player minimalis, gesture swipe ganti lagu, dan navigasi playlist yang ergonomis.",
    caseStudy: {
      problem:
        "Pengguna sering kesulitan mengakses lirik dan tombol kendali audio saat menggunakan ponsel dengan satu tangan.",
      solution:
        "Menyusun tombol kendali utama dalam jangkauan satu jempol (Thumb Zone), efek blur transparan pada background album art, dan swipe gesture intuitif.",
      myRole: "Product Designer (User Research, Component Library, Interactive Prototype)",
      keyFeatures: [
        "Bottom thumb-friendly player bar",
        "Synced real-time lyrics view",
        "Dark theme hemat baterai OLED",
      ],
      results: "Desain komponen interaktif dengan 40+ varian state di Figma.",
    },
  },
  {
    id: "uiux-travel",
    title: "UI/UX Design: Website Travel Wanderlust",
    shortTitle: "Website Travel UI/UX",
    subtitle: "Eksplorasi Destinasi & Informasi Perjalanan Wisata",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2024",
    client: "Figma Prototype",
    image: "/uiux-travel.svg",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: "https://figma.com/@divamaulana/travel-destinations-ui",
    tags: ["UI/UX", "Figma", "Travel Web", "Responsive", "Hero Exploration"],
    summary:
      "Desain landing page dan portal booking perjalanan dengan foto lanskap imersif, filter budget cerdas, dan itinerary planner visual.",
    caseStudy: {
      problem:
        "Informasi paket wisata sering terpecah-pecah sehingga calon wisatawan kesulitan menghitung estimasi biaya dan rundown kegiatan.",
      solution:
        "Menghadirkan kartu paket modular yang memuat estimasi biaya harian, rute peta terintegrasi, dan timeline aktivitas visual dalam satu halaman.",
      myRole: "Web Designer (Visual Design, Typography hierarchy, Layout grid)",
      keyFeatures: [
        "Visual Interactive Destination Explorer",
        "Budget & Duration Slider Filter",
        "Day-by-day Itinerary breakdown preview",
      ],
      results: "Mendapat apresiasi desain clean dan tipografi yang nyaman dibaca.",
    },
  },
  {
    id: "uiux-hospital",
    title: "UI/UX Design: Website Rumah Sakit Medika Sehat",
    shortTitle: "Website Rumah Sakit UI/UX",
    subtitle: "Struktur Informasi Bersih & Navigasi Antrean Ramah Pasien",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2024",
    client: "Figma Prototype",
    image: "/uiux-hospital.svg",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: "https://figma.com/@divamaulana/hospital-web-ui",
    tags: ["UI/UX", "Figma", "Healthcare", "Accessibility", "Design System"],
    summary:
      "Portal kesehatan digital dengan kontras tinggi (WCAG AA), pencarian dokter spesialis cepat, dan pemesanan nomor antrean daring.",
    caseStudy: {
      problem:
        "Pasien lansia dan keluarga pasien sering kesulitan mencari jadwal praktek dokter yang tepat pada website rumah sakit konvensional.",
      solution:
        "Menerapkan tipografi berukuran besar dan terbaca jelas, sistem pencarian instan berbasis keluhan atau nama dokter, serta tombol gawat darurat (IGD) yang selalu tampak.",
      myRole: "UI/UX Researcher & Designer (Aksesibilitas WCAG, User Journey Mapping)",
      keyFeatures: [
        "Quick Doctor Schedule & Poli Finder",
        "Online Registration & Live Queue Estimation",
        "Emergency SOS Direct Contact Call Button",
      ],
      results: "Lolos uji kontras warna WCAG AAA dan penilaian navigasi ramah usia.",
    },
  },
  {
    id: "uiux-pizza",
    title: "UI/UX Design: Website Pemesanan Pizza Crust & Co",
    shortTitle: "Website Pemesanan Pizza UI/UX",
    subtitle: "Tampilan Menu Menggugah Selera & Alur Kustomisasi Topping",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2024",
    client: "Figma Prototype",
    image: "/uiux-pizza.svg",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: "https://figma.com/@divamaulana/pizza-ordering-ui",
    tags: ["UI/UX", "Figma", "F&B Web", "Customizer", "High Fidelity"],
    summary:
      "Desain antarmuka web restoran pizza dengan fitur pizza builder interaktif untuk memilih crust, keju, dan ragam topping favorit.",
    caseStudy: {
      problem:
        "Proses memesan pizza dengan permintaan kustomisasi topping sering membingungkan dan tidak transparan dalam kalkulasi total harga.",
      solution:
        "Membuat representasi visual 'Live Pizza Preview' yang berubah seketika saat topping ditambahkan, dengan kalkulator harga dinamis di sudut layar.",
      myRole: "UI Designer & Prototyper (Food Photography curation, Component states)",
      keyFeatures: [
        "Interactive Real-Time Pizza Crust Builder",
        "Combo Meal & Delivery Tracker Preview",
        "1-Click Quick Re-Order from History",
      ],
      results: "Menghadirkan prototipe interaktif yang menyenangkan bagi user.",
    },
  },
];

