"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { QURSUS_URL } from "@/data/site";
import {
  ARTICLE_AUTHORS,
  formatDateId,
  getArticle,
  getCategory,
  getRelatedArticles,
  getSortedArticles,
  slugifyHeading,
} from "@/data/articles";
import { ArrowRightIcon, ChevronDownIcon } from "@/components/icons";
import { ArticleCtaBanner, Breadcrumb, Container } from "@/components/ui";
import {
  ArticleCard,
  ArticleCover,
  InArticleCta,
  NotFoundBlock,
  ShareButtons,
} from "./ArticleBlocks";

const INLINE_PRODUCT_LINKS: [string, string][] = [
  ["Gongaji App", "/app"],
  ["Qursus", QURSUS_URL],
  ["QuPeduli", "/qupeduli"],
];

function linkifyParagraph(text: string, seen: Set<string>) {
  const regex = new RegExp(
    `(${INLINE_PRODUCT_LINKS.map(([label]) => label).join("|")})`
  );
  return text.split(regex).map((chunk, idx) => {
    const match = INLINE_PRODUCT_LINKS.find(([label]) => label === chunk);
    if (!match || seen.has(chunk)) return chunk;
    seen.add(chunk);
    const linkClass =
      "font-medium text-brand-600 underline decoration-brand-300 underline-offset-4 hover:decoration-brand-600";
    return match[1].startsWith("http") ? (
      <a key={idx} href={match[1]} className={linkClass}>
        {chunk}
      </a>
    ) : (
      <Link key={idx} href={match[1]} className={linkClass}>
        {chunk}
      </Link>
    );
  });
}

