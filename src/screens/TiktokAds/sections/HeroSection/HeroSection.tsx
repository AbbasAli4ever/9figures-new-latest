"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

const statsCards = [
  {
    id: "active-accounts",
    value: "410+",
    mobileValue: "411+",
    label: "Active Accounts",
    gradient:
      "bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]",
    hasAnimation: true,
    animatedDigits: [
      { values: ["4", "56", "7", "8"] },
      { values: ["1", "2", "3", "4", "56", "7", "8", "9"] },
      { values: ["1", "2", "3", "4", "56", "7", "8", "9"] },
    ],
    suffix: "+",
  },
  {
    id: "uptime",
    value: "99.9%",
    mobileValue: "99.9%",
    label: "Uptime",
    gradient:
      "bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]",
    hasAnimation: false,
  },
  {
    id: "ad-spend",
    value: "$741M+",
    mobileValue: "$141M+",
    label: "Ad Spend Managed",
    gradient:
      "bg-[linear-gradient(145deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]",
    hasAnimation: true,
    prefix: "$",
    animatedDigits: [
      { values: ["1", "2", "3", "4", "56", "7", "8", "9"] },
      { values: ["4", "56", "7", "8"] },
      { values: ["1", "2", "3", "4", "56", "7", "8", "9"] },
    ],
    suffix: "M+",
  },
  {
    id: "response-time",
    value: "<15MIN",
    mobileValue: "<15MIN",
    label: "Avg Response Time",
    gradient:
      "bg-[linear-gradient(145deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]",
    hasAnimation: false,
  },
];

const Logos = [
  { logo: "/MetaAssets/logo1.svg" },
  { logo: "/MetaAssets/logo2.svg" },
  { logo: "/MetaAssets/logo3.svg" },
  { logo: "/MetaAssets/logo4.svg" },
  { logo: "/MetaAssets/logo5.svg" },
];

export const HeroSection = (): JSX.Element => {
  return (
    <section className="flex flex-col items-center gap-8 md:gap-12 py-16 md:py-[100px] px-6 md:px-[100px] w-full relative bg-[#0C112A]">
      {/* Desktop Gradients */}

      <div className=" absolute md:block right-0 top-[600px] md:top-0 w-[200px] md:w-[372px] h-[300px] md:h-[584px] rounded-[26843500px] opacity-[0.704] bg-[rgba(152,16,250,0.30)] blur-[100px] md:blur-[199px] pointer-events-none"></div>
      <div className="absolute  md:block -left-48 md:-left-96 -top-12 md:-top-24 w-[600px] md:w-[1149px] h-[400px] md:h-[800px] rounded-[1149px] opacity-[0.56] [background:radial-gradient(50%_50%_at_50%_50%,#2062BA_0%,rgba(33,101,191,0)_100%)] blur-[30px] md:blur-[50px] pointer-events-none"></div>
      
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8 w-full max-w-7xl"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.15,
            },
          },
        }}
      >
        {statsCards.map((card, index) => (
          <motion.div
            key={card.id}
            variants={{
              hidden: { opacity: 0, y: 40, scale: 0.95 },
              visible: {
                opacity: 1,
                y: 0,
                scale: 1,
                transition: {
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                },
              },
            }}
            whileHover={{ y: -8, transition: { duration: 0.3 } }}
          >
            <Card
              className={`${card.gradient} max-sm:py-6 max-sm:px-4 shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] rounded-[20px] md:rounded-[30px] border-0`}
            >
              <CardContent className="flex flex-col items-start gap-2 md:gap-2 p-4 md:p-8">
                <div className="inline-flex items-center relative flex-[0_0_auto]">
                  {/* Mobile: Show static mobile values */}
                  <div className="md:hidden relative w-fit mt-[-1.00px] [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[40px] tracking-[0] leading-[32px] whitespace-nowrap">
                    {card.mobileValue}
                  </div>

                  {/* Desktop: Show animated values */}
                  <div className="hidden md:inline-flex items-center">
                    {card.prefix && (
                      <div className="relative w-fit mt-[-1.00px] [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                        {card.prefix}
                      </div>
                    )}
                    {card.hasAnimation && card.animatedDigits ? (
                      <div className="inline-flex items-center relative flex-[0_0_auto]">
                        {card.animatedDigits.map((digit, index) => (
                          <div
                            key={index}
                            className="relative w-9 h-[52px] overflow-hidden"
                          >
                            <div className="inline-flex flex-col items-start gap-3 relative">
                              {digit.values.map((value, valueIndex) => (
                                <div
                                  key={valueIndex}
                                  className={`relative w-9 ${valueIndex === 0 ? "mt-[-1.00px]" : ""} [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] text-center tracking-[0] leading-[52px]`}
                                >
                                  {value}
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="relative w-fit mt-[-1.00px] [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                        {card.value}
                      </div>
                    )}
                    {card.suffix && (
                      <div className="relative w-fit mt-[-1.00px] [font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                        {card.suffix}
                      </div>
                    )}
                  </div>
                </div>
                <p className="relative self-stretch [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-sm md:text-base tracking-[0] leading-[16px] md:leading-[19.2px]">
                  {card.label}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="relative w-full max-w-[811px] overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <div className="flex animate-marquee">
          {/* First set of logos */}
          <div className="flex shrink-0 items-center gap-10">
            {Logos.map((item, index) => (
              <Image
                key={`first-${index}`}
                src={item.logo}
                alt={`Logo ${index + 1}`}
                width={120}
                height={32}
                className="h-8 w-auto object-contain"
              />
            ))}
          </div>
          {/* Duplicate set for seamless loop */}
          <div className="flex shrink-0 items-center gap-10 ml-10">
            {Logos.map((item, index) => (
              <Image
                key={`second-${index}`}
                src={item.logo}
                alt={`Logo ${index + 1}`}
                width={120}
                height={32}
                className="h-8 w-auto object-contain"
              />
            ))}
          </div>
        </div>
      </motion.div>
      {/* LEFT FADE */}
  {/* <div className="pointer-events-none absolute left-0 top-0 right-0 bottom-0 h-full w-24 z-[500] bg-[#ffffff]"/> */}

  {/* RIGHT FADE */}
  {/* <div className="pointer-events-none absolute right-0 top-0 h-full w-24 z-20 bg-gradient-to-l from-black via-black/80 to-transparent" /> */}

    </section>
  );
};
