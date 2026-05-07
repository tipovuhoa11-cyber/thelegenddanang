import Navbar from "@/components/shared/Navbar";
import FloatingCta from "@/components/shared/FloatingCta";
import Footer from "@/components/shared/Footer";
import HeroSection from "@/components/sections/HeroSection";
import LocationSection from "@/components/sections/LocationSection";
import OverviewSection from "@/components/sections/OverviewSection";
import ReasonsSection from "@/components/sections/ReasonsSection";
import FloorplanSection from "@/components/sections/FloorplanSection";
import AmenitiesSection from "@/components/sections/AmenitiesSection";
import LegalSection from "@/components/sections/LegalSection";
import ProgressSection from "@/components/sections/ProgressSection";
import InvestmentSection from "@/components/sections/InvestmentSection";
import FaqSection from "@/components/sections/FaqSection";
import CtaSection from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <LocationSection />
        <OverviewSection />
        <ReasonsSection />
        <FloorplanSection />
        <AmenitiesSection />
        <LegalSection />
        <ProgressSection />
        <InvestmentSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
      <FloatingCta />
    </>
  );
}
