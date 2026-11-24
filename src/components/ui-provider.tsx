"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  type Campaign,
  detectDevicePlatform,
  formatRupiah,
  getStoreUrl,
  QURSUS_LEVELS,
} from "@/data/site";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  BadgeCheckIcon,
  CircleCheckIcon,
  InfoIcon,
  XIcon,
} from "./icons";
import { Button, StoreBadges } from "./ui";

interface ModalConfig {
  title: string;
  content:
    | React.ReactNode
    | ((helpers: { close: () => void }) => React.ReactNode);
}

interface ToastState {
  msg: string;
  kind: "success" | "info";
  key: number;
}

interface UIContextValue {
  toast: (msg: string, kind?: "success" | "info") => void;
  openModal: (cfg: ModalConfig) => void;
  closeModal: () => void;
}

const UIContext = createContext<UIContextValue>({
  toast: () => {},
  openModal: () => {},
  closeModal: () => {},
});

export const useUI = () => useContext(UIContext);

function ModalDialog({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prevActive = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const getFocusables = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            )
          )
        : [];

    getFocusables()[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key === "Tab" && panel) {
        const focusables = getFocusables();
        if (!focusables.length) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!panel.contains(document.activeElement)) {
          e.preventDefault();
          first.focus();
          return;
        }
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      prevActive?.focus?.();
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      role="presentation"
    >
      <div
        className="absolute inset-0 bg-night/50"
        style={{ animation: "fade 300ms var(--ease) both" }}
        onClick={onClose}
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className="relative max-h-[92vh] w-full overflow-y-auto rounded-t-[18px] bg-white p-6 shadow-[0_24px_60px_rgba(0,0,0,0.2)] sm:max-w-[520px] sm:rounded-[18px] sm:p-8"
        style={{ animation: "pop 350ms var(--ease) both" }}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <h2 className="heading text-[26px] text-night">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="press -mr-2 -mt-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-btn text-muted hover:bg-soft hover:text-night"
          >
            <XIcon className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function UIProvider({ children }: { children: React.ReactNode }) {
  const [toastState, setToastState] = useState<ToastState | null>(null);
  const [modal, setModal] = useState<ModalConfig | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const toast = useCallback((msg: string, kind: "success" | "info" = "success") => {
    clearTimeout(timerRef.current);
    setToastState({ msg, kind, key: Date.now() });
    timerRef.current = setTimeout(() => setToastState(null), 3400);
  }, []);

  const openModal = useCallback((cfg: ModalConfig) => setModal(cfg), []);
  const closeModal = useCallback(() => setModal(null), []);

  return (
    <UIContext.Provider value={{ toast, openModal, closeModal }}>
      {children}
      {modal && (
        <ModalDialog title={modal.title} onClose={closeModal}>
          {typeof modal.content === "function"
            ? modal.content({ close: closeModal })
            : modal.content}
        </ModalDialog>
      )}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-6 z-[80]"
      >
        {toastState && (
          <div
            key={toastState.key}
            className="pointer-events-auto absolute left-1/2 flex w-[calc(100%-32px)] max-w-[440px] items-start gap-3 rounded-[14px] bg-night px-5 py-4 text-[14px] text-white shadow-[0_16px_40px_rgba(0,0,0,0.2)]"
            style={{ animation: "toast-in 300ms var(--ease) both" }}
          >
            {toastState.kind === "info" ? (
              <InfoIcon
                className="mt-0.5 h-5 w-5 shrink-0 text-sun-500"
                aria-hidden="true"
              />
            ) : (
              <CircleCheckIcon
                className="mt-0.5 h-5 w-5 shrink-0 text-sun-500"
                aria-hidden="true"
              />
            )}
            <span>{toastState.msg}</span>
          </div>
        )}
      </div>
    </UIContext.Provider>
  );
}

export function useDownloadAction() {
  const { openModal } = useUI();

  return useCallback(() => {
    const url = getStoreUrl(detectDevicePlatform());
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    openModal({
      title: "Download Gongaji",
      content: (
        <div>
          <p className="mb-6 text-[16px] leading-relaxed text-muted">
            Gongaji tersedia untuk Android dan iPhone.
          </p>
          <StoreBadges />
        </div>
      ),
    });
  }, [openModal]);
}

const PRESET_AMOUNTS = [25000, 50000, 100000, 250000];

