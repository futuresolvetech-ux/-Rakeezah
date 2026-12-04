import React from "react";
import { HomeScrollToTop } from "@/components/home/HomeScrollToTop";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustedLogosSection } from "@/components/home/TrustedLogosSection";
import { TechStackStrip } from "@/components/home/TechStackStrip";
import { ServicesBentoGrid } from "@/components/home/ServicesBentoGrid";
import { MethodologySection } from "@/components/home/MethodologySection";
import { ClientFlowVideoSection } from "@/components/home/ClientFlowVideoSection";
import { FeaturedPortfolioSection } from "@/components/home/FeaturedPortfolioSection";
import { ConversionBanner } from "@/components/home/ConversionBanner";

export default function HomePage() {
  return (
    <>
      <HomeScrollToTop />
      <HeroSection />
      <TrustedLogosSection />
      <TechStackStrip />
      <ServicesBentoGrid />
      <MethodologySection />
      <ClientFlowVideoSection />
      <FeaturedPortfolioSection />
      <ConversionBanner />
    </>
  );
}
