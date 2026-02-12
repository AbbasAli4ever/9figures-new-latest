"use client";

import { useRef, useEffect } from "react";
import { StackedCard } from "@/components/ui/StackedCard";
import { motion, useInView } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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
  const headingRef = useRef<HTMLDivElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);

  const cardsContainerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<HTMLDivElement[]>([]);

  const isHeadingInView = useInView(headingRef, { once: true });

  /* ================= HEADING ANIMATION ================= */
  useEffect(() => {
    if (!sectionRef.current || !h2Ref.current) return;

    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(
        h2Ref.current!.querySelectorAll(".word")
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
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  /* ================= STACKED CARDS SCROLL ================= */
useEffect(() => {
  const container = cardsContainerRef.current;
  const cards = cardRefs.current;

  if (!container || cards.length === 0) return;

  const isDesktop = window.innerWidth > 768;

  // Initial stacked state
  cards.forEach((card, i) => {
    gsap.set(card, {
         yPercent: i * 65, 
      scale: 1 - i * 0.04,
      opacity: i === 0 ? 1 : 0.4,
      zIndex: cards.length - i,
    });
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: container,
      start: "top top",
      end: `+=${cards.length * window.innerHeight}`,
      scrub: true,
      pin: true,
      anticipatePin: 1,
    },
  });

  cards.forEach((card, i) => {
    if (i === 0) return;

    tl.to(
      card,
      {
        yPercent: isDesktop ? i * 6 : 0, 
        scale: 1,
        opacity: 1,
        zIndex: cards.length + i,
        ease: "power2.out",
        duration: 1,
      },
      i
    );

    // 👇 Fade + scale down previous cards
    tl.to(
      cards.slice(0, i),
      {
        opacity: 0.06,
        scale: 1 - i * 0.04,
        ease: "power2.out",
        duration: 1,
      },
      i
    );
  });

  return () => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
  };
}, []);


  /* ================= JSX ================= */
  return (
    <section
    id="services"
      ref={sectionRef}
      className="relative w-full -mt-[120px] sm:mt-[100px]"
    >
      {/* ===== Heading ===== */}
      <div
        ref={headingRef}
        className="relative top-[200px] sm:top-[100px]
        flex justify-center px-4 z-10 mb-[180px]"
      >
        <div className="flex flex-col items-center max-w-[672px] gap-4">
          <h2
            ref={h2Ref}
            className="font-bold text-[32px] lg:text-[66px]
            text-center leading-[110%]"
            style={{ fontFamily: "'Outfit', Helvetica" }}
          >
            <span className="word text-white mr-2">Full</span>
            <span
              className="word italic font-semibold text-[#ffdd00] mr-2"
              style={{ fontFamily: "'Playfair Display', Helvetica" }}
            >
              Circle
            </span>
            <span className="word text-white">Performance</span>
          </h2>

          <motion.p
            className="text-[#fffefe99] text-[20px] text-center"
            initial={{ y: 40, opacity: 0 }}
            animate={isHeadingInView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 1.2, delay: 0.3 }}
          >
            From creatives to emails.
          </motion.p>
        </div>
      </div>

      {/* ===== Cards Section ===== */}
      <div ref={cardsContainerRef} className="relative min-h-screen">
        {galleryItems.map((item, index) => (
          <div
            key={item.id}
            ref={(el) => {
              if (el) cardRefs.current[index] = el;
            }}
            className="absolute top-0 left-0 w-full flex justify-center px-4"
          >
            <StackedCard item={item} />
          </div>
        ))}
      </div>
    </section>
  );
};

export default GallerySection;
