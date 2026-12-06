"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ArrowRight,
  Calendar,
  Car,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  FileText,
  Lock,
  MessageSquare,
  Phone,
  RotateCcw,
  Sparkles,
  User,
  Wrench,
} from "lucide-react";
import servicesData from "@/data/services.json";
import { getNextWeekendWibYMD, getWibDateOffsetYMD } from "@/lib/date";
import { subscribeServiceCategorySelect } from "@/lib/service-events";
import { reservationSchema, type ReservationFormData } from "@/lib/validations";
import { formatWhatsAppMessage, generateWhatsAppURL } from "@/lib/whatsapp";
import { trackConversionEvent } from "@/lib/analytics";
import { BUSINESS_INFO } from "@/lib/site";

const emptySubscribe = () => () => {};

const SERVICE_OPTIONS = servicesData.map((service) => ({
  id: service.id,
  category: service.category,
  title: service.title,
}));

interface SubmittedReservation {
  data: ReservationFormData;
  targetUrl: string;
  message: string;
  popupBlocked: boolean;
}

function getInputClassName(hasError: boolean, extra = ""): string {
  const base =
    "w-full min-h-[48px] px-3.5 py-2.5 rounded-lg border bg-surface-container-lowest text-on-surface focus:outline-none focus:ring-2 focus:ring-primary-container/20 transition-[border-color,box-shadow] duration-150 text-base sm:text-sm font-body";
  const state = hasError
    ? "border-error focus:border-error"
    : "border-border-medium focus:border-primary-container";
  return `${base} ${state} ${extra}`.trim();
}

