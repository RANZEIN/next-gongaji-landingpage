import type { Metadata } from "next";
import Link from "next/link";
import {
  PAGE_DESCRIPTIONS,
  QURSUS_URL,
  SITE_URL,
} from "@/data/site";
import { ArrowRightIcon } from "@/components/icons";
import { CtaBanner, StoreBadges } from "@/components/ui";
import { HeroSection } from "@/components/home/HeroSection";
import { EcosystemSection } from "@/components/home/EcosystemSection";
import { AppShowcaseSection } from "@/components/home/AppShowcaseSection";
import {
  AboutSection,
  ArticlesPreviewSection,
  ManifestoSection,
  QuPeduliSection,
  QursusSection,
  StatsSection,
  StoriesSection,
} from "@/components/home/HomeSections";

export const metadata: Metadata = {
  title: "Gongaji — Lebih mudah dekat dengan Al-Qur’an",
  description: PAGE_DESCRIPTIONS.home,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    title: "Gongaji — Lebih mudah dekat dengan Al-Qur’an",
    description: PAGE_DESCRIPTIONS.home,
    url: `${SITE_URL}/`,
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gongaji — Lebih mudah dekat dengan Al-Qur’an",
    description: PAGE_DESCRIPTIONS.home,
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <EcosystemSection />
      <AppShowcaseSection />
      <QursusSection />
      <StatsSection />
      <QuPeduliSection />
      <StoriesSection />
      <ManifestoSection />
      <ArticlesPreviewSection />
      <AboutSection />
      <CtaBanner
        hasStore
        label="Mulai hari ini"
        title={
          <>
            Setiap langkah <em className="text-sun-500">punya arti</em>.
          </>
        }
        desc="Baca bersama Gongaji, belajar melalui Qursus, atau hadirkan lebih banyak kebaikan lewat QuPeduli."
      >
        <StoreBadges dark />
        <ul className="flex flex-col border-t border-white/20 text-[15px] sm:flex-row sm:gap-6 sm:border-0 lg:flex-col lg:gap-0 lg:border-t">
          <li className="border-b border-white/20 sm:border-0 lg:border-b">
            <Link
              href="/app"
              className="group flex min-h-[48px] items-center justify-between gap-3 text-white/85 hover:text-white"
            >
              Gongaji App
              <ArrowRightIcon className="arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </li>
          <li className="border-b border-white/20 sm:border-0 lg:border-b">
            <a
              href={QURSUS_URL}
              className="group flex min-h-[48px] items-center justify-between gap-3 text-white/85 hover:text-white"
            >
              Qursus
              <ArrowRightIcon className="arrow h-4 w-4" aria-hidden="true" />
            </a>
          </li>
          <li className="border-b border-white/20 sm:border-0 lg:border-b">
            <Link
              href="/qupeduli"
              className="group flex min-h-[48px] items-center justify-between gap-3 text-white/85 hover:text-white"
            >
              QuPeduli
              <ArrowRightIcon className="arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </CtaBanner>
    </>
  );
}
