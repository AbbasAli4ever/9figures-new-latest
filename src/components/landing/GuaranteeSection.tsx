"use client";

import Image from "next/image";
import Link from "next/link";

export default function GuaranteeSection() {
  return (
    <section className="relative bg-[url('/background-footer.svg')] bg-cover bg-center flex flex-col items-center gap-[40px] sm:gap-[50px] pb-[32px]">
      {/* Glow Left */}
   

      {/* Content */}
      <div className="flex flex-col items-center gap-6 max-w-[962px] px-4 text-center pt-10">
        {/* Title */}
        <h2 className="font-satoshi font-black text-[28px] sm:text-[44px] leading-[120%] tracking-[-0.02em] bg-[linear-gradient(90deg,#EC4248_0%,#FFFFFF_60%)] bg-clip-text text-transparent">
          Zero risk.
          <br />
          Here's our guarantee.
        </h2>

        {/* Description */}
        <p className="text-white text-sm sm:text-base font-normal font-satoshi leading-[160%] max-w-[852px]">
          Try us with your first 100 orders. If your fulfillment times,
          packaging quality, or overall experience isn’t a measurable
          improvement over your current setup — we’ll refund the difference, no
          questions asked. No contract lock-in. No minimum order commitment. You
          can walk away after order #1 if you want to. We don’t need contracts
          to keep clients — our operations do that.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col items-center gap-6 w-full">
        {/* Button Row */}
        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-4 sm:px-0">
          {/* Primary Button */}
          <a href="https://calendly.com/d/cxvs-r6z-dfg/swiftnine-hk-setup-consultation" target="_blank" rel="noopener noreferrer" className="relative flex-1 sm:flex-none px-6 sm:px-8 py-[14px] sm:py-[17px] rounded-[16px] bg-[#EC4248]/50 flex items-center justify-center gap-2 overflow-hidden">
            {/* Shadow Layer */}
            <span className="absolute inset-0 bg-[#EC4248] rounded-[16px] shadow-[0px_8px_10px_-6px_rgba(236,66,72,0.3),0px_20px_25px_-5px_rgba(236,66,72,0.3)]" />

            {/* Text */}
            <span className="relative text-white/80 font-satoshi font-bold text-[16px] sm:text-[18px]">
              Get Your Free Quote
            </span>

            {/* Icon */}
            <img
              src="/arrow-button.svg"
              alt=""
              className="relative w-4 h-4 sm:w-auto sm:h-auto"
            />
          </a>

          {/* Secondary Button */}
          <Link target="_blank" href={"https://calendly.com/d/cxvs-r6z-dfg/swiftnine-hk-setup-consultation"}>
           <button className="flex-1 sm:flex-none px-6 sm:px-8 py-[14px] sm:py-[16px] rounded-[16px] bg-[#12141D] border border-white/10 text-white/80 font-satoshi font-bold text-[16px] sm:text-[18px]">
            Chat on WhatsApp
          </button>
          </Link>
         
        </div>

        {/* Footer Text */}
        <p className="text-center text-[12px] leading-[160%] px-4">
          <span className="text-white font-inter">
            Response within 2 hours · No contracts · <br />
          </span>
          <span className="text-[#EC4248]">Works with </span>
          <span className="text-white font-inter">
            Shopify, WooCommerce, Amazon, eBay, and any platform
          </span>
        </p>
      </div>
      <div className="max-w-[940px] mx-auto">
        <h3 className="pt-[34px] mb-[40px] md:mb-[100px] font-satoshi md:text-[32px] text-[22px] px-4 font-[700] leading-[110%] text-center text-[#DFE2EB]/50">
          Every day you stay with a fulfillment partner that can't scale with
          you is a day you're 
          <span className="text-[#EC4248]">leaving revenue on the table.</span>
           Your ads are ready. Your creatives are ready. Is your warehouse?
        </h3>
      </div>
      <div className="py-20 lg:block hidden"></div>
    </section>
  );
}
