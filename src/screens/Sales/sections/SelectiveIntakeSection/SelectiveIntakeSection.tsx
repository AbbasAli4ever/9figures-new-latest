"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CalendlyModal } from "@/components/CalendlyModal";

const navLinks = [
  { label: "Case Studies", href: "#" },
  { label: "Services", href: "#" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms & Conditions", href: "#" },
];

export const SelectiveIntakeSection = (): JSX.Element => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section className="flex flex-col w-full mx-auto max-w-[1440px] items-start">
      {/* CTA / Hero area */}
      <div className="flex flex-col items-center justify-center gap-8 xl:gap-[50px] pt-12 pb-16 xl:pt-[70px] xl:pb-[140px] px-4 sm:px-12 xl:px-[156px] relative self-stretch w-full overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[280px] bg-[#f06f7333] rounded-full blur-[342px] pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[206px] h-[206px] bg-[#f59da01a] rounded-full blur-[60.5px] pointer-events-none" />

        {/* Heading block */}
        <div className="flex flex-col w-full max-w-[1032px] items-center gap-4 relative">
          <p className="self-stretch mt-[-1.00px] [font-family:'Work_Sans',Helvetica] font-medium italic text-[#ec4248] text-base text-center tracking-[0] leading-[30.6px]">
            Limited Capacity
          </p>

          <h2 className="w-full max-w-[884px] [font-family:'Gilda_Display',Helvetica] font-normal text-x-01 text-3xl sm:text-4xl xl:text-5xl text-center tracking-[-1.00px] leading-tight xl:leading-[52px]">
            We take on 3 new brands per quarter.
            <br />
            This quarter, 2 spots remain.
          </h2>

          <p className="w-full max-w-[746px] [font-family:'Inter',Helvetica] font-normal text-[#acacac] text-base text-center tracking-[0] leading-6">
            Apply for a free growth audit. We&apos;ll tear apart your funnel,
            identify the highest-leverage fix, and show you the exact system
            we&apos;d use to scale you.
          </p>
        </div>

        {/* CTA button block */}
        <div className="flex flex-col items-center gap-4 relative w-full sm:w-auto">
          <Button
            onClick={() => setModalOpen(true)}
            className="w-full sm:w-auto h-[54px] px-5 py-[14.4px] bg-[#ec4248] hover:bg-[#d03a3f] inline-flex flex-col items-center justify-center gap-[9px] rounded-[4.5px] border-0 [font-family:'Inter',Helvetica] font-semibold text-[#ffffff] text-[14.4px] tracking-[0] leading-[21.6px] whitespace-nowrap"
          >
            Apply for Your Free Growth Audit →
          </Button>

          <p className="w-full sm:w-fit [font-family:'Outfit',Helvetica] font-medium text-[#ffffff] text-sm text-center tracking-[0] leading-[normal]">
            No commitment. No pitch deck. Just a 30-minute war room with our
            senior team.
          </p>
        </div>
      </div>

      {/* Footer area */}
 <footer className="flex flex-col items-start gap-6 xl:gap-[35px] relative self-stretch w-full">
   
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4 px-4 sm:px-12 xl:px-[156px] py-0 self-stretch w-full">
          <img
            className="w-[93.5px] h-[30.32px]"
            alt="Group"
            src="/SalesAssets/logo.svg"
          />

          <nav className="flex items-center gap-6 sm:gap-0 sm:w-[210px] sm:justify-between">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="[font-family:'Inter',Helvetica] font-medium text-[#ffffff] text-base tracking-[0] leading-[30px] whitespace-nowrap hover:text-[#ec4248] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-8">
            <img className="w-7 h-7" alt="Facebook" src="/SalesAssets/facebook.png" />
            <img className="w-6 h-6" alt="Instagram" src="/SalesAssets/insta.png" />
          </div>
        </div>

  
        <div className="flex flex-col items-center justify-center gap-5 self-stretch w-full">
          <div className="relative bg-gray-600 self-stretch w-[85%] mx-auto h-px" />

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 px-4 sm:px-12 xl:px-[156px] pt-0 pb-6 self-stretch w-full">
            <p className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs tracking-[0] leading-[26px] whitespace-nowrap">
              © 2026 9Figures. All rights reserved.
            </p>

            <div className="flex items-center gap-6 sm:gap-8">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="[font-family:'Inter',Helvetica] font-normal text-[#ffffff] text-xs text-right tracking-[0] leading-[26px] whitespace-nowrap hover:text-[#ec4248] transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <CalendlyModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        url="https://calendly.com/d/cxvs-r6z-dfg/swiftnine-hk-setup-consultation"
      />
    </section>
  );
};
