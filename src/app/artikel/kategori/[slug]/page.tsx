import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";
import { ARTICLE_CATEGORIES, getCategory } from "@/data/articles";
import { CategoryArticlesClient } from "@/components/articles/CategoryArticlesClient";

export function generateStaticParams() {
  return ARTICLE_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) {
    return {
      title: "Kategori tidak ditemukan | Gongaji",
      description: "Kategori yang kamu cari tidak ditemukan.",
      robots: { index: false, follow: true },
    };
  }
  return {
    title: `${cat.seoTitle} | Gongaji`,
    description: cat.seoDesc,
    alternates: { canonical: `${SITE_URL}/artikel/kategori/${slug}` },
  };
}

export default async function ArtikelCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CategoryArticlesClient slug={slug} />;
}

