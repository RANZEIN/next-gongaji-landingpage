import type { Metadata } from "next";
import { PAGE_DESCRIPTIONS, SITE_URL } from "@/data/site";
import { QuPeduliPageClient } from "@/components/pages/QuPeduliPageClient";

export const metadata: Metadata = {
  title: "QuPeduli – Platform Donasi Online, Sedekah & Wakaf Terpercaya",
  description: PAGE_DESCRIPTIONS.qupeduli,
  alternates: { canonical: `${SITE_URL}/qupeduli` },
};

export default function QuPeduliPage() {
  return <QuPeduliPageClient />;
}

