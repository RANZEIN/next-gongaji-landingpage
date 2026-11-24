"use client";

import React, { useState } from "react";
import {
  type Campaign,
  CAMPAIGNS,
  formatShortRupiah,
  QUPEDULI_CATEGORIES,
} from "@/data/site";
import {
  BadgeCheckIcon,
  CameraIcon,
  FileTextIcon,
  MegaphoneIcon,
  ReceiptIcon,
} from "@/components/icons";
import {
  AssetPlaceholder,
  Breadcrumb,
  Button,
  Container,
  CtaBanner,
  Eyebrow,
  ProgressBar,
  Reveal,
  SectionHeader,
  UnderlineLink,
} from "@/components/ui";
import { useDonateModal, useMitraModal } from "@/components/ui-provider";

function CampaignCard({
  campaign,
  onDonate,
}: {
  campaign: Campaign;
  onDonate: (c: Campaign) => void;
}) {
  const pct = (campaign.raised / campaign.target) * 100;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-line bg-white transition-colors duration-150 hover:border-[#BDBDBD]">
      <AssetPlaceholder
        kind="photo"
        label="Foto dokumentasi campaign"
        className="aspect-[16/10] [&>div]:rounded-none [&>div]:border-0 [&>div]:border-b"
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.12em] text-muted">
          <span
            className="h-1.5 w-1.5 rounded-full bg-sun-500"
            aria-hidden="true"
          />
          {campaign.category}
        </p>
        <h3 className="mt-3 text-[19px] font-medium leading-snug tracking-[-0.01em] text-night">
          {campaign.title}
        </h3>
        <p className="mt-2 flex items-center gap-1.5 text-[14px] text-muted">
          {campaign.campaigner}
          <BadgeCheckIcon
            className="h-4 w-4 text-brand-500"
            aria-label="Campaigner terverifikasi"
          />
        </p>
        <div className="mt-auto pt-6">
          <ProgressBar
            value={pct}
            label={`Dana terkumpul ${Math.round(pct)}%`}
          />
          <div className="mt-3 flex items-baseline justify-between gap-3 text-[14px]">
            <p>
              <span className="font-medium text-night">
                {formatShortRupiah(campaign.raised)}
              </span>{" "}
              <span className="text-muted">
                dari {formatShortRupiah(campaign.target)}
              </span>
            </p>
            <p className="text-muted">{campaign.daysLeft} hari lagi</p>
          </div>
          <p className="mt-1 text-[13px] text-muted">
            {campaign.donors.toLocaleString("id-ID")} donatur
          </p>
          <button
            type="button"
            onClick={() => onDonate(campaign)}
            className="press mt-5 flex h-12 w-full items-center justify-center rounded-btn bg-brand-500 text-[15px] font-medium text-white hover:bg-brand-600"
          >
            Donasi sekarang
          </button>
        </div>
      </div>
    </article>
  );
}

const scrollToCampaigns = () =>
  document.getElementById("campaign")?.scrollIntoView({ behavior: "smooth" });

