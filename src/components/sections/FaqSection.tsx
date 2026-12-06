import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import faqData from "@/data/faq.json";
import { SectionLink } from "@/components/ui/SectionLink";
import { TrackedLink } from "@/components/ui/TrackedLink";
import { BUSINESS_INFO } from "@/lib/site";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export function FaqSection() {
  const items = faqData as FaqItem[];

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full py-16 sm:py-24 bg-surface border-b border-border-light/60"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 font-label text-xs font-bold bg-primary-fixed text-primary px-3.5 py-1.5 rounded uppercase tracking-widest mb-3">
            <HelpCircle
              className="w-3.5 h-3.5 text-accent-amber-deep"
              aria-hidden="true"
            />
            <span>PERTANYAAN UMUM &amp; GARANSI</span>
          </div>
          <h2
            id="faq-heading"
            className="font-headline text-2xl sm:text-3xl md:text-4xl text-primary font-extrabold tracking-tight max-w-2xl"
          >
            Informasi Servis, Garansi &amp; Antar-Jemput
          </h2>
          <p className="font-body text-sm sm:text-base text-on-surface-variant mt-2 max-w-xl leading-relaxed">
            Jawaban ringkas mengenai cakupan merek mobil, transparansi estimasi
            tertulis, serta ketentuan garansi di {BUSINESS_INFO.legalName}.
          </p>
        </div>

        <div className="faq-accordion space-y-3">
          {items.map((item, idx) => (
            <details
              key={item.id}
              open={idx === 0}
              className="group rounded-xl bg-white border border-border-light shadow-[0px_4px_12px_rgba(30,27,75,0.04)] overflow-hidden transition-colors open:border-primary/30"
            >
              <summary className="faq-summary min-h-[52px] px-5 py-4 flex items-center gap-3 font-headline text-sm sm:text-base font-bold text-primary hover:bg-surface-container-low/60 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-primary">
                <ChevronDown
                  className="faq-chevron w-4 h-4 text-accent-amber-deep shrink-0"
                  aria-hidden="true"
                />
                <span>{item.question}</span>
              </summary>
              <div className="px-5 pb-5 pt-1 pl-12 font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <SectionLink
            href="#reservasi"
            className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-primary-container hover:bg-primary text-white font-label text-xs sm:text-sm font-bold transition-[transform,background-color] duration-150 active:scale-[0.97] select-none shadow-sm"
          >
            Lanjut ke Formulir Reservasi
          </SectionLink>
          <TrackedLink
            href={BUSINESS_INFO.whatsappUrl}
            eventName="whatsapp_click"
            eventLocation="faq"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-white hover:bg-surface-container text-primary border border-border-medium font-label text-xs sm:text-sm font-bold transition-[transform,background-color] duration-150 active:scale-[0.97] select-none"
          >
            <MessageSquare
              className="w-4 h-4 text-whatsapp-green shrink-0"
              aria-hidden="true"
            />
            <span>Tanya Admin ({BUSINESS_INFO.phoneDisplay})</span>
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
