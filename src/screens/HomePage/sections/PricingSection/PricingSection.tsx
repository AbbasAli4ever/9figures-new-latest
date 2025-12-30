"use client";

import React, { useRef, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, useAnimation, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const successStories = [
  {
    imagePosition: "top",
    imageSrc: "/rectangle-1694.png",
    imageRounded: "rounded-[20px_20px_12px_12px] lg:rounded-[30px_30px_16px_16px]",
    cardBg: "bg-[#823be7]",
    cardRounded: "rounded-[12px_12px_20px_20px] lg:rounded-[16px_16px_30px_30px]",
    logoBg: "bg-[#2c0b5a]",
    logoSrc: "/image-15.png",
    logoWidth: "w-[59px]",
    logoHeight: "h-[30px]",
    text: "From spending $45k/month to $250k/ month while lowering nCAC by 60-70% in 60 days.",
    textColor: "text-white",
  },
  {
    imagePosition: "bottom",
    imageSrc: "/rectangle-1694-1.png",
    imageRounded: "rounded-[20px_20px_12px_12px] lg:rounded-[30px_30px_16px_16px]",
    cardBg: "bg-[#4187fb]",
    cardRounded: "rounded-[12px_12px_20px_20px] lg:rounded-[30px_30px_16px_16px]",
    logoBg: "bg-[#022663]",
    logoSrc: "/image-317.png",
    logoWidth: "w-[105px]",
    logoHeight: "h-10",
    text: "From $35k/month to $211k/month in 2 months.",
    textColor: "text-white",
  },
  {
    imagePosition: "top",
    imageSrc: "/rectangle-1694-2.png",
    imageRounded: "rounded-[20px_20px_12px_12px] lg:rounded-[30px_30px_16px_16px]",
    cardBg: "bg-[#f0fb88]",
    cardRounded: "rounded-[12px_12px_20px_20px] lg:rounded-[16px_16px_30px_30px]",
    logoBg: "bg-[#596203]",
    logoSrc: "/image-316.png",
    logoWidth: "w-[282px]",
    logoHeight: "h-[49px]",
    text: "From $0 to $670k/month in 14 months for a US supplement brand.",
    textColor: "text-headings",
  },
];

export const PricingSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);
  const controls = useAnimation();
  const isInView = useInView(sectionRef, { once: true, margin: "-100px 0px" });

  // Framer Motion heading animation
  const headingVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  // Framer Motion card animation
  const cardVariant = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.2, duration: 0.8 },
    }),
  };

  // Trigger Framer Motion heading animation
  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  // GSAP ScrollTrigger for heading words
  useEffect(() => {
    if (!sectionRef.current || !headingRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(
        headingRef.current!.querySelectorAll(".word")
      );
      gsap.set(words, { y: 60, opacity: 0 });

      gsap.to(words, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // GSAP ScrollTrigger for cards
  useEffect(() => {
    if (!cardsRef.current.length) return;

    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current, {
        y: 100,
        opacity: 0,
        duration: 1,
        ease: "power4.out",
        stagger: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
    id="case-studies"
      className="flex flex-col relative items-center justify-center gap-8 lg:gap-12 px-0 lg:px-[100px] py-0 lg:py-[150px] w-full"
      ref={sectionRef}
    >
      {/* Heading */}
      <motion.div
        initial="hidden"
        animate={controls}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
        className="flex flex-col items-center justify-center gap-3 lg:gap-4 w-full max-w-[1240px] px-4"
      >
        <motion.h2
          ref={headingRef}
          className="font-bold text-transparent text-[32px] sm:text-[32px] lg:text-[66px] text-center leading-[110%]"
        >
          <span className="inline-block overflow-hidden">
            <span className="word inline-block font-[Playfair] font-normal italic text-[#ffdd00] mr-2">
              Success
            </span>
            <span className="word inline-block font-[Outfit] font-medium text-white">
              Stories
            </span>
          </span>
        </motion.h2>
        <motion.p
          variants={headingVariant}
          className="w-full font-light max-w-[682px] text-[18px] sm:text-[16px] lg:text-[20px] text-[#fffefe99] text-center"
        >
          We let results speak for themselves.
        </motion.p>
      </motion.div>

      {/* Cards */}
      <div className="flex flex-col z-10 xl:flex-row w-full max-w-[1240px] items-stretch gap-4 lg:gap-8 px-4 lg:px-0">
        {successStories.map((story, index) => (
          <div
            key={index}
            ref={(el) => el && cardsRef.current.push(el)}
            className="flex flex-col items-center gap-3 lg:gap-4 flex-1 w-full"
          >
            {story.imagePosition === "top" && (
              <img
                className={`w-full h-[450px] lg:h-[500px] ${story.imageRounded} object-cover`}
                alt="Success story"
                src={story.imageSrc}
              />
            )}

            <Card
              className={`${story.cardBg} ${story.cardRounded} border-0 shadow-none w-full h-[180px] xl:w-full max-w-full min-h-[160px] sm:min-h-[180px] lg:min-h-[200px]`}
            >
              <CardContent className="flex flex-col justify-start items-start gap-3 md:gap-4 lg:gap-4 p-4 sm:p-4 md:p-5 lg:p-6 h-full">
                <div
                  className={`inline-flex flex-col h-12 items-center justify-center gap-2.5 px-3 sm:px-4 lg:px-5 py-0 ${story.logoBg} rounded-[20px_0px_20px_0px] sm:rounded-[25px_0px_25px_0px] lg:rounded-[30px_0px_30px_0px] self-start`}
                >
                  <img
                    className={`${story.logoWidth} ${story.logoHeight} object-contain`}
                    alt="Brand logo"
                    src={story.logoSrc}
                  />
                </div>

                <p
                  className={`text-md md:text-[18px] lg:text-[20px] font-medium ${story.textColor} leading-[1.5] w-full break-words text-left`}
                >
                  {story.text}
                </p>
              </CardContent>
            </Card>

            {story.imagePosition === "bottom" && (
              <img
                className={`w-full h-[450px] lg:h-[500px] ${story.imageRounded} object-cover`}
                alt="Success story"
                src={story.imageSrc}
              />
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