export function ReservationSection() {
  const [highlightService, setHighlightService] = useState(false);
  const [submittedReservation, setSubmittedReservation] =
    useState<SubmittedReservation | null>(null);
  const [copied, setCopied] = useState(false);
  const initializedDateRef = useRef(false);
  const highlightTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const dateBounds = isMounted
    ? {
        tomorrow: getWibDateOffsetYMD(1),
        lusa: getWibDateOffsetYMD(2),
        weekend: getNextWeekendWibYMD(),
        maxDate: getWibDateOffsetYMD(30),
      }
    : {
        tomorrow: "",
        lusa: "",
        weekend: "",
        maxDate: "",
      };

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    control,
    formState: { errors },
  } = useForm<ReservationFormData>({
    resolver: zodResolver(reservationSchema),
    defaultValues: {
      nama: "",
      telepon: "",
      kendaraan: "",
      plat: "",
      layanan: "",
      keluhan: "",
      tanggal: "",
      waktu: "pagi",
    },
  });

  const selectedDate = useWatch({ control, name: "tanggal" });
  const selectedService = useWatch({ control, name: "layanan" });

  // Populate initial H+1 WIB date once on client mount without SSR hydration mismatch
  useEffect(() => {
    if (isMounted && !initializedDateRef.current) {
      initializedDateRef.current = true;
      setValue("tanggal", getWibDateOffsetYMD(1));
    }
  }, [isMounted, setValue]);

  // Listen to custom event from ServicesSection for auto-fill and highlight
  useEffect(() => {
    const unsubscribe = subscribeServiceCategorySelect((category) => {
      setSubmittedReservation(null);
      setValue("layanan", category, {
        shouldValidate: true,
      });
      setHighlightService(true);
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
      highlightTimerRef.current = setTimeout(
        () => setHighlightService(false),
        1200
      );
    });

    return () => {
      unsubscribe();
      if (highlightTimerRef.current) clearTimeout(highlightTimerRef.current);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, [setValue]);

  const onSubmit = (data: ReservationFormData) => {
    trackConversionEvent({
      name: "reservation_submit",
      serviceCategory: data.layanan,
      timeSlot: data.waktu,
    });

    const targetUrl = generateWhatsAppURL(data);
    const message = formatWhatsAppMessage(data);

    // Open synchronously on user gesture so Safari/mobile browsers do not block the popup
    const popup = window.open(targetUrl, "_blank", "noopener,noreferrer");
    setCopied(false);
    setSubmittedReservation({
      data,
      targetUrl,
      message,
      popupBlocked: !popup,
    });
  };

  const handleCopyMessage = async () => {
    if (!submittedReservation) return;
    try {
      await navigator.clipboard.writeText(submittedReservation.message);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const handleResetNew = () => {
    setSubmittedReservation(null);
    setCopied(false);
    reset({
      nama: "",
      telepon: "",
      kendaraan: "",
      plat: "",
      layanan: "",
      keluhan: "",
      tanggal: dateBounds.tomorrow || getWibDateOffsetYMD(1),
      waktu: "pagi",
    });
  };

  const dateQuickOptions = [
    { label: "Besok", value: dateBounds.tomorrow },
    { label: "Lusa", value: dateBounds.lusa },
    ...(dateBounds.weekend &&
    dateBounds.weekend !== dateBounds.tomorrow &&
    dateBounds.weekend !== dateBounds.lusa
      ? [{ label: "Akhir Pekan", value: dateBounds.weekend }]
      : []),
  ].filter((opt) => Boolean(opt.value));

  return (
    <section
      id="reservasi"
      aria-labelledby="reservasi-heading"
      className="w-full py-16 sm:py-24 bg-surface-container-low"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-border-medium shadow-[0px_10px_24px_-4px_rgba(30,27,75,0.08)] overflow-hidden">
          {/* Form Header Ribbon */}
          <div className="bg-primary text-white p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-1.5">
              <Sparkles
                className="w-4 h-4 text-accent-amber-deep"
                aria-hidden="true"
              />
              <span className="font-label text-xs uppercase tracking-wider text-surface-container-high font-bold">
                SISTEM RESERVASI PRIORITAS
              </span>
            </div>
            <h2
              id="reservasi-heading"
              className="font-headline text-2xl sm:text-3xl text-white font-extrabold tracking-tight"
            >
              Formulir Reservasi Servis
            </h2>
            <p className="font-body text-xs sm:text-sm text-surface-container-high mt-1.5 leading-relaxed">
              Dapatkan antrean prioritas dan estimasi inspeksi tertulis dari
              teknisi terlatih kami tanpa antre panjang di workshop.
            </p>
          </div>

          {submittedReservation ? (
            <div
              role="status"
              aria-live="polite"
              className="p-6 sm:p-8 space-y-6"
            >
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-status-success/10 border border-status-success/30">
                <CheckCircle2
                  className="w-6 h-6 text-status-success shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-headline text-base sm:text-lg font-bold text-primary">
                    {submittedReservation.popupBlocked
                      ? "Pesan Reservasi Siap: Silakan Buka WhatsApp Secara Manual"
                      : "Ringkasan Reservasi Siap Dikirim ke WhatsApp"}
                  </h3>
                  <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                    {submittedReservation.popupBlocked
                      ? "Browser menahan tab otomatis WhatsApp. Klik tombol hijau di bawah atau salin format pesan untuk mengirim ke admin."
                      : "Tab WhatsApp resmi telah dibuka. Jika tab belum muncul atau Anda ingin mengubah jadwal, gunakan tombol aksi di bawah."}
                  </p>
                </div>
              </div>

              {/* Compact Summary Card */}
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 p-4 sm:p-5 rounded-xl bg-surface-container-low border border-border-light text-xs sm:text-sm">
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-wider text-outline font-bold">
                    Pelanggan
                  </dt>
                  <dd className="font-body font-semibold text-on-surface mt-0.5">
                    {submittedReservation.data.nama} (
                    {submittedReservation.data.telepon})
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-wider text-outline font-bold">
                    Kendaraan
                  </dt>
                  <dd className="font-body font-semibold text-on-surface mt-0.5">
                    {submittedReservation.data.kendaraan}
                    {submittedReservation.data.plat
                      ? ` · ${submittedReservation.data.plat.toUpperCase()}`
                      : ""}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-wider text-outline font-bold">
                    Layanan Spesialis
                  </dt>
                  <dd className="font-body font-semibold text-primary mt-0.5">
                    {submittedReservation.data.layanan}
                  </dd>
                </div>
                <div>
                  <dt className="font-label text-[11px] uppercase tracking-wider text-outline font-bold">
                    Rencana Kedatangan
                  </dt>
                  <dd className="font-body font-semibold text-on-surface mt-0.5">
                    {submittedReservation.data.tanggal} (
                    {submittedReservation.data.waktu === "pagi"
                      ? "Pagi 08:00 - 12:00 WIB"
                      : "Siang 12:00 - 16:00 WIB"}
                    )
                  </dd>
                </div>
                <div className="sm:col-span-2 pt-2 border-t border-border-light">
                  <dt className="font-label text-[11px] uppercase tracking-wider text-outline font-bold">
                    Keluhan
                  </dt>
                  <dd className="font-body text-on-surface-variant mt-0.5 leading-relaxed">
                    {submittedReservation.data.keluhan}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={submittedReservation.targetUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[48px] py-3.5 px-6 rounded-full bg-whatsapp-green-dark hover:bg-whatsapp-green-deep text-white font-headline text-sm font-bold inline-flex items-center justify-center gap-2 transition-[transform,background-color] duration-150 active:scale-[0.97] shadow-md select-none"
                >
                  <MessageSquare
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Buka Ulang WhatsApp</span>
                  <ExternalLink
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>

                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="min-h-[48px] py-3.5 px-5 rounded-full bg-surface-container hover:bg-surface-container-high border border-border-medium text-primary font-label text-sm font-bold inline-flex items-center justify-center gap-2 transition-[transform,background-color] duration-150 active:scale-[0.97] cursor-pointer select-none"
                >
                  {copied ? (
                    <>
                      <Check
                        className="w-4 h-4 text-status-success shrink-0"
                        aria-hidden="true"
                      />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Salin Pesan</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border-light">
                <button
                  type="button"
                  onClick={() => setSubmittedReservation(null)}
                  className="min-h-[44px] px-3 font-label text-xs sm:text-sm font-bold text-primary hover:text-primary-container inline-flex items-center gap-1.5 cursor-pointer select-none"
                >
                  <span>Ubah Data Reservasi</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetNew}
                  className="min-h-[44px] px-3 font-label text-xs sm:text-sm font-semibold text-on-surface-variant hover:text-primary inline-flex items-center gap-1.5 cursor-pointer select-none"
                >
                  <RotateCcw
                    className="w-3.5 h-3.5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Buat Reservasi Baru</span>
                </button>
              </div>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="p-6 sm:p-8 space-y-6"
              noValidate
            >
              {/* Field 1 & 2: Nama & Telepon */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="nama"
                    className="font-label text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5"
                  >
                    <User className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>Nama Lengkap *</span>
                  </label>
                  <input
                    id="nama"
                    type="text"
                    autoComplete="name"
                    enterKeyHint="next"
                    placeholder="cth. Budi Santoso"
                    aria-invalid={Boolean(errors.nama)}
                    aria-describedby={errors.nama ? "nama-error" : undefined}
                    {...register("nama")}
                    className={getInputClassName(Boolean(errors.nama))}
                  />
                  {errors.nama && (
                    <p
                      id="nama-error"
                      role="alert"
                      className="text-xs text-error font-body error-enter"
                    >
                      {errors.nama.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="telepon"
                    className="font-label text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5"
                  >
                    <Phone
                      className="w-4 h-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>Nomor Telepon / WhatsApp *</span>
                  </label>
                  <input
                    id="telepon"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="next"
                    placeholder="cth. 081234567890"
                    aria-invalid={Boolean(errors.telepon)}
                    aria-describedby={
                      errors.telepon ? "telepon-error" : undefined
                    }
                    {...register("telepon")}
                    className={getInputClassName(Boolean(errors.telepon))}
                  />
                  {errors.telepon && (
                    <p
                      id="telepon-error"
                      role="alert"
                      className="text-xs text-error font-body error-enter"
                    >
                      {errors.telepon.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Field 3 & 4: Kendaraan & Plat Nomor */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label
                    htmlFor="kendaraan"
                    className="font-label text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5"
                  >
                    <Car className="w-4 h-4 text-primary" aria-hidden="true" />
                    <span>Merek &amp; Tipe Kendaraan *</span>
                  </label>
                  <input
                    id="kendaraan"
                    type="text"
                    enterKeyHint="next"
                    placeholder="cth. Toyota Avanza Veloz 2020"
                    aria-invalid={Boolean(errors.kendaraan)}
                    aria-describedby={
                      errors.kendaraan ? "kendaraan-error" : undefined
                    }
                    {...register("kendaraan")}
                    className={getInputClassName(Boolean(errors.kendaraan))}
                  />
                  {errors.kendaraan && (
                    <p
                      id="kendaraan-error"
                      role="alert"
                      className="text-xs text-error font-body error-enter"
                    >
                      {errors.kendaraan.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="plat"
                      className="font-label text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5"
                    >
                      <CreditCard
                        className="w-4 h-4 text-primary"
                        aria-hidden="true"
                      />
                      <span>Nomor Plat (Opsional)</span>
                    </label>
                    <span className="text-[11px] font-mono text-outline">
                      Format: N 1234 AB
                    </span>
                  </div>
                  <input
                    id="plat"
                    type="text"
                    autoCapitalize="characters"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="next"
                    placeholder="N 1234 AB"
                    aria-invalid={Boolean(errors.plat)}
                    aria-describedby={errors.plat ? "plat-error" : undefined}
                    {...register("plat", {
                      onChange: (e: React.ChangeEvent<HTMLInputElement>) => {
                        e.target.value = e.target.value.toUpperCase();
                      },
                    })}
                    className={getInputClassName(
                      Boolean(errors.plat),
                      "font-mono uppercase tracking-wider font-bold"
                    )}
                  />
                  {errors.plat && (
                    <p
                      id="plat-error"
                      role="alert"
                      className="text-xs text-error font-body error-enter"
                    >
                      {errors.plat.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Field 5: 1-Tap Chip Selector for 9 Layanan Spesialis */}
              <fieldset
                className={`space-y-2.5 rounded-xl p-3.5 -mx-1 border transition-[border-color,box-shadow,background-color] duration-200 ${
                  highlightService
                    ? "border-primary-container ring-2 ring-primary-container/25 bg-primary-fixed/20"
                    : errors.layanan
                      ? "border-error/60 bg-error-container/10"
                      : "border-border-light bg-surface-container-low/50"
                }`}
                aria-describedby={errors.layanan ? "layanan-error" : undefined}
              >
                <legend className="font-label text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5 px-1">
                  <Wrench className="w-4 h-4 text-primary" aria-hidden="true" />
                  <span>Kategori Layanan Spesialis *</span>
                </legend>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {SERVICE_OPTIONS.map((opt) => {
                    const isChecked = selectedService === opt.category;
                    return (
                      <label key={opt.id} className="cursor-pointer">
                        <input
                          type="radio"
                          value={opt.category}
                          {...register("layanan")}
                          className="peer sr-only"
                        />
                        <div
                          className={`min-h-[44px] px-3 py-2 rounded-lg border text-xs font-label font-bold flex items-center justify-center text-center transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] select-none ${
                            isChecked
                              ? "bg-primary-container border-primary-container text-white shadow-xs"
                              : "bg-white border-border-medium text-on-surface hover:border-primary-container/60"
                          }`}
                        >
                          {opt.category}
                        </div>
                      </label>
                    );
                  })}
                </div>

                {errors.layanan && (
                  <p
                    id="layanan-error"
                    role="alert"
                    className="text-xs text-error font-body error-enter px-1"
                  >
                    {errors.layanan.message}
                  </p>
                )}
              </fieldset>

              {/* Field 6: Keluhan / Deskripsi */}
              <div className="space-y-1.5">
                <label
                  htmlFor="keluhan"
                  className="font-label text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5"
                >
                  <FileText
                    className="w-4 h-4 text-primary"
                    aria-hidden="true"
                  />
                  <span>Keluhan &amp; Gejala Kendaraan *</span>
                </label>
                <textarea
                  id="keluhan"
                  rows={3}
                  enterKeyHint="done"
                  placeholder="Jelaskan gejala kerusakan, bunyi getar/decit abnormal, indikator check engine, atau kebutuhan servis spesifik mobil Anda..."
                  aria-invalid={Boolean(errors.keluhan)}
                  aria-describedby={
                    errors.keluhan ? "keluhan-error" : undefined
                  }
                  {...register("keluhan")}
                  className={getInputClassName(
                    Boolean(errors.keluhan),
                    "leading-relaxed resize-y"
                  )}
                />
                {errors.keluhan && (
                  <p
                    id="keluhan-error"
                    role="alert"
                    className="text-xs text-error font-body error-enter"
                  >
                    {errors.keluhan.message}
                  </p>
                )}
              </div>

              {/* Field 7 & 8: Tanggal (with Quick-Pick Chips) & Sesi Waktu */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label
                    htmlFor="tanggal"
                    className="font-label text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5"
                  >
                    <Calendar
                      className="w-4 h-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>Tanggal Rencana Kedatangan *</span>
                  </label>

                  {dateQuickOptions.length > 0 && (
                    <div
                      className="flex flex-wrap gap-1.5"
                      role="group"
                      aria-label="Pilihan cepat tanggal kedatangan"
                    >
                      {dateQuickOptions.map((quick) => {
                        const isSelected = selectedDate === quick.value;
                        return (
                          <button
                            key={quick.label}
                            type="button"
                            onClick={() =>
                              setValue("tanggal", quick.value, {
                                shouldValidate: true,
                              })
                            }
                            aria-pressed={isSelected}
                            className={`min-h-[44px] sm:min-h-[36px] px-3 py-1.5 rounded-full font-label text-xs font-bold border transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.97] cursor-pointer select-none ${
                              isSelected
                                ? "bg-primary-fixed border-primary-container text-primary"
                                : "bg-surface-container-low border-border-medium text-on-surface-variant hover:border-primary-container/60"
                            }`}
                          >
                            {quick.label}
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <input
                    id="tanggal"
                    type="date"
                    min={dateBounds.tomorrow || undefined}
                    max={dateBounds.maxDate || undefined}
                    aria-invalid={Boolean(errors.tanggal)}
                    aria-describedby={
                      errors.tanggal ? "tanggal-error" : undefined
                    }
                    {...register("tanggal")}
                    className={getInputClassName(Boolean(errors.tanggal))}
                  />
                  {errors.tanggal && (
                    <p
                      id="tanggal-error"
                      role="alert"
                      className="text-xs text-error font-body error-enter"
                    >
                      {errors.tanggal.message}
                    </p>
                  )}
                </div>

                <fieldset
                  className="space-y-2"
                  aria-describedby={
                    errors.waktu ? "waktu-error" : "waktu-helper"
                  }
                >
                  <legend className="font-label text-xs sm:text-sm text-on-surface font-semibold flex items-center gap-1.5">
                    <Clock
                      className="w-4 h-4 text-primary"
                      aria-hidden="true"
                    />
                    <span>Preferensi Sesi Kedatangan *</span>
                  </legend>

                  <div className="grid grid-cols-2 gap-2 pt-0.5">
                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        value="pagi"
                        aria-label="Sesi Waktu Pagi (08:00 sampai 12:00 WIB)"
                        {...register("waktu")}
                        className="peer sr-only"
                      />
                      <div className="min-h-[48px] flex flex-col items-center justify-center px-3 py-2 text-center rounded-lg border border-border-medium bg-surface-container-lowest peer-checked:bg-primary-fixed peer-checked:border-primary-container peer-checked:text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-primary-container font-label text-xs font-bold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] select-none">
                        <span>Pagi</span>
                        <span className="text-[11px] font-semibold opacity-80">
                          08:00 - 12:00
                        </span>
                      </div>
                    </label>
                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        value="siang"
                        aria-label="Sesi Waktu Siang (12:00 sampai 16:00 WIB)"
                        {...register("waktu")}
                        className="peer sr-only"
                      />
                      <div className="min-h-[48px] flex flex-col items-center justify-center px-3 py-2 text-center rounded-lg border border-border-medium bg-surface-container-lowest peer-checked:bg-primary-fixed peer-checked:border-primary-container peer-checked:text-primary peer-focus-visible:outline-2 peer-focus-visible:outline-primary-container font-label text-xs font-bold transition-[background-color,border-color,color,transform] duration-150 active:scale-[0.98] select-none">
                        <span>Siang</span>
                        <span className="text-[11px] font-semibold opacity-80">
                          12:00 - 16:00
                        </span>
                      </div>
                    </label>
                  </div>

                  <p
                    id="waktu-helper"
                    className="text-[11px] text-on-surface-variant font-body leading-snug"
                  >
                    Batas akhir kedatangan sesi siang pukul 16:00 WIB (workshop
                    buka s/d 17:00 WIB).
                  </p>

                  {errors.waktu && (
                    <p
                      id="waktu-error"
                      role="alert"
                      className="text-xs text-error font-body error-enter"
                    >
                      {errors.waktu.message}
                    </p>
                  )}
                </fieldset>
              </div>

              {/* Submit Action Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full min-h-[52px] py-4 px-6 rounded-full bg-whatsapp-green-dark hover:bg-whatsapp-green-deep text-white font-headline text-sm sm:text-base font-bold flex items-center justify-center gap-2.5 transition-[transform,background-color,box-shadow] duration-150 ease-[var(--ease-out)] active:scale-[0.97] shadow-md hover:shadow-lg cursor-pointer select-none group"
                >
                  <MessageSquare
                    className="w-5 h-5 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Kirim Reservasi ke WhatsApp Resmi</span>
                  <ArrowRight
                    className="w-5 h-5 arrow-nudge shrink-0"
                    aria-hidden="true"
                  />
                </button>

                <div className="flex items-start justify-center gap-1.5 mt-3 text-xs text-on-surface-variant text-center max-w-xl mx-auto leading-relaxed">
                  <Lock
                    className="w-3.5 h-3.5 text-status-success shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    Privasi terjaga: data formulir hanya dipakai untuk membuat
                    pesan reservasi ke WhatsApp Admin resmi{" "}
                    {BUSINESS_INFO.legalName} ({BUSINESS_INFO.phoneDisplay}) dan
                    tidak disimpan di basis data eksternal.
                  </span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
