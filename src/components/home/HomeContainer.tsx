"use client";

import CTASection from "@/components/home/CTASection";
import FAQSection from "@/components/home/FAQSection";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import PricingSection from "@/components/home/PricingSection";
import TrustedBy from "@/components/home/TrustedBy";
import VideoShowcase from "@/components/home/VideoShowcase";
import VisualFormats from "@/components/home/VisualFormats";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import MusicVideoSection from "./MusicVideoSection";
import LyricVideoSection from "./LyricVideoSection";
import SpotifyCanvasSection from "./SpotifyCanvasSection";
import AppleMusicSection from "./AppleMusicSection";
import AlbumArtworkSection from "./AlbumArtworkSection";

export default function HomeContainer() {
  return (
    <div className="min-h-screen bg-[#111116]">
      <AnnouncementBar />
      <Navbar />

      <main>
        <HeroSection />
        <TrustedBy />
        <VisualFormats />
        <MusicVideoSection />
        <LyricVideoSection />
        <SpotifyCanvasSection />
        <AppleMusicSection />
        <AlbumArtworkSection />
        {/* <ReleaseWorkspace /> */}
        {/* <VisualStory /> */}
        {/* <ArtworkMotion /> */}
        {/* <LyricVideo /> */}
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
