"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  CAMPAIGNS,
  FEATURE_ICONS,
  formatRupiah,
  formatShortRupiah,
  FUND_ALLOCATION,
  HOME_STORIES,
  MEDIA,
  MENTORS,
  QURSUS_URL,
} from "@/data/site";
import { ARTICLES } from "@/data/articles";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BadgeCheckIcon,
  ChevronDownIcon,
  FileTextIcon,
  MegaphoneIcon,
} from "@/components/icons";
import {
  AssetPlaceholder,
  Button,
  Container,
  ExternalButton,
  Eyebrow,
  ProgressBar,
  Reveal,
  RevealImage,
  SectionHeader,
  UnderlineLink,
  useInView,
} from "@/components/ui";
import { useDonateModal } from "@/components/ui-provider";
import { ArticleCard } from "@/components/articles/ArticleBlocks";

const subscribeReducedMotion = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function QursusSection() {
  return (
    <section data-nav="qursus" className="bg-white py-28 sm:py-36">
      <Container className="grid gap-14 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <RevealImage
            reveal="clip"
            src={MEDIA.teachingSmile}
            alt="Mentor Qursus tersenyum saat membimbing kelas daring"
            className="zoom-hover aspect-[4/5] rounded-card sm:aspect-[5/4] lg:aspect-[4/5]"
            imgClassName="object-[50%_35%]"
          />
        </div>

        <Reveal delay={100} className="lg:col-span-5 lg:col-start-8">
          <Eyebrow>Qursus by Gongaji</Eyebrow>
          <h2 className="heading mt-6 text-[38px] text-night sm:text-[52px]">
            Belajar mengaji, dibimbing sampai <em>lebih percaya diri</em>.
          </h2>
          <p className="mt-6 max-w-prose text-[17px] leading-[1.65] text-muted sm:text-[18px]">
            Kelas daring dalam grup kecil bersama mentor, berjenjang dari
            Pemula hingga Mahir.
          </p>

          <ul className="mt-10 border-t border-line">
            {[
              "Dibimbing mentor langsung",
              "Kelas kecil 5–8 peserta",
              "Jenjang, rapor, dan sertifikat",
            ].map((point, idx) => (
              <li
                key={point}
                className="flex items-center gap-5 border-b border-line py-4 text-[17px] text-night"
              >
                <span className="w-5 text-[13px] text-muted">0{idx + 1}</span>
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-6">
            <ExternalButton href={QURSUS_URL}>Pelajari Qursus</ExternalButton>
            <span className="flex items-center gap-3 text-[13px] text-muted">
              <ul
                className="mentor-stack flex items-center"
                aria-label="Mentor Qursus"
              >
                {MENTORS.slice(0, 4).map((mentor) => (
                  <li
                    key={mentor.name}
                    className="h-8 w-8 overflow-hidden rounded-full border-2 border-white bg-soft"
                  >
                    <img
                      src={mentor.photo}
                      alt=""
                      className="h-full w-full object-cover object-top"
                      loading="lazy"
                    />
                  </li>
                ))}
              </ul>
              Mentor Qursus
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function CountUp({
  to,
  suffix = "",
  duration = 1100,
}: {
  to: number;
  suffix?: string;
  duration?: number;
}) {
  const [ref, inView] = useInView(0.5);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => false
  );
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (reduced || !inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      setVal(Math.round(to * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduced]);

  const displayVal = reduced ? to : val;

  return (
    <span ref={ref}>
      <span aria-hidden="true" className="tabular-nums">
        {displayVal}
        {suffix}
      </span>
      <span className="sr-only">
        {to}
        {suffix}
      </span>
    </span>
  );
}

export function StatsSection() {
  const stats = [
    { n: "50 ribu+", num: 50, suffix: " ribu+", l: "download" },
    { n: "10 ribu+", num: 10, suffix: " ribu+", l: "pengguna aktif bulanan" },
    { n: "Ribuan", l: "aktivitas tilawah setiap hari" },
  ];

  return (
    <section className="bg-paper py-28">
      <Container>
        <Reveal>
          <Eyebrow>Perjalanan baik yang terus bertumbuh</Eyebrow>
        </Reveal>
        <dl className="mt-12 grid border-y border-line sm:grid-cols-3">
          {stats.map((item, idx) => (
            <Reveal
              key={item.l}
              delay={idx * 80}
              className={`py-10 sm:px-8 sm:py-14 ${
                idx > 0
                  ? "border-t border-line sm:border-l sm:border-t-0"
                  : "sm:pl-0"
              }`}
            >
              <dt className="sr-only">{item.l}</dt>
              <dd>
                <span className="display block text-[56px] font-[450] text-night lg:text-[76px]">
                  {item.num ? (
                    <CountUp to={item.num} suffix={item.suffix} />
                  ) : (
                    item.n
                  )}
                </span>
                <span className="mt-3 block text-[16px] text-muted">
                  {item.l}
                </span>
              </dd>
            </Reveal>
          ))}
        </dl>
        <p className="mt-5 text-[13px] text-muted">
          Data internal Gongaji App, September 2026.
        </p>
      </Container>
    </section>
  );
}

export function QuPeduliSection() {
  const openDonate = useDonateModal();
  const [expanded, setExpanded] = useState(false);
  const campaign = CAMPAIGNS[0];
  const pct = (campaign.raised / campaign.target) * 100;
  const totalAllocation = FUND_ALLOCATION.reduce(
    (sum, item) => sum + item.value,
    0
  );

  return (
    <section data-nav="qupeduli" className="bg-white py-28 sm:py-36">
      <Container>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <Eyebrow>QuPeduli by Gongaji</Eyebrow>
            <h2 className="heading mt-6 text-[40px] text-night sm:text-[56px]">
              Kebaikan dimulai dari <em>rasa percaya</em>.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-4 lg:col-start-9">
            <p className="text-[17px] leading-[1.65] text-muted">
              Kenali campaigner, lihat penggunaan dana, dan ikuti perkembangan
              program yang kamu bantu.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-14">
          <article
            className={`lift overflow-hidden rounded-card border border-line hover:border-[#BDBDBD] ${
              expanded ? "" : "hover:-translate-y-1"
            }`}
          >
            <div className="grid lg:grid-cols-12">
              <Link
                href="/qupeduli"
                tabIndex={-1}
                aria-hidden="true"
                className="zoom-hover relative block overflow-hidden lg:col-span-5"
              >
                <AssetPlaceholder
                  kind="photo"
                  label="Cover campaign"
                  className="h-full min-h-[260px] [&>div]:rounded-none [&>div]:border-0"
                />
              </Link>

              <div className="p-7 sm:p-10 lg:col-span-7">
                <div className="group relative">
                  <p className="flex items-center gap-2 text-[12px] uppercase tracking-[0.12em] text-muted">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-sun-500"
                      aria-hidden="true"
                    />
                    {campaign.category}
                  </p>
                  <h3 className="heading mt-3 text-[28px] text-night sm:text-[34px]">
                    <Link
                      href="/qupeduli"
                      className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-4"
                    >
                      {campaign.title}
                    </Link>
                  </h3>
                  <p className="mt-3 flex items-center gap-1.5 text-[15px] text-ink">
                    {campaign.campaigner}
                    <BadgeCheckIcon
                      className="h-4 w-4 text-brand-500"
                      aria-hidden="true"
                    />
                    <span className="text-muted">
                      · Campaigner terverifikasi
                    </span>
                  </p>
                  <span
                    className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-[15px] font-medium text-brand-600 transition-colors duration-150 group-hover:text-brand-800"
                    aria-hidden="true"
                  >
                    <span className="u-link">Lihat Program</span>
                    <ArrowRightIcon className="arrow h-4 w-4" />
                  </span>
                </div>

                <ProgressBar
                  className="mt-8 !h-1.5"
                  value={pct}
                  label={`Dana terkumpul ${Math.round(pct)} persen`}
                />

                <dl className="mt-6 grid grid-cols-2 gap-y-5 sm:grid-cols-4">
                  {[
                    ["Terkumpul", formatShortRupiah(campaign.raised)],
                    ["Target", formatShortRupiah(campaign.target)],
                    ["Donatur", campaign.donors.toLocaleString("id-ID")],
                    ["Sisa waktu", `${campaign.daysLeft} hari`],
                  ].map(([dt, dd], idx) => (
                    <div
                      key={dt}
                      className={
                        idx % 2 === 1 || idx > 0
                          ? "sm:border-l sm:border-line sm:pl-5"
                          : ""
                      }
                    >
                      <dt className="text-[13px] text-muted">{dt}</dt>
                      <dd className="mt-1 text-[20px] tracking-[-0.01em] text-night">
                        {dd}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-8 flex items-start gap-3 border-t border-line pt-6">
                  <MegaphoneIcon
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                    aria-hidden="true"
                  />
                  <p className="text-[15px] text-ink">
                    <span className="text-muted">
                      Kabar terbaru · 2 hari lalu
                    </span>
                    <br />
                    120 mushaf sudah diterima santri TPQ Al-Hidayah.
                  </p>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button onClick={() => openDonate(campaign)}>
                    Donasi sekarang
                  </Button>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls="qupeduli-detail"
                    onClick={() => setExpanded((prev) => !prev)}
                    className="press flex min-h-[48px] items-center justify-center gap-2 rounded-btn border border-line px-5 text-[15px] font-medium text-night hover:border-night"
                  >
                    {expanded
                      ? "Sembunyikan transparansi dana"
                      : "Lihat transparansi dana"}
                    <ChevronDownIcon
                      className={`h-4 w-4 transition-transform duration-300 ease-brand ${
                        expanded ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>

            <div
              id="qupeduli-detail"
              className="grid transition-[grid-template-rows] duration-[450ms] ease-brand"
              style={{ gridTemplateRows: expanded ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <div className="grid gap-10 border-t border-line bg-paper p-7 sm:p-10 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <p className="text-[14px] text-muted">
                      Rencana penggunaan dana · {formatRupiah(totalAllocation)}
                    </p>
                    <ul className="mt-5 space-y-5">
                      {FUND_ALLOCATION.map((row) => (
                        <li key={row.label}>
                          <div className="flex justify-between gap-4 text-[15px]">
                            <span className="text-ink">{row.label}</span>
                            <span className="tabular-nums text-night">
                              {formatRupiah(row.value)}{" "}
                              <span className="text-muted">
                                ·{" "}
                                {Math.round(
                                  (row.value / totalAllocation) * 100
                                )}
                                %
                              </span>
                            </span>
                          </div>
                          <div className="mt-2 h-1 overflow-hidden rounded-full bg-line">
                            <div
                              className="h-full rounded-full bg-brand-500 transition-[width] duration-700 ease-brand"
                              style={{
                                width: expanded
                                  ? `${(row.value / totalAllocation) * 100}%`
                                  : "0%",
                              }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4 lg:col-start-9">
                    <p className="text-[14px] text-muted">Laporan</p>
                    <ol className="mt-5 border-l border-line pl-5">
                      {[
                        [
                          "2 hari lalu",
                          "Penyaluran 120 mushaf ke TPQ Al-Hidayah",
                        ],
                        ["9 hari lalu", "Pengadaan tahap 1: 300 mushaf"],
                        [
                          "21 hari lalu",
                          "Campaign ditinjau Tim Qubba dan dipublikasikan",
                        ],
                      ].map(([date, desc]) => (
                        <li key={desc} className="relative pb-5">
                          <span
                            className="absolute -left-[25px] top-1.5 h-2 w-2 rounded-full bg-brand-500"
                            aria-hidden="true"
                          />
                          <p className="text-[13px] text-muted">{date}</p>
                          <p className="text-[15px] text-ink">{desc}</p>
                        </li>
                      ))}
                    </ol>
                    <p className="flex items-center gap-2 text-[14px] text-muted">
                      <FileTextIcon className="h-4 w-4" aria-hidden="true" />
                      Dokumen laporan: asset pending
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[560px] text-[13px] leading-[1.6] text-muted">
            QuPeduli adalah platform donasi yang dikelola oleh Yayasan Quran
            Bina Bangsa atau Qubba Foundation. Data campaign di atas adalah
            contoh untuk prototipe.
          </p>
          <UnderlineLink to="/qupeduli">Jelajahi semua campaign</UnderlineLink>
        </div>
      </Container>
    </section>
  );
}

export function StoriesSection() {
  const [index, setIndex] = useState(0);
  const story = HOME_STORIES[index];

  return (
    <section className="on-dark relative overflow-hidden bg-night text-white">
      <RevealImage
        reveal="blur"
        src={MEDIA.teachingMushaf}
        alt="Pengajar menunjuk ayat pada mushaf saat mengajar"
        className="absolute inset-0 h-full w-full bg-night"
        imgClassName="object-[60%_40%]"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(8,8,8,0.82), rgba(8,8,8,0.35))",
        }}
        aria-hidden="true"
      />
      <Container className="relative grid min-h-[86vh] content-center gap-14 py-28 lg:grid-cols-12">
        <Reveal className="lg:col-span-7">
          <Eyebrow dark>Cerita</Eyebrow>
          <h2 className="heading mt-7 text-[40px] sm:text-[56px] lg:text-[64px]">
            Yang penting bukan seberapa cepat.{" "}
            <em className="text-white/65">Tapi terus melangkah.</em>
          </h2>
          <p className="mt-7 max-w-prose text-[17px] leading-[1.65] text-white/80 sm:text-[18px]">
            Setiap orang punya ritme yang berbeda dalam perjalanan bersama
            Al-Qur’an. Gongaji hadir untuk membantu perjalanan itu terasa lebih
            dekat.
          </p>
        </Reveal>

        <Reveal delay={120} className="self-end lg:col-span-5">
          <figure
            className="glass-dark rounded-card p-7"
            aria-live="polite"
          >
            <blockquote
              key={index}
              className="text-[20px] leading-[1.5] tracking-[-0.01em] text-white sm:text-[22px]"
              style={{ animation: "fade 600ms var(--ease) both" }}
            >
              “{story.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-end justify-between gap-4 border-t border-white/15 pt-5">
              <span>
                <span className="block text-[15px] font-medium">
                  {story.name}
                </span>
                <span className="block text-[13px] text-white/65">
                  {story.meta}
                </span>
              </span>
              <span className="flex items-center gap-2">
                <span className="text-[13px] tabular-nums text-white/65">
                  {index + 1}/{HOME_STORIES.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setIndex(
                      (index + HOME_STORIES.length - 1) % HOME_STORIES.length
                    )
                  }
                  aria-label="Cerita sebelumnya"
                  className="press flex h-11 w-11 items-center justify-center rounded-btn border border-white/25 hover:bg-white/10"
                >
                  <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((index + 1) % HOME_STORIES.length)}
                  aria-label="Cerita berikutnya"
                  className="press flex h-11 w-11 items-center justify-center rounded-btn border border-white/25 hover:bg-white/10"
                >
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </span>
            </figcaption>
          </figure>
          <p className="mt-3 text-[12px] text-white/55">
            Cerita contoh. Akan diganti dengan cerita pengguna asli.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

export function ManifestoSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    prefersReducedMotion,
    () => false
  );
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const p =
          (window.innerHeight * 0.85 - rect.top) / (rect.height * 0.9);
        setScrollProgress(Math.max(0, Math.min(1, p)));
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [reduced]);

  const progress = reduced ? 1 : scrollProgress;

  const words = ["Baca.", "Belajar.", "Berbagi."];

  return (
    <section
      ref={sectionRef}
      className="bg-white py-28 sm:py-40"
      aria-label="Baca, belajar, berbagi"
    >
      <Container>
        <Eyebrow>Setiap langkah punya arti</Eyebrow>
        <p className="mt-10 flex flex-col">
          {words.map((word, idx) => {
            const lit = progress > (idx + 0.3) / words.length;
            return (
              <span
                key={word}
                className="display text-[64px] font-[450] transition-colors duration-500 ease-brand sm:text-[120px] lg:text-[156px]"
                style={{
                  color: lit ? (idx === 2 ? "#5145B9" : "#111111") : "#E4E4E4",
                }}
              >
                {word}
              </span>
            );
          })}
        </p>
        <p className="mt-10 max-w-prose text-[18px] leading-[1.65] text-muted">
          Langkah kecil, kalau dilakukan bersama, bisa membawa dampak besar.
          Satu ayat yang dibaca, satu kelas yang diikuti, satu donasi yang
          diberikan.
        </p>
      </Container>
    </section>
  );
}

export function ArticlesPreviewSection() {
  const picked = ARTICLES.filter((a) => a.featured)
    .concat(ARTICLES.filter((a) => !a.featured))
    .slice(0, 4);
  const [lead, ...others] = picked;

  return (
    <section
      id="artikel-terbaru"
      data-nav="artikel"
      className="scroll-mt-20 bg-paper py-28"
    >
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <Reveal>
            <SectionHeader
              label="Artikel & cerita"
              title="Bacaan untuk menemani perjalananmu."
              size="md"
            />
          </Reveal>
          <Reveal>
            <UnderlineLink to="/artikel">Lihat Semua Artikel</UnderlineLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-x-8 gap-y-14 lg:grid-cols-2">
          <Reveal>
            <ArticleCard article={lead} large />
          </Reveal>
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {others.map((article, idx) => (
              <Reveal key={article.slug} delay={idx * 60}>
                <ArticleCard article={article} compact />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export function AboutSection() {
  const highlights = [
    {
      n: "Mentor bersertifikat",
      d: "Pengajar Qursus yang mendampingi progresmu.",
    },
    {
      n: "300+ buku & referensi",
      d: "Bacaan Islami pilihan di Qu-Lib.",
    },
    {
      n: "25+ fitur belajar & ibadah",
      d: "Dari tilawah sampai jadwal shalat.",
    },
  ];

  return (
    <section
      id="tentang"
      data-nav="tentang"
      className="scroll-mt-20 bg-white py-28 sm:py-36"
    >
      <Container>
        <div className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeader
              label="Tentang Gongaji"
              title={
                <>
                  Teknologi yang membantu perjalanan bersama{" "}
                  <span className="whitespace-nowrap">Al-Qur’an</span> terasa{" "}
                  <em>lebih dekat</em>.
                </>
              }
              size="md"
            />
          </Reveal>

          <Reveal delay={80} className="lg:col-span-5 lg:col-start-8">
            <p className="text-[18px] leading-[1.65] text-ink">
              Kami membangun Gongaji agar siapa pun bisa membaca, belajar, dan
              berbagi kebaikan tanpa merasa bingung harus mulai dari mana.
            </p>
            <p className="mt-5 text-[17px] leading-[1.65] text-muted">
              Karena perjalanan yang baik seharusnya bisa dimulai dengan lebih
              mudah.
            </p>

            <dl className="mt-10 border-t border-line">
              {highlights.map((item) => (
                <div
                  key={item.n}
                  className="flex flex-col gap-1 border-b border-line py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                >
                  <dt className="text-[16px] font-medium text-brand-500">
                    {item.n}
                  </dt>
                  <dd className="text-[14px] text-muted sm:text-right">
                    {item.d}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <p className="text-[13px] uppercase tracking-[0.16em] text-muted">
            Sebagian fitur di Gongaji App
          </p>
          <ul className="no-scrollbar mt-6 flex gap-6 overflow-x-auto pb-2">
            {FEATURE_ICONS.slice(0, 12).map((icon) => (
              <li
                key={icon.label}
                className="flex w-[76px] shrink-0 flex-col items-center gap-2 text-center"
              >
                <img
                  src={icon.src}
                  alt=""
                  className="h-14 w-14"
                  loading="lazy"
                />
                <span className="text-[12px] leading-tight text-muted">
                  {icon.label}
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
