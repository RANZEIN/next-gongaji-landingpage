"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { MEDIA } from "@/data/site";
import { PauseIcon, PlayIcon } from "@/components/icons";
import { Button, Container, Eyebrow, StoreBadges } from "@/components/ui";

const TAGLINES = [
  "Baca lebih mudah.",
  "Belajar lebih terarah.",
  "Berbagi lebih bermakna.",
];

const subscribeReducedMotion = (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const getReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function HeroSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const reduced = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false
  );
  const [userPaused, setUserPaused] = useState(false);
  const playing = !reduced && !userPaused;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (playing) {
      vid.play?.().catch(() => setUserPaused(true));
    } else {
      vid.pause?.();
    }
  }, [playing]);

  useEffect(() => {
    const onVisibility = () => {
      const vid = videoRef.current;
      if (!vid) return;
      if (document.hidden) {
        vid.pause();
      } else if (playing) {
        vid.play?.().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [playing]);

  useEffect(() => {
    if (!playing || reduced) return;
    const id = setInterval(
      () => setIndex((prev) => (prev + 1) % TAGLINES.length),
      4500
    );
    return () => clearInterval(id);
  }, [playing, reduced]);

  return (
    <section
      data-hero="dark"
      className="on-dark grain relative flex min-h-[88vh] flex-col overflow-hidden bg-night text-white"
      aria-label="Pembuka"
    >
      <div className="absolute inset-0" aria-hidden="true">
        {reduced ? (
          <img
            src={MEDIA.heroPoster}
            alt=""
            className="h-full w-full object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            className="slow-zoom h-full w-full object-cover"
            src={MEDIA.heroVideo}
            poster={MEDIA.heroPoster}
            muted
            autoPlay
            loop
            playsInline
            preload="auto"
            onError={(e) => {
              e.currentTarget.removeAttribute("src");
              e.currentTarget.load();
            }}
          />
        )}
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(90deg, rgba(8,8,8,0.75), rgba(8,8,8,0.25))",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-2/3"
          style={{
            background: "linear-gradient(0deg, rgba(8,8,8,0.7), rgba(8,8,8,0))",
          }}
        />
      </div>

      <Container className="relative flex flex-1 flex-col justify-end pb-28 pt-36 sm:pb-32">
        <div className="h-fade">
          <Eyebrow dark>#JadiLebihMudah</Eyebrow>
        </div>

        <h1 className="display mt-7 text-[44px] sm:text-[64px] lg:text-[88px]">
          <span className="sr-only">
            Jalani hari bersama Al-Qur’an. {TAGLINES.join(" ")}
          </span>
          <span aria-hidden="true">
            <span className="h-mask">
              <span>
                Jalani hari bersama{" "}
                <span className="whitespace-nowrap">Al-Qur’an.</span>
              </span>
            </span>
            <span className="h-mask d2">
              <span>
                <span className="cycle text-brand-300">
                  {TAGLINES.map((line, i) => {
                    const cls =
                      i === index
                        ? ""
                        : i === (index + TAGLINES.length - 1) % TAGLINES.length
                          ? "is-prev"
                          : "is-next";
                    return (
                      <span key={line} className={cls}>
                        <em className="font-[450]">{line}</em>
                      </span>
                    );
                  })}
                </span>
              </span>
            </span>
          </span>
        </h1>

        <p className="h-sub mt-7 max-w-[560px] text-[17px] leading-[1.6] text-white/80 sm:text-[19px]">
          Gongaji menemani kamu membaca Al-Qur’an, belajar bersama pengajar, dan
          menghadirkan lebih banyak kebaikan.
        </p>

        <div
          className="h-cta mt-9 flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6"
          data-store-cta
        >
          <StoreBadges dark />
          <Button variant="outlineLight" to="/#ekosistem">
            Jelajahi Ekosistem
          </Button>
        </div>
      </Container>

      <Container className="absolute inset-x-0 bottom-0 flex items-center justify-between pb-7">
        <a
          href="#ekosistem"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("ekosistem")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="group flex min-h-[44px] items-center gap-3 text-[13px] uppercase tracking-[0.16em] text-white/70 hover:text-white"
        >
          <span
            className="relative block h-9 w-px overflow-hidden bg-white/25"
            aria-hidden="true"
          >
            <span className="absolute inset-x-0 top-0 h-1/2 bg-sun-500" />
          </span>
          Gulir
        </a>

        {!reduced && (
          <button
            type="button"
            onClick={() => setUserPaused((prev) => !prev)}
            aria-pressed={!playing}
            aria-label={
              playing
                ? "Jeda video dan animasi"
                : "Putar video dan animasi"
            }
            className="glass-dark press flex h-11 items-center gap-2 rounded-btn px-4 text-[13px] text-white/85 hover:text-white"
          >
            {playing ? (
              <PauseIcon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <PlayIcon className="h-4 w-4" aria-hidden="true" />
            )}
            {playing ? "Jeda" : "Putar"}
          </button>
        )}
      </Container>
    </section>
  );
}

