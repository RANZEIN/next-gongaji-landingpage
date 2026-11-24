"use client";

import React from "react";
import Link from "next/link";
import { QURSUS_URL, SITE_URL } from "@/data/site";
import {
  type Article,
  ARTICLE_AUTHORS,
  ARTICLE_COVER_PHOTOS,
  ARTICLE_COVER_SCREENS,
  formatDateId,
  getCategory,
  getRelatedArticles,
} from "@/data/articles";
import {
  ArrowRightIcon,
  Link2Icon,
  SearchIcon,
  Share2Icon,
} from "@/components/icons";
import {
  AssetPlaceholder,
  Button,
  Container,
  ExternalButton,
  Eyebrow,
  PhoneMockup,
  StoreBadges,
} from "@/components/ui";
import { useUI } from "@/components/ui-provider";

export function ArticleCover({
  article,
  className = "",
  phone = 170,
}: {
  article: Article;
  className?: string;
  phone?: number;
}) {
  const photo = ARTICLE_COVER_PHOTOS[article.cover];
  const screen = ARTICLE_COVER_SCREENS[article.cover];
  const alt = `Ilustrasi artikel: ${article.title}`;

  return (
    <div className={`cover relative overflow-hidden bg-soft ${className}`}>
      {photo ? (
        <img
          src={photo}
          alt={alt}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : screen ? (
        <div className="flex h-full w-full items-end justify-center overflow-hidden bg-brand-50 pt-8">
          <PhoneMockup screen={screen} width={phone} className="mb-[-38%]" />
        </div>
      ) : (
        <AssetPlaceholder
          kind="photo"
          label="Foto program QuPeduli"
          className="h-full w-full [&>div]:rounded-none [&>div]:border-0"
        />
      )}
    </div>
  );
}

export function ArticleMeta({
  article,
  withAuthor = true,
}: {
  article: Article;
  withAuthor?: boolean;
}) {
  const category = getCategory(article.cat);
  const author = ARTICLE_AUTHORS[article.author];

  return (
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] text-muted">
      <span className="flex items-center gap-1.5 text-night">
        <span
          className="h-1.5 w-1.5 rounded-full bg-sun-500"
          aria-hidden="true"
        />
        {category?.name}
      </span>
      <time dateTime={article.date}>{formatDateId(article.date)}</time>
      <span>{article.read} menit baca</span>
      {withAuthor && <span>{author.name}</span>}
    </p>
  );
}

export function ArticleCard({
  article,
  large = false,
  compact = false,
}: {
  article: Article;
  large?: boolean;
  compact?: boolean;
}) {
  return (
    <article className="article-card group relative flex h-full flex-col rounded-card">
      <ArticleCover
        article={article}
        className={`rounded-card ${
          large ? "aspect-[16/10]" : "aspect-[4/3]"
        }`}
        phone={large ? 240 : 170}
      />
      <div className={`flex flex-1 flex-col ${large ? "mt-6" : "mt-4"}`}>
        <ArticleMeta article={article} withAuthor={!compact} />
        <h3
          className={`${
            large
              ? "heading mt-3 text-[28px] sm:text-[34px]"
              : "mt-2 text-[19px] font-medium leading-snug tracking-[-0.01em]"
          } text-night`}
        >
          <Link
            href={`/artikel/${article.slug}`}
            className="after:absolute after:inset-0 after:content-['']"
          >
            <span className="u-link">{article.title}</span>
          </Link>
        </h3>
        {!compact && (
          <p className="mt-3 line-clamp-3 text-[15px] leading-[1.65] text-muted">
            {article.summary}
          </p>
        )}
        <span
          className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-brand-600"
          aria-hidden="true"
        >
          Baca artikel
          <ArrowRightIcon className="arrow h-4 w-4" />
        </span>
      </div>
    </article>
  );
}

export function ArticleSkeleton() {
  return (
    <div className="animate-pulse" aria-hidden="true">
      <div className="aspect-[4/3] rounded-card bg-soft" />
      <div className="mt-4 h-3 w-1/2 rounded bg-soft" />
      <div className="mt-3 h-5 w-5/6 rounded bg-soft" />
      <div className="mt-2 h-5 w-2/3 rounded bg-soft" />
    </div>
  );
}

export function EmptyArticlesState({
  query,
  onReset,
}: {
  query?: string;
  onReset?: () => void;
}) {
  return (
    <div className="rounded-card border border-dashed border-line bg-white px-6 py-16 text-center">
      <SearchIcon className="mx-auto h-6 w-6 text-muted" aria-hidden="true" />
      <p className="mt-4 text-[18px] font-medium text-night">
        {query
          ? `Belum ada artikel untuk “${query}”.`
          : "Belum ada artikel di bagian ini."}
      </p>
      <p className="mx-auto mt-2 max-w-[420px] text-[15px] text-muted">
        Coba kata kunci lain atau jelajahi kategori yang tersedia.
      </p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="press mt-6 inline-flex min-h-[44px] items-center rounded-btn border border-line px-5 text-[15px] font-medium text-night hover:border-night"
        >
          Tampilkan semua artikel
        </button>
      )}
    </div>
  );
}

