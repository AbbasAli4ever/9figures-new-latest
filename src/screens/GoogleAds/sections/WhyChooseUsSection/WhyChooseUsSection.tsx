"use client";

import { Card, CardContent } from "../../../../components/ui/card";
import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { Draggable } from "gsap/dist/Draggable";


const targetAudiences = [
  {
    title: "Marketing & Performance Agencies",
    description: "Running campaigns for multiple clients",
    backgroundImage: "url(../GoogleAssets/frame-2147224712.png)",
  },
  {
    title: "Media Buyers",
    description: "Managing high-volume ad accounts",
    backgroundImage: "url(../GoogleAssets/frame-2147224713.png)",
  },
  {
    title: "E-commerce\nBrands",
    description: "Scaling paid traffic profitably",
    backgroundImage: "url(../GoogleAssets/frame-2147224714.png)",
  },
  {
    title: "High-Budget\nAdvertisers",
    description: "Need reliable infrastructure",
    backgroundImage: "url(../GoogleAssets/frame-2147224715.png)",
  },
  {
    title: "Businesses Tired of Suspensions",
    description: "Looking for account stability",
    backgroundImage: "url(../GoogleAssets/frame-2147224716.png)",
  },
];

export const WhyChooseUsSection = (): JSX.Element => {
  const containerRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLDivElement>(null);
  const duplicatedAudiences = [...targetAudiences, ...targetAudiences,...targetAudiences, ...targetAudiences,...targetAudiences, ...targetAudiences];

  // useEffect(() => {
  //   if (typeof window === "undefined") return;

  //   gsap.registerPlugin(Draggable);

  //   const container = containerRef.current;
  //   const slider = sliderRef.current;

  //   if (!container || !slider) return;

  //   const getMaxScroll = () => {
  //     return -(slider.scrollWidth - container.offsetWidth);
  //   };

  //   Draggable.create(slider, {
  //     type: "x",
  //     bounds: {
  //       minX: getMaxScroll(),
  //       maxX: 0,
  //     },
  //     inertia: true,
  //     edgeResistance: 0.65,
  //     onDrag: function() {
  //       gsap.set(slider, { x: this.x });
  //     },
  //   });

  //   return () => {
  //     Draggable.get(slider)?.kill();
  //   };
  // }, []);

  useEffect(() => {
  if (!sliderRef.current || !containerRef.current) return;

  const slider = sliderRef.current;
  const container = containerRef.current;

  const totalScroll = slider.scrollWidth;

  // Exit if slider fits container
  if (totalScroll <= container.offsetWidth) return;


  const autoSlide = gsap.to(slider, {
    x: -totalScroll,     // slide left by original width
    duration: 100,         // adjust speed
    ease: "linear",       // smooth
    repeat: -1,           // infinite
  });

  const handleMouseEnter = () => autoSlide.pause();
  const handleMouseLeave = () => autoSlide.play();

  container.addEventListener("mouseenter", handleMouseEnter);
  container.addEventListener("mouseleave", handleMouseLeave);

  // Cleanup
  return () => {
    autoSlide.kill();
    container.removeEventListener("mouseenter", handleMouseEnter);
    container.removeEventListener("mouseleave", handleMouseLeave);
  };

}, []);



  return (
    <section className="flex flex-col w-full items-center gap-12 px-4 sm:px-6 lg:px-10 xl:px-[100px] py-16 sm:py-20 xl:py-[150px] relative">
      <div className="hidden xl:block absolute top-[98px] left-[-280px] w-[780px] h-[584px] rounded-[390px/292px] rotate-90 shadow-[-31px_31px_96px_#0212311a,-123px_123px_174px_#02123117,-277px_277px_235px_#0212310d,-492px_492px_250px_#02123103,-769px_769px_250px_transparent] blur-[50px] [background:radial-gradient(50%_50%_at_50%_50%,rgba(32,98,186,1)_0%,rgba(33,101,191,0)_100%)] opacity-50 pointer-events-none" />

      <div className="flex flex-col items-center justify-center gap-4 relative w-full">
        <div className="flex flex-col items-center gap-8 relative w-full">
          <header className="flex flex-col items-center gap-4 relative w-full" data-aos="fade-up">
            <h2 className="relative w-full [font-family:'Outfit',Helvetica] font-normal text-dart-contentc5c8da text-[32px] sm:text-[66px] text-center tracking-[0] leading-[32px] sm:leading-[66px]">
              <span className="font-bold text-[#C4C7D9] leading-[32px] sm:leading-[72.6px]">
                Precision{" "}
              </span>
              <span className="[font-family:'Playfair_Display',Helvetica] font-semibold italic text-[#FFDD00] leading-[32px] sm:leading-[72.6px]">
                Accounts
              </span>
              <span className="font-bold text-[#C4C7D9] leading-[32px] sm:leading-[72.6px]">
                {" "}
                for
                <br />
                Serious Advertisers
              </span>
            </h2>
          </header>
        </div>

        <p data-aos="fade-up" className="relative max-w-[682px] font-p2 font-[number:var(--p2-font-weight)] text-[#fffefe99] text-[15px] sm:text-[length:var(--p2-font-size)] text-center tracking-[var(--p2-letter-spacing)] leading-[var(--p2-line-height)] [font-style:var(--p2-font-style)]">
          Secure, verified, and ready to scale. Our premium accounts provide the
          foundation for agencies and brands to dominate the auction without
          technical bottlenecks.
        </p>
      </div>

      <div ref={containerRef} className="relative w-full overflow-hidden" data-aos="fade-up" data-aos-delay="100">
        <div ref={sliderRef} className="flex items-center gap-8 w-max relative z-10">
          {duplicatedAudiences.map((audience, index) => (
            <Card
              key={index}
              className="relative min-w-[280px] sm:min-w-[320px] md:min-w-[360px] h-[420px] sm:h-[460px] lg:h-[480px] rounded-[20px] overflow-hidden border-0 [background:linear-gradient(0deg,rgba(255,255,255,1)_0%,rgba(255,255,255,1)_100%)]"
              style={{
                backgroundImage: `${audience.backgroundImage}, linear-gradient(0deg,rgba(255,255,255,1) 0%,rgba(255,255,255,1) 100%)`,
                backgroundPosition: "50% 50%",
                backgroundSize: "cover",
              }}
            >
              <CardContent className="absolute left-1/2 bottom-5 -translate-x-1/2 flex w-[95%] sm:w-full max-w-[340px] h-[80px] sm:h-[95px] items-start justify-center gap-2.5 pt-[60px] pb-6 px-4 sm:px-6 bg-[#dfe5f91a] rounded-[30px] shadow-[6px_9px_24px_#0809161a,23px_36px_43px_#08091617,51px_82px_58px_#0809160d,91px_145px_69px_#08091603,142px_227px_75px_transparent,inset_-4px_17px_69px_#ffffff40] backdrop-blur-[11px] backdrop-brightness-[100%] [-webkit-backdrop-filter:blur(11px)_brightness(100%)] p-0">
                <p className="absolute bottom-4 flex-1 mt-[-1.00px] [font-family:'Outfit',Helvetica] font-medium text-dart-contente0e6fa text-sm sm:text-base text-center tracking-[0] leading-6">
                  {audience.description}
                </p>

                <div className="flex w-[90%] sm:w-full max-w-[320px] h-[70px] sm:h-[80px] items-center justify-center gap-4 p-3 absolute top-[-34px] left-1/2 -translate-x-1/2 bg-[#EFFB81] rounded-[20px]">
                  <h3 className="relative w-full mt-[-1.00px] font-h4-CARD font-[number:var(--h4-CARD-font-weight)] text-headings text-[18px] sm:text-[length:var(--h4-CARD-font-size)] text-center tracking-[var(--h4-CARD-letter-spacing)] leading-[var(--h4-CARD-line-height)] [font-style:var(--h4-CARD-font-style)] whitespace-pre-line">
                    {audience.title}
                  </h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      {/* Fades outside container */}
      {/* <div className="absolute left-0 top-0 h-full w-20 z-50 pointer-events-none bg-gradient-to-r from-black/95 to-transparent" />
      <div className="absolute right-0 top-0 h-full w-20 z-50 pointer-events-none bg-gradient-to-l from-black/95 to-transparent" /> */}

    </section>
  );
};