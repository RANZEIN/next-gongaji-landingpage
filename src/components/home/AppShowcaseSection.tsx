"use client";

import React, { useEffect, useRef, useState } from "react";
import { APP_SHOWCASE_STEPS } from "@/data/site";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import {
  Container,
  Eyebrow,
  PhoneMockup,
  Reveal,
  ScreenCrossfade,
  UnderlineLink,
} from "@/components/ui";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function AppShowcaseSection() {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const trackRef = useRef<HTMLUListElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const phoneWrapRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef(0);

  const canTilt = () =>
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !prefersReducedMotion();

  const onPointerMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !canTilt() || !stageRef.current) return;
    const { clientX, clientY } = e;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = Math.max(
        -1,
        Math.min(1, ((clientX - rect.left) / rect.width - 0.5) * 2)
      );
      const ny = Math.max(
        -1,
        Math.min(1, ((clientY - rect.top) / rect.height - 0.5) * 2)
      );
      if (phoneWrapRef.current) {
        phoneWrapRef.current.style.transition =
          "transform 450ms cubic-bezier(0.22,1,0.36,1)";
        phoneWrapRef.current.style.transform = `perspective(1400px) rotateX(${(
          -ny * 2.5
        ).toFixed(2)}deg) rotateY(${(nx * 2.5).toFixed(2)}deg) translate3d(${(
          nx * 5
        ).toFixed(1)}px, ${(ny * 5).toFixed(1)}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${(nx * 22).toFixed(
          1
        )}px, ${(ny * 22).toFixed(1)}px, 0)`;
      }
    });
  };

  const onPointerLeave = () => {
    cancelAnimationFrame(rafRef.current);
    if (phoneWrapRef.current) {
      phoneWrapRef.current.style.transition =
        "transform 800ms cubic-bezier(0.22,1,0.36,1)";
      phoneWrapRef.current.style.transform = "none";
    }
    if (glowRef.current) {
      glowRef.current.style.transform = "none";
    }
  };

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.i);
            if (!Number.isNaN(idx)) setActive(idx);
          }
        });
      },
      { rootMargin: "-48% 0px -48% 0px" }
    );
    stepRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const onTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const idx = Math.round(track.scrollLeft / track.clientWidth);
    if (idx !== active) {
      setActive(Math.max(0, Math.min(APP_SHOWCASE_STEPS.length - 1, idx)));
    }
  };

  const scrollToSlide = (idx: number) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: idx * track.clientWidth,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <section
      data-nav="app"
      className="on-dark relative bg-brand-800 text-white"
    >
      <Container className="pt-28 sm:pt-36">
        <Reveal>
          <Eyebrow dark>Gongaji App</Eyebrow>
          <h2 className="heading mt-6 max-w-[820px] text-[40px] sm:text-[56px] lg:text-[64px]">
            Dibuat untuk dipakai{" "}
            <em className="text-white/60">setiap hari.</em>
          </h2>
        </Reveal>
      </Container>

      <Container className="hidden lg:block">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-6">
            <div
              ref={stageRef}
              onPointerMove={onPointerMove}
              onPointerLeave={onPointerLeave}
              className="sticky top-0 flex h-screen items-center justify-center"
            >
              <div
                ref={glowRef}
                className="absolute h-[560px] w-[560px] rounded-full opacity-60 blur-3xl"
                style={{
                  backgroundColor: APP_SHOWCASE_STEPS[active].glow,
                  transition:
                    "background-color 700ms var(--ease), transform 800ms var(--ease)",
                }}
                aria-hidden="true"
              />
              <div ref={phoneWrapRef} className="relative will-change-transform">
                <ScreenCrossfade
                  screens={APP_SHOWCASE_STEPS.map((s) => s.screen)}
                  active={active}
                  width={300}
                />
              </div>
              <p
                className="absolute bottom-10 left-1/2 -translate-x-1/2 text-[13px] tabular-nums text-white/60"
                aria-live="polite"
              >
                {active + 1} / {APP_SHOWCASE_STEPS.length}
              </p>
            </div>
          </div>

          <ol className="col-span-5 col-start-8 pb-[36vh] pt-[24vh]">
            {APP_SHOWCASE_STEPS.map((step, idx) => {
              const isCurrent = idx === active;
              return (
                <li
                  key={step.t}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  data-i={idx}
                  className="flex min-h-[46vh] items-center"
                >
                  <div
                    className={`relative border-l pl-8 transition-[opacity,border-color] duration-500 ease-brand ${
                      isCurrent
                        ? "border-brand-300 opacity-100"
                        : "border-white/15 opacity-35"
                    }`}
                    aria-current={isCurrent ? "step" : undefined}
                  >
                    <span
                      className={`absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full transition-colors duration-300 ${
                        isCurrent ? "bg-sun-500" : "bg-white/25"
                      }`}
                      aria-hidden="true"
                    />
                    <p className="text-[14px] tabular-nums text-white/60">
                      0{idx + 1}
                    </p>
                    <h3 className="heading mt-4 text-[40px]">{step.t}</h3>
                    <p className="mt-4 max-w-[440px] text-[18px] leading-[1.65] text-white/75">
                      {step.d}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </Container>

      <div className="pb-24 pt-12 lg:hidden">
        <ul
          ref={trackRef}
          onScroll={onTrackScroll}
          className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
          aria-label="Fitur Gongaji App"
        >
          {APP_SHOWCASE_STEPS.map((step, idx) => (
            <li
              key={step.t}
              className="w-full shrink-0 snap-center px-5 sm:px-8"
              aria-label={`${idx + 1} dari ${APP_SHOWCASE_STEPS.length}: ${step.t}`}
            >
              <div className="relative flex justify-center py-6">
                <div
                  className="absolute top-10 h-[320px] w-[320px] rounded-full opacity-50 blur-3xl"
                  style={{ backgroundColor: step.glow }}
                  aria-hidden="true"
                />
                <PhoneMockup
                  screen={step.screen}
                  width={240}
                  className="relative"
                />
              </div>
              <p className="mt-6 text-[14px] text-white/60">0{idx + 1}</p>
              <h3 className="heading mt-2 text-[30px]">{step.t}</h3>
              <p className="mt-3 text-[16px] leading-[1.6] text-white/75">
                {step.d}
              </p>
            </li>
          ))}
        </ul>

        <Container className="mt-8 flex items-center justify-between">
          <div
            className="flex items-center gap-1"
            role="tablist"
            aria-label="Pilih fitur"
          >
            {APP_SHOWCASE_STEPS.map((step, idx) => (
              <button
                key={step.t}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Fitur ${idx + 1}: ${step.t}`}
                onClick={() => scrollToSlide(idx)}
                className="flex h-11 w-7 items-center justify-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === active ? "w-6 bg-sun-500" : "w-1.5 bg-white/35"
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(Math.max(0, active - 1))}
              disabled={active === 0}
              aria-label="Fitur sebelumnya"
              className="press flex h-12 w-12 items-center justify-center rounded-btn border border-white/25 disabled:opacity-35"
            >
              <ArrowLeftIcon className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() =>
                scrollToSlide(
                  Math.min(APP_SHOWCASE_STEPS.length - 1, active + 1)
                )
              }
              disabled={active === APP_SHOWCASE_STEPS.length - 1}
              aria-label="Fitur berikutnya"
              className="press flex h-12 w-12 items-center justify-center rounded-btn border border-white/25 disabled:opacity-35"
            >
              <ArrowRightIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </div>

      <Container className="hidden pb-24 lg:block">
        <UnderlineLink dark to="/app">
          Lihat semua fitur Gongaji App
        </UnderlineLink>
      </Container>
    </section>
  );
}

