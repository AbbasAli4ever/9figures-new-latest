"use client";
import { useRef, useEffect, useState } from "react";
import { StackedCard } from "../../../../components/ui/StackedCard";
import { motion, useInView } from "framer-motion";
const galleryItems = [
  {
    id: 1,
    title: "Strategy,\nHandled",
    description:
      "Your dedicated CMO who's driven by problem solving. While connecting the dots between departments.",
    bgColor: "bg-[#4187fb]",
    textColor: "text-[#E0E6FA]",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1.png",
    titleColor: "text-white",
    CardBGColor: "bg-[#609cff]",
  },
  {
    id: 2,
    title: "Media Buying,\nOptimized",
    description:
      "A numbers game based on creatives. Seamless processes for communication between creatives and ad buyers.",
    bgColor: "bg-[#FCBD31]",
    textColor: "text-[#48494B]",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1-1.png",
    titleColor: "text-black",
    CardBGColor: "bg-[#FDF0AC]",
  },
  {
    id: 3,
    title: "Creatives,\nProduced",
    description:
      "Forget scripting, briefing, management, reviewals. We take care of everything.",
    bgColor: "bg-[#f85420]",
    textColor: "text-[#e0e6fa]",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1-2.png",
    titleColor: "text-white",
    CardBGColor: "bg-[#fb926e]",
  },
  {
    id: 4,
    title: "Email\nMarketing, Sorted",
    description:
      "Email strategy, automations, campaigns, email copy & design -- all focused on generating more revenue.",
    bgColor: "bg-[#823be7]",
    textColor: "text-[#e0e6fa]",
    image: "/group-691314586-107da02c-a9e4-440c-a29c-f2f5e292e67e-1-3.png",
    titleColor: "text-white",
    CardBGColor: "bg-[#b386f4]",
  },
];

export const GallerySection = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const [isSticky, setIsSticky] = useState(false);
  const [hasFinished, setHasFinished] = useState(false);
  const [isHeadingInView, setIsHeadingInView] = useState(false);
const headingRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(headingRef, { once: true });
  useEffect(() => {
    if (!sectionRef.current) return;

    let ticking = false;

    const handleScroll = () => {
      if (!sectionRef.current) return;

      if (!ticking) {
        requestAnimationFrame(() => {
          const el = sectionRef.current;
          if (!el) return;

          const rect = el.getBoundingClientRect();
          const windowHeight = window.innerHeight;
          const totalScroll = el.offsetHeight - windowHeight;

          if (totalScroll <= 0) {
            setScrollProgress(0);
            ticking = false;
            return;
          }

          const progress = Math.min(Math.max(-rect.top / totalScroll, 0), 1);

          setScrollProgress(progress);
          ticking = false;
        });

        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;
      const windowHeight = window.innerHeight;

      // Check if heading is in view
      if (headingRef.current) {
        const headingRect = headingRef.current.getBoundingClientRect();
        setIsHeadingInView(headingRect.top < windowHeight * 0.8);
      }

      // Section should be sticky when it reaches the top
      if (sectionTop <= 0 && sectionBottom > windowHeight) {
        setIsSticky(true);
        setHasFinished(false);
      }
      // Section has finished, cards should stay at final position
      else if (sectionBottom <= windowHeight) {
        setIsSticky(false);
        setHasFinished(true);
      }
      // Section hasn't reached sticky position yet
      else {
        setIsSticky(false);
        setHasFinished(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full -mt-[120px] sm:mt-[100px]"
      style={{ height: `${(galleryItems.length + 1) * 100}vh` }}
    >
      <div
      ref={headingRef}
      className="absolute top-[200px] sm:top-[-183px] left-0 right-0 flex justify-center px-4 z-10"
    >
      <div className="flex flex-col w-full max-w-[340px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[672px] items-center gap-3 sm:gap-4">
        <motion.h2
          className="self-stretch font-bold text-transparent text-[32px] lg:text-[66px] text-center tracking-[0] leading-[110%]"
          style={{ fontFamily: "'Outfit', Helvetica" }}
          initial={{ y: 60, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <span className="font-bold text-white">Full </span>
          <span
            className="font-semibold italic text-[#ffdd00]"
            style={{ fontFamily: "'Playfair Display', Helvetica" }}
          >
            Circle <br className="hidden sm:block" />
          </span>
          <span className="font-bold text-white"> Performance</span>
        </motion.h2>

        <motion.p
          className="self-stretch font-normal text-[#fffefe99] text-[20px]  lg:text-[20px] text-center leading-[20px] sm:leading-[24px] md:leading-[26px] lg:leading-[28px]"
          style={{ fontFamily: "'Outfit', Helvetica" }}
          initial={{ y: 40, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
        >
          From creatives to emails.
        </motion.p>
      </div>
    </div>

      {/* Cards Section */}
      <div
        className={`${
          isSticky
            ? "fixed top-0 left-0"
            : hasFinished
            ? "absolute bottom-0 left-0"
            : "absolute top-0 left-0"
        } w-full h-screen flex items-center justify-center`}
      >
        <div className="w-full max-w-[1400px] px-4 md:px-8 lg:px-12">
          <section>
            {galleryItems.map((item, index) => (
              <StackedCard
                key={item.id}
                item={item}
                index={index}
                total={galleryItems.length}
                progress={scrollProgress}
                hasFinished={hasFinished}
              />
            ))}
          </section>
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
