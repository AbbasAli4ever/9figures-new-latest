"use client"
import { useEffect } from "react";
import AOS from "aos";
import { AdvertiserTestimonialsSection } from "./sections/AdvertiserTestimonialsSection/AdvertiserTestimonialsSection";
import { BusinessStartGuideSection } from "./sections/BusinessStartGuideSection";
import { FAQSection } from "./sections/FAQSection/FAQSection";
import { FooterSection } from "./sections/FooterSection/FooterSection";
import { HeroBannerSection } from "./sections/HeroBannerSection";
import { HowItWorksSection } from "./sections/HowItWorksSection";
import { KeyBenefitsSection } from "./sections/KeyBenefitsSection/KeyBenefitsSection";
import { MetricsTrustSection } from "./sections/MetricsTrustSection";
import { PrecisionResultsSection } from "./sections/PrecisionResultsSection";
import { WhyChooseUsSection } from "./sections/WhyChooseUsSection/WhyChooseUsSection";

export const GoogleAds = (): JSX.Element => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-out",
    });
  }, []);
  return (
    <div className="bg-[#0C112A] overflow-hidden w-full min-w-full xl:min-w-[1440px] relative">
      <div className=" absolute top-[8679px] left-[-415px] w-[2320px] h-[1378px] rounded-[1160px/689px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,0)_100%)] pointer-events-none" />

      <div className=" absolute top-[8909px] left-[136px] w-[1200px] h-[197px] rounded-[600px/98.5px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50 pointer-events-none" />

      <div className=" absolute top-[6171px] left-[1276px] w-[295px] h-[1578px] rounded-[147.5px/789px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] pointer-events-none" />

      <div className=" absolute top-[6221px] left-[-290px] w-[380px] h-[1284px] rounded-[190px/642px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] pointer-events-none" />

      <div className=" absolute top-[4051px] left-[0] w-full h-[202px] rounded-[1160px/151px] blur-[154.85px] [background:radial-gradient(40%_40%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(165,33,191,1)_100%)] opacity-70 pointer-events-none" />

      <div className=" absolute top-[5243px] left-[935px] w-[780px] h-[773px] rounded-[390px/386.5px] rotate-90 shadow-[-31px_31px_96px_#0212311a,-123px_123px_174px_#02123117,-277px_277px_235px_#0212310d,-492px_492px_250px_#02123103,-769px_769px_250px_transparent] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50 pointer-events-none" />

      <div className=" absolute top-[1679px] left-[429px] w-[1550px] h-[963px] rounded-[775px/481.5px] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-[0.56] pointer-events-none" />

      <div className=" absolute top-[1735px] left-[-473px] w-[1483px] h-[950px] rounded-[741.5px/475px] shadow-[-31px_31px_96px_#0212311a,-123px_123px_174px_#02123117,-277px_277px_235px_#0212310d,-492px_492px_250px_#02123103,-769px_769px_250px_transparent] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(34,25,71,1)_0%,rgba(33,101,191,0)_100%)] opacity-40 pointer-events-none" />

      <div className=" absolute top-[2979px] left-[-204px] w-[780px] h-[773px] rounded-[390px/386.5px] rotate-90 shadow-[-31px_31px_96px_#0212311a,-123px_123px_174px_#02123117,-277px_277px_235px_#0212310d,-492px_492px_250px_#02123103,-769px_769px_250px_transparent] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50 pointer-events-none" />

      <div className=" absolute top-[-289px] left-[-225px] w-[280px] h-[1609px] rounded-[140px/804.5px] blur-[174.85px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] pointer-events-none" />


      <div className=" absolute top-[-368px] left-[1315px] w-[408px] h-[1526px] rounded-[204px/763px] blur-[165.01px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,0.7)_0%,rgba(33,101,191,0)_100%)] pointer-events-none" />

      <div className=" absolute top-[2818px] left-[1012px] w-[615px] h-[665px] rounded-[307.31px/332.56px] rotate-[30deg] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-30 pointer-events-none" />

      <div className=" absolute top-[2455px] left-[calc(50.00%_-_782px)] w-[1564px] h-[175px] rounded-[782px/87.5px] blur-[25px] bg-[linear-gradient(180deg,rgba(16,33,70,1)_0%,rgba(23,25,64,1)_100%)] pointer-events-none" />

      <div className=" absolute top-[3100px] left-[-381px] w-[2047px] h-[121px] bg-[#0C112A] rounded-[1023.5px/60.5px] blur-[35px] pointer-events-none" />


       <div data-aos="fade-up">
        <HeroBannerSection />
      </div>
      <div data-aos="fade-up">
        <MetricsTrustSection />
      </div>
      <div data-aos="fade-up">
        <BusinessStartGuideSection />
      </div>
      <div data-aos="fade-up">
        <HowItWorksSection />
      </div>
      <div data-aos="fade-up">
        <KeyBenefitsSection />
      </div>
      <div data-aos="fade-up">
        <WhyChooseUsSection />
      </div>
      <div data-aos="fade-up">
        <AdvertiserTestimonialsSection />
      </div>
      <div data-aos="fade-up">
        <FAQSection />
      </div>
      <div data-aos="fade-up">
        <PrecisionResultsSection />
      </div>
      <div data-aos="fade-up">
        <FooterSection/>
      </div> 
    </div>
  );
};
