export const QURSUS_URL = "https://qursus-staging.gongaji.id/";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.qursa.qursa&pcampaignid=web_share";
export const APP_STORE_URL =
  "https://apps.apple.com/id/app/go-ngaji/id6740255632";
export const SITE_URL = "https://gongaji.id";

export type DevicePlatform = "android" | "ios" | "desktop";

export function detectDevicePlatform(): DevicePlatform {
  if (typeof navigator === "undefined") return "desktop";
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (
    /iPhone|iPad|iPod/i.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  ) {
    return "ios";
  }
  return "desktop";
}

export function getStoreUrl(platform: DevicePlatform): string | null {
  if (platform === "android") return PLAY_STORE_URL;
  if (platform === "ios") return APP_STORE_URL;
  return null;
}

export const formatRupiah = (amount: number): string =>
  "Rp" + Math.round(amount).toLocaleString("id-ID");

export const formatShortRupiah = (amount: number): string => {
  if (amount >= 1e6) {
    return (
      "Rp" +
      (amount / 1e6).toLocaleString("id-ID", { maximumFractionDigits: 1 }) +
      " jt"
    );
  }
  if (amount >= 1e3) {
    return (
      "Rp" +
      (amount / 1e3).toLocaleString("id-ID", { maximumFractionDigits: 0 }) +
      " rb"
    );
  }
  return formatRupiah(amount);
};

export interface NavItem {
  label: string;
  to?: string;
  href?: string;
  spy: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Gongaji App", to: "/app", spy: "app" },
  { label: "Qursus", href: QURSUS_URL, spy: "qursus" },
  { label: "QuPeduli", to: "/qupeduli", spy: "qupeduli" },
  { label: "Tentang", to: "/#tentang", spy: "tentang" },
  { label: "Artikel", to: "/artikel", spy: "artikel" },
];

export const SCREENS = {
  targetProgres: {
    src: "/assets/screens/target-progres.webp",
    alt: "Target tilawah Khatam Santai: rentang Al-Fatihah sampai An-Nas, progres 0%, dan tombol Lanjut Al-Fatihah",
  },
  quranLanjut: {
    src: "/assets/screens/quran-lanjut.webp",
    alt: "Halaman Qur’an Gongaji App: Penanda Terakhir Al-Baqarah ayat 5 dengan tombol Lanjut, Terakhir Dibuka, Target Tilawah, dan daftar surah",
  },
  murottalQari: {
    src: "/assets/screens/murottal-qari.webp",
    alt: "Halaman Murottal: qari Abu Bakr al-Shatri, tombol Ganti Qari dan Putar, serta daftar 114 surah",
  },
  home: {
    src: "/assets/screens/home.webp",
    alt: "Beranda Gongaji App: jadwal shalat, Quran Booster untuk tilawah dan hafalan, dan akses fitur",
  },
  murottal: {
    src: "/assets/screens/murottal.webp",
    alt: "Beranda Gongaji App bagian Dengarkan Murottal, Pesan Hari Ini, dan Artikel",
  },
  quran: {
    src: "/assets/screens/quran.webp",
    alt: "Halaman Al-Qur’an surah Al-Baqarah dengan tajwid berwarna dan penanda halaman",
  },
  target: {
    src: "/assets/screens/target.webp",
    alt: "Halaman Buat Target Tilawah: Khatam Santai, Khatam 30 hari, Khatam Juz, dan waktu notifikasi",
  },
  targetCoach: {
    src: "/assets/screens/target-coach.webp",
    alt: "Panduan target tilawah: ketuk tombol progres untuk menandai bacaan hari ini",
  },
  semuaFitur: {
    src: "/assets/screens/semua-fitur.webp",
    alt: "Halaman Semua Fitur Gongaji App: Hadist, Dzikir & Doa, Asmaul Husna, Tafsir, VR Haji Umrah, Kiblat, Jadwal Shalat, dan lainnya",
  },
} as const;

