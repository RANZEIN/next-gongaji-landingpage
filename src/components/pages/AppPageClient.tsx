"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  APP_CAROUSEL_ITEMS,
  APP_FEATURE_TABS,
  FEATURE_ICONS,
} from "@/data/site";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import {
  AssetPlaceholder,
  Breadcrumb,
  Container,
  CtaBanner,
  Eyebrow,
  PhoneMockup,
  Reveal,
  SectionHeader,
  StoreBadges,
} from "@/components/ui";
import { useDownloadAction } from "@/components/ui-provider";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const WAVE_PRESETS = [
  { ty: 8, sc: 1.07, rt: 1.5 },
  { ty: 5, sc: 1.03, rt: 0 },
  { ty: 2.5, sc: 1.015, rt: 0 },
  { ty: 1.5, sc: 1.008, rt: 0 },
];
const WAVE_DELAY = 55;

function FeatureIconGrid({
  icons,
  onPick,
}: {
  icons: readonly { label: string; src: string }[];
  onPick: () => void;
}) {
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const canHover = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !prefersReducedMotion();

  const clearWave = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    itemRefs.current.forEach((btn) => {
      if (!btn) return;
      btn.style.setProperty("--d", "0ms");
      btn.style.setProperty("--ty", "0px");
      btn.style.setProperty("--sc", "1");
      btn.style.setProperty("--rt", "0deg");
      btn.removeAttribute("data-wave");
    });
  };

  const triggerWave = (originIdx: number) => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];

    const buttons = itemRefs.current.filter(Boolean) as HTMLButtonElement[];
    const rects = buttons.map((b) => b.getBoundingClientRect());
    const origin = rects[originIdx];
    if (!origin) return;

    const cx = (r: DOMRect) => r.left + r.width / 2;
    const cy = (r: DOMRect) => r.top + r.height / 2;
    const xs = [...new Set(rects.map((r) => Math.round(cx(r))))].sort(
      (a, b) => a - b
    );
    const ys = [...new Set(rects.map((r) => Math.round(cy(r))))].sort(
      (a, b) => a - b
    );
    const stepX =
      xs.length > 1
        ? Math.min(...xs.slice(1).map((x, i) => x - xs[i]))
        : origin.width;
    const stepY =
      ys.length > 1
        ? Math.min(...ys.slice(1).map((y, i) => y - ys[i]))
        : origin.height;

    buttons.forEach((btn, idx) => {
      const dx = (cx(rects[idx]) - cx(origin)) / stepX;
      const dy = (cy(rects[idx]) - cy(origin)) / stepY;
      const dist = Math.round(Math.hypot(dx, dy));

      if (dist > 3) {
        btn.style.setProperty("--ty", "0px");
        btn.style.setProperty("--sc", "1");
        btn.style.setProperty("--rt", "0deg");
        btn.style.setProperty("--d", "0ms");
        btn.removeAttribute("data-wave");
        return;
      }

      const preset = WAVE_PRESETS[dist];
      btn.style.setProperty("--d", `${dist * WAVE_DELAY}ms`);
      btn.style.setProperty("--ty", `-${preset.ty}px`);
      btn.style.setProperty("--sc", String(preset.sc));
      btn.style.setProperty("--rt", `${preset.rt}deg`);
      btn.setAttribute("data-wave", dist === 0 ? "center" : "near");

      if (dist > 0) {
        timersRef.current.push(
          setTimeout(() => {
            btn.style.setProperty("--d", "0ms");
            btn.style.setProperty("--ty", "0px");
            btn.style.setProperty("--sc", "1");
            btn.removeAttribute("data-wave");
          }, 380 + dist * WAVE_DELAY)
        );
      }
    });
  };

  const triggerTap = (el: HTMLButtonElement) => {
    el.setAttribute("data-tap", "");
    setTimeout(() => el.removeAttribute("data-tap"), 220);
  };

  return (
    <ul
      className="mt-12 grid grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-5"
      onPointerLeave={clearWave}
    >
      {icons.map((icon, idx) => (
        <li key={icon.label} className="flex">
          <button
            type="button"
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            onClick={onPick}
            aria-label={`${icon.label}: buka di Gongaji App`}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && canHover()) triggerWave(idx);
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") clearWave();
            }}
            onPointerDown={(e) => {
              if (e.pointerType !== "mouse") triggerTap(e.currentTarget);
            }}
            className="wave-item group flex min-h-[44px] w-full flex-col items-center gap-2 rounded-[14px] px-1 py-2 text-center"
          >
            <span className="wave-icon relative block h-14 w-14">
              <span
                className="wave-halo absolute -inset-2 rounded-[20px]"
                aria-hidden="true"
              />
              <img
                src={icon.src}
                alt=""
                className="wave-img relative h-14 w-14"
                loading="lazy"
                draggable={false}
              />
            </span>
            <span className="wave-label text-[13px] leading-tight text-ink">
              {icon.label}
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function AppCarouselSection() {
  const trackRef = useRef<HTMLUListElement | null>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const syncEdges = () => {
    const el = trackRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft < 8,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
    });
  };

  useEffect(() => {
    syncEdges();
    window.addEventListener("resize", syncEdges);
    return () => window.removeEventListener("resize", syncEdges);
  }, []);

  const scrollByCard = (dir: number) => {
    const el = trackRef.current;
    const item = el?.querySelector("li");
    if (!el || !item) return;
    el.scrollBy({
      left: dir * (item.offsetWidth + 20),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section className="overflow-hidden bg-paper py-28">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <SectionHeader
              label="Gongaji App"
              title="Fitur yang paling sering dipakai."
              size="md"
            />
          </Reveal>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={edges.start}
              aria-label="Fitur sebelumnya"
              className="press flex h-14 w-14 items-center justify-center rounded-btn border border-line bg-white text-night hover:border-night disabled:opacity-35"
            >
              <ArrowLeftIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={edges.end}
              aria-label="Fitur berikutnya"
              className="press flex h-14 w-14 items-center justify-center rounded-btn border border-line bg-white text-night hover:border-night disabled:opacity-35"
            >
              <ArrowRightIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        <ul
          ref={trackRef}
          onScroll={syncEdges}
          className="no-scrollbar -mx-5 mt-14 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8"
          aria-label="Fitur Gongaji App"
        >
          {APP_CAROUSEL_ITEMS.map((item) => (
            <li
              key={item.t}
              className="w-[82%] shrink-0 snap-start sm:w-[360px]"
            >
              <article className="flex h-full flex-col overflow-hidden rounded-card border border-line bg-white">
                <div className="flex justify-center bg-soft px-6 py-8">
                  {item.screen ? (
                    <PhoneMockup screen={item.screen} width={200} />
                  ) : (
                    <AssetPlaceholder label={item.pending} width={200} />
                  )}
                </div>
                <div className="flex-1 border-t border-line bg-white p-6">
                  <h3 className="text-[20px] font-medium leading-snug tracking-[-0.015em] text-night">
                    {item.t}
                  </h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-muted">
                    {item.d}
                  </p>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function AppPageClient() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const openDownload = useDownloadAction();

  const selectTab = (idx: number) => {
    if (idx !== active) {
      setPrev(active);
      setActive(idx);
    }
  };

  const current = APP_FEATURE_TABS[active];
  const dir = prev === null ? 0 : active > prev ? 1 : -1;

  const onKeyDown = (e: React.KeyboardEvent) => {
    let next: number | null = null;
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      next = (active + 1) % APP_FEATURE_TABS.length;
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      next = (active - 1 + APP_FEATURE_TABS.length) % APP_FEATURE_TABS.length;
    }
    if (next !== null) {
      e.preventDefault();
      selectTab(next);
      document.getElementById(`feat-${APP_FEATURE_TABS[next].id}`)?.focus();
    }
  };

  const steps = [
    {
      t: "Download Gongaji",
      d: "Gratis di Google Play dan App Store.",
    },
    {
      t: "Pilih targetmu",
      d: "Tentukan target tilawah dan jam pengingat.",
    },
    {
      t: "Mulai dan pantau progres",
      d: "Tandai bacaanmu setiap hari dan lihat progresmu.",
    },
  ];

  return (
    <>
      <section className="bg-paper pb-16 pt-[112px] lg:pt-[140px]">
        <Container>
          <Breadcrumb
            items={[{ label: "Beranda", to: "/" }, { label: "Gongaji App" }]}
          />
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="h-fade">
                <Eyebrow>Gongaji App</Eyebrow>
              </div>
              <h1 className="display mt-7 text-[44px] text-night sm:text-[60px] lg:text-[76px]">
                <span className="h-mask">
                  <span>Teman untuk membangun kebiasaan</span>
                </span>
                <span className="h-mask d2">
                  <span>
                    <em className="text-muted">
                      bersama{" "}
                      <span className="whitespace-nowrap">Al-Qur’an.</span>
                    </em>
                  </span>
                </span>
              </h1>
            </div>
            <div className="h-cta lg:col-span-5">
              <p className="max-w-prose text-[17px] leading-[1.65] text-muted sm:text-[18px]">
                Baca, dengarkan, hafalkan, dan pantau progresmu dalam satu
                aplikasi.
              </p>
              <div data-store-cta className="mt-7">
                <StoreBadges />
              </div>
              <p className="mt-4 text-[13px] text-muted">
                4,8 di Google Play · 4,9 di App Store · 50 ribu+ download
              </p>
            </div>
          </div>

          <div
            className="mt-16 flex items-end justify-center gap-4 pb-0 sm:gap-8"
            style={{ animation: "fade-up 700ms var(--ease) 200ms both" }}
          >
            <PhoneMockup
              screen="quran"
              width={230}
              className="mb-12 hidden md:block"
              priority
            />
            <PhoneMockup
              screen="home"
              width={290}
              className="mb-0 translate-y-[1px]"
              priority
            />
            <PhoneMockup
              screen="target"
              width={230}
              className="mb-12 hidden md:block"
              priority
            />
          </div>
        </Container>
      </section>

      <section className="bg-white py-28 sm:py-36">
        <Container>
          <Reveal>
            <SectionHeader
              label="Fitur"
              title={
                <>
                  Dibuat untuk <em>kebiasaan</em>, bukan sekadar dibuka sekali.
                </>
              }
              size="md"
            />
          </Reveal>

          <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div
                role="tablist"
                aria-label="Fitur Gongaji App"
                aria-orientation="vertical"
                onKeyDown={onKeyDown}
                className="border-t border-line"
              >
                {APP_FEATURE_TABS.map((tab, idx) => {
                  const isSelected = idx === active;
                  return (
                    <button
                      key={tab.id}
                      id={`feat-${tab.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      aria-controls="feat-panel"
                      tabIndex={isSelected ? 0 : -1}
                      onClick={() => selectTab(idx)}
                      className="group relative block w-full border-b border-line py-6 text-left"
                    >
                      <span
                        className={`absolute left-0 top-0 h-px bg-brand-500 transition-[width] duration-500 ease-brand ${
                          isSelected ? "w-full" : "w-0"
                        }`}
                        aria-hidden="true"
                      />
                      <span className="flex items-baseline gap-5">
                        <span
                          className={`w-6 text-[14px] tabular-nums ${
                            isSelected ? "text-brand-600" : "text-muted"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className={`text-[22px] tracking-[-0.015em] transition-colors duration-150 sm:text-[26px] ${
                            isSelected
                              ? "text-night"
                              : "text-muted group-hover:text-night"
                          }`}
                        >
                          {tab.label}
                        </span>
                      </span>
                      <span
                        className="grid pl-11 transition-[grid-template-rows] duration-[400ms] ease-brand"
                        style={{ gridTemplateRows: isSelected ? "1fr" : "0fr" }}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-3 text-[18px] font-medium text-night">
                            {tab.title}
                          </span>
                          <span className="block max-w-prose pt-2 text-[16px] leading-[1.6] text-muted">
                            {tab.copy}
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id="feat-panel"
              role="tabpanel"
              aria-labelledby={`feat-${current.id}`}
              className="relative flex justify-center overflow-hidden rounded-card bg-paper py-12 lg:col-span-6"
            >
              <div
                key={current.id}
                style={
                  {
                    animation: `${
                      dir === 0 ? "fade" : "showcase-in"
                    } 550ms var(--ease) both`,
                    "--dx": `${dir * 28}px`,
                  } as React.CSSProperties
                }
              >
                {current.screen ? (
                  <PhoneMockup screen={current.screen} width={280} />
                ) : (
                  <AssetPlaceholder label={current.pending} width={280} />
                )}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <AppCarouselSection />

      <section className="bg-paper py-28">
        <Container className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <SectionHeader
              label="25+ fitur"
              title="Pendamping ibadah sehari-hari."
              desc="Selain Al-Qur’an, Gongaji menyediakan fitur ibadah dan belajar yang sering kamu butuhkan."
              size="md"
            />
            <FeatureIconGrid
              icons={FEATURE_ICONS.slice(0, 15)}
              onPick={openDownload}
            />
          </Reveal>
          <Reveal delay={100} className="flex justify-center lg:col-span-5">
            <PhoneMockup screen="semuaFitur" width={290} />
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-28">
        <Container>
          <Reveal>
            <SectionHeader
              label="Cara mulai"
              title="Tiga langkah untuk memulai."
              size="md"
            />
          </Reveal>
          <ol className="mt-14 grid sm:grid-cols-3">
            {steps.map((step, idx) => (
              <Reveal
                key={step.t}
                as="li"
                delay={idx * 80}
                className={`border-t border-night/80 py-6 sm:pr-8 ${
                  idx > 0 ? "sm:pl-8" : ""
                }`}
              >
                <p className="text-[14px] text-muted">0{idx + 1}</p>
                <p className="mt-8 text-[24px] tracking-[-0.015em] text-night">
                  {step.t}
                </p>
                <p className="mt-2 text-[16px] leading-[1.6] text-muted">
                  {step.d}
                </p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <CtaBanner
        hasStore
        label="Gongaji App"
        title={
          <>
            Siap mulai kebiasaan baik{" "}
            <em className="text-sun-500">hari ini</em>?
          </>
        }
        desc="Satu halaman hari ini sudah langkah yang berarti."
      >
        <StoreBadges dark />
      </CtaBanner>
    </>
  );
}

