import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
const testimonialData = [
  {
    stars: "/container.svg",
    text: "We came to 9Figures with inconsistent sales and no real growth strategy.Their team rebuilt our funnels, fixed our creatives, redesigned our offers, and helped us scale profitably across Meta, TikTok, and Amazon.The clarity, transparency, and results are unmatched.",
    metrics: [
      { value: "+42%", label: "Customer retention" },
      { value: "+78%", label: "Conversion rate" },
    ],
    author: "Ayesha Khan",
    role: "Founder of a Beauty eCommerce Brand",
  },
  {
    stars: "/container.svg",
    text: "We came to 9Figures with inconsistent sales and no real growth strategy.Their team rebuilt our funnels, fixed our creatives, redesigned our offers, and helped us scale profitably across Meta, TikTok, and Amazon.The clarity, transparency, and results are unmatched.",
    metrics: [
      { value: "+42%", label: "Customer retention" },
      { value: "+78%", label: "Conversion rate" },
    ],
    author: "Ayesha Khan",
    role: "Founder of a Beauty eCommerce Brand",
  },
  {
    stars: "/container.svg",
    text: "We didn't just get ads. We got business strategy, product guidance, landing pages, email flows, Amazon setup, and even backend financial structure support. They don't operate like an agency — they operate like a growth partner",
    metrics: [
      { value: "+54%", label: "Repeat Purchase Rate" },
      { value: "2.7×", label: "Store-wide Conversion Rate Increase" },
    ],
    author: "Leo Martínez",
    role: "Co-Founder of a Global Fashion Brand",
  },
];

export const ServicesSection = () => {
  return (
    <section className="flex flex-col xl:flex-row items-center gap-4 sm:gap-8 relative z-10 px-4 sm:px-[100px] py-[150px] w-full">

      {/* LEFT STATIC CARD — FIXED */}
      <Card className="flex flex-col w-full sm:w-[330px] xl:w-full h-[475px] gap-[100px] px-6 py-6 flex-1 rounded-[30px] border border-[#374467] bg-transparent">
        <CardContent className="p-0 w-full h-full flex flex-col gap-[50px]">
          <img alt="" className="w-[156px] h-9" src="/group-4-1-1.png" />

          <div className="text-[44px] leading-[44px]">
            <span className="font-bold text-white block">
              What Founders Say About
            </span>
            <span className="font-semibold text-[#ffdd00] text-[66px] leading-[66px]">
              9Figure
            </span>
          </div>
        </CardContent>
      </Card>

      {/* RIGHT SIDE — AUTO SLIDING TESTIMONIALS */}
      <div className="w-full xl:w-[70%] overflow-hidden relative">
        <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-[#0c112a] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-[#0c112a] to-transparent z-10 pointer-events-none" />
       
        <Swiper
          modules={[Autoplay]}
          loop
          speed={6000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          freeMode={{
            enabled: true,
            momentum: false,
          }}
          slidesPerView={1}
          spaceBetween={24}
          breakpoints={{
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 2 },
          }}
          className="w-full"
        >
          {testimonialData.map((testimonial, index) => (
            <SwiperSlide
              key={index}
              className="!h-auto"
            >
              {/* CARD — UNCHANGED */}
              <Card className="flex flex-col justify-between h-[475px] p-6 bg-headings rounded-[30px]">
                <CardContent className="p-0 flex flex-col gap-4">
                  <img alt="" className="w-[116px] h-5" src={testimonial.stars} />

                  <p className="text-[#E0E6FA] text-[16px] leading-[23.8px]">
                    {testimonial.text}
                  </p>
                </CardContent>

                <CardContent className="p-0 flex flex-col gap-4">
                  <div className="flex gap-8">
                    {testimonial.metrics.map((metric, i) => (
                      <div key={i}>
                        <div className="text-[40px] font-medium text-white">
                          {metric.value}
                        </div>
                        <div className="text-[#E0E6FA] text-sm">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <img alt="" src="/line-12.svg" />

                  <div>
                    <div className="font-semibold text-white">
                      {testimonial.author}
                    </div>
                    <div className="text-[#E0E6FA] text-sm">
                      {testimonial.role}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};
