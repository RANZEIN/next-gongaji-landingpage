"use client";

import React, { useState } from "react";
import {
  CAMPAIGNS,
  ECOSYSTEM_TABS,
  formatShortRupiah,
  MEDIA,
} from "@/data/site";
import { BadgeCheckIcon } from "@/components/icons";
import {
  AssetPlaceholder,
  BrowserMockup,
  Button,
  Container,
  ExternalButton,
  Eyebrow,
  PhoneMockup,
  Reveal,
} from "@/components/ui";

const TAB_INDICATOR_COLORS = ["#5145B9", "#5145B9", "#E3BE00"];

function EcosystemVisual({ id }: { id: string }) {
  if (id === "baca") {
    return (
      <div className="flex h-full w-full items-center justify-center gap-6 sm:gap-10">
        <PhoneMockup
          screen="quran"
          width={190}
          className="mt-14 hidden sm:block"
        />
        <PhoneMockup screen="home" width={200} className="sm:!w-[230px]" />
      </div>
    );
  }
  if (id === "belajar") {
    return (
      <div className="relative h-full w-full">
        <img
          src={MEDIA.teachingLaptop}
          alt="Pengajar Qursus mengajar kelas daring"
          className="h-full w-full rounded-card object-cover"
          loading="lazy"
        />
        <div className="absolute bottom-4 right-4 hidden w-[58%] sm:block">
          <BrowserMockup screen="murid" />
        </div>
      </div>
    );
  }
  const campaign = CAMPAIGNS[0];
  return (
    <div className="relative h-full w-full">
      <AssetPlaceholder
        kind="photo"
        label="Foto dokumentasi program QuPeduli"
        className="h-full w-full"
      />
      <div className="absolute bottom-4 left-4 right-4 rounded-[14px] border border-line bg-white p-5 sm:left-auto sm:w-[320px]">
        <p className="text-[15px] font-medium leading-snug text-night">
          {campaign.title}
        </p>
        <p className="mt-1 flex items-center gap-1.5 text-[13px] text-muted">
          {campaign.campaigner}
          <BadgeCheckIcon
            className="h-4 w-4 text-brand-500"
            aria-label="terverifikasi"
          />
        </p>
        <div className="mt-4 h-1 overflow-hidden rounded-full bg-soft">
          <div
            className="h-full rounded-full bg-brand-500"
            style={{ width: `${(campaign.raised / campaign.target) * 100}%` }}
          />
        </div>
        <p className="mt-2 text-[13px] text-muted">
          <span className="text-night">
            {formatShortRupiah(campaign.raised)}
          </span>{" "}
          dari {formatShortRupiah(campaign.target)}
        </p>
      </div>
    </div>
  );
}