function DonateModalForm({
  campaign,
  close,
  toast,
}: {
  campaign?: Campaign;
  close: () => void;
  toast: (msg: string, kind?: "success" | "info") => void;
}) {
  const [preset, setPreset] = useState(50000);
  const [custom, setCustom] = useState("");
  const [anon, setAnon] = useState(false);
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const amount = custom ? Number(custom.replace(/\D/g, "")) : preset;
  const error =
    !amount || amount < 10000
      ? "Minimal donasi Rp10.000. Pilih nominal atau ketik jumlah lain."
      : "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched(true);
    if (error || status !== "idle") return;
    setStatus("loading");
    setTimeout(() => setStatus("done"), 700);
    setTimeout(() => {
      close();
      toast(
        `Donasi ${formatRupiah(amount)}${
          anon ? " sebagai anonim" : ""
        } siap dibayar. Kamu akan diarahkan ke Midtrans. (Prototipe)`
      );
    }, 1300);
  };

  return (
    <form noValidate onSubmit={handleSubmit}>
      {campaign && (
        <div className="mb-5 rounded-btn bg-brand-50 p-4">
          <p className="text-[15px] font-medium leading-snug text-ink">
            {campaign.title}
          </p>
          <p className="mt-1 flex items-center gap-1 text-[13px] font-semibold text-muted">
            {campaign.campaigner}
            <BadgeCheckIcon
              className="h-4 w-4 text-brand-500"
              aria-label="terverifikasi"
            />
          </p>
        </div>
      )}
      <fieldset>
        <legend className="mb-3 text-[14px] font-medium text-ink">
          Pilih nominal
        </legend>
        <div className="grid grid-cols-2 gap-2.5">
          {PRESET_AMOUNTS.map((val) => {
            const active = !custom && preset === val;
            return (
              <button
                key={val}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setPreset(val);
                  setCustom("");
                }}
                className={`press h-12 rounded-btn border text-[15px] font-medium ${
                  active
                    ? "border-brand-500 bg-brand-500 text-white"
                    : "border-line bg-white text-ink hover:border-brand-200"
                }`}
              >
                {formatRupiah(val)}
              </button>
            );
          })}
        </div>
      </fieldset>

      <label
        htmlFor="custom-amount"
        className="mt-5 block text-[14px] font-medium text-ink"
      >
        Atau ketik nominal lain
      </label>
      <div
        className={`mt-2 flex h-12 items-center rounded-btn border bg-white px-4 ${
          touched && error
            ? "border-[#B42318]"
            : "border-line focus-within:border-brand-500"
        }`}
      >
        <span className="mr-2 font-medium text-muted">Rp</span>
        <input
          id="custom-amount"
          inputMode="numeric"
          value={custom}
          onChange={(e) => {
            const digits = e.target.value.replace(/\D/g, "");
            setCustom(digits ? Number(digits).toLocaleString("id-ID") : "");
          }}
          onBlur={() => setTouched(true)}
          placeholder="0"
          className="h-full w-full bg-transparent text-[16px] font-medium text-ink outline-none"
          aria-invalid={touched && !!error}
          aria-describedby="amount-error"
        />
      </div>
      {touched && error && (
        <p
          id="amount-error"
          className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-[#B42318]"
        >
          <AlertCircleIcon className="h-4 w-4" aria-hidden="true" />
          {error}
        </p>
      )}

      <label className="mt-5 flex min-h-[44px] cursor-pointer items-center justify-between gap-4 rounded-btn border border-line px-4 py-3">
        <span>
          <span className="block text-[15px] font-medium text-ink">
            Donasi sebagai anonim
          </span>
          <span className="block text-[13px] text-muted">
            Namamu tidak ditampilkan di daftar donatur.
          </span>
        </span>
        <input
          type="checkbox"
          checked={anon}
          onChange={(e) => setAnon(e.target.checked)}
          className="h-5 w-5 accent-brand-500"
        />
      </label>

      <button
        type="submit"
        aria-busy={status === "loading"}
        className="press mt-6 flex h-[52px] w-full items-center justify-center rounded-btn bg-brand-500 text-[16px] font-medium text-white hover:bg-brand-600"
      >
        {status === "loading" && (
          <span
            className="spin mr-2 h-4 w-4 rounded-full border-2 border-white border-r-transparent"
            aria-hidden="true"
          />
        )}
        {status === "idle" && (
          <>Lanjut bayar {amount >= 10000 ? formatRupiah(amount) : ""}</>
        )}
        {status === "loading" && "Menyiapkan pembayaran…"}
        {status === "done" && "✓ Siap dibayar"}
      </button>
      <p className="mt-3 text-center text-[12px] text-muted">
        Pembayaran aman melalui Midtrans.
      </p>
    </form>
  );
}

