"use client";

import React, { useEffect, useState } from "react";
import {
  MEDIA,
  MENTORS,
  QURSUS_FAQS,
  QURSUS_LEVELS,
  QURSUS_TESTIMONIALS,
} from "@/data/site";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "@/components/icons";
import {
  Breadcrumb,
  BrowserMockup,
  Button,
  Container,
  CtaBanner,
  Eyebrow,
  FaqAccordion,
  Reveal,
  RevealImage,
  SectionHeader,
} from "@/components/ui";
import { useAssessmentModal, useUI } from "@/components/ui-provider";

export function QursusPageClient() {
  const openAssessment = useAssessmentModal();
  const { toast } = useUI();

  const [selectedLevelId, setSelectedLevelId] = useState<string>(
    QURSUS_LEVELS[0].id
  );

  const [platformView, setPlatformView] = useState<"murid" | "pengajar">(
    "murid"
  );
  const [paymentMode, setPaymentMode] = useState<"full" | "step">("full");
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const preselected = (window as Window & { __gongajiLevel?: string })
        .__gongajiLevel;
      if (preselected) setSelectedLevelId(preselected);
    });

    const onLevelChange = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail) setSelectedLevelId(detail);
    };
    window.addEventListener("gongaji:level", onLevelChange);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("gongaji:level", onLevelChange);
    };
  }, []);

  const currentLevel =
    QURSUS_LEVELS.find((l) => l.id === selectedLevelId) || QURSUS_LEVELS[0];
  const levelIdx = QURSUS_LEVELS.indexOf(currentLevel);

  const onLevelKeyDown = (e: React.KeyboardEvent) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (levelIdx + 1) % QURSUS_LEVELS.length;
    else if (e.key === "ArrowLeft")
      next = (levelIdx - 1 + QURSUS_LEVELS.length) % QURSUS_LEVELS.length;
    if (next !== null) {
      e.preventDefault();
      setSelectedLevelId(QURSUS_LEVELS[next].id);
      document.getElementById(`tab-${QURSUS_LEVELS[next].id}`)?.focus();
    }
  };

  const platformTabs = [
    {
      id: "murid" as const,
      label: "Dashboard murid",
      points: [
        "Perjalanan lima jenjang dan posisimu sekarang",
        "Setor tilawah harian dan runtutan",
        "Rapor, ujian, dan sertifikat",
        "Tagihan, beasiswa, dan pengajuan izin",
      ],
    },
    {
      id: "pengajar" as const,
      label: "Panel pengajar",
      points: [
        "Jadwal pertemuan dan link kelas",
        "Pencatatan kehadiran per kelompok",
        "Penilaian dan evaluasi peserta",
        "Pengajuan pengganti dan izin",
      ],
    },
  ];
  const activePlatformTab =
    platformTabs.find((t) => t.id === platformView) || platformTabs[0];

  const paymentOptions = [
    {
      id: "full" as const,
      name: "Pembayaran penuh",
      price: "Rp699.000",
      unit: "per level",
      note: "Lebih hemat Rp51.000 dibanding bertahap.",
    },
    {
      id: "step" as const,
      name: "Pembayaran bertahap",
      price: "Rp750.000",
      unit: "total per level",
      note: "Dicicil selama level berjalan.",
    },
  ];

  const currentStory = QURSUS_TESTIMONIALS[testimonialIndex];

  return (
    <>
      <section
        data-hero="dark"
        className="on-dark relative flex min-h-[88vh] flex-col overflow-hidden bg-night text-white"
      >
        <div className="absolute inset-0" aria-hidden="true">
          <img
            src={MEDIA.teachingThumbs}
            alt=""
            className="slow-zoom h-full w-full object-cover object-[65%_center]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(8,8,8,0.78), rgba(8,8,8,0.25))",
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-1/2"
            style={{
              background: "linear-gradient(0deg, rgba(8,8,8,0.7), rgba(8,8,8,0))",
            }}
          />
        </div>

        <Container className="relative flex flex-1 flex-col justify-end pb-14 pt-32">
          <Breadcrumb
            dark
            items={[{ label: "Beranda", to: "/" }, { label: "Qursus" }]}
          />
          <div className="h-fade">
            <Eyebrow dark>Qursus by Gongaji</Eyebrow>
          </div>
          <h1 className="display mt-7 max-w-[900px] text-[44px] sm:text-[64px] lg:text-[84px]">
            <span className="h-mask">
              <span>Belajar dari kemampuanmu</span>
            </span>
            <span className="h-mask d2">
              <span>
                <em className="text-white/65">sekarang.</em>
              </span>
            </span>
          </h1>
          <p className="h-cta mt-7 max-w-[540px] text-[17px] leading-[1.6] text-white/80 sm:text-[19px]">
            Karena setiap perjalanan punya titik mulai yang berbeda.
          </p>

          <div className="h-cta mt-9 flex flex-col gap-3 sm:flex-row">
            <Button variant="light" onClick={openAssessment}>
              Mulai Belajar
            </Button>
            <Button
              variant="outlineLight"
              onClick={() =>
                document
                  .getElementById("level")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Lihat Pilihan Kelas
            </Button>
          </div>

          <dl className="h-cta mt-14 grid grid-cols-2 border-t border-white/20 sm:grid-cols-4">
            {[
              ["5 level", "Pemula 1 sampai Mahir 2"],
              ["3 bulan", "untuk setiap level"],
              ["5–8 orang", "dalam satu kelas live"],
              ["Terpisah", "kelas ikhwan dan akhwat"],
            ].map(([dt, dd], idx) => (
              <div
                key={dt}
                className={`py-5 pr-4 ${
                  idx > 0 ? "sm:border-l sm:border-white/20 sm:pl-6" : ""
                } ${
                  idx % 2 === 1
                    ? "border-l border-white/20 pl-4 sm:pl-6"
                    : ""
                }`}
              >
                <dt className="text-[20px] tracking-[-0.01em] sm:text-[24px]">
                  {dt}
                </dt>
                <dd className="mt-1 text-[13px] text-white/65">{dd}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-white py-28 sm:py-36">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeader
              label="Sebelum mulai"
              title={
                <>
                  Pernah merasa ingin belajar, <em>tapi…</em>
                </>
              }
              size="md"
            />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-line">
              {[
                "Tidak tahu harus mulai dari level mana",
                "Jadwal belajar sulit disesuaikan",
                "Malu karena harus mulai dari dasar",
                "Belajar sendiri, tapi tidak tahu sudah benar atau belum",
              ].map((reason, idx) => (
                <li
                  key={reason}
                  className="flex gap-6 border-b border-line py-6 text-[20px] leading-snug tracking-[-0.01em] text-night sm:text-[22px]"
                >
                  <span className="w-6 shrink-0 pt-1 text-[14px] text-muted">
                    0{idx + 1}
                  </span>
                  {reason}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[17px] text-muted">
              Qursus dibuat untuk semua alasan di atas.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper py-28">
        <Container>
          <Reveal>
            <SectionHeader
              label="Cara kerja"
              title="Mulai dari kemampuanmu sekarang."
              size="md"
            />
          </Reveal>
          <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-5">
            {[
              [
                "Asesmen awal",
                "Pertanyaan singkat dan tes bacaan bersama pengajar.",
              ],
              [
                "Rekomendasi level",
                "Kamu tahu titik mulai yang pas, tanpa menebak.",
              ],
              ["Pilih jadwal", "Pilih waktu kelas yang cocok dengan harimu."],
              [
                "Belajar bersama pengajar",
                "Kelas live kecil, bacaan dikoreksi langsung.",
              ],
              [
                "Evaluasi progres",
                "Rapor perkembangan dan evaluasi di akhir level.",
              ],
            ].map(([title, desc], idx) => (
              <Reveal
                key={title}
                as="li"
                delay={idx * 60}
                className="border-t border-night/80 py-6 pr-6"
              >
                <p className="text-[14px] text-muted">0{idx + 1}</p>
                <p className="mt-6 text-[20px] tracking-[-0.01em] text-night">
                  {title}
                </p>
                <p className="mt-2 text-[15px] leading-[1.6] text-muted">
                  {desc}
                </p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-white py-28 sm:py-36">
        <Container>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <Reveal>
              <SectionHeader
                label="Pengajar"
                title={
                  <>
                    Kamu tidak <em>belajar sendirian</em>.
                  </>
                }
                desc="Pengajar Qursus mendampingi setiap kelas, mendengarkan bacaanmu, dan mencatat perkembanganmu."
                size="md"
              />
            </Reveal>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {MENTORS.map((mentor, idx) => (
              <Reveal key={mentor.name} as="li" delay={idx * 60}>
                <RevealImage
                  src={mentor.photo}
                  alt={`Foto ${mentor.name}, pengajar Qursus`}
                  className="aspect-[4/5] rounded-card"
                />
                <p className="mt-4 text-[18px] tracking-[-0.01em] text-night">
                  {mentor.name}
                </p>
                <p className="text-[14px] text-muted">{mentor.role}</p>
              </Reveal>
            ))}
          </ul>
          <p className="mt-8 text-[13px] text-muted">
            Nama lengkap, gelar, dan sanad pengajar akan dilengkapi.
          </p>
        </Container>
      </section>

      <section id="level" className="scroll-mt-20 bg-paper py-28 sm:py-36">
        <Container>
          <Reveal>
            <SectionHeader
              label="Jenjang belajar"
              title="Lima level, satu per satu."
              desc="Setiap level menyiapkan kemampuan untuk tahap berikutnya."
              size="md"
            />
          </Reveal>

          <div
            role="tablist"
            aria-label="Level Qursus"
            onKeyDown={onLevelKeyDown}
            className="no-scrollbar mt-14 flex gap-8 overflow-x-auto border-b border-line"
          >
            {QURSUS_LEVELS.map((lvl) => {
              const isSelected = lvl.id === selectedLevelId;
              return (
                <button
                  key={lvl.id}
                  id={`tab-${lvl.id}`}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  aria-controls="level-panel"
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setSelectedLevelId(lvl.id)}
                  className={`relative min-h-[52px] shrink-0 pb-4 text-[18px] tracking-[-0.01em] transition-colors duration-150 ${
                    isSelected
                      ? "text-night"
                      : "text-muted hover:text-night"
                  }`}
                >
                  {lvl.name}
                  <span
                    className={`absolute bottom-[-1px] left-0 h-[2px] bg-brand-500 transition-[width] duration-300 ease-brand ${
                      isSelected ? "w-full" : "w-0"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div
            key={currentLevel.id}
            id="level-panel"
            role="tabpanel"
            aria-labelledby={`tab-${currentLevel.id}`}
            className="grid gap-12 pt-12 lg:grid-cols-12"
            style={{ animation: "fade 450ms var(--ease) both" }}
          >
            <div className="lg:col-span-5">
              <p className="text-[14px] text-muted">
                Level {levelIdx + 1} · {currentLevel.tagline}
              </p>
              <h3 className="heading mt-3 text-[44px] text-night">
                {currentLevel.name}
              </h3>
              <p className="mt-5 max-w-prose text-[17px] leading-[1.65] text-muted">
                {currentLevel.who}
              </p>
            </div>

            <dl className="lg:col-span-6 lg:col-start-7">
              {[
                [
                  "Materi utama",
                  <ul key="m" className="grid gap-2 sm:grid-cols-2">
                    {currentLevel.topics.map((topic) => (
                      <li key={topic} className="flex items-start gap-2">
                        <CheckIcon
                          className="mt-1 h-4 w-4 shrink-0 text-brand-500"
                          aria-hidden="true"
                        />
                        {topic}
                      </li>
                    ))}
                  </ul>,
                ],
                ["Target pembelajaran", currentLevel.goal],
                ["Durasi", "3 bulan"],
                [
                  "Metode belajar",
                  "Kelas live online 5–8 orang bersama pengajar. Bacaan setiap peserta didengar dan dikoreksi langsung.",
                ],
              ].map(([dt, dd]) => (
                <div
                  key={String(dt)}
                  className="grid gap-2 border-t border-line py-5 sm:grid-cols-[180px_1fr]"
                >
                  <dt className="text-[14px] text-muted">{dt}</dt>
                  <dd className="text-[16px] leading-[1.6] text-ink">{dd}</dd>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-6 text-[13px] text-muted">
            Rincian materi per level masih draf dan akan disesuaikan dengan
            kurikulum final.
          </p>
        </Container>
      </section>

      <section className="bg-white py-28 sm:py-36">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-6">
              <SectionHeader
                label="Progres belajar"
                title="Tahu sudah sampai mana, dan apa langkah berikutnya."
                desc="Murid dan pengajar memakai platform Qursus yang sama. Progres, kehadiran, dan penilaian tercatat di satu tempat."
                size="md"
              />
            </Reveal>

            <Reveal delay={80} className="lg:col-span-5 lg:col-start-8">
              <div
                role="tablist"
                aria-label="Tampilan platform Qursus"
                className="flex gap-8 border-b border-line"
              >
                {platformTabs.map((tab) => {
                  const isSelected = tab.id === platformView;
                  return (
                    <button
                      key={tab.id}
                      id={`pv-${tab.id}`}
                      role="tab"
                      type="button"
                      aria-selected={isSelected}
                      aria-controls="pv-panel"
                      onClick={() => setPlatformView(tab.id)}
                      className={`relative min-h-[48px] pb-3 text-[17px] transition-colors duration-150 ${
                        isSelected
                          ? "text-night"
                          : "text-muted hover:text-night"
                      }`}
                    >
                      {tab.label}
                      <span
                        className={`absolute bottom-[-1px] left-0 h-[2px] bg-brand-500 transition-[width] duration-300 ease-brand ${
                          isSelected ? "w-full" : "w-0"
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>

              <ul
                key={platformView}
                className="mt-2 text-[15px] text-ink"
                style={{ animation: "fade 450ms var(--ease) both" }}
              >
                {activePlatformTab.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 border-b border-line py-3"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-sun-500"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal className="mt-14">
            <div
              key={platformView}
              id="pv-panel"
              role="tabpanel"
              aria-labelledby={`pv-${platformView}`}
              style={{ animation: "fade 600ms var(--ease) both" }}
            >
              <BrowserMockup screen={platformView} />
            </div>
            <p className="mt-4 text-[13px] text-muted">
              Tampilan asli platform Qursus.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper py-28">
        <Container>
          <Reveal>
            <SectionHeader
              label="Biaya"
              title="Pilih cara bayar yang paling nyaman."
              desc="Harga sama untuk semua level. Termasuk kelas live, evaluasi, rapor, dan sertifikat."
              size="md"
            />
          </Reveal>

          <div
            role="radiogroup"
            aria-label="Pilihan pembayaran"
            className="mt-14 grid max-w-[880px] gap-5 md:grid-cols-2"
          >
            {paymentOptions.map((opt) => {
              const selected = paymentMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setPaymentMode(opt.id)}
                  className={`flex flex-col rounded-card border bg-white p-7 text-left transition-colors duration-150 ${
                    selected
                      ? "border-brand-500 ring-1 ring-brand-500"
                      : "border-line hover:border-[#BDBDBD]"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    <span className="text-[16px] text-night">{opt.name}</span>
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                        selected
                          ? "border-brand-500 bg-brand-500"
                          : "border-[#BDBDBD]"
                      }`}
                      aria-hidden="true"
                    >
                      {selected && (
                        <span className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </span>
                  </span>
                  <span className="mt-8 block">
                    <span className="heading text-[40px] text-night">
                      {opt.price}
                    </span>{" "}
                    <span className="text-[15px] text-muted">{opt.unit}</span>
                  </span>
                  <span className="mt-2 block text-[14px] text-muted">
                    {opt.note}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 flex max-w-[880px] flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <Button onClick={openAssessment}>Pilih Program</Button>
            <p className="text-[15px] text-muted">
              Ada jalur beasiswa untuk Pemula 1–3.{" "}
              <button
                type="button"
                onClick={() =>
                  toast(
                    "Pendaftaran beasiswa dibuka per batch. Kami kabari lewat email. (Prototipe)",
                    "info"
                  )
                }
                className="u-link text-brand-600"
              >
                Info beasiswa
              </button>
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-white py-28 sm:py-36">
        <Container>
          <Reveal>
            <Eyebrow>Cerita peserta</Eyebrow>
          </Reveal>
          <Reveal className="mt-10 grid gap-10 lg:grid-cols-12">
            <blockquote
              key={testimonialIndex}
              className="heading text-[30px] text-night sm:text-[42px] lg:col-span-9"
              style={{ animation: "fade 600ms var(--ease) both" }}
            >
              “{currentStory.quote}”
            </blockquote>
            <div className="flex items-end justify-between gap-6 lg:col-span-3 lg:flex-col lg:items-start lg:justify-end">
              <p>
                <span className="block text-[16px] text-night">
                  {currentStory.name}
                </span>
                <span className="block text-[14px] text-muted">
                  {currentStory.role} · {currentStory.city}
                </span>
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex(
                      (testimonialIndex + QURSUS_TESTIMONIALS.length - 1) %
                        QURSUS_TESTIMONIALS.length
                    )
                  }
                  aria-label="Cerita sebelumnya"
                  className="press flex h-12 w-12 items-center justify-center rounded-btn border border-line hover:border-night"
                >
                  <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setTestimonialIndex(
                      (testimonialIndex + 1) % QURSUS_TESTIMONIALS.length
                    )
                  }
                  aria-label="Cerita berikutnya"
                  className="press flex h-12 w-12 items-center justify-center rounded-btn border border-line hover:border-night"
                >
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </Reveal>
          <p className="mt-10 text-[13px] text-muted">
            Cerita contoh. Akan diganti dengan cerita peserta asli.
          </p>
        </Container>
      </section>

      <section className="border-t border-line bg-white py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionHeader
              label="FAQ"
              title="Pertanyaan yang sering muncul."
              desc="Belum terjawab? Hubungi kami lewat WhatsApp +62 851-7993-8395."
              size="md"
            />
          </Reveal>
          <Reveal delay={80} className="lg:col-span-7 lg:col-start-6">
            <FaqAccordion items={QURSUS_FAQS} />
          </Reveal>
        </Container>
      </section>

      <CtaBanner
        label="Qursus"
        title={
          <>
            Kamu tidak harus{" "}
            <em className="text-sun-500">belajar sendirian</em>.
          </>
        }
        desc="Mulai dari levelmu sekarang. Pengajar kami siap menemani."
      >
        <Button variant="light" onClick={openAssessment}>
          Mulai Belajar di Qursus
        </Button>
      </CtaBanner>
    </>
  );
}
