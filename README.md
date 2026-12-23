# Portofolio Diva Maulana Ilham – Junior Software Engineer | Web Developer

Website portofolio personal satu halaman (*single-page, multi-section*) statis yang ringan, cepat, dan responsif. Dibangun dengan **React 19 + Vite + Tailwind CSS** tanpa backend maupun dashboard admin—seluruh data tersimpan rapi dalam satu file [`src/data/portfolio.js`](src/data/portfolio.js).

---

## Struktur Proyek

```text
portofolio/
├── public/                 # Aset statis (CV PDF, favicon, avatar, thumbnail SVG proyek)
├── src/
│   ├── components/         # Komponen UI (Navbar, Hero, Profile, Projects, ProjectModal, Contact, Footer, BackToTop, BrandIcons)
│   ├── data/
│   │   └── portfolio.js    # Sumber data tunggal (profil, skill, pengalaman, pendidikan, proyek)
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```

---

## Mengubah Konten Portofolio

Cukup edit file **`src/data/portfolio.js`** untuk memperbarui:
- Identitas, kontak, bio, statistik, bahasa, dan sertifikasi (`personalData`)
- Tech stack (`techStackCategories`)
- Riwayat pendidikan (`educationList`)
- Pengalaman kerja & proyek klien (`experienceList`)
- Daftar proyek & studi kasus (`projectsList`)

Untuk mengganti foto profil atau CV:
- Letakkan foto profil asli di folder `public/` lalu ubah `personalData.profilePhoto` di `src/data/portfolio.js`.
- Timpa file `public/cv-diva-maulana-ilham.pdf` dengan CV PDF terbaru Anda.

---

## Menjalankan di Lokal

```bash
# Install dependensi
npm install

# Jalankan development server
npm run dev

# Build produksi (hasil di folder dist/)
npm run build
```

Buka **`http://localhost:5173/`** di browser.

---

## Deploy Statis (Gratis)

Karena proyek ini murni frontend statis tanpa backend:
- **Vercel / Netlify / Cloudflare Pages**: Connect repository GitHub, pilih preset **Vite**, build command `npm run build`, output directory `dist`.

---

## Kontak

- **Email**: [divamaulana153@gmail.com](mailto:divamaulana153@gmail.com)
- **WhatsApp**: [+62 895-2298-5578](https://wa.me/6289522985578)
- **LinkedIn**: [linkedin.com/in/divamaulanailham](https://linkedin.com/in/divamaulanailham)
- **GitHub**: [github.com/divamaulana](https://github.com/divamaulana)
