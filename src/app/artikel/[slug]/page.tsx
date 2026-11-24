import type { Metadata } from "next";
import { SITE_URL } from "@/data/site";
import { ARTICLES, getArticle } from "@/data/articles";
import { ArticleDetailClient } from "@/components/articles/ArticleDetailClient";

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) {
    return {
      title: "Artikel tidak ditemukan | Gongaji",
      description: "Artikel yang kamu cari tidak ditemukan.",
      robots: { index: false, follow: true },
    };
  }
  return {
    title: article.seoTitle,
    description: article.seoDesc,
    alternates: { canonical: `${SITE_URL}/artikel/${article.slug}` },
    openGraph: {
      title: article.seoTitle,
      description: article.seoDesc,
      type: "article",
      url: `${SITE_URL}/artikel/${article.slug}`,
      locale: "id_ID",
    },
  };
}

export default async function ArtikelDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <ArticleDetailClient slug={slug} />;
}