export type ScreenKey = keyof typeof SCREENS;

export const QURSUS_SCREENS = {
  murid: {
    src: "/assets/screens/qursus-murid.webp",
    ratio: 1800 / 926,
    url: "learning.gongaji.id/dashboard",
    alt: "Dashboard murid Qursus: sapaan, pengingat setor tilawah, ulasan kelas Pemula 1, perjalanan 5 jenjang dengan 1 dari 5 tuntas, dan runtutan tilawah",
  },
  pengajar: {
    src: "/assets/screens/qursus-pengajar.webp",
    ratio: 1800 / 924,
    url: "learning.gongaji.id/cms/jadwal",
    alt: "Panel pengajar Qursus, halaman Jadwal & Kehadiran: pertemuan 12 dan evaluasi pertemuan 13 dengan tombol kehadiran dan link kelas",
  },
} as const;

export const MEDIA = {
  heroVideo: "/assets/media/hero.mp4",
  heroPoster: "/assets/media/hero-poster.webp",
  teachingLaptop: "/assets/media/teaching-laptop.webp",
  teachingMushaf: "/assets/media/teaching-mushaf.webp",
  teachingSmile: "/assets/media/teaching-smile.webp",
  teachingThumbs: "/assets/media/teaching-thumbs.webp",
} as const;

export const MENTORS = [
  { name: "Dian", role: "Pengajar akhwat", photo: "/assets/mentors/dian.webp" },
  { name: "Ilham", role: "Pengajar ikhwan", photo: "/assets/mentors/ilham.webp" },
  { name: "Teja", role: "Pengajar ikhwan", photo: "/assets/mentors/teja.webp" },
  { name: "Ardi", role: "Pengajar ikhwan", photo: "/assets/mentors/ardi.webp" },
  { name: "Rikrik", role: "Pengajar ikhwan", photo: "/assets/mentors/rikrik.webp" },
] as const;

export const FEATURE_ICONS = [
  { label: "Tafsir", src: "/assets/icons/ttafsirafsir.webp" },
  { label: "Hadist", src: "/assets/icons/hadist.webp" },
  { label: "Dzikir", src: "/assets/icons/dzikir.webp" },
  { label: "Doa", src: "/assets/icons/doa.webp" },
  { label: "Asmaul Husna", src: "/assets/icons/asmaul-husna.webp" },
  { label: "Jadwal Shalat", src: "/assets/icons/jadwal-sholat.webp" },
  { label: "Arah Kiblat", src: "/assets/icons/arah-kiblat.webp" },
  { label: "Kalender Hijriah", src: "/assets/icons/kalender-hijriyah.webp" },
  { label: "Kisah 25 Nabi", src: "/assets/icons/kisah-25-nabi.webp" },
  { label: "Sirah", src: "/assets/icons/sirah.webp" },
  { label: "Tata Cara Shalat", src: "/assets/icons/tata-cara-sholat.webp" },
  { label: "VR Haji & Umrah", src: "/assets/icons/vr.webp" },
  { label: "Konten QR", src: "/assets/icons/qr.webp" },
  { label: "Masjid Terdekat", src: "/assets/icons/masjid-terdekat.webp" },
  { label: "Kalkulator Zakat", src: "/assets/icons/kalkulator-zakat.webp" },
  { label: "Qurban", src: "/assets/icons/qurban.webp" },
  { label: "Berbagi", src: "/assets/icons/donasi.webp" },
  { label: "Toko", src: "/assets/icons/shopping.webp" },
  { label: "Artikel", src: "/assets/icons/artikel.webp" },
] as const;

export interface Campaign {
  id: string;
  title: string;
  category: string;
  campaigner: string;
  raised: number;
  target: number;
  donors: number;
  daysLeft: number;
  cover: string;
}

