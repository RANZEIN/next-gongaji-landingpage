"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  APP_STORE_URL,
  PLAY_STORE_URL,
  QURSUS_SCREENS,
  QURSUS_URL,
  SCREENS,
  type ScreenKey,
} from "@/data/site";
import {
  ArrowRightIcon,
  ChevronRightIcon,
  ImageOffIcon,
  MinusIcon,
  PlusIcon,
} from "./icons";

export function Container({
  className = "",
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={`mx-auto w-full max-w-site px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.16em] ${
        dark ? "text-white/80" : "text-muted"
      } ${className}`}
    >
      <span className="h-px w-8 bg-sun-500" aria-hidden="true" />
      {children}
    </p>
  );
}

export function SectionHeader({
  label,
  title,
  desc,
  align = "left",
  dark = false,
  className = "",
  as = "h2",
  size = "lg",
}: {
  label?: string;
  title: React.ReactNode;
  desc?: React.ReactNode;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  as?: "h1" | "h2" | "h3";
  size?: "lg" | "md";
}) {
  const isCenter = align === "center";
  const sizes = {
    lg: "text-[40px] sm:text-[52px] lg:text-[60px]",
    md: "text-[34px] sm:text-[44px]",
  };
  const Tag = as;

  return (
    <div className={`${isCenter ? "mx-auto text-center" : ""} ${className}`}>
      {label && (
        <Eyebrow
          dark={dark}
          className={`mb-6 ${isCenter ? "justify-center" : ""}`}
        >
          {label}
        </Eyebrow>
      )}
      <Tag
        className={`heading ${sizes[size]} ${
          dark ? "text-white" : "text-night"
        } ${isCenter ? "mx-auto" : ""} max-w-[860px]`}
      >
        {title}
      </Tag>
      {desc && (
        <p
          className={`mt-6 max-w-prose text-[17px] leading-[1.65] sm:text-[18px] ${
            dark ? "text-white/75" : "text-muted"
          } ${isCenter ? "mx-auto" : ""}`}
        >
          {desc}
        </p>
      )}
    </div>
  );
}

const BTN_BASE =
  "press group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-btn px-6 text-[15px] font-medium whitespace-nowrap select-none";

const BTN_VARIANTS = {
  primary: "bg-brand-500 text-white hover:bg-brand-600",
  outline: "border border-line text-night hover:border-night",
  light: "bg-white text-night hover:bg-paper",
  outlineLight:
    "border border-white/40 text-white hover:border-white hover:bg-white/10",
  dark: "bg-night text-white hover:bg-ink",
} as const;

export type ButtonVariant = keyof typeof BTN_VARIANTS;

