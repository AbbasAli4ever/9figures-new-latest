'use client'

import { ArrowUpRightIcon } from "lucide-react";
import React, { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const NavigationSection = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  // Utility to add card refs
  const addCardRef = (el: HTMLDivElement | null) => {
    if (el && !cardsRef.current.includes(el)) cardsRef.current.push(el);
  };

  useEffect(() => {
    if (!sectionRef.current || !h1Ref.current) return;

    const ctx = gsap.context(() => {
      // Animate heading words
      const words = gsap.utils.toArray<HTMLElement>(
        h1Ref.current!.querySelectorAll(".word")
      );
      gsap.set(words, { y: 80, opacity: 0 });
      gsap.to(words, {
        y: 0,
        opacity: 1,
        duration: 1.2, // slower for prominence
        ease: "back.out(1.7)",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });

      // Animate cards
      gsap.from(cardsRef.current, {
        y: 120,
        opacity: 0,
        duration: 1.2,
        ease: "back.out(1.7)",
        stagger: 0.5,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, []);

  return (
    <section
    id="case-studies"
      className="flex flex-col relative items-center justify-center gap-0 sm:gap-4 lg:gap-12 px-0 sm:px-[100px]  py-[150px] w-full"
      ref={sectionRef}
    >
      {/* Background Blur */}
      <div
        className="absolute block sm:hidden right-[-150px] top-[100px] h-[400px] w-[400px] blur-[70px] -z-999"
        style={{
          background:
            "radial-gradient(circle, rgba(26,75,145,1) 0%, rgba(2,22,57,0) 70%)",
        }}
      />

      {/* Heading */}
      <div className="flex flex-col w-full max-w-[960px] px-2 text-center mx-auto items-center gap-0 sm:gap-8">
        <h1
          ref={h1Ref}
          className="text-[32px] md:text-[40px] lg:text-[66px] font-bold text-[#c4c7d9] leading-[110%] font-[Outfit]"
        >
          <span className="inline-block overflow-hidden">
            <span className="word inline-block mr-2">Having</span>
            <span className="word inline-block mr-2">a</span>
            <span className="word inline-block mr-2">Full-Stack</span>
            <br />
            <span className="word inline-block mr-2 font-normal italic text-[#ffdd00] font-[Playfair]">
              Creative
            </span>
            <span className="word inline-block mr-2">Team..</span>
            <span className="word inline-block mr-2">Without</span>
            <span className="word inline-block mr-2">Any</span>
            <span className="word inline-block mr-2">of</span>
            <br />
            <span className="word inline-block mr-2 font-bold text-[#c4c7d9]">
              the
            </span>
            <span className="word inline-block mr-2 font-bold text-[#c4c7d9]">
              Downsides,
            </span>
            <span className="word inline-block mr-2 font-bold text-[#c4c7d9]">
              just
            </span>
            <span className="word inline-block mr-2 font-bold text-[#c4c7d9]">
              imagine
            </span>
          </span>
        </h1>
      </div>

      {/* Cards + Video Section */}
      <div className="flex flex-col xl:flex-row gap-4 sm:gap-8 ml-0">
        {/* Left Column */}
        <div
          ref={addCardRef}
          className="flex flex-col justify-center items-center sm:justify-start sm:items-start gap-2 sm:gap-14 px-8 sm:px-0"
        >
          {/* Main Card */}
          <Card className="rounded-[30px] border-0 bg-transparent shadow-none w-full max-w-[360px] lg:w-[392px] min-h-[179px]">
            <CardContent className="flex flex-col gap-4 px-0 py-4 sm:py-6">
              <div className="flex flex-col text-center gap-3 sm:gap-4 ml-0 z-10">
                <h2 className="font-h4-CARD text-[20px] md:text-[30px] text-dart-contentc5c8da lg:text-[length:var(--h4-CARD-font-size)] tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] w-[350px] sm:w-[400px]">
                  Videos, Designs, Copy. Zero time from you, all the results
                  from us.
                </h2>
                <p className="font-extralight text-dart-contentc5c8da text-[18px] md:text-[20px] lg:text-[length:var(--p3-font-size)] tracking-[var(--p3-letter-spacing)] leading-[var(--p3-line-height)]">
                  NineFigures test creatives, analyze performance, generate ideas, write
                  scripts, source talent, secure locations, shoot, edit—everything
                  bundled into one streamlined creative engine.
                </p>
              </div>

              <Button className="mt-1 ml-0 lg:ml-0 w-[226.41px] lg:w-full h-[50.77px] bg-e-9c-9-8e rounded-[8.12px] shadow-[4.06px_4.06px_0px_#ffffff] hover:bg-e-9c-9-8e/90 border-0 sm:self-start z-10">
                <div className="flex items-center justify-start gap-[12.18px]">
                  <span className="text-[16px] md:text-[18.3px] tracking-[-0.91px] [font-family:'Figtree',Helvetica] font-medium text-black leading-[normal]">
                    Scale Up Call
                  </span>
                  <ArrowUpRightIcon className="w-[18px] h-[18px] md:w-[20.31px] md:h-[20.31px] text-black" />
                </div>
              </Button>
            </CardContent>
          </Card>

          {/* Small Stat Card */}
          <Card className="ml-0 lg:ml-0 w-full md:[400px] h-[150px] lg:h-[179px] lg:w-[392px] rounded-[30px] border-0 shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]">
            <CardContent className="flex flex-row items-center justify-between p-8 h-full gap-4">
              <div className="flex flex-col gap-1">
                <div className="[font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[36px] sm:text-[44px] tracking-[-2.00px] leading-[44px] sm:leading-[52px] whitespace-nowrap">
                  3 DAYS
                </div>
                <div className="[font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-xs sm:text-sm tracking-[0] leading-[16.8px]">
                  Average Delivery Time
                </div>
              </div>
              <img className="w-[120px] h-[110px] sm:w-[137px] sm:h-[125px]" alt="Image" src="/image-12.png" />
            </CardContent>
          </Card>
        </div>

        {/* Middle Video */}
        <div ref={addCardRef} className="flex px-8 sm:px-0">
          <video
            className="w-full sm:w-[392px] h-[500px] rounded-[30px] object-cover"
            src="/girl.mp4"
            autoPlay
            loop
            muted
            playsInline
          />
        </div>

        {/* Right Column */}
        <div ref={addCardRef} className="flex flex-col gap-4 sm:gap-8 px-8 sm:px-0">
          <Card className="ml-0 lg:ml-0 w-full block sm:flex sm:flex-1 md:w-[400px] h-[150px] lg:h-[179px] lg:w-[392px] rounded-[30px] border-0 shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]">
            <CardContent className="flex flex-row items-center justify-between p-8 h-full">
              <div className="flex flex-col w-full sm:w-[220px]">
                <div className="flex items-center">
                  <div className="[font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                    $1.4M
                  </div>
                </div>
                <div className="[font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-sm tracking-[0] leading-[16.8px]">
                  Record Revenue From A Creative
                </div>
              </div>
              <img className="w-[80px] sm:w-[114px] h-[100px] sm:h-[147px]" alt="Image" src="/image-10.png" />
            </CardContent>
          </Card>

          <Card className="ml-0 lg:ml-0 w-full block sm:flex sm:flex-1 md:w-[400px] h-[150px] lg:h-[179px] lg:w-[392px] rounded-[30px] border-0 shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)]">
            <CardContent className="flex flex-row items-center justify-between p-8 h-full">
              <div className="flex flex-col w-full sm:w-[220px]">
                <div className="flex items-center">
                  <div className="[font-family:'Unbounded',Helvetica] font-medium text-e-9c-9-8e text-[30px] lg:text-[44px] tracking-[0] leading-[52px] whitespace-nowrap">
                    145640
                  </div>
                </div>
                <div className="[font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-sm tracking-[0] leading-[16.8px]">
                  Creative Produced Since 2020
                </div>
              </div>
              <img className="w-[80px] sm:w-[114px] h-[90px] sm:h-[147px]" alt="Image" src="/image-11.png" />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
