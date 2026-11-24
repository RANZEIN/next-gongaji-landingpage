"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  detectDevicePlatform,
  type DevicePlatform,
  getStoreUrl,
  NAV_ITEMS,
  type NavItem,
  QURSUS_URL,
} from "@/data/site";
import {
  ArrowRightIcon,
  DownloadIcon,
  GongajiLogo,
  MenuIcon,
  XIcon,
} from "./icons";
import { Container, StoreBadges } from "./ui";
import { useDownloadAction, useUI } from "./ui-provider";

const DARK_HERO_PATHS = ["/", "/qursus"];

function NavLinkItem({
  item,
  className,
  children,
  onClick,
  tabIndex,
  ariaCurrent,
}: {
  item: NavItem;
  className: string;
  children: React.ReactNode;
  onClick?: () => void;
  tabIndex?: number;
  ariaCurrent?: "page" | "location";
}) {
  if (item.href) {
    return (
      <a
        href={item.href}
        className={className}
        onClick={onClick}
        tabIndex={tabIndex}
        aria-current={ariaCurrent}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={item.to || "/"}
      className={className}
      onClick={onClick}
      tabIndex={tabIndex}
      aria-current={ariaCurrent}
    >
      {children}
    </Link>
  );
}

const emptySubscribe = () => () => {};
const getClientPlatform = (): DevicePlatform => detectDevicePlatform();
const getServerPlatform = (): DevicePlatform => "desktop";

export function Header() {
  const pathname = usePathname() || "/";
  const platform = useSyncExternalStore(
    emptySubscribe,
    getClientPlatform,
    getServerPlatform
  );
  const storeUrl = getStoreUrl(platform);

  const [popoverPath, setPopoverPath] = useState<string | null>(null);
  const popoverOpen = popoverPath === pathname;
  const setPopoverOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setPopoverPath((curr) => {
        const wasOpen = curr === pathname;
        const willOpen = typeof next === "function" ? next(wasOpen) : next;
        return willOpen ? pathname : null;
      });
    },
    [pathname]
  );

  const wrapRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const [onDarkHero, setOnDarkHero] = useState(
    DARK_HERO_PATHS.includes(pathname)
  );
  const [scrolled, setScrolled] = useState(false);
  const [drawerPath, setDrawerPath] = useState<string | null>(null);
  const drawerOpen = drawerPath === pathname;
  const setDrawerOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setDrawerPath((curr) => {
        const wasOpen = curr === pathname;
        const willOpen = typeof next === "function" ? next(wasOpen) : next;
        return willOpen ? pathname : null;
      });
    },
    [pathname]
  );
  const [activeSpy, setActiveSpy] = useState<string | null>(null);

  const drawerRef = useRef<HTMLDivElement | null>(null);
  const navListRef = useRef<HTMLUListElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  const [pill, setPill] = useState({
    x: 0,
    w: 0,
    show: false,
    anim: false,
  });

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const hero = document.querySelector<HTMLElement>('[data-hero="dark"]');
      const threshold = hero ? hero.offsetHeight - 90 : 0;
      setOnDarkHero(
        DARK_HERO_PATHS.includes(pathname) && !!hero && y < threshold
      );

      let currentSpy: string | null = null;
      document.querySelectorAll<HTMLElement>("[data-nav]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (
          rect.top <= window.innerHeight * 0.4 &&
          rect.bottom > window.innerHeight * 0.4
        ) {
          currentSpy = el.dataset.nav || null;
        }
      });
      setActiveSpy(pathname === "/" ? currentSpy : null);
    };

    update();
    const timer = setTimeout(update, 60);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  useEffect(() => {
    if (!popoverOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) {
        setPopoverOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPopoverOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onFocusOut = (e: FocusEvent) => {
      if (
        e.relatedTarget &&
        !wrapRef.current?.contains(e.relatedTarget as Node)
      ) {
        setPopoverOpen(false);
      }
    };
    const wrap = wrapRef.current;
    document.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    wrap?.addEventListener("focusout", onFocusOut);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
      wrap?.removeEventListener("focusout", onFocusOut);
    };
  }, [popoverOpen]);

  useEffect(() => {
    if (!drawerOpen) return;
    drawerRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDrawerOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen]);

  const isDarkNav = onDarkHero && !drawerOpen;

  const isNavActive = (item: NavItem) => {
    if (
      item.to &&
      !item.to.startsWith("/#") &&
      (pathname === item.to || pathname.startsWith(`${item.to}/`))
    ) {
      return true;
    }
    return Boolean(activeSpy && item.spy === activeSpy);
  };

  const activeLabel = NAV_ITEMS.find(isNavActive)?.label ?? null;

  useLayoutEffect(() => {
    const measure = () => {
      const li = activeLabel ? itemRefs.current[activeLabel] : null;
      if (!li) {
        setPill((prev) => ({ ...prev, show: false }));
        return;
      }
      setPill((prev) => ({
        x: li.offsetLeft,
        w: li.offsetWidth,
        show: true,
        anim: prev.show,
      }));
    };

    measure();
    window.addEventListener("resize", measure);
    document.fonts?.ready?.then(measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeLabel]);

  const getLinkClasses = (item: NavItem) => {
    const active = isNavActive(item);
    const base =
      "press relative z-10 flex h-11 items-center rounded-[10px] px-3.5 text-[15px] transition-colors duration-[350ms]";
    if (isDarkNav) {
      return `${base} ${
        active
          ? "text-white"
          : "text-white/85 hover:bg-white/10 hover:text-white"
      }`;
    }
    return `${base} ${
      active ? "text-brand-700" : "text-ink hover:bg-brand-500/[0.06]"
    }`;
  };

  const downloadBtnClasses =
    "press group flex h-11 items-center gap-2 rounded-btn bg-brand-500 px-3.5 text-[14px] font-medium text-white hover:bg-brand-600 sm:px-5 sm:text-[15px]";

  return (
    <header
      className="fixed inset-x-0 top-3 z-50 flex justify-center lg:top-[18px]"
      style={{ animation: "nav-in 500ms var(--ease) both" }}
    >
      <div
        ref={wrapRef}
        className="relative w-[calc(100%-24px)] max-w-site lg:w-[calc(100%-48px)]"
      >
        <div
          className={`${
            isDarkNav ? "nav-dark on-dark" : "nav-light"
          } w-full rounded-[16px] transition-[background-color,border-color,box-shadow] duration-[450ms] ease-brand lg:rounded-nav`}
        >
          <nav
            aria-label="Navigasi utama"
            className={`flex items-center justify-between gap-3 pl-4 pr-2 transition-[height] duration-[350ms] ease-brand lg:pl-6 lg:pr-3 ${
              scrolled ? "h-[56px] lg:h-[60px]" : "h-[60px] lg:h-[68px]"
            }`}
          >
            <Link
              href="/"
              aria-label="Gongaji — Beranda"
              className="flex shrink-0 items-center"
            >
              <GongajiLogo
                variant={isDarkNav ? "white" : "color"}
                className="h-7 lg:h-[30px]"
              />
            </Link>

            <ul
              ref={navListRef}
              className="relative hidden items-center gap-0.5 lg:flex"
            >
              <li
                aria-hidden="true"
                className={`nav-pill ${
                  isDarkNav ? "on-dark-pill" : "on-light-pill"
                } ${pill.anim ? "" : "is-instant"}`}
                style={{
                  width: pill.w,
                  transform: `translateX(${pill.x}px)`,
                  opacity: pill.show ? 1 : 0,
                }}
              />
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item);
                return (
                  <li
                    key={item.label}
                    ref={(el) => {
                      itemRefs.current[item.label] = el;
                    }}
                  >
                    <NavLinkItem
                      item={item}
                      className={getLinkClasses(item)}
                      ariaCurrent={
                        active
                          ? item.to &&
                            !item.to.startsWith("/#") &&
                            pathname.startsWith(item.to)
                            ? "page"
                            : "location"
                          : undefined
                      }
                    >
                      {item.label}
                    </NavLinkItem>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-1.5">
              {storeUrl ? (
                <a
                  href={storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={
                    platform === "ios"
                      ? "Download Gongaji di App Store"
                      : "Download Gongaji di Google Play"
                  }
                  className={downloadBtnClasses}
                >
                  <DownloadIcon className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Download</span>
                  <span className="sm:hidden">Unduh</span>
                </a>
              ) : (
                <button
                  ref={triggerRef}
                  type="button"
                  onClick={() => setPopoverOpen((prev) => !prev)}
                  aria-expanded={popoverOpen}
                  aria-controls="download-popover"
                  aria-haspopup="true"
                  className={downloadBtnClasses}
                >
                  <DownloadIcon className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Download</span>
                  <span className="sm:hidden">Unduh</span>
                </button>
              )}

              <button
                ref={menuBtnRef}
                type="button"
                onClick={() => setDrawerOpen((prev) => !prev)}
                aria-expanded={drawerOpen}
                aria-controls="mobile-drawer"
                aria-label={drawerOpen ? "Tutup menu" : "Buka menu"}
                className={`press flex h-11 w-11 items-center justify-center rounded-btn lg:hidden ${
                  isDarkNav
                    ? "text-white hover:bg-white/10"
                    : "text-night hover:bg-soft"
                }`}
              >
                {drawerOpen ? (
                  <XIcon className="h-6 w-6" aria-hidden="true" />
                ) : (
                  <MenuIcon className="h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </nav>
        </div>

        {!storeUrl && (
          <div
            id="download-popover"
            role="group"
            aria-label="Download Gongaji"
            data-open={popoverOpen}
            aria-hidden={!popoverOpen}
            className="dl-pop glass-light absolute right-0 top-[calc(100%+10px)] z-10 w-[min(320px,calc(100vw-24px))] rounded-[18px] p-5"
            style={{
              opacity: popoverOpen ? 1 : 0,
              transform: popoverOpen ? "none" : "translateY(-6px) scale(0.98)",
              visibility: popoverOpen ? "visible" : "hidden",
              transformOrigin: "top right",
            }}
          >
            <p className="text-[15px] font-medium text-night">
              Download Gongaji
            </p>
            <div className="mt-4 flex flex-col items-start gap-3">
              <StoreBadges className="!flex-col !items-start" />
            </div>
            <p className="mt-4 text-[13px] leading-[1.5] text-muted">
              Gongaji tersedia untuk Android dan iPhone.
            </p>
          </div>
        )}
      </div>

      <div
        id="mobile-drawer"
        ref={drawerRef}
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 -z-10 bg-white transition-opacity duration-300 ease-brand lg:hidden ${
          drawerOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col px-6 pb-8 pt-[96px]">
          <ul className="border-t border-line">
            {NAV_ITEMS.map((item, idx) => (
              <li
                key={item.label}
                className="border-b border-line"
                style={{
                  transition:
                    "opacity 350ms var(--ease), transform 350ms var(--ease)",
                  transitionDelay: drawerOpen ? `${60 + idx * 30}ms` : "0ms",
                  opacity: drawerOpen ? 1 : 0,
                  transform: drawerOpen ? "none" : "translateY(8px)",
                }}
              >
                <NavLinkItem
                  item={item}
                  tabIndex={drawerOpen ? 0 : -1}
                  onClick={() => setDrawerOpen(false)}
                  className={`group flex min-h-[64px] items-center justify-between text-[26px] tracking-[-0.02em] ${
                    isNavActive(item) ? "text-brand-600" : "text-night"
                  }`}
                >
                  {item.label}
                  <ArrowRightIcon
                    className="arrow h-5 w-5 text-muted"
                    aria-hidden="true"
                  />
                </NavLinkItem>
              </li>
            ))}
          </ul>

          {storeUrl ? (
            <a
              href={storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={drawerOpen ? 0 : -1}
              aria-label={
                platform === "ios"
                  ? "Download Gongaji di App Store"
                  : "Download Gongaji di Google Play"
              }
              className="press mt-auto flex h-14 w-full items-center justify-center gap-2 rounded-btn bg-brand-500 text-[16px] font-medium text-white"
            >
              <DownloadIcon className="h-5 w-5" aria-hidden="true" />
              Download Gongaji
            </a>
          ) : (
            <div className="mt-auto">
              <StoreBadges className="justify-center" />
            </div>
          )}

          <p className="mt-4 text-center text-[13px] text-muted">
            Gongaji tersedia untuk Android dan iPhone.
          </p>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const { toast } = useUI();
  const handleComingSoon = (name: string) => () =>
    toast(`${name} sedang disiapkan.`, "info");
  const linkClass =
    "u-link inline-flex min-h-[36px] items-center text-[15px] text-white/70 hover:text-white";

  return (
    <footer className="on-dark bg-night text-white">
      <Container className="pb-28 pt-20 lg:pb-10">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <GongajiLogo variant="white" className="h-8" />
            <p className="mt-6 max-w-[300px] text-[15px] leading-relaxed text-white/60">
              Membantu siapa pun membaca, belajar, dan berbagi kebaikan bersama
              Al-Qur’an.
            </p>
            <p className="mt-4 max-w-[300px] text-[13px] leading-relaxed text-white/45">
              QuPeduli adalah platform donasi yang dikelola oleh Yayasan Quran
              Bina Bangsa atau Qubba Foundation.
            </p>
          </div>

          <div>
            <h2 className="mb-4 text-[12px] font-medium uppercase tracking-[0.16em] text-white/45">
              Ekosistem
            </h2>
            <ul className="space-y-1">
              <li>
                <Link href="/app" className={linkClass}>
                  Gongaji App
                </Link>
              </li>
              <li>
                <a href={QURSUS_URL} className={linkClass}>
                  Qursus
                </a>
              </li>
              <li>
                <Link href="/qupeduli" className={linkClass}>
                  QuPeduli
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-[12px] font-medium uppercase tracking-[0.16em] text-white/45">
              Gongaji
            </h2>
            <ul className="space-y-1">
              <li>
                <Link href="/#tentang" className={linkClass}>
                  Tentang
                </Link>
              </li>
              <li>
                <Link href="/artikel" className={linkClass}>
                  Artikel
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleComingSoon("Halaman Kemitraan")}
                  className={linkClass}
                >
                  Kemitraan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleComingSoon("Pusat Bantuan")}
                  className={linkClass}
                >
                  Bantuan
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-4 text-[12px] font-medium uppercase tracking-[0.16em] text-white/45">
              Kontak
            </h2>
            <ul className="space-y-2 text-[15px] text-white/70">
              <li>
                <a
                  href="mailto:hello@gongaji.id"
                  className="u-link hover:text-white"
                >
                  hello@gongaji.id
                </a>
              </li>
              <li>+62 851-7993-8395</li>
              <li>@gongaji.official</li>
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/15 pt-8 md:flex-row md:items-end md:justify-between">
          <p className="heading text-[32px] text-white sm:text-[44px]">
            Baca. Belajar. Berbagi.
            <br />
            <span className="text-white/45">
              Semua <span className="text-sun-500">#JadiLebihMudah</span>.
            </span>
          </p>
          <p className="text-[13px] text-white/45">© 2026 Gongaji</p>
        </div>
      </Container>
    </footer>
  );
}

export function StickyMobileDownload() {
  const pathname = usePathname() || "/";
  const platform = useSyncExternalStore(
    emptySubscribe,
    getClientPlatform,
    getServerPlatform
  );
  const storeUrl = getStoreUrl(platform);
  const openDownload = useDownloadAction();
  const [pastHero, setPastHero] = useState(false);
  const [ctaState, setCtaState] = useState<{ visible: boolean; path: string }>({
    visible: false,
    path: pathname,
  });
  const ctaVisible = ctaState.visible && ctaState.path === pathname;

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const visibleSet = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visibleSet.add(entry.target);
          else visibleSet.delete(entry.target);
        });
        setCtaState({ visible: visibleSet.size > 0, path: pathname });
      },
      { threshold: 0.15 }
    );

    const timer = setTimeout(() => {
      document
        .querySelectorAll("[data-store-cta]")
        .forEach((el) => observer.observe(el));
    }, 50);

    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [pathname]);

  const show = pastHero && !ctaVisible;
  const btnClasses =
    "press flex h-12 w-full items-center justify-center gap-2 rounded-btn bg-brand-500 text-[16px] font-medium text-white hover:bg-brand-600";
  const label =
    platform === "ios"
      ? "Download Gongaji di App Store"
      : "Download Gongaji di Google Play";

  return (
    <div
      aria-hidden={!show}
      className="fixed inset-x-3 bottom-3 z-40 lg:hidden"
      style={{
        paddingBottom: "env(safe-area-inset-bottom)",
        opacity: show ? 1 : 0,
        transform: show ? "none" : "translateY(16px)",
        visibility: show ? "visible" : "hidden",
        transition:
          "opacity 300ms var(--ease), transform 300ms var(--ease), visibility 0s linear " +
          (show ? "0s" : "300ms"),
      }}
    >
      <div className="glass-light rounded-[18px] p-2">
        {storeUrl ? (
          <a
            href={storeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            tabIndex={show ? 0 : -1}
            className={btnClasses}
          >
            <DownloadIcon className="h-5 w-5" aria-hidden="true" />
            Download Gongaji
          </a>
        ) : (
          <button
            type="button"
            onClick={openDownload}
            tabIndex={show ? 0 : -1}
            className={btnClasses}
          >
            <DownloadIcon className="h-5 w-5" aria-hidden="true" />
            Download Gongaji
          </button>
        )}
      </div>
    </div>
  );
}

