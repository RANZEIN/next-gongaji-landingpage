import { MEDIA, type ScreenKey } from "./site";

export interface ArticleCategory {
  slug: string;
  name: string;
  desc: string;
  seoTitle: string;
  seoDesc: string;
}

export interface ArticleAuthor {
  name: string;
  role: string;
  bio: string;
}

export interface ArticleSection {
  h: string;
  p: string[];
  ul?: string[];
  ol?: string[];
  quote?: string;
}

export interface Article {
  slug: string;
  cat: string;
  author: "redaksi" | "edukasi";
  cover: string;
  cta: "qursus" | "download" | "qupeduli" | "related";
  featured?: boolean;
  popular?: number;
  date: string;
  updated: string;
  read: number;
  tags: string[];
  title: string;
  summary: string;
  seoTitle: string;
  seoDesc: string;
  sections: ArticleSection[];
}

export const ARTICLES_PER_PAGE = 6;

export const ARTICLE_CATEGORIES: ArticleCategory[] = [
  {
    slug: "al-quran-tilawah",
    name: "Al-Qur’an & Tilawah",
    desc: "Panduan membaca, memahami, dan menjaga kebiasaan tilawah setiap hari bersama Gongaji.",
    seoTitle: "Artikel Al-Qur’an & Tilawah untuk Kebiasaan Harian",
    seoDesc:
      "Tips tilawah harian, cara menjaga konsistensi membaca Al-Qur’an, dan panduan memakai target baca di Gongaji.",
  },
  {
    slug: "belajar-ngaji",
    name: "Belajar Ngaji",
    desc: "Panduan belajar membaca Al-Qur’an, tahsin, dan tajwid, dari yang paling dasar sampai lebih lancar.",
    seoTitle: "Artikel Belajar Ngaji untuk Pemula",
    seoDesc:
      "Temukan panduan belajar membaca Al-Qur’an, tahsin, tajwid, dan tips membangun kebiasaan mengaji bersama Gongaji.",
  },
  {
    slug: "ibadah-harian",
    name: "Ibadah Harian",
    desc: "Pendamping ibadah sehari-hari: jadwal shalat, arah kiblat, dan kebiasaan kecil yang membuat ibadah lebih tertata.",
    seoTitle: "Artikel Ibadah Harian dan Kebiasaan Baik",
    seoDesc:
      "Panduan praktis ibadah sehari-hari dan cara memanfaatkan fitur Gongaji untuk membantu rutinitas ibadahmu.",
  },
  {
    slug: "doa-dzikir",
    name: "Doa & Dzikir",
    desc: "Doa dan dzikir harian, cara membiasakannya, dan waktu-waktu yang sering terlewat.",
    seoTitle: "Artikel Doa & Dzikir Harian",
    seoDesc:
      "Cara membiasakan doa dan dzikir harian dengan sederhana, lengkap dengan tips yang realistis untuk aktivitas padat.",
  },
  {
    slug: "keluarga-muslim",
    name: "Keluarga Muslim",
    desc: "Menumbuhkan kebiasaan mengaji dan beribadah bersama keluarga, dari anak sampai orang tua.",
    seoTitle: "Artikel Keluarga Muslim dan Kebiasaan Mengaji",
    seoDesc:
      "Ide dan panduan membangun kebiasaan mengaji bersama anak dan keluarga di rumah.",
  },
  {
    slug: "sedekah-wakaf",
    name: "Sedekah & Wakaf",
    desc: "Memahami sedekah dan wakaf, serta cara memastikan kebaikanmu sampai kepada yang membutuhkan.",
    seoTitle: "Artikel Sedekah & Wakaf yang Transparan",
    seoDesc:
      "Panduan memahami sedekah dan wakaf, cara memilih program, dan membaca laporan penyaluran dana.",
  },
  {
    slug: "kabar-gongaji",
    name: "Kabar Gongaji",
    desc: "Kabar, pembaruan, dan cerita dari tim Gongaji.",
    seoTitle: "Kabar Gongaji: Pembaruan dan Cerita Tim",
    seoDesc: "Pembaruan aplikasi, cerita tim, dan kabar terbaru dari ekosistem Gongaji.",
  },
];