export function Button({
  variant = "primary",
  to,
  arrow = true,
  icon: Icon,
  className = "",
  children,
  onClick,
  ...rest
}: {
  variant?: ButtonVariant;
  to?: string;
  arrow?: boolean;
  icon?: React.ComponentType<{ className?: string; "aria-hidden"?: "true" }>;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick">) {
  const classes = `${BTN_BASE} ${BTN_VARIANTS[variant]} ${className}`;
  const content = (
    <>
      {Icon && <Icon className="h-[18px] w-[18px]" aria-hidden="true" />}
      <span>{children}</span>
      {arrow && (
        <ArrowRightIcon
          className="arrow h-[18px] w-[18px]"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link href={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick} {...rest}>
      {content}
    </button>
  );
}

export function UnderlineLink({
  to,
  onClick,
  children,
  dark = false,
  className = "",
}: {
  to?: string;
  onClick?: () => void;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  const classes = `group inline-flex min-h-[44px] items-center gap-2 text-[16px] font-medium ${
    dark ? "text-white" : "text-brand-600"
  } ${className}`;
  const content = (
    <>
      <span className="u-link">{children}</span>
      <ArrowRightIcon className="arrow h-[18px] w-[18px]" aria-hidden="true" />
    </>
  );

  if (to) {
    return (
      <Link href={to} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {content}
    </button>
  );
}

export function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      const raf = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(raf);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

export function Reveal({
  as = "div",
  delay = 0,
  className = "",
  children,
}: {
  as?: "div" | "li";
  delay?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const [ref, inView] = useInView(0.12);
  if (as === "li") {
    return (
      <li
        ref={ref as React.RefObject<HTMLLIElement | null>}
        className={`reveal ${inView ? "is-in" : ""} ${className}`}
        style={{ transitionDelay: `${delay}ms` }}
      >
        {children}
      </li>
    );
  }
  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

export function RevealImage({
  src,
  alt,
  className = "",
  imgClassName = "",
  reveal = "fade",
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  reveal?: "fade" | "blur" | "clip";
}) {
  const [ref, inView] = useInView(0.08);
  const [failed, setFailed] = useState(false);
  const revealClass = {
    fade: "img-reveal",
    blur: "blur-reveal",
    clip: "",
  }[reveal];

  return (
    <div
      ref={ref}
      className={`overflow-hidden bg-soft ${
        reveal === "clip" ? `clip-reveal ${inView ? "is-in" : ""}` : ""
      } ${className}`}
    >
      {failed ? (
        <div className="flex h-full w-full items-center justify-center p-6 text-center text-[13px] text-muted">
          Gambar tidak dapat dimuat. Coba muat ulang halaman.
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className={`${revealClass} h-full w-full object-cover ${
            inView ? "is-in" : ""
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}

export function ExternalButton({
  href,
  variant = "primary",
  children,
  className = "",
}: {
  href: string;
  variant?: ButtonVariant;
  children: React.ReactNode;
  className?: string;
}) {
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener("pageshow", reset);
    window.addEventListener("focus", reset);
    return () => {
      window.removeEventListener("pageshow", reset);
      window.removeEventListener("focus", reset);
    };
  }, []);

  return (
    <a
      href={href}
      onClick={() => setBusy(true)}
      aria-busy={busy}
      className={`${BTN_BASE} ${BTN_VARIANTS[variant]} ${className}`}
    >
      <span>{busy ? "Membuka…" : children}</span>
      {busy ? (
        <span
          className="spin h-[18px] w-[18px] rounded-full border-2 border-current border-r-transparent"
          aria-hidden="true"
        />
      ) : (
        <ArrowRightIcon className="arrow h-[18px] w-[18px]" aria-hidden="true" />
      )}
    </a>
  );
}

export function ProgressBar({
  value,
  className = "",
  label = "Progres",
  dark = false,
}: {
  value: number;
  className?: string;
  label?: string;
  dark?: boolean;
}) {
  const [ref, inView] = useInView(0.4);
  return (
    <div
      ref={ref}
      className={`h-1 w-full overflow-hidden rounded-full ${
        dark ? "bg-white/20" : "bg-soft"
      } ${className}`}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      <div
        className="relative h-full rounded-full bg-brand-500"
        style={{
          width: inView ? `${Math.min(100, value)}%` : "0%",
          transition: "width 900ms cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        <span
          className="absolute right-0 top-0 h-full w-1 rounded-full bg-sun-500"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export function Breadcrumb({
  items,
  dark = false,
}: {
  items: { label: string; to?: string }[];
  dark?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-[14px] ${
          dark ? "text-white/70" : "text-muted"
        }`}
      >
        {items.map((item, idx) => (
          <li key={item.label} className="flex items-center gap-1.5">
            {idx > 0 && (
              <ChevronRightIcon
                className="h-3.5 w-3.5 opacity-60"
                aria-hidden="true"
              />
            )}
            {item.to ? (
              <Link href={item.to} className="u-link hover:text-night">
                {item.label}
              </Link>
            ) : (
              <span
                aria-current="page"
                className={dark ? "text-white" : "text-night"}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function StoreBadge({
  store,
  className = "",
  dark = false,
}: {
  store: "play" | "appstore";
  className?: string;
  dark?: boolean;
}) {
  const isPlay = store === "play";
  return (
    <a
      href={isPlay ? PLAY_STORE_URL : APP_STORE_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={
        isPlay
          ? "Download Gongaji di Google Play"
          : "Download Gongaji di App Store"
      }
      className={`store-badge inline-flex h-12 shrink-0 items-center rounded-[8px] ${
        dark ? "on-dark" : ""
      } ${className}`}
    >
      <img
        src={
          isPlay
            ? "/assets/badge-googleplay.svg"
            : "/assets/badge-appstore.svg"
        }
        alt=""
        className="h-full w-auto"
        draggable={false}
      />
    </a>
  );
}

export function StoreBadges({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      <StoreBadge store="play" dark={dark} />
      <StoreBadge store="appstore" dark={dark} />
    </div>
  );
}

export function FaqAccordion({
  items,
}: {
  items: { q: string; a: string }[];
}) {
  const [openIndex, setOpenIndex] = useState(0);
  const baseId = useId();

  return (
    <div className="border-t border-line">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="border-b border-line">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${baseId}-${idx}`}
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="group flex min-h-[72px] w-full items-center justify-between gap-6 py-5 text-left text-[18px] font-medium text-night"
              >
                <span className="u-link">{item.q}</span>
                {isOpen ? (
                  <MinusIcon
                    className="h-5 w-5 shrink-0 text-brand-500"
                    aria-hidden="true"
                  />
                ) : (
                  <PlusIcon
                    className="h-5 w-5 shrink-0 text-muted"
                    aria-hidden="true"
                  />
                )}
              </button>
            </h3>
            <div
              id={`${baseId}-${idx}`}
              role="region"
              className="grid transition-[grid-template-rows] duration-[350ms] ease-brand"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                <p className="max-w-prose pb-6 text-[16px] leading-[1.7] text-muted">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

const PHONE_ASPECT = 1170 / 2532;

export function PhoneMockup({
  screen,
  width = 280,
  className = "",
  priority = false,
}: {
  screen: ScreenKey;
  width?: number;
  className?: string;
  priority?: boolean;
}) {
  const asset = SCREENS[screen];
  return (
    <figure className={`relative shrink-0 ${className}`} style={{ width }}>
      <div className="rounded-[13.5%/6.4%] bg-[#1b1b1d] p-[3.2%] shadow-[0_30px_60px_-20px_rgba(17,17,17,0.35),0_0_0_1px_rgba(17,17,17,0.06)]">
        <div
          className="overflow-hidden rounded-[11%/5.1%] bg-soft"
          style={{ aspectRatio: `${PHONE_ASPECT}` }}
        >
          <img
            src={asset.src}
            alt={asset.alt}
            loading={priority ? "eager" : "lazy"}
            className="block h-full w-full object-cover"
            draggable={false}
          />
        </div>
      </div>
    </figure>
  );
}

export function ScreenCrossfade({
  screens,
  active,
  width = 300,
  className = "",
}: {
  screens: ScreenKey[];
  active: number;
  width?: number;
  className?: string;
}) {
  return (
    <figure className={`relative shrink-0 ${className}`} style={{ width }}>
      <div className="rounded-[13.5%/6.4%] bg-[#1b1b1d] p-[3.2%] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55),0_0_0_1px_rgba(255,255,255,0.06)]">
        <div
          className="relative overflow-hidden rounded-[11%/5.1%] bg-soft"
          style={{ aspectRatio: `${PHONE_ASPECT}` }}
        >
          {screens.map((key, idx) => {
            const asset = SCREENS[key];
            const isActive = idx === active;
            return (
              <img
                key={key}
                src={asset.src}
                alt={isActive ? asset.alt : ""}
                aria-hidden={!isActive}
                loading="lazy"
                draggable={false}
                className="xfade absolute inset-0 h-full w-full object-cover"
                style={{
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "none" : "scale(0.98)",
                }}
              />
            );
          })}
        </div>
      </div>
    </figure>
  );
}

export function BrowserMockup({
  screen,
  className = "",
}: {
  screen: keyof typeof QURSUS_SCREENS;
  className?: string;
}) {
  const asset = QURSUS_SCREENS[screen];
  return (
    <figure
      className={`overflow-hidden rounded-card border border-line bg-white shadow-[0_30px_60px_-30px_rgba(17,17,17,0.3)] ${className}`}
    >
      <div
        className="flex h-10 items-center gap-3 border-b border-line bg-paper px-4"
        aria-hidden="true"
      >
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D4]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D4D4D4]" />
        </span>
        <span className="mx-auto max-w-[60%] truncate rounded-md bg-white px-3 py-1 text-[12px] text-muted">
          {asset.url}
        </span>
        <span className="w-[42px]" />
      </div>
      <div style={{ aspectRatio: `${asset.ratio}` }} className="bg-soft">
        <img
          src={asset.src}
          alt={asset.alt}
          loading="lazy"
          className="block h-full w-full object-cover"
          draggable={false}
        />
      </div>
    </figure>
  );
}

export function AssetPlaceholder({
  kind = "phone",
  label,
  width = 280,
  className = "",
  dark = false,
}: {
  kind?: "phone" | "photo";
  label?: string;
  width?: number;
  className?: string;
  dark?: boolean;
}) {
  const toneClass = dark
    ? "border-white/25 bg-white/5 text-white/70"
    : "border-line bg-soft text-muted";

  const inner = (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-3 border border-dashed p-6 text-center ${toneClass} ${
        kind === "phone" ? "rounded-[11%/5.1%]" : "rounded-card"
      }`}
    >
      <ImageOffIcon className="h-6 w-6 opacity-70" aria-hidden="true" />
      <span className="rounded-full border border-current px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em]">
        Asset pending
      </span>
      {label && (
        <span className="max-w-[220px] text-[13px] leading-snug">{label}</span>
      )}
    </div>
  );

  if (kind === "phone") {
    return (
      <div
        className={`relative shrink-0 ${className}`}
        style={{ width }}
        role="img"
        aria-label={`Aset belum tersedia: ${label}`}
      >
        <div
          className={`rounded-[13.5%/6.4%] p-[3.2%] ${
            dark ? "bg-white/10" : "bg-[#E8E8E6]"
          }`}
        >
          <div style={{ aspectRatio: `${PHONE_ASPECT}` }}>{inner}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={className}
      role="img"
      aria-label={`Aset belum tersedia: ${label}`}
    >
      {inner}
    </div>
  );
}

export function CtaBanner({
  label,
  title,
  desc,
  children,
  hasStore = false,
}: {
  label?: string;
  title: React.ReactNode;
  desc?: string;
  children: React.ReactNode;
  hasStore?: boolean;
}) {
  return (
    <section
      data-store-cta={hasStore ? true : undefined}
      className="on-dark bg-brand-800 py-28 text-white sm:py-36"
    >
      <Container>
        <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            {label && (
              <Eyebrow dark className="mb-7">
                {label}
              </Eyebrow>
            )}
            <h2 className="heading text-[42px] sm:text-[60px] lg:text-[72px]">
              {title}
            </h2>
            {desc && (
              <p className="mt-6 max-w-prose text-[17px] leading-[1.65] text-white/75 sm:text-[18px]">
                {desc}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
            {children}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

export function ArticleCtaBanner() {
  return (
    <section
      className="on-dark bg-brand-800 py-24 text-white"
      data-store-cta
    >
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow dark>Mulai hari ini</Eyebrow>
          <h2 className="heading mt-6 text-[38px] sm:text-[52px]">
            Baca bersama Gongaji,{" "}
            <em className="text-sun-500">kapan saja</em>.
          </h2>
          <StoreBadges dark className="mt-8" />
        </div>
        <ul className="border-t border-white/20 text-[15px] lg:col-span-4 lg:col-start-9">
          <li className="border-b border-white/20">
            <a
              href={QURSUS_URL}
              className="group flex min-h-[52px] items-center justify-between text-white/85 hover:text-white"
            >
              Belajar bersama mentor di Qursus
              <ArrowRightIcon className="arrow h-4 w-4" aria-hidden="true" />
            </a>
          </li>
          <li className="border-b border-white/20">
            <Link
              href="/qupeduli"
              className="group flex min-h-[52px] items-center justify-between text-white/85 hover:text-white"
            >
              Berbagi lewat QuPeduli
              <ArrowRightIcon className="arrow h-4 w-4" aria-hidden="true" />
            </Link>
          </li>
        </ul>
      </Container>
    </section>
  );
}