export const CAMPAIGNS: Campaign[] = [
  {
    id: "c1",
    title: "Mushaf untuk santri TPQ pelosok Garut",
    category: "Pendidikan",
    campaigner: "Yayasan Cahaya Qur’ani",
    raised: 38450000,
    target: 60000000,
    donors: 412,
    daysLeft: 18,
    cover: "book",
  },
  {
    id: "c2",
    title: "Insentif bulanan 50 guru ngaji kampung",
    category: "Pemberdayaan",
    campaigner: "Pusdiqu",
    raised: 72100000,
    target: 90000000,
    donors: 968,
    daysLeft: 9,
    cover: "teacher",
  },
  {
    id: "c3",
    title: "Wakaf 1.000 Al-Qur’an untuk masjid baru",
    category: "Keagamaan",
    campaigner: "Komunitas Sedekah Pagi",
    raised: 21800000,
    target: 75000000,
    donors: 233,
    daysLeft: 34,
    cover: "mosque",
  },
  {
    id: "c4",
    title: "Beasiswa Qursus untuk 100 pemula",
    category: "Pendidikan",
    campaigner: "Gongaji Peduli",
    raised: 45000000,
    target: 75000000,
    donors: 587,
    daysLeft: 25,
    cover: "class",
  },
  {
    id: "c5",
    title: "Air bersih untuk pondok tahfidz Lombok",
    category: "Infrastruktur",
    campaigner: "Rumah Amal Nusantara",
    raised: 16300000,
    target: 40000000,
    donors: 198,
    daysLeft: 41,
    cover: "water",
  },
  {
    id: "c6",
    title: "Pengobatan Ustadz Hasan, guru ngaji 30 tahun",
    category: "Kesehatan",
    campaigner: "Sahabat Guru Ngaji",
    raised: 54700000,
    target: 65000000,
    donors: 1204,
    daysLeft: 6,
    cover: "health",
  },
];

export const QURSUS_LEVELS = [
  {
    id: "pemula-1",
    name: "Pemula 1",
    tagline: "Mulai dari huruf",
    who: "Belum bisa membaca huruf hijaiyah, atau ingin benar-benar mulai dari nol.",
    topics: [
      "Pengenalan huruf hijaiyah",
      "Makharijul huruf dasar",
      "Harakat fathah, kasrah, dhammah",
      "Membaca huruf bersambung",
    ],
    goal: "Mengenal dan melafalkan seluruh huruf hijaiyah dengan makhraj yang tepat.",
  },
  {
    id: "pemula-2",
    name: "Pemula 2",
    tagline: "Kelancaran dasar",
    who: "Sudah kenal huruf, tapi membaca masih terbata-bata.",
    topics: [
      "Tanwin dan sukun",
      "Tasydid",
      "Mad thabi’i",
      "Latihan membaca kata dan ayat pendek",
    ],
    goal: "Membaca kata dan ayat pendek dengan lancar tanpa mengeja.",
  },
  {
    id: "pemula-3",
    name: "Pemula 3",
    tagline: "Bacaan lebih mantap",
    who: "Sudah bisa membaca, tapi belum yakin dengan hukum bacaannya.",
    topics: [
      "Hukum nun mati dan tanwin",
      "Hukum mim mati",
      "Mad far’i dasar",
      "Latihan surat-surat Juz 30",
    ],
    goal: "Membaca Juz 30 dengan lancar dan menerapkan tajwid dasar.",
  },
  {
    id: "mahir-1",
    name: "Mahir 1",
    tagline: "Pendalaman",
    who: "Sudah lancar membaca dan ingin bacaannya lebih tartil.",
    topics: [
      "Tajwid lanjutan",
      "Waqaf dan ibtida’",
      "Sifatul huruf",
      "Latihan tartil per halaman",
    ],
    goal: "Membaca dengan tartil dan memahami alasan setiap hukum bacaan.",
  },
  {
    id: "mahir-2",
    name: "Mahir 2",
    tagline: "Kemahiran lanjutan",
    who: "Ingin menyempurnakan bacaan sebelum setoran atau mengajar.",
    topics: [
      "Bacaan gharib dan musykilat",
      "Penyempurnaan sifat huruf",
      "Evaluasi bacaan per juz",
      "Persiapan ujian tilawah",
    ],
    goal: "Bacaan stabil dan siap mengikuti ujian tilawah akhir.",
  },
] as const;

