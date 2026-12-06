import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileStickyBar } from "@/components/layout/MobileStickyBar";
import { HeroSection } from "@/components/sections/HeroSection";
import { FeaturedServicesSection } from "@/components/sections/FeaturedServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ReservationSection } from "@/components/sections/ReservationSection";
import { LocationSection } from "@/components/sections/LocationSection";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col w-full selection:bg-primary-container selection:text-white">
      {/* Sticky Header & Navigation */}
      <Navbar />

      {/* Main Single-Page Sections Landmark */}
      <main className="flex-1 w-full" role="main">
        <HeroSection />
        <FeaturedServicesSection />
        <AboutSection />
        <ServicesSection />
        <PortfolioSection />
        <TestimonialsSection />
        <FaqSection />
        <ReservationSection />
        <LocationSection />
      </main>

      {/* Footer Landmark */}
      <Footer />

      {/* Smart Mobile Sticky Conversion Bar (< 640px) */}
      <MobileStickyBar />
    </div>
  );
}