export function QuPeduliPageClient() {
  const [filter, setFilter] = useState("Semua");
  const [selectedCat, setSelectedCat] = useState<string | null>(null);
  const openMitra = useMitraModal();
  const openDonate = useDonateModal();

  const categories = [
    "Semua",
    ...Array.from(new Set(CAMPAIGNS.map((c) => c.category))),
  ];
  const visibleCampaigns =
    filter === "Semua"
      ? CAMPAIGNS
      : CAMPAIGNS.filter((c) => c.category === filter);

  const activeCategoryObj = QUPEDULI_CATEGORIES.find(
    (c) => c.id === selectedCat
  );

  const trustPillars = [
    [
      BadgeCheckIcon,
      "Campaigner terverifikasi",
      "Identitas dan legalitas dicek sebelum campaign tayang.",
    ],
    [
      ReceiptIcon,
      "Rincian penggunaan dana",
      "Lihat dana dipakai untuk apa saja.",
    ],
    [
      MegaphoneIcon,
      "Update campaign",
      "Kabar terbaru langsung dari campaigner.",
    ],
    [CameraIcon, "Dokumentasi", "Foto dan video dari lapangan."],
    [
      FileTextIcon,
      "Laporan penyaluran",
      "Bukti dana sudah sampai ke penerima.",
    ],
  ] as const;

  return (
    <>
      <section className="bg-paper pb-24 pt-[112px] lg:pt-[140px]">
        <Container>
          <Breadcrumb
            items={[{ label: "Beranda", to: "/" }, { label: "QuPeduli" }]}
          />
          <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <div className="h-fade">
                <Eyebrow>QuPeduli by Gongaji</Eyebrow>
              </div>
              <h1 className="display mt-7 text-[44px] text-night sm:text-[64px] lg:text-[84px]">
                <span className="h-mask">
                  <span>Kebaikan dimulai</span>
                </span>
                <span className="h-mask d2">
                  <span>
                    <em className="text-muted">dari rasa percaya.</em>
                  </span>
                </span>
              </h1>
              <p className="h-cta mt-7 max-w-prose text-[17px] leading-[1.6] text-muted sm:text-[19px]">
                Platform donasi online, sedekah, dan wakaf yang mudah, aman, dan
                transparan.
              </p>
              <p className="h-cta mt-4 max-w-prose text-[14px] leading-[1.6] text-muted">
                QuPeduli dibaca “Ku Peduli”: kepedulian pribadi yang tumbuh
                menjadi dampak bersama. QuPeduli adalah platform donasi yang
                dikelola oleh Yayasan Quran Bina Bangsa atau Qubba Foundation.
              </p>
              <div className="h-cta mt-9 flex flex-col gap-3 sm:flex-row">
                <Button onClick={scrollToCampaigns}>Mulai Berdonasi</Button>
                <Button variant="outline" onClick={openMitra}>
                  Buat Campaign
                </Button>
              </div>
            </div>

            <div
              className="lg:col-span-5"
              style={{ animation: "fade 700ms var(--ease) 200ms both" }}
            >
              <AssetPlaceholder
                kind="photo"
                label="Foto dokumentasi penyaluran program QuPeduli"
                className="aspect-[4/5]"
              />
            </div>
          </div>

          <ul className="mt-16 grid border-t border-line sm:grid-cols-3">
            {[
              [
                "Campaigner terverifikasi",
                "Identitas dan legalitas dicek sebelum campaign tayang.",
              ],
              [
                "Penggunaan dana terbuka",
                "Lihat rencana dan realisasi penggunaan dana.",
              ],
              [
                "Laporan penyaluran",
                "Kabar dan dokumentasi dari lapangan.",
              ],
            ].map(([title, desc], idx) => (
              <li
                key={title}
                className={`py-6 sm:pr-6 ${
                  idx > 0
                    ? "border-t border-line sm:border-l sm:border-t-0 sm:pl-6"
                    : ""
                }`}
              >
                <p className="text-[17px] text-night">{title}</p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-muted">
                  {desc}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="campaign" className="scroll-mt-20 bg-white py-28">
        <Container>
          <Reveal>
            <SectionHeader
              label="Campaign"
              title="Campaign yang bisa kamu bantu hari ini."
              desc="Semua campaign dijalankan campaigner terverifikasi dan sudah ditinjau Tim Qubba."
              size="md"
            />
          </Reveal>

          <div
            className="no-scrollbar -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0"
            role="group"
            aria-label="Filter kategori"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                aria-pressed={filter === cat}
                onClick={() => setFilter(cat)}
                className={`press h-11 shrink-0 rounded-full border px-5 text-[14px] ${
                  filter === cat
                    ? "border-night bg-night text-white"
                    : "border-line text-ink hover:border-night"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {visibleCampaigns.length ? (
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {visibleCampaigns.map((campaign, idx) => (
                <Reveal key={campaign.id} delay={(idx % 3) * 60}>
                  <CampaignCard campaign={campaign} onDonate={openDonate} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 rounded-card border border-line p-12 text-center">
              <p className="text-[18px] text-night">
                Belum ada campaign aktif di kategori ini.
              </p>
              <p className="mt-2 text-[15px] text-muted">
                Coba kategori lain, atau jadi yang pertama membuat campaign di
                sini.
              </p>
              <Button
                className="mt-6"
                variant="outline"
                onClick={() => setFilter("Semua")}
              >
                Lihat semua campaign
              </Button>
            </div>
          )}

          <p className="mt-8 text-[13px] text-muted">
            Data campaign adalah contoh untuk prototipe. Foto menunggu
            dokumentasi asli.
          </p>
        </Container>
      </section>

      <section className="bg-paper py-28">
        <Container className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              label="Kategori"
              title="Pilih kebaikan yang ingin kamu dukung."
              size="md"
            />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-7 lg:col-start-6">
            <div className="flex flex-wrap gap-2">
              {QUPEDULI_CATEGORIES.map((cat) => {
                const isExpanded = selectedCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls="subcat"
                    onClick={() => setSelectedCat(isExpanded ? null : cat.id)}
                    className={`press h-12 rounded-full border px-5 text-[15px] ${
                      isExpanded
                        ? "border-sun-500 bg-sun-500 text-night"
                        : "border-line bg-white text-ink hover:border-night"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <div
              id="subcat"
              aria-live="polite"
              className="grid transition-[grid-template-rows] duration-[400ms] ease-brand"
              style={{ gridTemplateRows: activeCategoryObj ? "1fr" : "0fr" }}
            >
              <div className="overflow-hidden">
                {activeCategoryObj && (
                  <div className="mt-8 border-t border-line pt-6">
                    <p className="text-[14px] text-muted">
                      Program di kategori {activeCategoryObj.label}
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[18px] text-night">
                      {activeCategoryObj.subs.map((sub) => (
                        <li key={sub}>{sub}</li>
                      ))}
                    </ul>
                    <UnderlineLink
                      className="mt-4"
                      onClick={() => {
                        setFilter(activeCategoryObj.label);
                        scrollToCampaigns();
                      }}
                    >
                      Lihat campaign {activeCategoryObj.label}
                    </UnderlineLink>
                  </div>
                )}
              </div>
            </div>

            {!activeCategoryObj && (
              <p className="mt-6 text-[15px] text-muted">
                Pilih kategori untuk melihat jenis program di dalamnya.
              </p>
            )}
          </Reveal>
        </Container>
      </section>

      <section className="bg-white py-28 sm:py-36">
        <Container className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              label="Transparansi"
              title={
                <>
                  Lebih tenang karena informasinya <em>jelas</em>.
                </>
              }
              size="md"
            />
            <ul className="mt-10 border-t border-line">
              {trustPillars.map(([Icon, title, desc]) => (
                <li key={title} className="flex gap-4 border-b border-line py-5">
                  <Icon
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-500"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[17px] text-night">{title}</span>
                    <span className="block text-[14px] text-muted">{desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6 lg:col-start-7">
            <AssetPlaceholder
              kind="photo"
              label="Screenshot halaman detail campaign QuPeduli (rincian dana & kabar terbaru)"
              className="aspect-[4/5]"
            />
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper py-28">
        <Container>
          <Reveal>
            <SectionHeader
              label="Cara berdonasi"
              title="Tiga langkah, selesai."
              size="md"
            />
          </Reveal>
          <ol className="mt-14 grid sm:grid-cols-3">
            {[
              ["Pilih campaign", "Temukan program yang ingin kamu bantu."],
              [
                "Tentukan nominal",
                "Mulai dari Rp10.000, sesuai kemampuanmu.",
              ],
              ["Selesaikan pembayaran", "Transfer bank, e-wallet, atau QRIS."],
            ].map(([title, desc], idx) => (
              <Reveal
                key={title}
                as="li"
                delay={idx * 80}
                className={`border-t border-night/80 py-6 sm:pr-8 ${
                  idx > 0 ? "sm:pl-8" : ""
                }`}
              >
                <p className="text-[14px] text-muted">0{idx + 1}</p>
                <p className="mt-8 text-[24px] tracking-[-0.015em] text-night">
                  {title}
                </p>
                <p className="mt-2 text-[16px] text-muted">{desc}</p>
              </Reveal>
            ))}
          </ol>
          <p className="mt-8 text-[15px] text-ink">
            Donasi dapat dilakukan sebagai anonim.
          </p>
        </Container>
      </section>

      <section className="on-dark bg-night py-28 text-white sm:py-36">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              dark
              label="Untuk lembaga & komunitas"
              title="Punya program baik yang ingin dijalankan?"
              desc="Daftarkan diri sebagai Mitra, lengkapi informasi campaign, lalu kirim untuk ditinjau oleh Tim Qubba."
              size="md"
            />
            <Button className="mt-10" variant="light" onClick={openMitra}>
              Daftar sebagai Mitra
            </Button>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6 lg:col-start-7">
            <ol className="border-t border-white/20">
              {[
                "Daftar dan verifikasi",
                "Buat campaign",
                "Review Tim Qubba",
                "Campaign dipublikasikan",
                "Update dan laporkan penyaluran",
              ].map((step, idx) => (
                <li
                  key={step}
                  className="flex items-baseline gap-6 border-b border-white/20 py-6 text-[20px] tracking-[-0.01em] sm:text-[24px]"
                >
                  <span className="w-6 text-[14px] text-white/50">
                    0{idx + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </Reveal>
        </Container>
      </section>

      <CtaBanner
        label="QuPeduli"
        title={
          <>
            Satu bantuan bisa membuka{" "}
            <em className="text-sun-500">lebih banyak kemungkinan</em>.
          </>
        }
        desc="Pilih campaign yang ingin kamu dukung, atau jalankan programmu sendiri bersama QuPeduli."
      >
        <Button variant="light" onClick={scrollToCampaigns}>
          Mulai Berdonasi
        </Button>
        <Button variant="outlineLight" onClick={openMitra}>
          Buat Campaign
        </Button>
      </CtaBanner>
    </>
  );
}