export const QURSUS_TESTIMONIALS = [
  {
    name: "Fajar Nugraha",
    role: "Pemula 2",
    city: "Bekasi",
    quote:
      "Umur 32 baru belajar lagi dari dasar. Kelasnya kecil, jadi nggak malu. Salah langsung dibenerin.",
  },
  {
    name: "Nurul Hidayah",
    role: "Pemula 1",
    city: "Makassar",
    quote:
      "Jadwalnya bisa malam setelah anak tidur. Ustadzahnya sabar banget.",
  },
  {
    name: "Hendra Wijaya",
    role: "Pemula 3",
    city: "Depok",
    quote:
      "Rapornya jelas. Saya tahu bagian mana yang sudah bagus dan mana yang masih perlu latihan.",
  },
] as const;

export const QUPEDULI_CATEGORIES = [
  {
    id: "kesehatan",
    label: "Kesehatan",
    subs: ["Biaya pengobatan", "Operasi", "Perawatan jangka panjang"],
  },
  {
    id: "pendidikan",
    label: "Pendidikan",
    subs: ["Beasiswa", "Sarana belajar", "Pendidikan Al-Qur’an"],
  },
  {
    id: "sosial",
    label: "Sosial & Kemanusiaan",
    subs: ["Lansia", "Anak yatim", "Pangan"],
  },
  {
    id: "bencana",
    label: "Bencana",
    subs: ["Tanggap darurat", "Pemulihan", "Hunian sementara"],
  },
  {
    id: "keagamaan",
    label: "Keagamaan",
    subs: ["Wakaf Al-Qur’an", "Masjid & mushala", "Guru ngaji"],
  },
  {
    id: "pemberdayaan",
    label: "Pemberdayaan",
    subs: ["Modal usaha", "Pelatihan", "Insentif pengajar"],
  },
  {
    id: "lingkungan",
    label: "Lingkungan",
    subs: ["Penanaman pohon", "Kebersihan", "Air bersih"],
  },
  {
    id: "infrastruktur",
    label: "Infrastruktur",
    subs: ["Jalan & jembatan", "Sanitasi", "Fasilitas umum"],
  },
  {
    id: "lainnya",
    label: "Lainnya",
    subs: ["Program khusus", "Kolaborasi komunitas"],
  },
] as const;

export const HOME_STORIES = [
  {
    name: "Fajar Nugraha",
    meta: "Peserta Qursus · Pemula 2 · Bekasi",
    quote:
      "Umur 32 saya baru belajar lagi dari huruf. Kelasnya kecil, jadi nggak malu. Setiap salah langsung dibetulkan, pelan-pelan saja.",
  },
  {
    name: "Rina Marlina",
    meta: "Pengguna Gongaji · Bandung",
    quote:
      "Dulu saya menunggu waktu luang untuk membaca. Sekarang cukup satu halaman setelah Subuh. Ternyata itu yang membuat saya bertahan.",
  },
  {
    name: "Siti Aisyah",
    meta: "Donatur QuPeduli · Surabaya",
    quote:
      "Saya bisa melihat laporan penyalurannya. Jadi tenang, tahu donasi saya sampai ke mana.",
  },
] as const;

export const FUND_ALLOCATION = [
  { label: "Pengadaan mushaf", value: 42000000 },
  { label: "Distribusi ke 12 TPQ", value: 9000000 },
  { label: "Pelatihan pengajar TPQ", value: 6000000 },
  { label: "Operasional & pelaporan", value: 3000000 },
] as const;