export function useDonateModal() {
  const { openModal, toast } = useUI();

  return useCallback(
    (campaign?: Campaign) => {
      openModal({
        title: "Donasi sekarang",
        content: ({ close }) => (
          <DonateModalForm campaign={campaign} close={close} toast={toast} />
        ),
      });
    },
    [openModal, toast]
  );
}

const ASSESSMENT_QUESTIONS = [
  {
    q: "Seberapa kenal kamu dengan huruf hijaiyah?",
    opts: [
      "Belum kenal sama sekali",
      "Kenal, tapi masih sering lupa",
      "Sudah hafal semua",
    ],
  },
  {
    q: "Bagaimana bacaan Al-Qur’an kamu sekarang?",
    opts: [
      "Belum bisa membaca",
      "Masih mengeja / terbata-bata",
      "Lancar, tapi tajwid belum yakin",
      "Lancar dan paham tajwid dasar",
    ],
  },
];

function AssessmentModalForm({
  close,
  toast,
  goToLevels,
}: {
  close: () => void;
  toast: (msg: string, kind?: "success" | "info") => void;
  goToLevels: (id: string) => void;
}) {
  const [answers, setAnswers] = useState<(number | null)[]>([null, null]);
  const [result, setResult] = useState<(typeof QURSUS_LEVELS)[number] | null>(
    null
  );

  const computeRecommendation = () => {
    const [q1, q2] = answers;
    if (q1 === 0 || q2 === 0) return QURSUS_LEVELS[0];
    if (q1 === 1 || q2 === 1) return QURSUS_LEVELS[1];
    if (q2 === 2) return QURSUS_LEVELS[2];
    return QURSUS_LEVELS[3];
  };

  if (result) {
    return (
      <div>
        <p className="text-[15px] text-muted">Rekomendasi awal untukmu:</p>
        <div className="mt-3 rounded-card border border-line bg-paper p-5">
          <p className="text-[13px] font-medium uppercase tracking-wider text-brand-600">
            {result.tagline}
          </p>
          <p className="mt-1 text-[28px] font-medium tracking-[-0.02em] text-night">
            {result.name}
          </p>
          <p className="mt-2 text-[15px] leading-relaxed text-ink">
            {result.who}
          </p>
        </div>
        <p className="mt-4 text-[13px] text-muted">
          Level final ditentukan setelah tes bacaan singkat bersama pengajar.
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <Button
            variant="outline"
            onClick={() => {
              close();
              goToLevels(result.id);
            }}
          >
            Lihat detail level
          </Button>
          <Button
            onClick={() => {
              close();
              toast(
                `Pendaftaran ${result.name} dibuka. Pilih jadwal di langkah berikutnya. (Prototipe)`
              );
            }}
          >
            Pilih jadwal
          </Button>
        </div>
      </div>
    );
  }

  const ready = answers.every((a) => a !== null);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) setResult(computeRecommendation());
      }}
    >
      <p className="mb-5 text-[15px] leading-relaxed text-muted">
        Dua pertanyaan singkat untuk menemukan titik mulaimu. Jawab dengan
        jujur, nggak ada yang salah.
      </p>
      {ASSESSMENT_QUESTIONS.map((item, qIdx) => (
        <fieldset key={item.q} className="mb-5">
          <legend className="mb-3 text-[15px] font-medium text-ink">
            {qIdx + 1}. {item.q}
          </legend>
          <div className="space-y-2">
            {item.opts.map((opt, optIdx) => {
              const selected = answers[qIdx] === optIdx;
              return (
                <label
                  key={opt}
                  className={`press flex min-h-[48px] cursor-pointer items-center gap-3 rounded-btn border px-4 py-3 text-[15px] font-semibold ${
                    selected
                      ? "border-brand-500 bg-brand-50 text-brand-600"
                      : "border-line text-ink hover:border-brand-200"
                  }`}
                >
                  <input
                    type="radio"
                    name={`q${qIdx}`}
                    checked={selected}
                    onChange={() =>
                      setAnswers((prev) =>
                        prev.map((val, idx) => (idx === qIdx ? optIdx : val))
                      )
                    }
                    className="h-4 w-4 accent-brand-500"
                  />
                  {opt}
                </label>
              );
            })}
          </div>
        </fieldset>
      ))}
      <button
        type="submit"
        disabled={!ready}
        className="press flex h-[52px] w-full items-center justify-center gap-2 rounded-btn bg-brand-500 text-[16px] font-medium text-white hover:bg-brand-600 disabled:cursor-not-allowed disabled:bg-[#BDBDBD]"
      >
        Lihat rekomendasi level{" "}
        <ArrowRightIcon className="h-5 w-5" aria-hidden="true" />
      </button>
      {!ready && (
        <p className="mt-2 text-center text-[13px] text-muted">
          Jawab kedua pertanyaan untuk lanjut.
        </p>
      )}
    </form>
  );
}

