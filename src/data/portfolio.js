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
  role: "Junior Software Engineer | Web Developer",
  location: "Jakarta, Indonesia",
  email: "divamaulana153@gmail.com",
  phone: "+62 895-2298-5578",
  whatsappUrl: "https://wa.me/6289522985578",
  githubUrl: "https://github.com/divaajah",
  githubUsername: "divaajah",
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
      { name: "React", level: "Familiar", icon: "Code2", highlight: true },
      { name: "Tailwind CSS", level: "Familiar", icon: "Palette", highlight: true },
      { name: "JavaScript (ES6+)", level: "Familiar", icon: "FileCode2", highlight: true },
      { name: "Bootstrap", level: " Familiar", icon: "LayoutTemplate" },
      { name: "Flutter", level: "Familiar", icon: "Smartphone" },
    ],
  },
  {
    category: "Backend",
    description: "Arsitektur server yang aman, API modular, dan logika bisnis tangguh",
    skills: [
      { name: "PHP Native", level: "Familiar", icon: "Server", highlight: true },
      { name: "Laravel", level: "Familiar", icon: "Box", highlight: true },
      { name: "CodeIgniter 4", level: "Familiar", icon: "Cpu" },
      { name: "Node.js", level: "Familiar", icon: "Terminal" },
      { name: "RESTful API", level: "Familiar", icon: "Workflow" },
    ],
  },
  {
    category: "Database",
    description: "Desain skema relasional, optimasi query, integritas data",
    skills: [
      { name: "MySQL", level: "Familiar", icon: "Database", highlight: true },
    ],
  },
  {
    category: "DevOps & Cloud",
    description: "Version control, container, server runtime, dan platform hosting",
    skills: [
      { name: "Git & GitHub", level: "Familiar", icon: "GitFork", highlight: true },
    ],
  },
  {
    category: "Integrasi & Security",
    description: "Payment gateway, token-based auth, komunikasi real-time",
    skills: [
      { name: "Midtrans Payment Gateway", level: "Familiar", icon: "CreditCard", highlight: true },
    ],
  },
  {
    category: "Algoritma & Metode",
    description: "Penerapan algoritma data mining dan sistem pakar dalam sistem nyata",
    skills: [
      { name: "Apriori (Association Rule)", level: "Familiar", icon: "Sparkles", highlight: true },
      { name: "Certainty Factor (CF)", level: "Familiar", icon: "CheckCircle2", highlight: true },
      { name: "Simple Additive Weighting (SAW)", level: "Familiar", icon: "BarChart3" },
    ],
  },
  {
    category: "Tools & Dokumentasi",
    description: "Perancangan UI/UX, pengujian API, dan pemodelan sistem formal",
    skills: [
      { name: "Figma", level: "Familiar", icon: "Figma", highlight: true },
      { name: "Postman", level: "Familiar", icon: "Send", highlight: true },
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
    role: "Software Developer (Magang)",
    period: "April 2025 – Juni 2025",
    type: "Magang",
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
    client: "Project Kampus (Skripsi)",
    image: "/project-restoran.png",
    imageFit: "contain",
    imageBg: "#1b2434",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: null,
    summary:
      "Perancangan dan konsep sistem web untuk operasional kasir, inventaris stok, serta analisis pola pembelian menu menggunakan Algoritma Apriori.",
    caseStudy: {
      problem:
        "Waroeng Ikan Bakar Udin Dolar mengalami kendala dalam efisiensi pencatatan pesanan manual, lambatnya rekap transaksi kasir, serta kesulitan menentukan paket promo yang paling menguntungkan karena minimnya analisis pola pembelian pelanggan.",
      solution:
        "Merancang sistem manajemen restoran berbasis web dengan pendekatan RAD, UML, serta analisis pola menu menggunakan algoritma Apriori (Support & Confidence) dari data transaksi penjualan.",
      myRole:
        "Project Kampus / Skripsi — Perancangan alur sistem, desain antarmuka, pemodelan UML, dan analisis kebutuhan.",
    },
  },
  {
    id: "sekolah-cipta-bakti",
    title: "Sistem Informasi Manajemen Sekolah TK Islam Cipta Bakti",
    shortTitle: "SIM Sekolah TK Islam Cipta Bakti",
    subtitle: "Digitalisasi Administrasi & Evaluasi Perkembangan Anak",
    category: "Magang",
    categories: ["Magang"],
    featured: false,
    year: "2025",
    client: "Magang • Software Developer",
    image: "/project-sekolah.png",
    imageFit: "top",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: null,
    summary:
      "Platform digital sekolah hasil magang sebagai Software Developer untuk memfasilitasi absensi siswa, rekap hafalan quran, pembayaran SPP, dan pelaporan perkembangan murid.",
    caseStudy: {
      problem:
        "Pencatatan data siswa, absensi harian, buku setor hafalan doa & surat pendek, serta pembayaran administrasi masih memakai buku fisik yang rawan hilang dan sulit diakses.",
      solution:
        "Mengembangkan sistem informasi manajemen sekolah berbasis web yang ringan, terstruktur, dan mudah digunakan oleh staf pengajar serta kepala sekolah.",
      myRole:
        "Magang sebagai Software Developer — Mendesain UI/UX di Figma, merancang struktur database, serta mengembangkan fitur frontend dan backend aplikasi sekolah.",
    },
  },
  {
    id: "ecommerce-parfum",
    title: "UI/UX Design: Halaman Login Tugas Parfum",
    shortTitle: "Tugas Parfum (UI/UX)",
    subtitle: "Desain Antarmuka di Figma — Project Kuliah",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2025",
    client: "Project Kuliah • Figma",
    image: "/project-parfum.png",
    imageFit: "center",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: null,
    summary:
      "Perancangan tampilan antarmuka halaman login untuk tugas e-commerce parfum yang dibuat menggunakan Figma pada project kuliah.",
    caseStudy: {
      problem:
        "Diperlukan tampilan halaman masuk yang bersih, sederhana, dan mudah dipahami oleh pengguna aplikasi toko parfum.",
      solution:
        "Mendesain halaman login minimalis di Figma dengan fokus pada keterbacaan form, kontras tombol utama, dan tata letak yang rapi.",
      myRole:
        "Project Kuliah (Figma) — Merancang tampilan UI halaman login di Figma.",
    },
  },
  {
    id: "sistem-pakar-tbc",
    title: "Sistem Pakar Diagnosis TBC Paru (Certainty Factor)",
    shortTitle: "Sistem Pakar Diagnosis TBC Paru",
    subtitle: "Kalkulasi Derajat Kepastian dengan Certainty Factor (CF)",
    category: "Algoritma",
    categories: ["Algoritma"],
    featured: false,
    year: "2025",
    client: "Project Kuliah",
    image: null,
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: null,
    summary:
      "Konsep aplikasi pakar berbasis web untuk membantu deteksi awal gejala TBC Paru berdasarkan bobot pakar dan tingkat keyakinan pengguna.",
    caseStudy: {
      problem:
        "Keterlambatan pemeriksaan TBC Paru sering terjadi karena kurangnya pemahaman terhadap gejala awal dan terbatasnya waktu konsultasi.",
      solution:
        "Merancang alur sistem pakar menggunakan metode Certainty Factor (CF) untuk menghitung derajat kepastian dari gejala yang dipilih pengguna.",
      myRole:
        "Project Kuliah — Perancangan alur, antarmuka, dan basis aturan Certainty Factor.",
    },
  },
  // KELOMPOK DESAIN UI/UX FIGMA (PROJECT KULIAH)
  {
    id: "uiux-parfum",
    title: "UI/UX Design: E-Commerce Parfum",
    shortTitle: "E-Commerce Parfum UI/UX",
    subtitle: "Desain Antarmuka di Figma — Project Kuliah",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2025",
    client: "Project Kuliah • Figma",
    image: "/uiux-parfum.png",
    imageFit: "scroll",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: null,
    summary:
      "Perancangan tampilan landing page dan katalog toko online parfum menggunakan Figma untuk tugas kuliah.",
    caseStudy: {
      problem:
        "Diperlukan tampilan toko online parfum yang mampu menampilkan kategori, produk unggulan, serta promo secara rapi dan mudah dinavigasi.",
      solution:
        "Mendesain halaman penuh (full-page) di Figma mencakup hero banner promo, filter kategori (Women's, Men's, Unisex), katalog produk, dan bagian blog.",
      myRole: "Project Kuliah (Figma) — Merancang wireframe dan high-fidelity UI di Figma.",
    },
  },
  {
    id: "uiux-music",
    title: "UI/UX Design: Aplikasi Musik Musikku",
    shortTitle: "Aplikasi Musik UI/UX",
    subtitle: "Desain Antarmuka Mobile di Figma — Project Kuliah",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2025",
    client: "Project Kuliah • Figma",
    image: "/uiux-music.jpg",
    imageFit: "contain",
    imageBg: "#f8fafc",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: null,
    summary:
      "Desain layar awal (onboarding) aplikasi musik mobile menggunakan Figma pada project kuliah.",
    caseStudy: {
      problem:
        "Membutuhkan tampilan awal aplikasi musik mobile yang menarik, sederhana, dan langsung mengarahkan pengguna untuk bergabung.",
      solution:
        "Merancang screen onboarding di Figma dengan fokus pada identitas visual Musikku dan tombol aksi utama (Join now) yang mudah dijangkau.",
      myRole: "Project Kuliah (Figma) — Merancang tampilan antarmuka mobile di Figma.",
    },
  },
  {
    id: "uiux-travel",
    title: "UI/UX Design: Website Travel Go Travel",
    shortTitle: "Website Travel UI/UX",
    subtitle: "Desain Antarmuka di Figma — Project Kuliah",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2024",
    client: "Project Kuliah • Figma",
    image: "/uiux-travel.png",
    imageFit: "scroll",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: null,
    summary:
      "Desain landing page wisata dan perjalanan (Wonderful Indonesia) yang dibuat menggunakan Figma untuk tugas kuliah.",
    caseStudy: {
      problem:
        "Informasi destinasi wisata dan artikel perjalanan perlu disajikan dalam satu halaman yang rapi dan menarik secara visual.",
      solution:
        "Mendesain landing page penuh di Figma dengan hero visual pantai, bagian partner, tempat populer, keunggulan layanan, dan daftar artikel blog.",
      myRole: "Project Kuliah (Figma) — Merancang tata letak, tipografi, dan visual di Figma.",
    },
  },
  {
    id: "uiux-hospital",
    title: "UI/UX Design: Website Rumah Sakit",
    shortTitle: "Website Rumah Sakit UI/UX",
    subtitle: "Desain Antarmuka di Figma — Project Kuliah",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2024",
    client: "Project Kuliah • Figma",
    image: "/uiux-hospital.png",
    imageFit: "scroll",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: null,
    summary:
      "Desain portal website rumah sakit (RSIA Melinda) dengan struktur informasi layanan, fasilitas, dan artikel kesehatan menggunakan Figma.",
    caseStudy: {
      problem:
        "Pengunjung website rumah sakit membutuhkan akses cepat ke informasi layanan dokter, rekomendasi kamar, dan kontak pendaftaran.",
      solution:
        "Merancang halaman web bersih di Figma dengan navigasi jelas, kartu layanan spesialis, galeri kamar, berita kesehatan, serta kontak IGD.",
      myRole: "Project Kuliah (Figma) — Merancang desain UI website rumah sakit di Figma.",
    },
  },
  {
    id: "uiux-pizza",
    title: "UI/UX Design: Website Pemesanan Pizza",
    shortTitle: "Website Pemesanan Pizza UI/UX",
    subtitle: "Desain Antarmuka di Figma — Project Kuliah",
    category: "UI-UX",
    categories: ["UI-UX"],
    featured: false,
    year: "2024",
    client: "Project Kuliah • Figma",
    image: "/uiux-pizza.png",
    imageFit: "scroll",
    liveDemoUrl: null,
    githubUrl: null,
    figmaUrl: null,
    summary:
      "Desain landing page pemesanan pizza (Pizza House) menggunakan Figma pada project kuliah dengan tampilan menu favorit dan form kontak.",
    caseStudy: {
      problem:
        "Pengguna perlu melihat pilihan menu favorit, metode pemesanan (delivery/takeaway), dan lokasi outlet secara cepat.",
      solution:
        "Mendesain tampilan web restoran pizza di Figma dengan warna hangat yang menggugah selera, tombol Delivery/Takeaway yang tegas, dan bagian About Us & Contact.",
      myRole: "Project Kuliah (Figma) — Merancang tampilan UI website pemesanan pizza di Figma.",
    },
  },
];