export const ECOSYSTEM_TABS = [
  {
    id: "baca",
    n: "01",
    verb: "Baca",
    product: "Gongaji App",
    tone: "#F7F7F5",
    title: "Bangun kebiasaan bersama Al-Qur’an.",
    copy: "Lanjutkan bacaan, atur target tilawah, dengarkan murottal, dan pantau progresmu.",
    cta: { label: "Kenali Gongaji App", to: "/app" },
  },
  {
    id: "belajar",
    n: "02",
    verb: "Belajar",
    product: "Qursus",
    tone: "#F2F1FA",
    title: "Belajar mengaji secara terbimbing.",
    copy: "Kelas daring dalam grup kecil bersama mentor, berjenjang dari Pemula hingga Mahir.",
    cta: { label: "Pelajari Qursus", href: QURSUS_URL },
  },
  {
    id: "berbagi",
    n: "03",
    verb: "Berbagi",
    product: "QuPeduli",
    tone: "#FAF8EE",
    title: "Hadirkan lebih banyak kebaikan.",
    copy: "Kenali campaigner, lihat penggunaan dana, dan ikuti perkembangan program yang kamu bantu.",
    cta: { label: "Jelajahi QuPeduli", to: "/qupeduli" },
  },
] as const;

export const APP_SHOWCASE_STEPS: {
  screen: ScreenKey;
  t: string;
  d: string;
  glow: string;
}[] = [
  {
    screen: "target",
    t: "Bangun target tilawah",
    d: "Pilih khatam santai, khatam 30 hari, atau juz tertentu. Atur jam pengingat yang cocok dengan harimu.",
    glow: "#5145B9",
  },
  {
    screen: "quranLanjut",
    t: "Lanjutkan bacaan terakhir",
    d: "Penanda terakhir tersimpan. Buka aplikasi, ketuk Lanjut, dan kamu kembali ke ayat tempat berhenti.",
    glow: "#736AC8",
  },
  {
    screen: "murottalQari",
    t: "Dengarkan murottal",
    d: "Pilih qari favoritmu, lalu putar murottal per surah untuk menemani bacaanmu.",
    glow: "#473DA4",
  },
  {
    screen: "targetProgres",
    t: "Pantau progres",
    d: "Lihat rentang target, persentase, dan jumlah ayat yang sudah dibaca, lalu lanjut dengan satu ketukan.",
    glow: "#8F88D3",
  },
  {
    screen: "semuaFitur",
    t: "Temukan fitur Islami lainnya",
    d: "Hadist, dzikir dan doa, tafsir, jadwal shalat, kiblat, kalkulator zakat, sampai VR Haji & Umrah.",
    glow: "#5145B9",
  },
];

export const APP_CAROUSEL_ITEMS: {
  screen: ScreenKey | null;
  pending?: string;
  t: string;
  d: string;
}[] = [
  {
    screen: "target",
    t: "Target tilawah yang realistis",
    d: "Pilih khatam santai, khatam 30 hari, atau juz tertentu. Atur jam pengingatmu.",
  },
  {
    screen: "quran",
    t: "Lanjutkan dari tempat terakhir kamu berhenti",
    d: "Halaman terakhir tersimpan. Buka aplikasi, langsung lanjut membaca.",
  },
  {
    screen: null,
    pending: "Screenshot fitur Hafalan",
    t: "Hafalan dengan metode tikrar",
    d: "Ulangi per potongan ayat, sembunyikan ayat untuk menguji, capai target per maqta.",
  },
  {
    screen: "murottal",
    t: "Murottal dari qari pilihan",
    d: "Dengarkan bacaan kapan pun kamu butuhkan, dari sebelas qari.",
  },
  {
    screen: "home",
    t: "Quran Booster",
    d: "Tilawah dan hafalan dalam satu tempat, langsung dari beranda.",
  },
];

