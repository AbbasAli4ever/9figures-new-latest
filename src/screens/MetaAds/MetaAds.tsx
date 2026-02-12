import { BenefitsSection } from "./sections/BenefitsSection";
import { CallToActionSection } from "./sections/CallToActionSection";
import { ComparisonSection } from "./sections/ComparisonSection";
import { PricingSection } from "./sections/PricingSection";
import { FAQSection } from "./sections/FAQSection";
import { StatsSection } from "./sections/StatsSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { TestimonialSection } from "./sections/TestimonialSection";
import { HeroSection } from "./sections/HeroSection";

export const MetaAds = (): JSX.Element => {
  return (
    <div className="bg-[#0c112a] overflow-hidden w-full  relative">
      <div className="absolute left-[-415px] bottom-[-500px] w-[2320px] h-[1638px] flex flex-col gap-[63px] pointer-events-none">
        <div className="ml-[551px] w-[1200px] h-[197px] rounded-[600px/98.5px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50" />
        <div className="h-[1378px] rounded-[1160px/689px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,0)_100%)]" />
      </div>

      <div className="absolute top-[7473px] left-[calc(50.00%_-_538px)] w-[1077px] h-[584px] bg-[#9810fa1a] rounded-[39776372px] blur-[94.83px] opacity-50 pointer-events-none" />

      <div className="absolute top-[5886px] left-[723px] w-[1163px] h-[1578px] rounded-[581.5px/789px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50 pointer-events-none" />

      <div className="absolute top-[6031px] left-0 w-[219px] h-[1578px] rounded-[109.5px/789px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] pointer-events-none" />

      <div className="absolute top-[5015px] left-[-415px] w-[2320px] h-[302px] rounded-[1160px/151px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,0)_100%)] pointer-events-none" />

      <div className="absolute top-[calc(50.00%_-_3859px)] left-[-381px] w-[1149px] h-[800px] rounded-[574.5px/400px] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-[0.56] pointer-events-none" />

      <div className="absolute top-[calc(50.00%_-_3684px)] right-0 w-[372px] h-[584px] bg-[#9810fa4c] rounded-[26843500px] blur-[199px] opacity-70 pointer-events-none" />

      <div className="relative w-full bg-[#0c112a]">
        <HeroSection />
        <StatsSection />
        <BenefitsSection />
        <HowItWorksSection />
        <ComparisonSection />
        <PricingSection />
        <TestimonialSection />
        <FAQSection />
        <CallToActionSection />
      </div>
    </div>
  );
};
