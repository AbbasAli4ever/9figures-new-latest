"use client";

import { ArrowUpRightIcon } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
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
export const IntroSection = () => {
  const [introDone, setIntroDone] = useState(false);
  const isMobile = useIsMobile();
  const topPatternImages = [
    { src: "/group-2085663232.png", left: "left-0" },
    { src: "/group-2085663233.png", left: "left-[33.37%]" },
    { src: "/group-2085663234.png", left: "left-[66.60%]" },
  ];

  const decorativeCardsLeft = [
    {
      className:
        "top-[25%] md:top-[25%] lg:top-[12%] -left-[8%] sm:left-[0%] w-[90px] sm:w-[200px] md:w-[220px] lg:w-[240px] xl:w-auto h-auto",
      offsetX: -300,
      rotate: -45,
      opacity: 1,
      imageSrc: "/cardl1.png",
    },
    {
      className:
        "top-[40%] md:top-[48%] lg:top-[35%] -left-[8%] sm:left-[0%] w-[90px] sm:w-[200px] md:w-[220px] lg:w-[240px] xl:w-auto h-auto",
      offsetX: -350,
      rotate: 45,
      opacity: 1,
      imageSrc: "/cardl2.png",
    },
  ];

  const decorativeCardsRight = [
    {
      className:
        "top-[25%] md:top-[25%] lg:top-[9%] -right-[8%] sm:right-[0%] w-[90px] sm:w-[200px] md:w-[220px] lg:w-[240px] xl:w-auto h-auto",
      offsetX: 350,
      rotate: 30,
      opacity: 1,
      imageSrc: "/cardr1.png",
    },
    {
      className:
        "top-[40%] md:top-[48%] lg:top-[30%] -right-[8%] sm:right-[0%] w-[90px] sm:w-[200px] md:w-[220px] lg:w-[240px] xl:w-auto h-auto",
      offsetX: 400,
      rotate: -22,
      opacity: 1,
      imageSrc: "/cardr2.png",
    },
  ];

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

  return (
    <motion.section
      initial="hidden"
      animate="show"
      variants={staggerParent}
      className="
  relative w-full 
  min-h-[650px] sm:min-h-[100vh] lg:min-h-screen 
  bg-[#0c112a] 
  overflow-hidden
  flex items-start sm:items-center justify-center
"
    >
      {/* ====================================================== */}
      {/* 🔥 INTRO SPLASH – ONLY SHOWS LOGO FOR 1 SECOND */}
      {/* ====================================================== */}
      <AnimatePresence>
        {!introDone && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: -20 }} // 👈 Slightly above center
            exit={{ opacity: 0, y: -120 }} // 👈 Fade up and disappear
            transition={{ duration: 1 }}
            onAnimationComplete={() => {
              setTimeout(() => setIntroDone(true), 800);
            }}
            className="absolute inset-0 flex justify-center items-center z-[40]"
            style={{ backgroundColor: "#0c112a" }}
          >
            <motion.img
              src="/9figures.png"
              alt="Intro Logo"
              className="w-[200px] md:w-[300px]"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -80, scale: 1.1 }} // 👈 Fade + move up smoothly
              transition={{ duration: 1 }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ====================================================== */}
      {/* 🔥 MAIN CONTENT — HIDES UNTIL INTRO DONE */}
      {/* ====================================================== */}

      {introDone && (
        <>
          {/* TOP OVERLAY */}
          <div className="absolute top-0 left-0 w-full h-[909px] bg-[linear-gradient(182deg,rgba(12,17,42,1)_0%,rgba(12,17,42,0)_100%)] opacity-[0.78]" />

          {/* TOP PATTERN IMAGES */}
          <div className="absolute top-0 left-0 w-full h-[313px] opacity-20">
            {topPatternImages.map((image, index) => (
              <img
                key={index}
                className={`absolute w-[33.40%] h-[100%] top-0 ${image.left}`}
                alt="Group"
                src={image.src}
              />
            ))}
          </div>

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

          {/* LEFT DECORATIVE CARDS */}
          {[...decorativeCardsLeft, ...decorativeCardsRight].map(
            (card, index) => (
              <motion.img
                key={index}
                initial={{
                  x: isMobile ? (card.offsetX > 0 ? 300 : -300) : card.offsetX,
                  opacity: 0,
                }}
                animate={
                  isMobile
                    ? {
                        x: [
                          card.offsetX > 0 ? 300 : -300,
                          0,
                          0,
                          card.offsetX > 0 ? 300 : -300,
                        ],
                        opacity: [0, 1, 1, 0],
                      }
                    : { x: 0, opacity: card.opacity }
                }
                transition={
                  isMobile
                    ? {
                        duration: 3,
                        times: [0, 0.3, 0.7, 1],
                        ease: "easeInOut",
                      }
                    : { duration: 1.3, ease: "easeOut" }
                }
                className={`absolute rounded-xl ${card.className}`}
                style={{ transform: `rotate(${card.rotate}deg)` }}
                src={card.imageSrc}
              />
            ),
          )}

          {/* ====================================================== */}
          {/* 🔥 CENTER MAIN CONTENT (AFTER INTRO SPLASH) */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerParent}
            className="
    relative z-[10]
    flex flex-col items-center justify-center
    gap-6 lg:gap-14
    px-4 sm:px-6 lg:px-0
    py-4 sm:py-28 lg:py-0
    text-center
  "
          >
            {/* Heading */}
            <motion.h1
              variants={fadeUp}
              className="text-transparent text-[40px] md:text-[40px] font-[Outfit] lg:text-6xl text-center leading-[110%]"
            >
              <span className="font-medium text-[#dfe5f9] tracking-[-1.08px]">
                Full-Stack Growth Partner
              </span>
              <span className="font-medium text-[#dfe5f9] tracking-[-1.08px]">
                {" "}
                for <br /> eCom & DTC Brands, Helping <br />
              </span>
              <span className="font-[Playfair] font-semibold italic text-[#ffdd00] text-[24px] md:text-[40px] lg:text-[70px]">
                scale
              </span>
              <span className="font-normal font-[Playfair] italic text-[#dfe5f9] text-[24px] lg:text-[70px]">
                {" "}
                to 8
              </span>
              <span className="font-normal italic font-[Playfair] text-[#dfe5f9] text-xl">
                –
              </span>
              <span className="font-normal italic text-[#dfe5f9] font-[Playfair] text-[24px] lg:text-[70px]">
                9 figures
              </span>
            </motion.h1>

            {/* Paragraph */}
            <motion.p
              variants={fadeUp}
              className="text-dart-contente0e6fa font-[Outfit] text-[20px] md:text-[20px] lg:text-xl text-center px-4 lg:px-0 leading-[25px] sm:leading-[33px]"
            >
              Paid ads, scroll-stopping creatives, email, landing pages, and
              proven strategy <br />
              E-commerce growth delivered through clean, efficient, and
              high-performing processes
            </motion.p>

            {/* Button */}
            <motion.div variants={fadeUp}>
              <Button className="font-[Outfit] w-[223px] h-[50px] bg-e-9c-9-8e rounded-lg shadow-[4px_4px_0px_#ffffff] hover:bg-e-9c-9-8e/90">
                <span className="font-medium text-black text-[18px] lg:text-lg tracking-[-0.90px]">
                  Scale Up Call
                </span>
                <ArrowUpRightIcon className="w-5 h-5 ml-3 text-black" />
              </Button>
            </motion.div>
          </motion.div>
        </>
      )}
    </motion.section>
  );
};