export function EcosystemSection() {
  const [state, setState] = useState<{ active: number; prev: number | null }>({
    active: 0,
    prev: null,
  });
  const { active, prev } = state;
  const current = ECOSYSTEM_TABS[active];

  const selectTab = (idx: number) =>
    setState((curr) =>
      idx === curr.active ? curr : { active: idx, prev: curr.active }
    );

  const onKeyDown = (e: React.KeyboardEvent) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (active + 1) % ECOSYSTEM_TABS.length;
    else if (e.key === "ArrowLeft")
      next = (active - 1 + ECOSYSTEM_TABS.length) % ECOSYSTEM_TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ECOSYSTEM_TABS.length - 1;

    if (next !== null) {
      e.preventDefault();
      selectTab(next);
      document.getElementById(`eco-${ECOSYSTEM_TABS[next].id}`)?.focus();
    }
  };

  return (
    <section
      id="ekosistem"
      className="scroll-mt-20 py-28 transition-colors duration-700 ease-brand sm:py-36"
      style={{ backgroundColor: current.tone }}
    >
      <Container>
        <Reveal>
          <Eyebrow>Ekosistem Gongaji</Eyebrow>
          <h2 className="heading mt-6 max-w-[900px] text-[40px] text-night sm:text-[56px] lg:text-[64px]">
            Satu perjalanan, <em>banyak cara</em> untuk bertumbuh.
          </h2>
        </Reveal>

        <div
          role="tablist"
          aria-label="Pilih bagian ekosistem"
          onKeyDown={onKeyDown}
          className="relative mt-16 grid grid-cols-3 border-t border-night/15"
        >
          <span
            className="eco-line absolute left-0 top-[-1px] h-[2px] w-1/3"
            style={{
              transform: `translateX(${active * 100}%)`,
              backgroundColor: TAB_INDICATOR_COLORS[active],
            }}
            aria-hidden="true"
          />
          {ECOSYSTEM_TABS.map((tab, idx) => {
            const isSelected = idx === active;
            return (
              <button
                key={tab.id}
                id={`eco-${tab.id}`}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls="eco-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(idx)}
                className={`group relative min-h-[88px] pt-5 text-left transition-colors duration-200 sm:min-h-[120px] sm:pt-7 ${
                  idx > 0 ? "pl-3 sm:pl-6" : ""
                }`}
              >
                {!isSelected && (
                  <span
                    className="absolute left-0 top-[-1px] h-[2px] w-0 bg-night/30 transition-[width] duration-300 ease-brand group-hover:w-full group-focus-visible:w-full"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={`flex items-center gap-2 text-[12px] tracking-[0.08em] transition-colors duration-200 sm:text-[13px] ${
                    isSelected
                      ? "text-brand-600"
                      : "text-muted group-hover:text-night"
                  }`}
                >
                  {tab.n} · {tab.product}
                  {isSelected && (
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-sun-500"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span
                  className={`heading mt-2 block text-[26px] transition-[color,transform] duration-300 ease-brand sm:text-[44px] lg:text-[56px] ${
                    isSelected
                      ? "text-night"
                      : "text-night/30 group-hover:translate-x-1 group-hover:text-night/60 group-focus-visible:translate-x-1"
                  }`}
                >
                  {tab.verb}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="eco-panel"
          role="tabpanel"
          aria-labelledby={`eco-${current.id}`}
          className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-5">
            <div key={current.id}>
              <span className="h-mask">
                <span
                  className="heading block text-[32px] text-night sm:text-[40px]"
                  style={{ animationDuration: "600ms" }}
                >
                  {current.title}
                </span>
              </span>
              <p
                className="mt-5 max-w-prose text-[17px] leading-[1.65] text-muted"
                style={{ animation: "fade-up 500ms var(--ease) 120ms both" }}
              >
                {current.copy}
              </p>
              <div
                className="mt-8"
                style={{ animation: "fade 500ms var(--ease) 200ms both" }}
              >
                {"href" in current.cta ? (
                  <ExternalButton href={current.cta.href}>
                    {current.cta.label}
                  </ExternalButton>
                ) : (
                  <Button to={current.cta.to}>{current.cta.label}</Button>
                )}
              </div>
            </div>
          </div>

          <div className="relative aspect-[3/4] overflow-hidden sm:aspect-[4/3] lg:col-span-7">
            {ECOSYSTEM_TABS.map((tab, idx) => {
              const isCurrent = idx === active;
              const isLeaving = idx === prev;
              const dx = active > idx ? -28 : 28;
              const style: React.CSSProperties = isCurrent
                ? {
                    opacity: 1,
                    transform: "none",
                    filter: "none",
                    clipPath: "inset(0% 0% 0% 0% round 16px)",
                  }
                : isLeaving
                  ? {
                      opacity: 0,
                      transform: `translateX(${dx}px)`,
                      filter: "blur(8px)",
                      clipPath: "inset(0% 0% 0% 0% round 16px)",
                    }
                  : {
                      opacity: 0,
                      transform: "none",
                      filter: "none",
                      clipPath: "inset(6% 8% 6% 8% round 16px)",
                    };

              return (
                <div
                  key={tab.id}
                  aria-hidden={!isCurrent}
                  className={`eco-layer absolute inset-0 ${
                    isLeaving ? "is-leaving" : ""
                  }`}
                  style={{
                    ...style,
                    pointerEvents: isCurrent ? "auto" : "none",
                  }}
                >
                  <EcosystemVisual id={tab.id} />
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

