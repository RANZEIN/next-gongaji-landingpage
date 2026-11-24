import type { Metadata } from "next";
import { Instrument_Sans } from "next/font/google";
import "./globals.css";
import { UIProvider } from "@/components/ui-provider";
import { Footer, Header, StickyMobileDownload } from "@/components/layout-chrome";

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-instrument-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gongaji — Jalani hari bersama Al-Qur’an",
  description:
    "Gongaji menemani kamu membaca Al-Qur’an, belajar bersama pengajar lewat Qursus, dan menghadirkan lebih banyak kebaikan lewat QuPeduli.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={instrumentSans.variable}>
      <body>
        <UIProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:font-bold focus:text-brand-700"
          >
            Lewati ke konten
          </a>
          <Header />
          <main id="main" className="page-enter">
            {children}
          </main>
          <Footer />
          <StickyMobileDownload />
        </UIProvider>
      </body>
    </html>
  );
}
