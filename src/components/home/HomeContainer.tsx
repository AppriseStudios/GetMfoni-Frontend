"use client";

import ArtworkMotion from "@/components/home/ArtworkMotion";
import CTASection from "@/components/home/CTASection";
import FAQSection from "@/components/home/FAQSection";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import LyricVideo from "@/components/home/LyricVideo";
import PricingSection from "@/components/home/PricingSection";
import ReleaseWorkspace from "@/components/home/ReleaseWorkspace";
import TrustedBy from "@/components/home/TrustedBy";
import VideoShowcase from "@/components/home/VideoShowcase";
import VisualFormats from "@/components/home/VisualFormats";
import VisualStory from "@/components/home/VisualStory";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function HomeContainer() {
  return (
    <div className="min-h-screen bg-[#111116]">
      <AnnouncementBar />
      <Navbar />

      <main>
        <HeroSection />
        <TrustedBy />
        <VisualFormats />
        <ReleaseWorkspace />
        <VisualStory />
        <ArtworkMotion />
        <LyricVideo />
        <HowItWorks />
        <VideoShowcase />
        <PricingSection />
        <FAQSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  );
}