export const APP_FEATURE_TABS: {
  id: string;
  label: string;
  title: string;
  copy: string;
  screen?: ScreenKey;
  pending?: string;
}[] = [
  {
    id: "overview",
    label: "Beranda",
    title: "Semua yang kamu butuhkan, dari satu beranda.",
    copy: "Jadwal shalat, Quran Booster untuk tilawah dan hafalan, dan akses ke fitur ibadah lainnya.",
    screen: "home",
  },
  {
    id: "tilawah",
    label: "Tilawah",
    title: "Lanjutkan bacaan tanpa mulai dari awal lagi.",
    copy: "Mushaf dengan tajwid berwarna. Halaman terakhir tersimpan dan bisa ditandai.",
    screen: "quran",
  },
  {
    id: "target",
    label: "Target",
    title: "Target kecil yang membantu kamu terus berjalan.",
    copy: "Khatam santai, khatam 30 hari, atau khatam juz tertentu, dengan pengingat di jam pilihanmu.",
    screen: "target",
  },
  {
    id: "hafalan",
    label: "Hafalan",
    title: "Ulangi ayat sesuai ritme hafalanmu.",
    copy: "Metode tikrar: ulangi per potongan ayat, sembunyikan ayat untuk menguji, capai target per maqta.",
    pending: "Screenshot fitur Hafalan",
  },
  {
    id: "profil",
    label: "Profil",
    title: "Progres dan pencapaianmu, dalam satu tempat.",
    copy: "Pantau riwayat tilawah, hafalan, dan pencapaian pribadimu.",
    pending: "Screenshot halaman Profil",
  },
];

export const QURSUS_FAQS = [
  {
    q: "Bagaimana menentukan level?",
    a: "Kamu mulai dengan asesmen singkat di website, lalu tes bacaan bersama pengajar. Dari situ kami rekomendasikan level yang paling pas.",
  },
  {
    q: "Apakah bisa belajar dari dasar?",
    a: "Bisa. Pemula 1 dimulai dari pengenalan huruf hijaiyah. Kelasnya kecil, jadi kamu tidak perlu sungkan.",
  },
  {
    q: "Berapa lama satu level?",
    a: "Setiap level berlangsung tiga bulan, diakhiri evaluasi untuk naik ke level berikutnya.",
  },
  {
    q: "Bagaimana jadwal kelas?",
    a: "Kamu memilih jadwal yang tersedia saat mendaftar. Kelas dikelompokkan berdasarkan level dan jadwal, dengan kelas ikhwan dan akhwat terpisah.",
  },
  {
    q: "Apakah kelas dilakukan secara online?",
    a: "Ya. Kelas berlangsung live secara online, jadi bisa diikuti dari mana saja dengan koneksi internet yang stabil.",
  },
  {
    q: "Apakah mendapat evaluasi?",
    a: "Ya. Kamu mendapat catatan koreksi selama kelas, rapor perkembangan, evaluasi akhir level, dan sertifikat.",
  },
  {
    q: "Bagaimana sistem pembayarannya?",
    a: "Pilih bayar penuh Rp699.000 per level, atau bertahap dengan total Rp750.000 per level. Pembayaran diproses melalui Midtrans.",
  },
];

export const PAGE_DESCRIPTIONS = {
  home: "Gongaji menemani kamu membaca Al-Qur’an, belajar bersama pengajar lewat Qursus, dan menghadirkan lebih banyak kebaikan lewat QuPeduli.",
  app: "Gongaji App membantu kamu membangun kebiasaan tilawah: target baca, murottal, dan lebih dari 25 fitur ibadah.",
  qursus:
    "Qursus by Gongaji: kelas ngaji daring bersama mentor, berjenjang dari Pemula hingga Mahir.",
  qupeduli:
    "Temukan dan dukung program sosial, pendidikan Al-Qur’an, kesehatan, kemanusiaan, sedekah, dan wakaf melalui QuPeduli. Mudah, aman, dan transparan.",
} as const;

