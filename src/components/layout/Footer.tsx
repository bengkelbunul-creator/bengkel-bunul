import Image from "next/image";
import {
  ChevronRight,
  Clock,
  MapPin,
  Navigation,
  Phone,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SectionLink } from "@/components/ui/SectionLink";
import { TrackedLink } from "@/components/ui/TrackedLink";
import {
  BUSINESS_INFO,
  OFFICIAL_SOCIAL_LINKS,
  type SocialPlatform,
} from "@/lib/site";

const SOCIAL_ICON_PATHS: Record<SocialPlatform, string> = {
  tiktok:
    "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z",
  instagram:
    "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z",
  youtube:
    "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
};

function SocialPlatformIcon({ platform }: { platform: SocialPlatform }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-6 h-6"
      fill="currentColor"
      fillRule="evenodd"
      aria-hidden="true"
    >
      <path d={SOCIAL_ICON_PATHS[platform]} />
    </svg>
  );
}

const FOOTER_NAV_LINKS = [
  { href: "#hero", label: "Beranda" },
  { href: "#tentang-kami", label: "Tentang Kami" },
  { href: "#layanan", label: "Katalog Layanan" },
  { href: "#portofolio", label: "Portofolio Kerja" },
  { href: "#testimoni", label: "Testimoni Kustomer" },
  { href: "#faq", label: "FAQ & Garansi" },
  { href: "#reservasi", label: "Formulir Reservasi" },
  { href: "#lokasi", label: "Lokasi & Peta" },
];

export function Footer() {
  return (
    <footer
      className="w-full bg-[#1E1B4B] text-white pt-12 sm:pt-16 pb-8 border-t border-border-dark"
      role="contentinfo"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 mb-12">
          {/* Col 1: Brand Info & NAP */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 p-1 bg-white rounded">
                <Image
                  src="/images/logo-bengkel-bunul.png"
                  alt={`Logo ${BUSINESS_INFO.legalName}`}
                  fill
                  sizes="32px"
                  className="object-contain p-0.5"
                />
              </div>
              <span className="font-headline font-extrabold text-lg text-white uppercase tracking-tight">
                {BUSINESS_INFO.shortName}
              </span>
            </div>

            <p className="font-body text-xs sm:text-sm text-surface-container-high leading-relaxed">
              Pusat reparasi, diagnostik mesin komputerisasi, dan perawatan
              performa kendaraan bergaransi dengan integritas mekanik
              bersertifikat terpercaya sejak 2016.
            </p>

            <address className="not-italic space-y-2 pt-1 font-body text-xs text-surface-container-high leading-relaxed">
              <div className="font-bold text-white">{BUSINESS_INFO.legalName}</div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-accent-amber-deep shrink-0 mt-0.5" aria-hidden="true" />
                <span>{BUSINESS_INFO.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-whatsapp-green shrink-0" aria-hidden="true" />
                <TrackedLink
                  href={BUSINESS_INFO.phoneHref}
                  eventName="phone_click"
                  eventLocation="footer"
                  className="text-white font-semibold hover:text-tertiary-accent transition-colors"
                >
                  {BUSINESS_INFO.phoneDisplay}
                </TrackedLink>
              </div>
            </address>

            <div className="pt-1">
              <span className="inline-flex items-center gap-1.5 font-label text-[11px] font-bold bg-primary-container text-white px-3 py-1.5 rounded uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-status-success" />
                <span>Bengkel Resmi Berizin</span>
              </span>
            </div>

            <div className="pt-1">
              <h3 className="font-label text-xs uppercase tracking-wider text-surface-container-high mb-2.5 font-bold">
                Ikuti Kami
              </h3>
              <ul
                className="flex items-center gap-2.5"
                aria-label="Media Sosial Resmi"
              >
                {OFFICIAL_SOCIAL_LINKS.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.name} resmi ${BUSINESS_INFO.legalName} (${social.handle})`}
                      title={`${social.name} (${social.handle})`}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-lg bg-white/10 border border-border-dark text-surface-container-high hover:text-tertiary-accent hover:border-tertiary-accent/60 hover:bg-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tertiary-accent"
                    >
                      <SocialPlatformIcon platform={social.id} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div>
            <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Navigation className="w-4 h-4 text-accent-amber-deep" />
              <span>Navigasi Cepat</span>
            </h3>
            <ul className="space-y-0 font-body text-xs sm:text-sm">
              {FOOTER_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <SectionLink
                    href={link.href}
                    className="text-surface-container-high hover:text-white transition-colors flex items-center gap-1.5 min-h-[44px] py-2 group cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-secondary-container group-hover:translate-x-0.5 transition-transform" />
                    <span>{link.label}</span>
                  </SectionLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Service Categories */}
          <div>
            <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Wrench className="w-4 h-4 text-accent-amber-deep" />
              <span>Layanan Spesialis</span>
            </h3>
            <ul className="space-y-2 font-body text-xs text-surface-container-high">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber-deep" />
                <span>Servis Mesin &amp; Tune Up</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber-deep" />
                <span>Sistem Rem &amp; ABS</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber-deep" />
                <span>Transmisi Otomatis &amp; Manual</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber-deep" />
                <span>Kelistrikan &amp; ECU Scanning</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber-deep" />
                <span>Servis &amp; Flushing AC Mobil</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber-deep" />
                <span>Kaki-kaki &amp; Spooring 3D</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-accent-amber-deep" />
                <span>Body Repair &amp; Cat Oven</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Operating Hours & Direct WhatsApp */}
          <div>
            <h3 className="font-headline font-bold text-sm text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent-amber-deep" />
              <span>Jam Operasional</span>
            </h3>
            <div className="space-y-2 font-body text-xs sm:text-sm text-surface-container-high mb-5">
              <div className="flex justify-between pb-1 border-b border-border-dark">
                <span>Setiap Hari:</span>
                <span className="font-bold text-white">08:00 - 17:00 WIB</span>
              </div>
              <p className="text-xs text-secondary-container pt-1">
                Melayani servis terjadwal dan darurat di jam kerja workshop.
              </p>
            </div>

            <h4 className="font-label text-xs uppercase tracking-wider text-surface-container-high mb-2 font-bold">
              Hubungi WhatsApp Resmi ({BUSINESS_INFO.phoneDisplay})
            </h4>
            <TrackedLink
              href={BUSINESS_INFO.whatsappUrl}
              eventName="whatsapp_click"
              eventLocation="footer"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 w-full min-h-[44px] justify-center bg-whatsapp-green hover:bg-[#1ebd58] text-white font-label text-xs font-bold py-3 px-4 rounded-lg shadow-sm transition-all hover:scale-[1.01]"
            >
              <Phone className="w-4 h-4" />
              <span>Chat Admin Bengkel</span>
            </TrackedLink>
          </div>
        </div>

        {/* Bottom Bar: Copyright, Privacy & Warranty */}
        <div className="pt-6 border-t border-border-dark flex flex-col sm:flex-row items-center justify-between gap-3 text-secondary-container font-body text-xs text-center sm:text-left">
          <p>© 2026 {BUSINESS_INFO.legalName}. Seluruh hak dilindungi.</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <SectionLink
              href="#faq"
              className="hover:text-white transition-colors"
            >
              Syarat Garansi 1.000 KM / 30 Hari
            </SectionLink>
            <span aria-hidden="true">•</span>
            <SectionLink
              href="#reservasi"
              className="hover:text-white transition-colors"
            >
              Privasi: Reservasi Langsung ke WhatsApp (Tanpa Simpan Data Eksternal)
            </SectionLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