export const ARTICLE_AUTHORS: Record<"redaksi" | "edukasi", ArticleAuthor> = {
  redaksi: {
    name: "Redaksi Gongaji",
    role: "Tim konten Gongaji",
    bio: "Tim yang menyusun panduan praktis agar membaca, belajar, dan berbagi bersama Al-Qur’an terasa lebih mudah.",
  },
  edukasi: {
    name: "Tim Edukasi Qursus",
    role: "Tim pembelajaran Qursus",
    bio: "Tim yang menyusun materi belajar membaca Al-Qur’an berjenjang bersama para mentor Qursus.",
  },
};

export const ARTICLES: Article[] = [
  {
    slug: "cara-belajar-membaca-al-quran-untuk-pemula",
    cat: "belajar-ngaji",
    author: "edukasi",
    cover: "teaching-thumbs",
    cta: "qursus",
    featured: true,
    popular: 1,
    date: "2026-10-28",
    updated: "2026-11-02",
    read: 6,
    tags: ["pemula", "tahsin", "huruf hijaiyah"],
    title: "Cara Belajar Membaca Al-Qur’an untuk Pemula, di Usia Berapa Pun",
    summary:
      "Belum lancar membaca Al-Qur’an bukan alasan untuk menunda. Ini urutan belajar yang realistis, dari mengenal huruf sampai membaca dengan lebih percaya diri.",
    seoTitle: "Cara Belajar Membaca Al-Qur’an untuk Pemula | Gongaji",
    seoDesc:
      "Panduan langkah demi langkah belajar membaca Al-Qur’an untuk pemula dewasa: mengenal huruf, tajwid dasar, dan cara berlatih secara konsisten.",
    sections: [
      {
        h: "Mulai dari yang paling dasar",
        p: [
          "Banyak orang dewasa menunda belajar karena merasa terlambat atau malu. Padahal belajar membaca Al-Qur’an bisa dimulai kapan saja, dan cara terbaik adalah memulai dari fondasi: mengenal huruf hijaiyah, bunyinya, dan bentuknya ketika bersambung.",
          "Luangkan beberapa minggu pertama hanya untuk mengenal huruf dan harakat. Jangan terburu-buru pindah ke ayat panjang sebelum bunyi dasarnya terasa nyaman.",
        ],
      },
      {
        h: "Belajar bersama pembimbing",
        p: [
          "Pelafalan sulit dikoreksi sendiri. Pembimbing membantu menangkap kesalahan kecil yang sering tidak kita sadari, terutama pada makhraj dan panjang-pendek bacaan.",
          "Kelas dalam grup kecil membuat setiap peserta mendapat perhatian, sehingga rasa malu berkurang dan koreksi terasa wajar.",
        ],
        quote: "Yang terpenting bukan seberapa cepat, tetapi terus melangkah.",
      },
      {
        h: "Latihan kecil yang konsisten",
        p: [
          "Lima belas menit setiap hari lebih bermanfaat daripada dua jam sekali seminggu. Tentukan waktu yang sama setiap hari, misalnya sesudah Subuh atau sebelum tidur.",
        ],
        ul: [
          "Ulangi bacaan yang sama sampai terasa lancar sebelum lanjut.",
          "Rekam bacaanmu sesekali, lalu dengarkan kembali.",
          "Catat bagian yang masih sulit untuk ditanyakan kepada pembimbing.",
        ],
      },
      {
        h: "Ukur kemajuan dengan sederhana",
        p: [
          "Kemajuan tidak harus berupa halaman yang banyak. Bisa membaca satu baris tanpa tersendat juga merupakan langkah yang berarti. Rayakan langkah kecil itu agar semangat tetap terjaga.",
        ],
      },
    ],
  },
  {
    slug: "satu-halaman-sehari-menjaga-kebiasaan-tilawah",
    cat: "al-quran-tilawah",
    author: "redaksi",
    cover: "screen-quran",
    cta: "download",
    featured: true,
    popular: 2,
    date: "2026-10-24",
    updated: "2026-10-24",
    read: 4,
    tags: ["tilawah", "kebiasaan", "target baca"],
    title: "Satu Halaman Sehari: Cara Menjaga Kebiasaan Tilawah",
    summary:
      "Target besar sering membuat kita berhenti di tengah jalan. Mulailah dari satu halaman sehari dan biarkan kebiasaan itu tumbuh dengan sendirinya.",
    seoTitle: "Menjaga Kebiasaan Tilawah: Satu Halaman Sehari | Gongaji",
    seoDesc:
      "Cara menjaga konsistensi tilawah dengan target kecil yang realistis, pengingat harian, dan pemantauan progres sederhana.",
    sections: [
      {
        h: "Mengapa target kecil lebih bertahan",
        p: [
          "Target yang terlalu besar mudah terasa berat, dan sekali terlewat kita cenderung berhenti sama sekali. Target satu halaman membuat kebiasaan terasa ringan sehingga sulit untuk dilewatkan.",
        ],
      },
      {
        h: "Tentukan waktu dan pemicunya",
        p: [
          "Kaitkan tilawah dengan kebiasaan yang sudah ada. Pemicu yang jelas membuat kita tidak perlu mengandalkan niat saja.",
        ],
        ul: [
          "Setelah shalat Subuh atau Maghrib.",
          "Saat menunggu kendaraan atau antrean.",
          "Sebelum membuka media sosial di malam hari.",
        ],
      },
      {
        h: "Pantau progres tanpa tekanan",
        p: [
          "Melihat progres membantu kita tetap termotivasi. Di Gongaji App, kamu bisa membuat target tilawah seperti khatam santai atau khatam 30 hari, mengatur jam pengingat, lalu menandai bacaan setiap selesai.",
          "Jika ada hari yang terlewat, lanjutkan saja dari halaman terakhir. Tidak perlu mengejar.",
        ],
        quote:
          "Satu halaman yang dibaca hari ini lebih baik daripada sepuluh halaman yang hanya direncanakan.",
      },
    ],
  },
  {
    slug: "mengenal-tajwid-dasar-untuk-pemula",
    cat: "belajar-ngaji",
    author: "edukasi",
    cover: "teaching-laptop",
    cta: "qursus",
    popular: 3,
    date: "2026-10-21",
    updated: "2026-10-21",
    read: 7,
    tags: ["tajwid", "tahsin", "pemula"],
    title: "Mengenal Tajwid Dasar: Hukum Nun Mati dan Mim Mati",
    summary:
      "Tajwid terdengar rumit, tetapi bisa dipelajari bertahap. Mulailah dari hukum nun mati dan mim mati yang paling sering ditemui saat membaca.",
    seoTitle: "Tajwid Dasar: Hukum Nun Mati dan Mim Mati | Gongaji",
    seoDesc:
      "Pengenalan tajwid dasar untuk pemula: hukum nun mati dan tanwin serta mim mati, lengkap dengan cara berlatih yang bertahap.",
    sections: [
      {
        h: "Apa itu tajwid dan mengapa penting",
        p: [
          "Tajwid adalah aturan membaca Al-Qur’an agar setiap huruf dilafalkan dengan benar sesuai tempat keluarnya dan sifatnya. Mempelajarinya membantu bacaan menjadi lebih tertib dan jelas.",
        ],
      },
      {
        h: "Nun mati dan tanwin",
        p: [
          "Hukum nun mati dan tanwin terbagi menjadi beberapa jenis, bergantung pada huruf yang datang setelahnya. Kenali satu per satu, jangan sekaligus.",
        ],
        ol: [
          "Izhar: dibaca jelas.",
          "Idgham: dibaca melebur.",
          "Iqlab: dibaca dengan mengubah bunyi.",
          "Ikhfa: dibaca samar.",
        ],
      },
      {
        h: "Mim mati",
        p: [
          "Mim mati memiliki tiga hukum utama yang dipengaruhi huruf setelahnya. Latihan terbaik adalah menemukan contohnya langsung pada ayat yang sedang kamu baca.",
        ],
      },
      {
        h: "Cara berlatih",
        p: [
          "Pilih satu hukum, cari contohnya pada bacaanmu hari itu, lalu bacakan di depan pembimbing untuk dikoreksi. Ulangi sampai terasa alami.",
        ],
      },
    ],
  },
  {
    slug: "membiasakan-dzikir-pagi-dan-petang",
    cat: "doa-dzikir",
    author: "redaksi",
    cover: "screen-fitur",
    cta: "download",
    date: "2026-10-17",
    updated: "2026-10-17",
    read: 4,
    tags: ["dzikir", "kebiasaan"],
    title: "Membiasakan Dzikir Pagi dan Petang di Tengah Aktivitas Padat",
    summary:
      "Dzikir pagi dan petang tidak harus lama. Dengan rencana yang sederhana, kebiasaan ini bisa tetap terjaga walau jadwalmu padat.",
    seoTitle: "Cara Membiasakan Dzikir Pagi dan Petang | Gongaji",
    seoDesc:
      "Tips realistis membiasakan dzikir pagi dan petang bagi yang sibuk, dengan pengingat dan teks yang mudah diakses.",
    sections: [
      {
        h: "Mulai dari durasi yang pendek",
        p: [
          "Mulailah dengan beberapa menit saja. Yang penting adalah keteraturannya, bukan lamanya.",
        ],
      },
      {
        h: "Siapkan teks agar mudah diakses",
        p: [
          "Kebiasaan lebih mudah terjaga bila bacaannya selalu tersedia. Fitur Dzikir dan Doa di Gongaji App menyimpan teks bacaan sehingga tidak perlu dicari lagi.",
        ],
        ul: [
          "Pasang pengingat pagi dan petang.",
          "Letakkan aplikasi di layar utama.",
          "Baca perlahan dan pahami artinya.",
        ],
      },
      {
        h: "Kembali tanpa rasa bersalah",
        p: [
          "Jika terlewat satu hari, mulai lagi esok hari. Kebiasaan dibentuk oleh kembali yang berulang, bukan oleh kesempurnaan.",
        ],
      },
    ],
  },
  {
    slug: "mengatur-waktu-shalat-dan-arah-kiblat-saat-bepergian",
    cat: "ibadah-harian",
    author: "redaksi",
    cover: "teaching-smile",
    cta: "download",
    date: "2026-10-14",
    updated: "2026-10-14",
    read: 4,
    tags: ["jadwal shalat", "kiblat", "perjalanan"],
    title: "Menjaga Shalat Tepat Waktu Saat Bepergian: Jadwal dan Arah Kiblat",
    summary:
      "Bepergian sering membuat jadwal ibadah berantakan. Siapkan jadwal shalat dan arah kiblat sebelum berangkat agar ibadah tetap tertata.",
    seoTitle: "Shalat Tepat Waktu Saat Bepergian | Gongaji",
    seoDesc:
      "Tips menjaga shalat tepat waktu saat bepergian dengan memanfaatkan jadwal shalat dan arah kiblat di aplikasi.",
    sections: [
      {
        h: "Siapkan sebelum berangkat",
        p: [
          "Cek jadwal shalat di kota tujuan dan perkirakan posisi kamu saat waktu shalat tiba. Perencanaan kecil ini mengurangi kebingungan di perjalanan.",
        ],
      },
      {
        h: "Gunakan alat bantu yang tepat",
        p: [
          "Aplikasi dapat menampilkan waktu shalat sesuai lokasi dan menunjukkan arah kiblat. Pastikan sensor dan izin lokasi aktif agar hasilnya akurat.",
        ],
        ul: [
          "Aktifkan pengingat waktu shalat.",
          "Kalibrasi kompas sebelum digunakan.",
          "Cari tempat yang tenang dan bersih.",
        ],
      },
    ],
  },
  {
    slug: "mengajak-anak-mengaji-tanpa-paksaan",
    cat: "keluarga-muslim",
    author: "edukasi",
    cover: "teaching-mushaf",
    cta: "qursus",
    date: "2026-10-10",
    updated: "2026-10-10",
    read: 5,
    tags: ["anak", "keluarga", "mengaji"],
    title: "Mengajak Anak Mengaji Tanpa Paksaan",
    summary:
      "Anak lebih mudah mencintai Al-Qur’an ketika suasananya hangat dan dilakukan bersama. Berikut cara membuat waktu mengaji terasa menyenangkan.",
    seoTitle: "Cara Mengajak Anak Mengaji Tanpa Paksaan | Gongaji",
    seoDesc:
      "Ide praktis mengajak anak mengaji dengan suasana hangat: contoh dari orang tua, waktu singkat, dan apresiasi atas usaha.",
    sections: [
      {
        h: "Jadilah contoh yang terlihat",
        p: [
          "Anak meniru apa yang mereka lihat. Ketika orang tua rutin membaca Al-Qur’an, anak melihat bahwa mengaji adalah bagian dari hidup sehari-hari.",
        ],
      },
      {
        h: "Singkat, rutin, dan menyenangkan",
        p: [
          "Waktu yang pendek namun rutin lebih efektif daripada sesi panjang yang melelahkan.",
        ],
        ul: [
          "Mulai dari sepuluh menit.",
          "Gantian membaca satu ayat.",
          "Beri apresiasi pada usaha, bukan hanya hasil.",
        ],
      },
      {
        h: "Libatkan pembimbing bila perlu",
        p: [
          "Jika orang tua merasa belum percaya diri, belajar bersama pembimbing dapat menjadi jalan tengah yang membantu seluruh keluarga.",
        ],
      },
    ],
  },
  {
    slug: "memahami-wakaf-mushaf-dan-cara-memilih-program",
    cat: "sedekah-wakaf",
    author: "redaksi",
    cover: "pending",
    cta: "qupeduli",
    popular: 4,
    date: "2026-10-12",
    updated: "2026-10-30",
    read: 5,
    tags: ["wakaf", "sedekah", "transparansi"],
    title: "Memahami Wakaf Mushaf dan Cara Memilih Program yang Transparan",
    summary:
      "Sebelum berdonasi, kenali siapa penyelenggaranya, ke mana dana digunakan, dan bagaimana laporannya. Ini panduan memilih program yang tepat.",
    seoTitle: "Wakaf Mushaf dan Cara Memilih Program Donasi | Gongaji",
    seoDesc:
      "Panduan memahami wakaf mushaf dan memilih program donasi yang transparan: identitas penyelenggara, rencana dana, dan laporan penyaluran.",
    sections: [
      {
        h: "Apa itu wakaf mushaf",
        p: [
          "Wakaf mushaf adalah menyerahkan mushaf agar dapat dimanfaatkan secara berkelanjutan, misalnya oleh santri di TPQ. Manfaatnya terus mengalir selama mushaf itu dipakai.",
        ],
      },
      {
        h: "Hal yang perlu dicek sebelum berdonasi",
        p: [
          "Donasi yang baik dimulai dari rasa percaya. Perhatikan beberapa hal berikut sebelum memutuskan.",
        ],
        ul: [
          "Identitas penyelenggara terverifikasi.",
          "Rencana penggunaan dana dijelaskan rinci.",
          "Ada kabar terbaru dan laporan penyaluran.",
        ],
      },
      {
        h: "Ikuti perkembangan program",
        p: [
          "Setelah berdonasi, ikuti kabar terbaru agar kamu tahu dampaknya. Transparansi laporan membantu donatur tenang dan mendorong kebaikan yang lebih besar.",
        ],
        quote: "Kebaikan yang jelas arahnya membuat hati lebih tenang.",
      },
    ],
  },
  {
    slug: "cara-membuat-target-tilawah-di-gongaji-app",
    cat: "al-quran-tilawah",
    author: "redaksi",
    cover: "screen-target",
    cta: "download",
    date: "2026-10-05",
    updated: "2026-10-05",
    read: 3,
    tags: ["gongaji app", "target tilawah", "panduan"],
    title: "Cara Membuat Target Tilawah di Gongaji App",
    summary:
      "Pilih khatam santai, khatam 30 hari, atau khatam per juz. Ikuti langkah singkat berikut untuk membuat target dan mengatur pengingatnya.",
    seoTitle: "Cara Membuat Target Tilawah di Gongaji App",
    seoDesc:
      "Langkah membuat target tilawah di Gongaji App: pilih jenis khatam, atur waktu notifikasi, dan pantau progres bacaan.",
    sections: [
      {
        h: "Pilih jenis target",
        p: [
          "Gongaji App menyediakan beberapa pilihan target agar sesuai ritme masing-masing.",
        ],
        ul: [
          "Khatam Santai: tanpa batas waktu.",
          "Khatam Al-Qur’an dalam 30 hari.",
          "Khatam Juz: pilih juz tertentu.",
        ],
      },
      {
        h: "Atur waktu notifikasi",
        p: [
          "Pilih jam yang paling mudah kamu jalani, lalu biarkan pengingat membantu menjaga konsistensi.",
        ],
      },
      {
        h: "Tandai bacaan dan lanjutkan",
        p: [
          "Setiap selesai membaca, tandai sampai mana bacaanmu. Saat membuka aplikasi lagi, kamu bisa langsung melanjutkan dari penanda terakhir.",
        ],
      },
    ],
  },
  {
    slug: "mengapa-gongaji-hadir-kabar-dari-tim",
    cat: "kabar-gongaji",
    author: "redaksi",
    cover: "teaching-laptop",
    cta: "related",
    date: "2026-10-01",
    updated: "2026-10-01",
    read: 3,
    tags: ["kabar", "tim gongaji"],
    title: "Mengapa Gongaji Hadir: Kabar dari Tim",
    summary:
      "Gongaji dibuat agar siapa pun dapat membaca, belajar, dan berbagi kebaikan tanpa bingung harus mulai dari mana.",
    seoTitle: "Mengapa Gongaji Hadir | Kabar Gongaji",
    seoDesc:
      "Cerita singkat mengapa Gongaji dibuat dan bagaimana Gongaji App, Qursus, dan QuPeduli saling melengkapi.",
    sections: [
      {
        h: "Satu perjalanan, tiga langkah",
        p: [
          "Gongaji menemani perjalanan bersama Al-Qur’an melalui tiga langkah: Baca lewat Gongaji App, Belajar lewat Qursus, dan Berbagi lewat QuPeduli.",
        ],
      },
      {
        h: "Yang kami harap",
        p: [
          "Kami berharap Gongaji membantu perjalanan itu terasa lebih dekat dan lebih mudah, sesuai semangat #JadiLebihMudah.",
        ],
      },
    ],
  },
  {
    slug: "doa-sebelum-tidur-dan-bangun-membiasakan-yang-ringan",
    cat: "doa-dzikir",
    author: "redaksi",
    cover: "screen-fitur",
    cta: "download",
    date: "2026-09-28",
    updated: "2026-09-28",
    read: 3,
    tags: ["doa", "kebiasaan"],
    title: "Doa Sebelum dan Sesudah Tidur: Membiasakan yang Ringan",
    summary:
      "Doa harian yang singkat paling mudah dibiasakan bila diletakkan pada momen yang pasti terjadi setiap hari, seperti sebelum tidur.",
    seoTitle: "Membiasakan Doa Sebelum dan Sesudah Tidur | Gongaji",
    seoDesc:
      "Cara membiasakan doa harian dengan memanfaatkan momen rutin dan fitur doa di aplikasi.",
    sections: [
      {
        h: "Gunakan momen yang pasti",
        p: [
          "Tidur dan bangun adalah momen yang terjadi setiap hari. Mengaitkan doa dengan momen ini membuat kebiasaan lebih mudah menetap.",
        ],
      },
      {
        h: "Mulai dari satu doa",
        p: [
          "Hafalkan satu doa dulu, jika sudah terbiasa tambahkan yang lain. Fitur Doa di Gongaji App membantu menampilkan teks dan artinya kapan pun dibutuhkan.",
        ],
      },
    ],
  },
];

