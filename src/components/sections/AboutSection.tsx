import { ArrowUpRight, Wrench, Shield, Cpu, Disc } from "lucide-react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { FallbackImage } from "@/components/ui/FallbackImage";
import { SectionLink } from "@/components/ui/SectionLink";

const USP_ITEMS = [
  {
    icon: Shield,
    title: "Proteksi Kendaraan & Part OEM",
    description:
      "Penggantian oli mesin berstandar OEM, filter orisinal, dan pembersihan kerak carbon ruang bakar.",
  },
  {
    icon: Cpu,
    title: "Diagnostik Mesin & Sensor OBD-2",
    description:
      "Uji scanner live data DTC OBD-2 komprehensif, kalibrasi sistem injeksi, serta spooring 3D akurat.",
  },
  {
    icon: Disc,
    title: "Sistem Rem & Kaki-kaki Andal",
    description:
      "Pemeriksaan kampas rem OEM, bubut piringan rotor cakram presisi, dan peremajaan suspensi tanpa biaya tersembunyi.",
  },
] as const;

export function AboutSection() {
  return (
    <section
      id="tentang-kami"
      className="w-full py-16 sm:py-24 bg-surface overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <ScrollReveal className="flex flex-col items-center text-center mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 font-label text-xs font-bold bg-tertiary-fixed text-on-tertiary-fixed px-3.5 py-1.5 rounded uppercase tracking-widest mb-3">
            <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
            <span>MENGAPA MEMILIH KAMI</span>
            <Wrench className="w-3.5 h-3.5" aria-hidden="true" />
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl text-primary font-extrabold tracking-tight max-w-2xl">
            Transparansi Total di Setiap Putaran Baut &amp; Diagnostik Mesin
          </h2>
        </ScrollReveal>

        {/* 6+6 Asymmetric Editorial Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Narrative & 3 USP Cards (Left on Desktop, Below Bento Collage on Mobile) */}
          <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col items-start">
            <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed mb-6">
              Berdiri di kawasan Bunul sejak 2016, Bengkel Mobil Bunul memadukan
              keahlian 13 teknisi terlatih dengan teknologi scanner diagnostik
              OBD-2 presisi. Seluruh taksiran pengerjaan sparepart dan biaya
              jasa disepakati tertulis di awal sebelum baut pertama dibuka.
            </p>

            <div className="w-full space-y-3.5">
              {USP_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3.5 p-4 rounded-xl bg-white border border-border-light shadow-xs"
                  >
                    <div className="w-11 h-11 rounded-full border border-primary-fixed-dim bg-primary-fixed flex items-center justify-center text-primary-container shrink-0 mt-0.5">
                      <Icon
                        className="w-5 h-5 text-primary-container"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-headline text-sm sm:text-base font-bold text-primary">
                        {item.title}
                      </h3>
                      <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 w-full sm:w-auto">
              <SectionLink
                href="#reservasi"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-primary-container hover:bg-primary text-white font-label text-sm font-bold px-7 py-3.5 rounded-full transition-[transform,background-color,box-shadow] duration-150 ease-[var(--ease-out)] active:scale-[0.97] shadow-md group cursor-pointer select-none w-full sm:w-auto text-center"
              >
                <span>Konsultasi Sekarang</span>
                <ArrowUpRight
                  className="w-4 h-4 arrow-nudge shrink-0"
                  aria-hidden="true"
                />
              </SectionLink>
            </div>
          </div>

          {/* Bento Photo Collage (Right on Desktop, Top on Mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-6 relative">
            <div className="relative p-1.5 sm:p-2">
              {/* Architectural Corner Frame Accents */}
              <div
                aria-hidden="true"
                className="absolute -top-1.5 -left-1.5 w-12 h-12 sm:w-14 sm:h-14 border-t-2 border-l-2 border-primary-container pointer-events-none z-10"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-1.5 -right-1.5 w-12 h-12 sm:w-14 sm:h-14 border-b-2 border-r-2 border-primary-container pointer-events-none z-10"
              />

              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <div className="col-span-2 relative w-full h-[220px] sm:h-[290px] lg:h-[310px] rounded-xl overflow-hidden shadow-lg bg-surface-container">
                  <FallbackImage
                    src="/images/about/about-inspection.webp"
                    alt="Teknisi terlatih sedang melakukan inspeksi balancing roda dan ban mobil"
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover object-center"
                  />
                </div>

                <div className="relative w-full h-[140px] sm:h-[175px] lg:h-[190px] rounded-xl overflow-hidden shadow-md bg-surface-container">
                  <FallbackImage
                    src="/images/about/about-scanner.webp"
                    alt="Teknisi terlatih memeriksa mesin mobil menggunakan laptop scanner OBD-2"
                    fill
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="object-cover"
                  />
                </div>

                <div className="relative w-full h-[140px] sm:h-[175px] lg:h-[190px] rounded-xl overflow-hidden shadow-md bg-surface-container">
                  <FallbackImage
                    src="/images/about/about-engine.webp"
                    alt="Pengecekan teknis komponen mesin kendaraan oleh teknisi terlatih"
                    fill
                    sizes="(max-width: 1024px) 50vw, 280px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
