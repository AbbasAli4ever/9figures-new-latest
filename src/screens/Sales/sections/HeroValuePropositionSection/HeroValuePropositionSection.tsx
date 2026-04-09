"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CalendlyModal } from "@/components/CalendlyModal";

export const HeroValuePropositionSection = (): JSX.Element => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="relative w-full mx-auto max-w-[1440px] min-h-[400px] xl:min-h-[693px]">

      {/* Background glow effects */}
      <div className="absolute left-[58px] bottom-[111px] w-[1324px] h-[33px] bg-[#f59da0] rounded-[662px/16.5px] border border-solid border-[#ec4248] blur-[115px] opacity-60 pointer-events-none" />
      <div className="absolute top-[136px] left-[632px] w-[175px] h-[180px] bg-[#fad0d24c] rounded-[87.59px/90px] border-[0.9px] border-solid border-[#ec4248] blur-[159.3px] pointer-events-none" />
      <div className="absolute top-[519px] left-[1307px] w-[133px] h-[137px] bg-[#f59da0] rounded-[66.57px/68.4px] border-[0.9px] border-solid border-[#ec4248] blur-[159.3px] pointer-events-none" />
      <div className="absolute top-[340px] left-[23px] w-[133px] h-[137px] bg-[#ec424866] rounded-[66.57px/68.4px] border-[0.9px] border-solid border-[#ec4248] blur-[159.3px] pointer-events-none" />

      {/* Hero content */}
      <div className="flex flex-col items-center gap-8 sm:gap-[50px] mt-8 sm:mt-[80px] xl:mt-[100px] px-4 pb-12 sm:pb-[111px]">
        {/* Headline + subtitle */}
        <div className="flex flex-col items-center gap-5 sm:gap-8 w-full max-w-[1173px]">
          {/* Headline */}
          <div className="relative w-full max-w-[1173px]">
            <h1 className="w-full [font-family:'Inter_Display-ExtraBold',Helvetica] font-normal text-white text-[32px] sm:text-[48px] md:text-[56px] xl:text-[64px] text-center tracking-[0] leading-[1.1] xl:leading-[70.4px]">
              <span className="font-extrabold text-neutral-50">Your </span>
              <span className="[font-family:'Inter_Display-ExtraBoldItalic',Helvetica] font-extrabold italic text-neutral-50">
                agency
                <br />
              </span>
              <span className="[font-family:'Inter_Display-Medium',Helvetica] font-medium text-neutral-50">
                isn&#39;t underperforming.
                <br />
                It was never{" "}
              </span>
              <span className="[font-family:'Playfair_Display',Helvetica] font-bold italic text-[#ec4248]">
                built to scale
              </span>
              <span className="[font-family:'Inter_Display-Medium',Helvetica] font-medium text-neutral-50">
                {" "}
                you.
              </span>
            </h1>
            {/* Underline decoration under headline */}
            <img
              className="hidden xl:block absolute right-0 sm:right-[100px] xl:right-[300px] bottom-0 mt-1 w-[180px] sm:w-[260px] xl:w-[364px] h-[5px]"
              alt="Line"
              src="/SalesAssets/Line.svg"
            />
          </div>

          {/* Subtitle */}
          <p className="w-full max-w-[90%] sm:max-w-[500px] xl:max-w-[621.97px] opacity-70 [font-family:'Inter',Helvetica] font-normal text-white text-[14px] sm:text-[15px] xl:text-[16.2px] text-center tracking-[0] leading-[1.6] xl:leading-[25.2px]">
            You&#39;ve burned through media buyers who &#34;needed more
            budget.&#34; Creative teams that shipped pretty ads that didn&#39;t
            convert. Strategists who sent you dashboards instead of revenue.
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-[18px] w-full">
          <Button
            onClick={() => setModalOpen(true)}
            className="w-full sm:w-auto h-auto px-[18px] py-[14.4px] bg-[#ec4248] hover:bg-[#ec4248]/90 rounded-[4.5px] [font-family:'Inter',Helvetica] font-semibold text-[#ffffff] text-[14.4px] leading-[21.6px] whitespace-nowrap border-0"
          >
            Get Your Free Growth Audit →
          </Button>
          <Button
            variant="outline"
            onClick={() => document.getElementById("testimonials")?.scrollIntoView({ behavior: "smooth" })}
            className="w-full sm:w-auto h-auto px-[18px] py-[14.4px] bg-transparent hover:bg-transparent border-[0.9px] border-solid border-[#ec4248] rounded-[4.5px] [font-family:'Inter',Helvetica] font-semibold text-[#ec4248] hover:text-[#ec4248] text-[14.4px] leading-[21.6px] whitespace-nowrap"
          >
            See the proof
          </Button>
        </div>
      </div>

      <CalendlyModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        url="https://calendly.com/d/cxvs-r6z-dfg/swiftnine-hk-setup-consultation"
      />
    </section>
  );
};
