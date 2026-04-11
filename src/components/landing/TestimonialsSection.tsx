"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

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
  {
    id: 3,
    initial: "F",
    name: "Faruk",
    role: "ECOMMERCE ENTREPRENEUR",
    text: "I was doing 100—300 orders a day and things were fine. Then I scaled past 1,000 and my supplier couldn't keep up. I had to stop scaling or risk destroying my brand. A mentor told me to try 9Figures Fulfillment. Now I push 3,000 orders on peak days and never think about fulfillment. They've been massive for my growth.",
    badge: "$14M+ Revenue",
  },
  {
    id: 4,
    initial: "D",
    name: "Verified Client",
    role: "SCALING DROPSHIPPER",
    text: "Chinese New Year 2015 was a nightmare. My supplier held orders for 20 days — no stock prepared, no warning. Customers filed disputes en masse. Total disaster. I switched, and by CNY 2016 I had scaled massively — they delivered through the entire holiday without a single delay.",
    badge: "10x Volume",
  },
];

export default function Testimonials() {
  const swiperRef = useRef<any>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    swiperRef.current?.slideNext();
  };

  const prevSlide = () => {
    swiperRef.current?.slidePrev();
  };

  return (
    <section
      className="sm:py-[70px] py-[24px] px-5 max-w-[1440px] relative mx-auto w-full flex flex-col items-center"
      id="testimonials"
    >
      {/* Glow */}
      <div
        className="absolute left-1/2 top-[40%] lg:block hidden -translate-x-1/2 w-[90%] sm:w-[80%] md:w-[70%] lg:w-[1000px] h-[160px] sm:h-[220px] md:h-[260px] lg:h-[240px] rounded-[1129px] blur-[80px] sm:blur-[100px] lg:blur-[123px]"
        style={{
          background:
            "radial-gradient(circle, rgba(236,66,72,0.4) 0%, rgba(236,66,72,0) 70%)",
        }}
      ></div>

      <div className="flex flex-col gap-[50px] w-full max-w-[1200px]">
        {/* Header */}
        <div className="flex justify-between items-end">
          <div className="flex flex-col items-start">
            <div className="px-4 py-1 rounded-[99px] border border-[#EC42484D] bg-[#EC42481A] text-[#EC4248] text-[14px] mb-2">
              RESULT
            </div>

            <h2 className="font-satoshi font-[900] text-[32px] leading-[110%] sm:text-[44px] bg-[linear-gradient(90deg,#EC4248,#FFFFFF)] bg-clip-text text-transparent">
              Don't take <br className="sm:hidden block" />
              our word for it.
            </h2>
          </div>

          {/* Buttons */}
          <div className="flex max-[640px]:hidden gap-[16px]">
            <button
              onClick={prevSlide}
              className="w-[48px] h-[48px] rounded-[12px] border border-[#FFFFFF1A] flex items-center justify-center text-[#DFE2EB] hover:bg-white/5 transition-colors"
            >
              <svg width="7.4" height="12" viewBox="0 0 8 12" fill="none">
                <path
                  d="M7 1L1 6L7 11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            <button
              onClick={nextSlide}
              className="w-[48px] h-[48px] rounded-[12px] border border-[#FFFFFF1A] flex items-center justify-center text-[#DFE2EB] hover:bg-white/5 transition-colors"
            >
              <svg width="7.4" height="12" viewBox="0 0 8 12" fill="none">
                <path
                  d="M1 1L7 6L1 11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="w-full max-w-[1200px] relative">
          <Swiper
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            loop={true}
            speed={600}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 1.2,
                spaceBetween: 20,
              },
              768: {
                slidesPerView: 1.5,
                spaceBetween: 24,
              },
              1024: {
                slidesPerView: 2,
                spaceBetween: 31,
              },
              1280: {
                slidesPerView: 2,
                spaceBetween: 31,
              },
            }}
          >
            {testimonials.map((t, index) => (
              <SwiperSlide key={t.id}>
                <div className="w-full h-[400px] sm:h-[350px] rounded-[20px] p-5 sm:p-[40px] border border-[#EC424833] backdrop-blur-[20px] relative overflow-hidden">
                  {/* Glow */}
                  <div className="absolute w-[1129px] h-[289px] left-[-578px] top-[-72px] rounded-full bg-[#EC4248]/40 blur-[123px]" />

                  <Image
                    src="/slider-icon.svg"
                    alt="slider-icon"
                    width={64}
                    height={48}
                    className="absolute right-8 top-[36px]"
                  />

                  {/* Top */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className={`w-[50px] h-[50px] sm:w-[64px] sm:h-[64px] rounded-[12px] flex items-center justify-center text-white font-bold 
                      `}
                      style={{
                        backgroundColor:
                          index === activeIndex ? "#EC4248" : "#31353C",
                      }}
                    >
                      <p className="text-[24px] italic" style={{ fontFamily: "'Noto Serif'" }}>{t.initial}</p>
                    </div>

                    <div>
                      <h4 className="text-white font-bold font-satoshi text-[16px] sm:text-[20px]">
                        {t.name}
                      </h4>
                      <p className="text-[#9CA3AF] text-[10px] sm:text-[12px] uppercase">
                        {t.role}
                      </p>
                    </div>
                  </div>

                  {/* Text */}
                  <p className="text-[#DFE2EB] text-[14px] sm:text-[16px] leading-[1.6] mb-6">
                    {t.text}
                  </p>

                  {/* Badge */}
                  <div
                    className="mt-auto inline-flex py-1.5 px-4 bg-[#07B535]/[0.06]"
                    style={{ borderRadius: "6px" }}
                  >
                    <span className="text-[#07B536] font-bold text-[12px] rounded-[6px]">
                      {t.badge}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
