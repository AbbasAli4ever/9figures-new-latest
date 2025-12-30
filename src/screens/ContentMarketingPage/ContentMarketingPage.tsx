"use client";

import React, { useEffect, useState } from "react";
import { Header } from "@/components/Header";
import { FooterSection } from "../HomePage/sections/FooterSection";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowUpRightIcon } from "lucide-react";
import StrategiesServices from "./sections/StrategiesServices/StrategiesServices";
import { JoinBrand } from "../HomePage/sections/JoinBrands/JoinBrands";
import { CallToActionSection } from "../HomePage/sections/CallToActionSection";

export const ContentMarketingPage = (): JSX.Element => {
  const useIsMobile = () => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
      const check = () => setIsMobile(window.innerWidth < 768);
      check();
      window.addEventListener("resize", check);
      return () => window.removeEventListener("resize", check);
    }, []);

    return isMobile;
  };
  const [introDone, setIntroDone] = useState(true);
  // Fade + Move Up animation
  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  const staggerParent = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.25,
      },
    },
  };

  const isMobile = useIsMobile();
  const topPatternImages = [
    { src: "/group-2085663232.png", left: "left-0" },
    { src: "/group-2085663233.png", left: "left-[33.37%]" },
    { src: "/group-2085663234.png", left: "left-[66.60%]" },
  ];

  return (
    <div className="bg-[#0c112a] overflow-hidden w-full flex items-center justify-center relative">
      <Header />

      <main className="flex flex-col w-full items-center relative pt-20">
        <motion.section
          initial="hidden"
          animate="show"
          variants={staggerParent}
          className="
  relative w-full 
 lg:min-h-screen 
  bg-[#0c112a] 
  overflow-hidden
  flex items-center justify-center
"
        >
          {introDone && (
            <>
              {/* TOP OVERLAY */}

              {/* BACKGROUND MASK */}
              <img
                className="
  absolute bottom-0 left-1/2 -translate-x-1/2 
  w-full 
  h-[50vh] sm:h-[70vh] lg:h-[80vh]
"
                alt="Mask group"
                src="/mask-group.png"
              />

              {/* ====================================================== */}
              {/* 🔥 CENTER MAIN CONTENT (AFTER INTRO SPLASH) */}
              <motion.div
                initial="hidden"
                animate="show"
                variants={staggerParent}
                className="
    relative z-[50]
    flex flex-col items-center justify-center
    gap-3 lg:gap-6
    px-4 sm:px-6 lg:px-0
    py-24 sm:py-28 lg:py-0
    text-center
    w-full      
   
  "
              >
                {/* Heading */}
                <motion.h1
                  variants={fadeUp}
                  className="text-transparent text-[30px]  font-[Outfit] lg:text-[76px] text-center leading-[100%]"
                >
                  <span className="font-['Playfair_Display'] font-semibold italic text-[#ffdd00] ">
                    Growth
                  </span>
                  <span className="font-medium text-[#dfe5f9] tracking-[-1.08px]">
                    {" "}
                    with <br />
                  </span>

                  <span className="font-normal  text-[#dfe5f9] ">
                    a game plan
                  </span>
                </motion.h1>

                {/* Paragraph */}
                <motion.p
                  variants={fadeUp}
                  className="text-dart-contente0e6fa font-extralight  text-[13px] md:text-[20px] lg:text-[20px] text-center px-14 lg:px-0 leading-[20px] lg:leading-[33px] tracking-[-0.2px]"
                >
                  RSU looks at growth holistically—recommending a dynamic mix of
                  marketing and
                  <br /> product-led growth strategies, organizational design,
                  resourcing configurations, and
                  <br /> channels to explore. While growth is rarely tethered to
                  just one thing, we’re happy to
                  <br /> tackle one to-do at a time, or all together. Your call,
                  we’re flexible.
                </motion.p>

                {/* Button */}
                <motion.div variants={fadeUp}>
                  <Button className="font-[Outfit] px-6 py-5  mb-5 lg:px-14 lg:py-6 bg-e-9c-9-8e rounded-lg shadow-[4px_4px_0px_#ffffff] hover:bg-e-9c-9-8e/90">
                    <span className="font-extralight text-black text-[13px] lg:text-lg tracking-[-0.90px]">
                      Let's Chat
                    </span>
                    <ArrowUpRightIcon className="w-10 h-10 ml-2 text-black" />
                  </Button>
                </motion.div>
              </motion.div>
            </>
          )}
        </motion.section>
        <StrategiesServices />
        <JoinBrand />
        <CallToActionSection />
        <FooterSection />
      </main>
    </div>
  );
};
