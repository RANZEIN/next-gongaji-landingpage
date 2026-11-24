"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ARTICLES,
  ARTICLES_PER_PAGE,
  ARTICLE_CATEGORIES,
  getArticlesByCategory,
  getCategory,
  getPopularArticles,
  getSortedArticles,
} from "@/data/articles";
import { ArrowRightIcon, SearchIcon, XIcon } from "@/components/icons";
import {
  ArticleCtaBanner,
  Breadcrumb,
  Container,
  Eyebrow,
  Reveal,
} from "@/components/ui";
import {
  ArticleCard,
  ArticleSkeleton,
  EmptyArticlesState,
} from "./ArticleBlocks";

export function ArticlesIndexClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("semua");
  const [limit, setLimit] = useState(ARTICLES_PER_PAGE);
  const [loading, setLoading] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const isFiltered = query.trim() !== "" || category !== "semua";

  const triggerLoading = () => {
    setLoading(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setLoading(false), 380);
  };

  const handleSearch = (val: string) => {
    setQuery(val);
    setLimit(ARTICLES_PER_PAGE);
    triggerLoading();
  };

  const handleCategory = (catSlug: string) => {
    setCategory(catSlug);
    setLimit(ARTICLES_PER_PAGE);
    triggerLoading();
  };

  const featured = ARTICLES.filter((a) => a.featured);
  const sorted = getSortedArticles();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sorted.filter(
      (a) =>
        (category === "semua" || a.cat === category) &&
        (!q ||
          (a.title + a.summary + a.tags.join(" ")).toLowerCase().includes(q))
    );
  }, [query, category, sorted]);

  const countByCat = (slug: string) =>
    ARTICLES.filter((a) => a.cat === slug).length;

  return (
    <>
      <section className="bg-paper pb-16 pt-[112px] lg:pt-[140px]">
        <Container>
          <Breadcrumb
            items={[{ label: "Beranda", to: "/" }, { label: "Artikel" }]}
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="h-fade">
                <Eyebrow>Wawasan Islami</Eyebrow>
              </div>
              <h1 className="display mt-7 text-[40px] text-night sm:text-[56px] lg:text-[68px]">
                <span className="h-mask">
                  <span>Temukan Panduan untuk</span>
                </span>
                <span className="h-mask d2">
                  <span>
                    <em className="text-muted">
                      Jadi Lebih Dekat dengan Al-Qur’an
                    </em>
                  </span>
                </span>
              </h1>
              <p className="h-cta mt-7 max-w-prose text-[17px] leading-[1.65] text-muted sm:text-[19px]">
                Bacaan singkat dan praktis untuk menemani kamu membaca, belajar,
                dan berbagi kebaikan setiap hari.
              </p>
            </div>

            <div className="h-cta lg:col-span-4">
              <form role="search" onSubmit={(e) => e.preventDefault()}>
                <label htmlFor="cari-artikel" className="sr-only">
                  Cari artikel
                </label>
                <div className="relative">
                  <SearchIcon
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="cari-artikel"
                    type="search"
                    value={query}
                    onChange={(e) => handleSearch(e.target.value)}
                    placeholder="Cari artikel, mis. tajwid"
                    className="h-[52px] w-full rounded-btn border border-line bg-white pl-12 pr-11 text-[16px] text-night placeholder:text-muted focus:border-brand-500"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => handleSearch("")}
                      aria-label="Hapus pencarian"
                      className="absolute right-1.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-muted hover:text-night"
                    >
                      <XIcon className="h-4 w-4" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </Container>
      </section>

      {!isFiltered && (
        <section className="bg-white py-20">
          <Container>
            <Reveal>
              <p className="text-[13px] uppercase tracking-[0.14em] text-muted">
                Pilihan redaksi
              </p>
            </Reveal>
            <div className="mt-8 grid gap-x-8 gap-y-12 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                <ArticleCard article={featured[0]} large />
              </Reveal>
              <div className="grid gap-y-10 lg:col-span-5">
                {featured.slice(1, 3).map((article, idx) => (
                  <Reveal key={article.slug} delay={idx * 60}>
                    <ArticleCard article={article} compact />
                  </Reveal>
                ))}
              </div>
            </div>
          </Container>
        </section>
      )}

      <section id="terbaru" className="bg-paper py-20">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="heading text-[32px] text-night sm:text-[40px]">
              {isFiltered
                ? `${filtered.length} artikel ditemukan`
                : "Artikel terbaru"}
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter kategori"
            className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {[{ slug: "semua", name: "Semua" }, ...ARTICLE_CATEGORIES].map(
              (cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  aria-pressed={category === cat.slug}
                  onClick={() => handleCategory(cat.slug)}
                  className={`press min-h-[44px] shrink-0 rounded-full border px-4 text-[14px] ${
                    category === cat.slug
                      ? "border-night bg-night text-white"
                      : "border-line bg-white text-ink hover:border-night"
                  }`}
                >
                  {cat.name}
                </button>
              )
            )}
          </div>

          <div
            className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3"
            aria-busy={loading}
          >
            {loading
              ? Array.from({ length: 6 }, (_, idx) => (
                  <ArticleSkeleton key={idx} />
                ))
              : filtered
                  .slice(0, limit)
                  .map((article) => (
                    <ArticleCard key={article.slug} article={article} />
                  ))}
          </div>

          {!loading && filtered.length === 0 && (
            <EmptyArticlesState
              query={query.trim()}
              onReset={() => {
                setQuery("");
                setCategory("semua");
              }}
            />
          )}

          {!loading && filtered.length > limit && (
            <div className="mt-14 text-center">
              <button
                type="button"
                onClick={() => setLimit((prev) => prev + ARTICLES_PER_PAGE)}
                className="press min-h-[48px] rounded-btn border border-line bg-white px-6 text-[15px] font-medium text-night hover:border-night"
              >
                Muat lebih banyak
              </button>
            </div>
          )}
        </Container>
      </section>

      {!isFiltered && (
        <>
          <section className="bg-white py-20">
            <Container className="grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <h2 className="heading text-[32px] text-night sm:text-[40px]">
                  Jelajahi kategori
                </h2>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {ARTICLE_CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/artikel/kategori/${cat.slug}`}
                        className="group lift flex min-h-[88px] flex-col justify-center rounded-card border border-line bg-white p-5 hover:-translate-y-[3px] hover:border-[#BDBDBD]"
                      >
                        <span className="text-[17px] font-medium text-night">
                          {cat.name}
                        </span>
                        <span className="mt-1 text-[13px] text-muted">
                          {countByCat(cat.slug)} artikel
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-4 lg:col-start-9">
                <h2 className="heading text-[32px] text-night sm:text-[40px]">
                  Paling banyak dibaca
                </h2>
                <ol className="mt-8 border-t border-line">
                  {getPopularArticles()
                    .slice(0, 4)
                    .map((article, idx) => (
                      <li key={article.slug} className="border-b border-line">
                        <Link
                          href={`/artikel/${article.slug}`}
                          className="group flex min-h-[72px] items-start gap-4 py-4"
                        >
                          <span className="w-6 text-[20px] tabular-nums text-muted">
                            {idx + 1}
                          </span>
                          <span className="text-[16px] leading-snug text-night">
                            <span className="u-link">{article.title}</span>
                          </span>
                        </Link>
                      </li>
                    ))}
                </ol>
              </div>
            </Container>
          </section>

          {["belajar-ngaji", "al-quran-tilawah"].map((catSlug) => {
            const cat = getCategory(catSlug);
            if (!cat) return null;
            const list = getArticlesByCategory(catSlug).slice(0, 3);
            return (
              <section key={catSlug} className="bg-paper py-16">
                <Container>
                  <div className="flex items-end justify-between gap-4">
                    <h2 className="heading text-[28px] text-night sm:text-[34px]">
                      {cat.name}
                    </h2>
                    <Link
                      href={`/artikel/kategori/${catSlug}`}
                      className="group inline-flex min-h-[44px] items-center gap-1.5 text-[15px] font-medium text-brand-600"
                    >
                      <span className="u-link">Lihat semua</span>
                      <ArrowRightIcon
                        className="arrow h-4 w-4"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                  <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
                    {list.map((article) => (
                      <ArticleCard
                        key={article.slug}
                        article={article}
                        compact
                      />
                    ))}
                  </div>
                </Container>
              </section>
            );
          })}
        </>
      )}

      <ArticleCtaBanner />
    </>
  );
}