export function useAssessmentModal() {
  const { openModal, toast } = useUI();
  const router = useRouter();
  const pathname = usePathname();

  return useCallback(() => {
    const goToLevels = (id: string) => {
      if (typeof window !== "undefined") {
        (window as Window & { __gongajiLevel?: string }).__gongajiLevel = id;
      }
      if (pathname === "/qursus") {
        window.dispatchEvent(new CustomEvent("gongaji:level", { detail: id }));
        document
          .getElementById("level")
          ?.scrollIntoView({ behavior: "smooth" });
      } else {
        router.push("/qursus#level");
      }
    };

    openModal({
      title: "Kenali kemampuan awalmu",
      content: ({ close }) => (
        <AssessmentModalForm
          close={close}
          toast={toast}
          goToLevels={goToLevels}
        />
      ),
    });
  }, [openModal, toast, router, pathname]);
}

function MitraModalForm({
  close,
  toast,
}: {
  close: () => void;
  toast: (msg: string, kind?: "success" | "info") => void;
}) {
  const [form, setForm] = useState({ org: "", email: "", phone: "" });
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const errors = {
    org:
      form.org.trim().length < 3
        ? "Isi nama lembaga atau komunitas (minimal 3 huruf)."
        : "",
    email: /^\S+@\S+\.\S+$/.test(form.email)
      ? ""
      : "Format email belum benar, contoh: nama@lembaga.org",
    phone:
      form.phone.replace(/\D/g, "").length < 10
        ? "Nomor WhatsApp minimal 10 digit."
        : "",
  };

  const renderField = (
    key: "org" | "email" | "phone",
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> = {}
  ) => (
    <div className="mb-4">
      <label
        htmlFor={`m-${key}`}
        className="mb-2 block text-[14px] font-medium text-ink"
      >
        {label}
      </label>
      <input
        id={`m-${key}`}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        onBlur={() => setTouched({ ...touched, [key]: true })}
        aria-invalid={touched[key] && !!errors[key]}
        aria-describedby={`m-${key}-e`}
        className={`h-12 w-full rounded-btn border bg-white px-4 text-[16px] text-ink outline-none ${
          touched[key] && errors[key]
            ? "border-[#B42318]"
            : "border-line focus:border-brand-500"
        }`}
        {...props}
      />
      {touched[key] && errors[key] && (
        <p
          id={`m-${key}-e`}
          className="mt-2 flex items-center gap-1.5 text-[13px] font-semibold text-[#B42318]"
        >
          <AlertCircleIcon className="h-4 w-4" aria-hidden="true" />
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTouched({ org: true, email: true, phone: true });
        if (Object.values(errors).some(Boolean)) return;
        close();
        toast(
          "Pendaftaran terkirim. Tim Qubba akan menghubungimu untuk verifikasi. (Prototipe)"
        );
      }}
    >
      <p className="mb-5 text-[15px] leading-relaxed text-muted">
        Isi data awal. Dokumen legalitas diminta di tahap verifikasi.
      </p>
      {renderField("org", "Nama lembaga / komunitas", {
        placeholder: "Contoh: Yayasan Cahaya Qur’ani",
      })}
      {renderField("email", "Email", {
        type: "email",
        placeholder: "nama@lembaga.org",
        inputMode: "email",
      })}
      {renderField("phone", "Nomor WhatsApp", {
        type: "tel",
        placeholder: "08xx xxxx xxxx",
        inputMode: "tel",
      })}
      <button
        type="submit"
        className="press mt-2 flex h-[52px] w-full items-center justify-center rounded-btn bg-brand-500 text-[16px] font-medium text-white hover:bg-brand-600"
      >
        Kirim pendaftaran
      </button>
    </form>
  );
}

export function useMitraModal() {
  const { openModal, toast } = useUI();

  return useCallback(() => {
    openModal({
      title: "Daftar sebagai Mitra",
      content: ({ close }) => <MitraModalForm close={close} toast={toast} />,
    });
  }, [openModal, toast]);
}

