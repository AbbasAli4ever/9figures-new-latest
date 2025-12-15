"use client";

import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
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
  index: number;
  total: number;
  progress: number;
  hasFinished: boolean;
}

export const StackedCard = ({
  item,
  index,
  total,
  progress,
  hasFinished,
}: StackedCardProps) => {
  const cardStart = index / total;
  const cardEnd = (index + 1) / total;

  let localProgress = 0;

  if (progress >= cardStart && progress <= cardEnd) {
    localProgress = (progress - cardStart) / (cardEnd - cardStart);
  } else if (progress > cardEnd) {
    localProgress = 1;
  }

  const scale = hasFinished ? 1 - index * 0.05 : 1 - localProgress * 0.05;
  const translateY = hasFinished ? -index * 30 : -localProgress * 30;
  const opacity =
    localProgress < 0.9 ? 1 : 1 - (localProgress - 0.9) / 0.1;

  return (
    <div
      className="absolute inset-0 flex items-center mt-[40%] lg:mt-[2%] justify-center transition-all duration-200"
      style={{
        transform: `translate3d(0, ${translateY}px, 0) scale(${scale})`,
        opacity,
        zIndex: total - index,
        willChange: "transform, opacity",
      }}
    >
      <Card
        className={`${item.bgColor} relative w-full max-w-[340px] h-auto
        sm:max-w-[480px] sm:h-[560px]
        md:max-w-[700px] md:h-[420px]
        lg:max-w-[1200px] lg:h-[550px]
        xl:h-[596px]
        px-6 py-6 sm:px-8 sm:py-10 md:px-12 lg:px-20 lg:py-12
        rounded-[24px] sm:rounded-[32px] lg:rounded-[50px]
        border-0 overflow-hidden shadow-2xl`}
      >
        {/* Soft vertical highlight (optional, matches screenshot vibe) */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/5 via-white/10 to-white/5 pointer-events-none" />

        <CardContent className="relative p-0 flex flex-col md:flex-row h-full gap-6 md:gap-8 lg:gap-12">
          
          {/* Large Background Number */}
          <div
            className="absolute top-[-60px] sm:top-[-80px] md:top-[-100px] lg:top-[calc(50%_-_375px)]
            left-[-30px] sm:left-[-40px] md:left-[-60px] lg:left-[-115px]
            text-white opacity-10 font-bold
            text-[160px] sm:text-[220px] md:text-[260px] lg:text-[380px]
            leading-none"
            style={{ fontFamily: "'Outfit', Helvetica" }}
          >
            {item.id}
          </div>

          {/* ================= TEXT CONTENT ================= */}
          <div className="relative z-10 flex flex-col items-start w-full md:w-[55%] gap-4 sm:gap-6 lg:gap-10">
            
            <h3
              className={`${item.titleColor} font-bold whitespace-pre-line
              text-[22px] sm:text-[36px] md:text-[38px] lg:text-[48px]
              leading-[26px] sm:leading-[40px] lg:leading-[54px]`}
              style={{ fontFamily: "'Outfit', Helvetica" }}
            >
              {item.title}
            </h3>

            <p
              className={`w-full max-w-[95%] ${item.textColor}
              text-[14px] sm:text-[15px] md:text-[16px] lg:text-[20px]
              leading-[22px] sm:leading-[24px] lg:leading-[28px]`}
              style={{ fontFamily: "'Outfit', Helvetica" }}
            >
              {item.description}
            </p>

            {/* ============ MOBILE IMAGE (EMBEDDED) ============ */}
            <div className="block md:hidden w-full">
              <div className="bg-white rounded-[16px] overflow-hidden shadow-lg">
                <img
                  src={item.image}
                  alt={`Gallery item ${item.id}`}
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
              <span className="flex items-center justify-center gap-2 lg:gap-3">
                Scale Up Call
                <ArrowUpRight className="w-4 h-4 lg:w-[20px] lg:h-[20px]" />
              </span>
            </Button>
          </div>

          {/* ============ DESKTOP FLOATING IMAGE ============ */}
          <div
            className={`hidden md:flex absolute ${item.CardBGColor}
            shadow-[0px_0px_30px_rgba(7,42,63,0.2)]
            lg:shadow-[0px_0px_80px_rgba(7,42,63,0.2)]
            w-[240px] lg:w-[480px] xl:w-[589px]
            p-[12px] lg:p-[15px]
            bottom-[-20px] right-[-40px]
            lg:top-[153px] lg:right-[60px]
            xl:-right-[94px]
            rounded-[12px] lg:rounded-[18px]
            rotate-[-10deg] lg:rotate-[-15deg]`}
          >
            <div className="relative bg-white w-full overflow-hidden h-[180px] lg:h-[260px] xl:h-[316px] rounded-[8px] lg:rounded-[12px]">
              <img
                src={item.image}
                alt={`Gallery item ${item.id}`}
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

        </CardContent>
      </Card>
    </div>
  );
};
