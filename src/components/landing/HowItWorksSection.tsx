"use client";
import React, { useRef, useEffect, useState } from "react";
const steps = [
  {
    number: "01",
    title: "Connect Your Store",
    description:
      "Send us a product CSV, supplier links, or connect us directly to Shopify, WooCommerce, Amazon, eBay — whatever you're running. We verify your full catalog in our system within 24 hours.",
  },
  {
    number: "02",
    title: "We Source & Quote",
    description:
      'Our sourcing team finds vetted suppliers, negotiates the lowest unit cost, runs quality control on samples, and sends you an all-inclusive quote — product + QC + branding + packing + shipping. One number. No hidden fees. No "activation charges."',
  },
  {
    number: "03",
    title: "Products Hit Our Warehouse",
    description:
      "Goods arrive at our own facility in 1—3 days. Every unit is inspected, cataloged, and stored under your SKUs. We own the warehouses. We employ the staff. There is no third-party dependency anywhere in the chain.",
  },
  {
    number: "04",
    title: "Branded, Packed & Shipped Same-Day",
    description:
      "Orders are packed in your custom branding with your inserts, your colors, your thank you card. Everything ships the same day it hits our system. Your brand experience — from ad click to customer doorstep — is airtight.",
  },
   {
    number: "05",
    title: "Express Air Freight Discreet Tracking",
    description:
      "Parcels hit Shanghai airport within 24 hours on premium express lines. Tracking numbers activate immediately and never show China origin. Your customer sees a clean , professional delivery flow from start to finish. ",
  },
   {
    number: "06",
    title: "Customer Gets Wowed",
    description:
      "A beautifully  branded package arrives at their door. No poly bags. No Chinese labels. No \"Shipped from Shenzhen\" Just your brand, delivered exactly the way you designed it. The kind of unboxing experience that turns buyers into repeat customers and gets posted on Instagram. ",
  },
];
export default function HowItWorks() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const handleScroll = () => {
  if (!sliderRef.current) return;

  const slider = sliderRef.current;
  const card = slider.children[0] as HTMLElement;

  if (!card) return;

  const cardWidth = card.offsetWidth + 24; // 24 = gap-6
  const index = Math.round(slider.scrollLeft / cardWidth);

  const total = steps.length;

  const progress = ((index + 1) / total) * 100;

  setScrollProgress(progress);
};
  useEffect(() => {
  const slider = sliderRef.current;
  if (!slider) return;

  let isDown = false;
  let startX: number;
  let scrollLeft: number;

  const handleMouseDown = (e: MouseEvent) => {
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  };

  const handleMouseLeave = () => (isDown = false);
  const handleMouseUp = () => (isDown = false);

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    slider.scrollLeft = scrollLeft - walk;
  };

  slider.addEventListener("mousedown", handleMouseDown);
  slider.addEventListener("mouseleave", handleMouseLeave);
  slider.addEventListener("mouseup", handleMouseUp);
  slider.addEventListener("mousemove", handleMouseMove);

  return () => {
    slider.removeEventListener("mousedown", handleMouseDown);
    slider.removeEventListener("mouseleave", handleMouseLeave);
    slider.removeEventListener("mouseup", handleMouseUp);
    slider.removeEventListener("mousemove", handleMouseMove);
  };
}, []);
  useEffect(() => {
    const slider = sliderRef.current;
    if (slider) {
      slider.addEventListener("scroll", handleScroll);
      handleScroll();
    }
    return () => {
      if (slider) {
        slider.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);
  return (
    <section className="sm:py-20 py-[24px] px-5 max-w-[1440px] relative mx-auto flex flex-col items-center">
      <div className="absolute left-1/2 block sm:top-[280px] top-[120px] -translate-x-1/2 w-[90%] sm:w-[80%] md:w-[70%] lg:w-[1000px] h-[200px] sm:h-[250px] md:h-[280px] rounded-full bg-[#EC4248]/40 blur-[120px] pointer-events-none"></div>
      
      <div className="flex flex-col items-center text-center sm:mb-[60px] mb-[0px] max-w-[800px]">
        {/* Pill Badge */}
        <div className="px-4 py-1 rounded-[99px] border border-[#EC42484D] bg-[#EC42481A] backdrop-blur-[5px] font-satoshi font-medium text-[14px] leading-[140%] text-[#EC4248] capitalize flex items-center justify-center mb-6">
          Here's Exactly How It Works:
        </div>
        {/* Title */}
        <h2 className="font-satoshi font-[900] sm:text-[44px] text-[32px] leading-[110%] tracking-[-0.02em] text-center align-middle bg-[linear-gradient(92.02deg,#EC4248_0.4%,#FFFFFF_65.02%,#FBDCDD_10.02%)] bg-clip-text text-transparent mb-5 whitespace-pre-line">
          Here's exactly <br className="sm:block hidden"/>
          How it works:
        </h2>
        {/* Subtitle */}
        <p className="font-satoshi font-normal text-[16px] leading-[160%] text-[#ADADAD] text-center whitespace-pre-line">
          One integrated system. Every growth lever connected. <br className="sm:block hidden"/>
          72-hour creative cycles. This is what scaling actually looks like.
        </p>
      </div>
      <div className="w-full relative">
        <div
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory py-10 no-scrollbar"
          ref={sliderRef}
        >
          {steps.map((step) => (
            <div
              key={step.number}
              className="flex-none relative overflow-visible group"
              style={{
                width: "337px",
                height: "243px",
                top: "14px",
                left: "22px",
              }}
            >
              {/* Ellipse placed as sibling BEHIND the card for backdrop-blur to work */}
              <div
                className="absolute w-[103px] h-[103px] bg-[#EC4248] opacity-80 rounded-full z-0 transition-transform duration-500 group-hover:scale-110"
                style={{
                  left: "260px",
                  top: "-20px",
                  boxShadow:
                    "inset 0px 64px 134px 0px #D032321A, inset -40px -55px 54px 0px #EC42481A",
                }}
              />
              {/* The actual Card with glass blur effect */}
              <div className="w-full h-full rounded-[20px] p-4 border bg-black/20 relative z-10 backdrop-blur-[10px] flex flex-col snap-center">
                {/* Index Number */}
                <div className="absolute top-[5px] right-4 z-20 font-satoshi font-bold text-[40px] leading-[121%] tracking-[-0.09em] text-center text-white">
                  {step.number}
                </div>
                {/* Title */}
                <h3 className="font-satoshi font-bold text-[24px] leading-[28px] text-[#E0E6FA] mb-3 mt-4">
                  {step.title}
                </h3>
                {/* Description */}
                <p className="font-satoshi font-normal text-[14px] leading-[160%] text-[#ADADAD]">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
        {/* Progress Bar Container */}
        <div className="w-full h-[2px] bg-[#1a1a1a] mt-10 rounded-[2px] relative overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-[#EC4248] transition-all duration-300 shadow-[0_0_10px_rgba(236,66,72,0.5)]"
            style={{ width: `${Math.max(25, scrollProgress / 4 + 25)}%` }}
          />
        </div>
      </div>
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
