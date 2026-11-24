import type { Metadata } from "next";
import { PAGE_DESCRIPTIONS, SITE_URL } from "@/data/site";
import { AppPageClient } from "@/components/pages/AppPageClient";

export const metadata: Metadata = {
  title: "Gongaji App — Teman membangun kebiasaan bersama Al-Qur’an",
  description: PAGE_DESCRIPTIONS.app,
  alternates: { canonical: `${SITE_URL}/app` },
};

export default function AppPage() {
  return <AppPageClient />;
}