export function ArticleDetailClient({ slug }: { slug: string }) {
  const article = getArticle(slug);
  const [activeSec, setActiveSec] = useState<string | null>(null);
  const [tocOpen, setTocOpen] = useState(false);

  useEffect(() => {
    if (!article || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSec(entry.target.id);
        }),
      { rootMargin: "-20% 0px -70% 0px" }
    );
    document.querySelectorAll("[data-sec]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [slug, article]);

  if (!article) {
    return <NotFoundBlock what="Artikel" />;
  }

  const category = getCategory(article.cat);
  const author = ARTICLE_AUTHORS[article.author];
  const sorted = getSortedArticles();
  const currentIdx = sorted.findIndex((a) => a.slug === article.slug);
  const nextArticle = sorted[(currentIdx + 1) % sorted.length];
  const related = getRelatedArticles(article).slice(0, 3);
  const seenInlineLinks = new Set<string>();
  const tocItems = article.sections.map((sec) => ({
    id: slugifyHeading(sec.h),
    h: sec.h,
  }));
  const bottomCtaKind = article.cta === "download" ? "qursus" : "download";

  return (
    <>
      <header className="bg-paper pb-12 pt-[112px] lg:pt-[140px]">
        <Container>
          <Breadcrumb
            items={[
              { label: "Beranda", to: "/" },
              { label: "Artikel", to: "/artikel" },
              {
                label: category?.name ?? article.cat,
                to: `/artikel/kategori/${article.cat}`,
              },
              { label: article.title },
            ]}
          />
          <div className="max-w-[820px]">
            <Link
              href={`/artikel/kategori/${article.cat}`}
              className="inline-flex min-h-[44px] items-center gap-2 text-[13px] font-medium uppercase tracking-[0.12em] text-brand-600"
            >
              <span
                className="h-1.5 w-1.5 rounded-full bg-sun-500"
                aria-hidden="true"
              />
              {category?.name ?? article.cat}
            </Link>
            <h1
              className="display mt-3 text-[34px] text-night sm:text-[48px] lg:text-[56px]"
              style={{ lineHeight: 1.06 }}
            >
              {article.title}
            </h1>
            <p className="mt-6 text-[18px] leading-[1.65] text-muted sm:text-[20px]">
              {article.summary}
            </p>
            <p className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-1 text-[14px] text-muted">
              <span className="text-night">{author.name}</span>
              <span>
                Terbit{" "}
                <time dateTime={article.date}>
                  {formatDateId(article.date)}
                </time>
              </span>
              {article.updated !== article.date && (
                <span>
                  Diperbarui{" "}
                  <time dateTime={article.updated}>
                    {formatDateId(article.updated)}
                  </time>
                </span>
              )}
              <span>{article.read} menit baca</span>
            </p>
          </div>
        </Container>
      </header>

      <Container className="-mt-2 pb-6">
        <div className="mx-auto max-w-[1000px]">
          <ArticleCover
            article={article}
            className="aspect-[16/9] rounded-card"
            phone={260}
          />
        </div>
      </Container>

      <Container className="grid gap-12 py-14 lg:grid-cols-[220px_minmax(0,720px)] lg:justify-center lg:gap-16">
        <aside
          className="lg:sticky lg:top-28 lg:self-start"
          aria-label="Navigasi artikel"
        >
          <button
            type="button"
            onClick={() => setTocOpen((prev) => !prev)}
            aria-expanded={tocOpen}
            aria-controls="toc"
            className="flex min-h-[48px] w-full items-center justify-between rounded-btn border border-line bg-white px-4 text-[15px] font-medium text-night lg:hidden"
          >
            Daftar isi
            <ChevronDownIcon
              className={`h-4 w-4 transition-transform duration-300 ${
                tocOpen ? "rotate-180" : ""
              }`}
              aria-hidden="true"
            />
          </button>

          <nav
            id="toc"
            aria-label="Daftar isi"
            className={`grid transition-[grid-template-rows] duration-300 ease-brand lg:!grid-rows-[1fr] ${
              tocOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
            }`}
          >
            <div className="overflow-hidden">
              <p className="mt-6 hidden text-[12px] font-medium uppercase tracking-[0.14em] text-muted lg:block">
                Daftar isi
              </p>
              <ol className="mt-3 border-l border-line">
                {tocItems.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById(sec.id)
                          ?.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        setTocOpen(false);
                      }}
                      className={`-ml-px block min-h-[44px] border-l-2 py-2.5 pl-4 text-[14px] leading-snug transition-colors ${
                        activeSec === sec.id
                          ? "border-brand-500 text-night"
                          : "border-transparent text-muted hover:text-night"
                      }`}
                      aria-current={
                        activeSec === sec.id ? "location" : undefined
                      }
                    >
                      {sec.h}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <div className="mt-8 hidden lg:block">
            <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.14em] text-muted">
              Bagikan
            </p>
            <ShareButtons article={article} vertical />
          </div>
        </aside>

        <article className="min-w-0">
          {article.sections.map((sec, idx) => (
            <section
              key={sec.h}
              id={slugifyHeading(sec.h)}
              data-sec
              className="scroll-mt-28"
            >
              <h2 className="heading text-[26px] text-night sm:text-[32px]">
                {sec.h}
              </h2>
              {sec.p.map((paragraph, pIdx) => (
                <p
                  key={pIdx}
                  className="mt-5 text-[18px] leading-[1.8] text-ink"
                >
                  {linkifyParagraph(paragraph, seenInlineLinks)}
                </p>
              ))}
              {sec.ul && (
                <ul className="mt-5 list-disc space-y-2 pl-6 text-[18px] leading-[1.7] text-ink marker:text-brand-500">
                  {sec.ul.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {sec.ol && (
                <ol className="mt-5 list-decimal space-y-2 pl-6 text-[18px] leading-[1.7] text-ink marker:text-brand-500">
                  {sec.ol.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              )}
              {sec.quote && (
                <blockquote className="my-8 border-l-2 border-sun-500 pl-6 text-[22px] leading-[1.5] tracking-[-0.01em] text-night">
                  <em>{sec.quote}</em>
                </blockquote>
              )}
              {idx === 1 && (
                <InArticleCta kind={article.cta} article={article} />
              )}
              <div className="h-8" />
            </section>
          ))}

          <InArticleCta kind={bottomCtaKind} article={article} />

          <div className="mt-10 border-t border-line pt-8 lg:hidden">
            <p className="mb-3 text-[12px] font-medium uppercase tracking-[0.14em] text-muted">
              Bagikan artikel
            </p>
            <ShareButtons article={article} />
          </div>

          <div className="mt-12 flex items-start gap-4 rounded-card border border-line bg-white p-6">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-[16px] font-medium text-brand-600"
              aria-hidden="true"
            >
              {author.name[0]}
            </span>
            <div>
              <p className="text-[16px] font-medium text-night">
                {author.name}
              </p>
              <p className="text-[13px] text-muted">{author.role}</p>
              <p className="mt-2 text-[15px] leading-[1.6] text-muted">
                {author.bio}
              </p>
            </div>
          </div>

          {article.tags.length > 0 && (
            <ul
              className="mt-6 flex flex-wrap gap-2"
              aria-label="Tag"
            >
              {article.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-soft px-3 py-1 text-[13px] text-ink"
                >
                  #{tag}
                </li>
              ))}
            </ul>
          )}
        </article>
      </Container>

      {related.length > 0 && (
        <section className="bg-paper py-16">
          <Container>
            <h2 className="heading text-[28px] text-night sm:text-[34px]">
              Artikel terkait
            </h2>
            <div className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ArticleCard key={item.slug} article={item} compact />
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className="bg-white py-14">
        <Container>
          <Link
            href={`/artikel/${nextArticle.slug}`}
            className="group lift flex min-h-[88px] flex-col justify-center gap-1 rounded-card border border-line p-6 hover:-translate-y-[3px] hover:border-[#BDBDBD] sm:flex-row sm:items-center sm:justify-between"
          >
            <span>
              <span className="block text-[13px] uppercase tracking-[0.12em] text-muted">
                Artikel selanjutnya
              </span>
              <span className="mt-1 block text-[20px] font-medium text-night">
                <span className="u-link">{nextArticle.title}</span>
              </span>
            </span>
            <ArrowRightIcon
              className="arrow hidden h-5 w-5 text-brand-600 sm:block"
              aria-hidden="true"
            />
          </Link>
        </Container>
      </section>

      <ArticleCtaBanner />
    </>
  );
}

