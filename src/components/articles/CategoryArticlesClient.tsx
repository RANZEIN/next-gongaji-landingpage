"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ARTICLES,
  ARTICLES_PER_PAGE,
  ARTICLE_CATEGORIES,
  getArticlesByCategory,
  getCategory,
} from "@/data/articles";
import { ArticleCtaBanner, Breadcrumb, Container, Eyebrow } from "@/components/ui";
import {
  ArticleCard,
  EmptyArticlesState,
  NotFoundBlock,
} from "./ArticleBlocks";

export function CategoryArticlesClient({ slug }: { slug: string }) {
  const category = getCategory(slug);
  const [limit, setLimit] = useState(ARTICLES_PER_PAGE);

  if (!category) {
    return <NotFoundBlock what="Kategori" />;
  }

  const list = getArticlesByCategory(slug);
  const empty = list.length === 0;
  const relatedCategories = ARTICLE_CATEGORIES.filter(
    (c) => c.slug !== slug && ARTICLES.some((a) => a.cat === c.slug)
  ).slice(0, 4);

  return (
    <>
      <section className="bg-paper pb-14 pt-[112px] lg:pt-[140px]">
        <Container>
          <Breadcrumb
            items={[
              { label: "Beranda", to: "/" },
              { label: "Artikel", to: "/artikel" },
              { label: category.name },
            ]}
          />
          <div className="h-fade">
            <Eyebrow>Kategori artikel</Eyebrow>
          </div>
          <h1 className="display mt-7 text-[40px] text-night sm:text-[60px]">
            <span className="h-mask">
              <span>{category.name}</span>
            </span>
          </h1>
          <p className="h-cta mt-6 max-w-prose text-[17px] leading-[1.65] text-muted sm:text-[19px]">
            {category.desc}
          </p>
        </Container>
      </section>

      <section className="bg-white py-16">
        <Container>
          {empty ? (
            <EmptyArticlesState />
          ) : (
            <>
              <div className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-8">
                  <ArticleCard article={list[0]} large />
                </div>
              </div>

              {list.length > 1 && (
                <div className="mt-14 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                  {list.slice(1, limit).map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
                </div>
              )}

              {list.length > limit && (
                <div className="mt-14 text-center">
                  <button
                    type="button"
                    onClick={() => setLimit((prev) => prev + ARTICLES_PER_PAGE)}
                    className="press min-h-[48px] rounded-btn border border-line px-6 text-[15px] font-medium text-night hover:border-night"
                  >
                    Muat lebih banyak
                  </button>
                </div>
              )}
            </>
          )}
        </Container>
      </section>

      <section className="bg-paper py-14">
        <Container>
          <h2 className="text-[13px] font-medium uppercase tracking-[0.14em] text-muted">
            Kategori terkait
          </h2>
          <ul className="mt-5 flex flex-wrap gap-2">
            {relatedCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/artikel/kategori/${cat.slug}`}
                  className="press inline-flex min-h-[44px] items-center rounded-full border border-line bg-white px-4 text-[14px] text-ink hover:border-night"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ArticleCtaBanner />
    </>
  );
}