export function InArticleCta({
  kind,
  article,
}: {
  kind: Article["cta"];
  article: Article;
}) {
  const boxClass =
    "my-12 rounded-card border border-line bg-paper p-7 sm:p-8";

  if (kind === "qursus") {
    return (
      <aside className={boxClass} aria-label="Ajakan: Qursus">
        <Eyebrow>Qursus by Gongaji</Eyebrow>
        <p className="heading mt-4 text-[24px] text-night sm:text-[28px]">
          Belajar membaca Al-Qur’an bersama mentor.
        </p>
        <p className="mt-3 max-w-prose text-[16px] leading-[1.65] text-muted">
          Kelas daring grup kecil, berjenjang dari Pemula hingga Mahir.
        </p>
        <div className="mt-6">
          <ExternalButton href={QURSUS_URL}>Pelajari Qursus</ExternalButton>
        </div>
      </aside>
    );
  }

  if (kind === "qupeduli") {
    return (
      <aside className={boxClass} aria-label="Ajakan: QuPeduli">
        <Eyebrow>QuPeduli by Gongaji</Eyebrow>
        <p className="heading mt-4 text-[24px] text-night sm:text-[28px]">
          Lihat program yang bisa kamu bantu.
        </p>
        <p className="mt-3 max-w-prose text-[16px] leading-[1.65] text-muted">
          Kenali campaigner, lihat penggunaan dana, dan ikuti perkembangan
          program.
        </p>
        <div className="mt-6">
          <Button to="/qupeduli">Jelajahi QuPeduli</Button>
        </div>
      </aside>
    );
  }

  if (kind === "related") {
    const nextArticle = getRelatedArticles(article)[0];
    return nextArticle ? (
      <aside className={boxClass} aria-label="Bacaan lanjutan">
        <p className="text-[13px] uppercase tracking-[0.12em] text-muted">
          Baca juga
        </p>
        <p className="heading mt-3 text-[22px] text-night sm:text-[26px]">
          {nextArticle.title}
        </p>
        <div className="mt-5">
          <Button variant="outline" to={`/artikel/${nextArticle.slug}`}>
            Baca artikel
          </Button>
        </div>
      </aside>
    ) : null;
  }

  return (
    <aside className={boxClass} aria-label="Ajakan: unduh Gongaji">
      <Eyebrow>Gongaji App</Eyebrow>
      <p className="heading mt-4 text-[24px] text-night sm:text-[28px]">
        Lanjutkan perjalananmu di Gongaji.
      </p>
      <p className="mt-3 max-w-prose text-[16px] leading-[1.65] text-muted">
        Atur target tilawah, dengarkan murottal, dan pantau progresmu.
      </p>
      <StoreBadges className="mt-6" />
    </aside>
  );
}

export function ShareButtons({
  article,
  vertical = false,
}: {
  article: Article;
  vertical?: boolean;
}) {
  const { toast } = useUI();
  const canNativeShare = React.useSyncExternalStore(
    () => () => {},
    () => typeof navigator !== "undefined" && Boolean(navigator.share),
    () => false
  );

  const url = `${SITE_URL}/artikel/${article.slug}`;
  const btnClass =
    "press flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-btn border border-line bg-white px-3 text-[14px] text-ink hover:border-night";

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      toast("Tautan artikel disalin.");
    } catch {
      toast(
        "Tautan tidak dapat disalin otomatis. Salin dari bilah alamat.",
        "info"
      );
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({ title: article.title, url });
    } catch {
      // User dismissed share sheet
    }
  };

  return (
    <div
      className={`flex ${
        vertical ? "flex-col items-stretch" : "flex-wrap"
      } gap-2`}
      role="group"
      aria-label="Bagikan artikel"
    >
      {canNativeShare && (
        <button
          type="button"
          onClick={nativeShare}
          className={`${btnClass} lg:hidden`}
        >
          <Share2Icon className="h-4 w-4" aria-hidden="true" />
          Bagikan
        </button>
      )}
      <button type="button" onClick={copyLink} className={btnClass}>
        <Link2Icon className="h-4 w-4" aria-hidden="true" />
        Salin tautan
      </button>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(
          `${article.title} ${url}`
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className={btnClass}
      >
        WhatsApp
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
          url
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        className={btnClass}
      >
        Facebook
      </a>
      <a
        href={`https://x.com/intent/post?url=${encodeURIComponent(
          url
        )}&text=${encodeURIComponent(article.title)}`}
        target="_blank"
        rel="noopener noreferrer"
        className={btnClass}
      >
        X
      </a>
    </div>
  );
}

export function NotFoundBlock({ what }: { what: string }) {
  return (
    <section className="bg-paper pb-28 pt-[140px]">
      <Container>
        <Eyebrow>Error 404</Eyebrow>
        <h1 className="display mt-7 text-[40px] text-night sm:text-[60px]">
          {what} tidak ditemukan.
        </h1>
        <p className="mt-6 max-w-prose text-[17px] leading-[1.65] text-muted">
          Tautan mungkin sudah berubah atau halamannya dipindahkan. Kembali ke
          daftar artikel atau jelajahi kategori.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button to="/artikel">Lihat semua artikel</Button>
          <Button variant="outline" to="/">
            Kembali ke beranda
          </Button>
        </div>
      </Container>
    </section>
  );
}
