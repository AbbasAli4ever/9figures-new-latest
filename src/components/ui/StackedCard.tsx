"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

interface GalleryItem {
  id: number;
  title: string;
  description: string;
  bgColor: string;
  textColor: string;
  image: string;
  titleColor: string;
  CardBGColor: string;
}

interface StackedCardProps {
  item: GalleryItem;
}

export const StackedCard = ({ item }: StackedCardProps) => {
  return (
    // 👇 Full viewport wrapper (GSAP animates THIS)
    <div className="w-full h-screen flex items-center justify-center will-change-transform">
      <Card
        className={`${item.bgColor} relative w-full max-w-[340px]
        sm:max-w-[480px]
        md:max-w-[700px]
        lg:max-w-[1200px]
        xl:h-[596px]
        px-6 py-6 sm:px-8 sm:py-10 md:px-12 lg:px-20 lg:py-12
        rounded-[24px] sm:rounded-[32px] lg:rounded-[50px]
        border-0 overflow-hidden shadow-2xl`}
      >
        {/* Soft highlight */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5 pointer-events-none" />

        <CardContent className="relative p-0 flex flex-col md:flex-row h-full gap-6 md:gap-8 lg:gap-12">

          {/* ===== Background Number ===== */}
          <div
            className="absolute top-[-60px] sm:top-[-80px] md:top-[-100px]
            lg:top-[calc(50%_-_375px)]
            left-[-30px] sm:left-[-40px] md:left-[-60px] lg:left-[-115px]
            text-white opacity-10 font-bold
            text-[160px] sm:text-[220px] md:text-[260px] lg:text-[380px]
            leading-none select-none"
            style={{ fontFamily: "'Outfit', Helvetica" }}
          >
            {item.id}
          </div>

          {/* ===== TEXT CONTENT ===== */}
          <div className="relative z-10 flex flex-col w-full md:w-[55%] gap-4 sm:gap-6 lg:gap-10">
            <h3
              className={`${item.titleColor} font-bold whitespace-pre-line
              text-[22px] sm:text-[36px] md:text-[38px] lg:text-[48px]
              leading-[26px] sm:leading-[40px] lg:leading-[54px]`}
              style={{ fontFamily: "'Outfit', Helvetica" }}
            >
              {item.title}
            </h3>

            <p
              className={`${item.textColor} max-w-[95%]
              text-[14px] sm:text-[15px] md:text-[16px] lg:text-[20px]
              leading-[22px] sm:leading-[24px] lg:leading-[28px]`}
              style={{ fontFamily: "'Outfit', Helvetica" }}
            >
              {item.description}
            </p>

            {/* ===== MOBILE IMAGE ===== */}
            <div className="block md:hidden">
              <div className="bg-white rounded-[16px] overflow-hidden shadow-lg">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[180px] object-cover"
                />
              </div>
            </div>

            <Button
              className="mt-2 bg-[#FFDD00] hover:bg-[#e9c98e]/90 text-black font-medium
              w-full sm:w-[180px] md:w-[200px] lg:w-[226px]
              h-[42px] lg:h-[51px]
              rounded-[8px] text-[14px] lg:text-[18px]
              tracking-[-0.5px] lg:tracking-[-0.9px]
              shadow-[2px_2px_0px_#ffffff] lg:shadow-[4px_4px_0px_#ffffff]"
            >
              <span className="flex items-center gap-2 lg:gap-3">
                Scale Up Call
                <ArrowUpRight className="w-4 h-4 lg:w-[20px] lg:h-[20px]" />
              </span>
            </Button>
          </div>

          {/* ===== DESKTOP FLOATING IMAGE ===== */}
          <div
            className={`hidden md:flex absolute ${item.CardBGColor}
            shadow-[0_0_30px_rgba(7,42,63,0.2)]
            lg:shadow-[0_0_80px_rgba(7,42,63,0.2)]
            w-[240px] lg:w-[480px] xl:w-[589px]
            p-[12px] lg:p-[15px]
            bottom-[-20px] right-[-40px]
            lg:top-[153px] lg:right-[60px]
            xl:-right-[94px]
            rounded-[12px] lg:rounded-[18px]
            rotate-[-10deg] lg:rotate-[-15deg]`}
          >
            <div className="relative bg-white w-full h-[180px] lg:h-[260px] xl:h-[316px] rounded-[8px] lg:rounded-[12px] overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
