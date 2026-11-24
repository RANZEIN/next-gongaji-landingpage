import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";
import { ArticlesIndexClient } from "@/components/articles/ArticlesIndexClient";

export const metadata: Metadata = {
  title:
    "Artikel Gongaji: Panduan Al-Qur’an, Belajar Ngaji, dan Ibadah Harian",
  description:
    "Temukan panduan membaca Al-Qur’an, belajar ngaji, doa dan dzikir, serta kebiasaan ibadah harian bersama Gongaji.",
  alternates: { canonical: `${SITE_URL}/artikel` },
};

export default function ArtikelPage() {
  return <ArticlesIndexClient />;
}

