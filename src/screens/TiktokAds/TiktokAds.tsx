"use client";
import { useEffect } from "react";
import AOS from "aos";
import { BenefitsHighlightSection } from "./sections/BenefitsHighlightSection";
import { ComparisonTableSection } from "./sections/ComparisonTableSection/ComparisonTableSection";
import { FeaturesOverviewSection } from "./sections/FeaturesOverviewSection/FeaturesOverviewSection";
import { HeroSection } from "./sections/HeroSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { PerformanceMetricsSection } from "./sections/PerformanceMetricsSection";
import { PricingSection } from "./sections/PricingSection/PricingSection";
import { SimpleStepsSection } from "./sections/SimpleStepsSection/SimpleStepsSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";

export const TiktokAds = (): JSX.Element => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out",
    });
  }, []);
  const decorativeBlurs = [
    {
      className:
        "absolute top-[3530px] left-[-247px] w-[2195px] h-[259px] bg-[#163871] rounded-[39776372px] blur-[114.83px] opacity-20",
    },
    {
      className:
        "absolute top-[6733px] left-[calc(50.00%_-_538px)] w-[1077px] h-[584px] bg-[#9810fa1a] rounded-[39776372px] blur-[94.83px] opacity-50",
    },
    {
      className:
        "absolute top-[5886px] left-[723px] w-[1163px] h-[1578px] rounded-[581.5px/789px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50",
    },
    {
      className:
        "absolute top-[6031px] left-0 w-[219px] h-[1578px] rounded-[109.5px/789px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)]",
    },
    {
      className:
        "absolute top-[5015px] left-[-415px] w-[2320px] h-[302px] rounded-[1160px/151px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,0)_100%)]",
    },
    {
      className:
        "absolute top-[calc(50.00%_-_3489px)] left-[-381px] w-[1149px] h-[800px] rounded-[574.5px/400px] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-[0.56]",
    },
    {
      className:
        "absolute top-[calc(50.00%_-_3314px)] right-0 w-[372px] h-[584px] bg-[#9810fa4c] rounded-[26843500px] blur-[224.05px] opacity-70",
    },
  ];

  return (
    <div className="bg-[#0c112a] overflow-hidden w-full max-w-[1440px] relative">
      {decorativeBlurs.map((blur, index) => (
        <div key={`blur-${index}`} className={blur.className} />
      ))}

      <div className="absolute left-[-415px] z-0 bottom-[-500px] w-[2320px] h-[1638px] flex flex-col gap-[63px]">
        <div className="ml-[551px] w-[1200px] h-[197px] rounded-[600px/98.5px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50" />
        <div className="h-[1378px] rounded-[1160px/689px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,0)_100%)]" />
      </div>

      <div data-aos="fade-up">
        <PerformanceMetricsSection />
      </div>
      <div data-aos="fade-up">
        <HeroSection />
      </div>
      <div data-aos="fade-up">
        <BenefitsHighlightSection />
      </div>
      <div data-aos="fade-up">
        <HowItWorksSection />
      </div>
      <div data-aos="fade-up">
        <FeaturesOverviewSection />
      </div>
      <div data-aos="fade-up">
        <ComparisonTableSection />
      </div>
      <div data-aos="fade-up">
        <SimpleStepsSection />
      </div>
      <div data-aos="fade-up">
        <PricingSection />
      </div>
      <div data-aos="fade-up">
        <TestimonialsSection />
      </div> 
    </div>
  );
};