export const ARTICLE_COVER_PHOTOS: Record<string, string> = {
  "teaching-thumbs": MEDIA.teachingThumbs,
  "teaching-laptop": MEDIA.teachingLaptop,
  "teaching-smile": MEDIA.teachingSmile,
  "teaching-mushaf": MEDIA.teachingMushaf,
};

export const ARTICLE_COVER_SCREENS: Record<string, ScreenKey> = {
  "screen-quran": "quran",
  "screen-fitur": "semuaFitur",
  "screen-target": "target",
};

export const getCategory = (slug: string) =>
  ARTICLE_CATEGORIES.find((c) => c.slug === slug);

export const getArticle = (slug: string) =>
  ARTICLES.find((a) => a.slug === slug);

export const getArticlesByCategory = (catSlug: string) =>
  ARTICLES.filter((a) => a.cat === catSlug).sort((a, b) =>
    b.date.localeCompare(a.date)
  );

export const getSortedArticles = () =>
  [...ARTICLES].sort((a, b) => b.date.localeCompare(a.date));

export const getPopularArticles = () =>
  ARTICLES.filter((a) => a.popular).sort(
    (a, b) => (a.popular ?? 99) - (b.popular ?? 99)
  );

export const getRelatedArticles = (article: Article) =>
  ARTICLES.filter((a) => a.slug !== article.slug)
    .map((candidate) => ({
      item: candidate,
      score:
        (candidate.cat === article.cat ? 3 : 0) +
        candidate.tags.filter((tag) => article.tags.includes(tag)).length,
    }))
    .sort(
      (a, b) =>
        b.score - a.score || b.item.date.localeCompare(a.item.date)
    )
    .filter((entry) => entry.score > 0)
    .map((entry) => entry.item);

export const formatDateId = (isoDate: string) =>
  new Date(isoDate + "T00:00:00").toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

export const slugifyHeading = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

