# 📖 GoNgaji Landing Page (Next.js)

Landing page resmi ekosistem **GoNgaji** yang dibangun menggunakan **Next.js 16**, **React 19**, **TypeScript**, dan **Tailwind CSS v4** untuk memperkenalkan seluruh layanan dan produk GoNgaji.

## ✨ Halaman & Fitur
- 🏠 **Beranda (`/`)**: Hero section, showcase aplikasi, dan ringkasan ekosistem GoNgaji (`HeroSection`, `AppShowcaseSection`, `EcosystemSection`).
- 📱 **GoNgaji App (`/app`)**: Informasi fitur aplikasi mobile GoNgaji.
- 🎓 **Qursus (`/qursus`)**: Halaman program kursus mengaji & pembelajaran.
- 💛 **QuPeduli (`/qupeduli`)**: Informasi platform donasi & kepedulian sosial.
- 🤲 **AmalQu (`/amalqu`)**: Halaman program amal dan kebaikan.
- 📰 **Artikel (`/artikel`, `/artikel/[slug]`, `/artikel/kategori/[slug]`)**: Daftar artikel, filter kategori, dan detail artikel.

## 🛠️ Tech Stack
- **Framework**: Next.js `16.4.6` (Turbopack)
- **UI**: React `19.3.0`, TypeScript `^5`, Tailwind CSS `4.3.3`
- **Linter**: ESLint `^9`

## 📁 Struktur Direktori
```text
src/
├── app/                # Halaman App Router (/, /app, /qursus, /qupeduli, /amalqu, /artikel)
├── components/         # Komponen UI, home sections, & article blocks
└── data/               # Data statis artikel & konfigurasi situs (articles.ts, site.ts)
```

## 🚀 Cara Instalasi & Penggunaan
```bash
git clone https://github.com/RANZEIN/next-gongaji-landingpage.git
cd next-gongaji-landingpage
npm install
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) di browser. Untuk build production:
```bash
npm run build
npm run start
```
