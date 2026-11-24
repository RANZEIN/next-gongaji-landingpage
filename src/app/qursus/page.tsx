import type { Metadata } from "next";
import { PAGE_DESCRIPTIONS, SITE_URL } from "@/data/site";
import { QursusPageClient } from "@/components/pages/QursusPageClient";

export const metadata: Metadata = {
  title: "Qursus by Gongaji — Belajar ngaji lebih terarah",
  description: PAGE_DESCRIPTIONS.qursus,
  alternates: { canonical: `${SITE_URL}/qursus` },
};

export default function QursusPage() {
  return <QursusPageClient />;
}

