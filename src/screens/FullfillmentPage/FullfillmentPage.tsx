import Navbar from "@/components/landing/Navbar";
import HeroSection from "@/components/landing/HeroSection";
import PainPointsSection from "@/components/landing/PainPointsSection";
import UnifiedPipelineSection from "@/components/landing/UnifiedPipelineSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import WhatChangesSection from "@/components/landing/WhatChangesSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import ServicesSection from "@/components/landing/ServicesSection";
import ComparisonSection from "@/components/landing/ComparisonSection";
import QuoteSection from "@/components/landing/QuoteSection";
import GuaranteeSection from "@/components/landing/GuaranteeSection";
import FooterSection from "@/components/landing/FooterSection";
import RevinewSection from "@/components/landing/RevinewSection";
import CounterSection from "@/components/landing/CounterSection";

export default function FulfillmentPage() {
  return (
    <div className="min-h-screen bg-[#12141D] text-foreground font-satoshi">
      {/* <Navbar /> */}
      <HeroSection />
      <RevinewSection/>
      <PainPointsSection />
      <UnifiedPipelineSection />
      <HowItWorksSection />
      <WhatChangesSection />
      <CounterSection/>
      <TestimonialsSection />
      <ServicesSection />
      <ComparisonSection />
      <QuoteSection />
      <GuaranteeSection />
      {/* <FooterSection /> */}
    </div>
  );
}