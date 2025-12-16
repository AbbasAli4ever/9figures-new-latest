"use client";

import React, { useEffect, useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, useInView } from "framer-motion";
import NumberFlow from "@number-flow/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

import gsap from "gsap";

const counterData = [
  {
    values: [7485743, 7847878, 3748384, 6736983, 8437632],
    description: "Revenue Generated For\nclients Since 2023",
  },
  {
    values: [6374373, 8374898, 6736487, 4363564, 7467334],
    description: "Record Revenue\nfrom A Single Creative",
  },
  {
    values: [4676365, 9348734, 1378745, 6372673, 9378466],
    description: "Creatives Produced\nsince 2023",
  },
];

export const FeaturesSection = (): JSX.Element => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const headingRef = useRef<HTMLHeadingElement>(null);
const cardsRef = useRef<HTMLDivElement[]>([]);

  const [currentValues, setCurrentValues] = useState(
    counterData.map((counter) => counter.values[0])
  );
  useEffect(() => {
    if (!sectionRef.current || !headingRef.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(
        headingRef.current!.querySelectorAll(".word")
      );

      // Start hidden
      gsap.set(words, {
        y: 80,
        opacity: 0,
      });

      gsap.to(words, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: sectionRef.current, // 👈 KEY FIX
          start: "top 75%",
          toggleActions: "play none none none",
          once: true, // 👈 runs only when entering view
        },
      });
    }, sectionRef);

    // VERY IMPORTANT for Next.js hydration
    ScrollTrigger.refresh();

    return () => ctx.revert();
  }, []);
useEffect(() => {
  if (!sectionRef.current) return;

  const ctx = gsap.context(() => {
    // Animate heading words (already there)
    const words = gsap.utils.toArray<HTMLElement>(
      headingRef.current!.querySelectorAll(".word")
    );

    gsap.set(words, { y: 80, opacity: 0 });
    gsap.to(words, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.12,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none none",
        once: true,
      },
    });

    // Animate cards from bottom
    gsap.from(cardsRef.current, {
      y: 80,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      stagger: 0.3,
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
  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setCurrentValues((prev) =>
        prev.map((_, index) => {
          const values = counterData[index].values;
          const currentIdx = values.indexOf(prev[index]);
          const nextIdx = (currentIdx + 1) % values.length;
          return values[nextIdx];
        })
      );
    }, 3000); // Change values every 3 seconds

    return () => clearInterval(interval);
  }, [isInView]);
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.35, // wait before next card starts
      },
    },
  };

  const cardVariants = {
    hidden: {
      y: 80,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.9,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="flex flex-col items-center gap-4 sm:gap-14  pb-[20px] lg:py-[150px] w-full px-6"
    >
      <div className="absolute hidden sm:block -right-[200px]   h-[400px] w-[400px] bg-[#1A4B91] blur-[100px] "></div>

      {/* Right gradient */}
      <div className="absolute hidden sm:black  -left-[200px]   h-[400px] w-[400px] bg-[#1A4B91] blur-[100px] "></div>

      <div className="flex flex-col items-center justify-center gap-4 w-full">
        <h1
          ref={headingRef}
          className="font-bold text-[#dfe5f9] text-[32px] lg:text-[66px] text-center leading-[110%]"
        >
          <span className="block overflow-hidden  text-[32px]  lg:text-[44px]">
            <span className="word inline-block mr-2">We</span>
            <span className="word inline-block mr-2">Exist</span>
            <span className="word inline-block mr-2">to</span>
            <span className="word inline-block mr-2">Make.</span>
          </span>
          <span className="block overflow-hidden">
            <span className="word inline-block mr-2">Your</span>
            <span className="word inline-block mr-2">Metrics</span>
            <span className="word inline-block text-[#FFDD00] italic font-[Playfair]">
              Vroom
            </span>
          </span>
        </h1>

        <motion.p
          className="max-w-[314px] lg:max-w-[682px] text-[20px] sm:text-[20px] font-light text-[#fffefe99] text-center tracking-0 sm:tracking-[1.5px] leading-[110%] lg:leading-[1.5rem]"
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        >
          Everything else is pretty much background noise
        </motion.p>
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-3 sm:gap-8 w-full lg:w-auto"
      >
        {counterData.map((counter, counterIndex) => (
  <div
    key={counterIndex}
    ref={(el) => {
      if (el) cardsRef.current[counterIndex] = el;
    }}
  >
    <Card className="w-[90vw] sm:w-[392px] lg:w-[350px] rounded-[30px] shadow-[5px_2px_12px_#0000001a,20px_8px_22px_#00000017,45px_19px_29px_#0000000d,80px_34px_35px_#00000003,125px_53px_38px_transparent] bg-[linear-gradient(153deg,rgba(56,69,104,1)_0%,rgba(26,75,145,1)_100%)] border-0">
      <CardContent className="flex flex-col items-start gap-2 p-4 lg:p-8">
        <div className="min-w-[200px] lg:min-w-[250px]">
          <NumberFlow
            prefix="$"
            value={currentValues[counterIndex]}
            format={{ notation: "standard", useGrouping: false }}
            className="font-medium text-yellow-400 text-[40px] lg:text-[44px] tabular-nums"
            transformTiming={{ duration: 800, easing: "ease-out" }}
          />
        </div>
        <p className="font-medium text-[#e0e6fa] text-[16px] whitespace-pre-line">
          {counter.description}
        </p>
      </CardContent>
    </Card>
  </div>
))}


      </motion.div>
    </section>
  );
};
