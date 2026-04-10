"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";

const testimonials = [
  {
    id: 1,
    initial: "F",
    name: "Faruk",
    role: "ECOMMERCE ENTREPRENEUR",
    text: "I was doing 100—300 orders a day and things were fine. Then I scaled past 1,000 and my supplier couldn't keep up. I had to stop scaling or risk destroying my brand. A mentor told me to try 9Figures Fulfillment. Now I push 3,000 orders on peak days and never think about fulfillment. They've been massive for my growth.",
    badge: "$14M+ Revenue",
  },
  {
    id: 2,
    initial: "D",
    name: "Verified Client",
    role: "SCALING DROPSHIPPER",
    text: "Chinese New Year 2015 was a nightmare. My supplier held orders for 20 days — no stock prepared, no warning. Customers filed disputes en masse. Total disaster. I switched, and by CNY 2016 I had scaled massively — they delivered through the entire holiday without a single delay.",
    badge: "10x Volume",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);

  const isSlidingAllowed = testimonials.length > 1;

  const nextSlide = () => {
    if (currentIndex < testimonials.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  useEffect(() => {
    if (window.innerWidth < 640) return; // mobile = manual scroll

    if (sliderRef.current) {
      const cardWidth = 584 + 31.4;
      sliderRef.current.scrollTo({
        left: currentIndex * cardWidth,
        behavior: "smooth",
      });
    }
  }, [currentIndex]);

  return (
    <section
      className="sm:py-[70px] py-[24px] px-5 max-w-[1440px] mx-auto w-full flex flex-col items-center"
      id="testimonials"
    >
      {/* Header */}
      <div className="flex justify-between items-end w-full max-w-[1200px] mb-[18px]">
        <div className="flex flex-col items-start">
          <div className="px-4 py-1 rounded-[99px] border border-[#EC42484D] bg-[#EC42481A] text-[#EC4248] text-[14px] mb-2">
            RESULT
          </div>

          <h2 className="font-satoshi font-[900] text-[32px] sm:text-[44px] bg-[linear-gradient(90deg,#EC4248,#FFFFFF)] bg-clip-text text-transparent">
            Don't take our word for it.
          </h2>
        </div>
        <div className="flex max-[640px]:hidden gap-[16px]">
          {" "}
          <button
            onClick={prevSlide}
            disabled={!isSlidingAllowed}
            className="w-[48px] h-[48px] rounded-[12px] border border-[#FFFFFF1A] bg-transparent flex items-center justify-center text-[#DFE2EB] hover:bg-white/5 transition-colors"
          >
            {" "}
            <svg
              width="7.4"
              height="12"
              viewBox="0 0 8 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {" "}
              <path
                d="M7 1L1 6L7 11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />{" "}
            </svg>{" "}
          </button>{" "}
          <button
            onClick={nextSlide}
            disabled={!isSlidingAllowed}
            className="w-[48px] h-[48px] rounded-[12px] border border-[#FFFFFF1A] bg-transparent flex items-center justify-center text-[#DFE2EB] hover:bg-white/5 transition-colors"
          >
            {" "}
            <svg
              width="7.4"
              height="12"
              viewBox="0 0 8 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {" "}
              <path
                d="M1 1L7 6L1 11"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />{" "}
            </svg>{" "}
          </button>{" "}
        </div>
      </div>

      {/* Slider */}
      <div
        ref={sliderRef}
        className=" w-full max-w-[1200px] flex gap-[20px] sm:gap-[31px] overflow-x-auto sm:overflow-hidden scroll-smooth snap-x snap-mandatory no-scrollbar"
      >
        {testimonials.map((t) => (
          <div
            key={t.id}
            className="flex-none w-[280px] h-[427px] sm:w-[584px] sm:h-[350px] snap-start rounded-[20px] p-5 sm:p-[40px] border border-[#EC424833] backdrop-blur-[20px] relative overflow-hidden"
          >
            {/* Glow */}
            <div className="absolute w-[1129px] h-[289px] left-[-578px] top-[-72px] rounded-full bg-[#EC4248]/40 blur-[123px]" />
            <Image
              src={"/slider-icon.svg"}
              alt="slider-icon"
              width={64}
              height={48}
              className="max-w-full h-auto absolute right-8 top-[16px]"
            />
            {/* Top */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-[50px] h-[50px] sm:w-[64px] sm:h-[64px] rounded-[12px] flex items-center justify-center text-white font-bold bg-[#31353c]">
                {t.initial}
              </div>

              <div>
                <h4 className="text-white font-bold font-satoshi text-[16px] sm:text-[20px]">
                  {t.name}
                </h4>
                <p className="text-[#9CA3AF] text-[10px] font-satoshi sm:text-[12px] uppercase">
                  {t.role}
                </p>
              </div>
            </div>

            {/* Text */}
            <p className="text-[#ADADAD] text-[14px] font-satoshi sm:text-[16px] leading-[1.6] mb-6">
              {t.text}
            </p>

            {/* Badge */}
            <div className="mt-auto inline-flex py-1.5 px-4 rounded-full bg-[#1A1A1A] border border-white/5">
              <span className="text-[#4ADE80] font-bold text-[12px] sm:text-[14px]">
                {t.badge}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Hide Scrollbar */}
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
}
