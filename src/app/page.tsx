import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PillarsShowcase from "@/components/PillarsShowcase";
import BuildAnatomy from "@/components/BuildAnatomy";
import PaintStudio from "@/components/PaintStudio";
import ChassisGuide from "@/components/ChassisGuide";
import AboutAndAdvantages from "@/components/AboutAndAdvantages";
import ServicesGrid from "@/components/ServicesGrid";
import GallerySection from "@/components/GallerySection";
import GarageFaq from "@/components/GarageFaq";
import LocationAndFooter from "@/components/LocationAndFooter";
import AmberClusterProgress from "@/components/AmberClusterProgress";
import GarageSpotlight from "@/components/GarageSpotlight";
import RevealOnScroll from "@/components/RevealOnScroll";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/data/garage";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-garage-bg text-garage-cream relative">
      <GarageSpotlight />
      <Navbar />
      <HeroSection />
      <RevealOnScroll>
        <PillarsShowcase />
      </RevealOnScroll>
      <RevealOnScroll>
        <BuildAnatomy />
      </RevealOnScroll>
      <RevealOnScroll>
        <PaintStudio />
      </RevealOnScroll>
      <RevealOnScroll>
        <ChassisGuide />
      </RevealOnScroll>
      <RevealOnScroll>
        <AboutAndAdvantages />
      </RevealOnScroll>
      <RevealOnScroll>
        <ServicesGrid />
      </RevealOnScroll>
      <RevealOnScroll>
        <GallerySection />
      </RevealOnScroll>
      <RevealOnScroll>
        <GarageFaq />
      </RevealOnScroll>
      <RevealOnScroll>
        <LocationAndFooter />
      </RevealOnScroll>

      {/* Classic BMW Amber Cluster Scroll Gauge */}
      <AmberClusterProgress />

      {/* Floating WhatsApp Quick Button (Mobile-friendly) */}
      <a
        href={buildWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Konsultasi WhatsApp EHRT Garage"
        className="fixed bottom-4 right-4 md:bottom-5 md:right-5 z-40 inline-flex items-center gap-2 bg-garage-red hover:bg-garage-red-bright text-white text-sm font-semibold px-3.5 py-3 md:px-4 rounded-full shadow-2xl shadow-black/60 border border-white/15 transition-transform hover:scale-105"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="hidden sm:inline">Konsultasi WA</span>
      </a>
    </main>
  );
}
