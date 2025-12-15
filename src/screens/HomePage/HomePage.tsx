import React, { useRef } from "react";
import { Header } from "../../components/Header";
import { CallToActionSection } from "./sections/CallToActionSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { FooterSection } from "./sections/FooterSection";
import { GallerySection } from "./sections/GallerySection";
import { HeroSection } from "./sections/HeroSection";
import { IntroSection } from "./sections/IntroSection";
import { NavigationSection } from "./sections/NavigationSection";
import { PricingSection } from "./sections/PricingSection";
import { ServicesSection } from "./sections/ServicesSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { motion, useInView } from "framer-motion";
import { CardGrid } from "./sections/card-grid";

export const HomePage = (): JSX.Element => {
  const ref = useRef<HTMLDivElement>(null);


  return (
    <div className="bg-[#0c112a] overflow-hidden w-full flex items-center justify-center relative">
      
      <Header />

      <main className="flex flex-col w-full items-center relative pt-20">
        <IntroSection />
      
          <div className="flex justify-center w-full bg-[linear-gradient(180deg,rgba(2,22,57,1)_0%,rgba(22,73,123,1)_50%,rgba(15,34,70,1)_91%,rgba(14,28,59,1)_94%,rgba(12,17,42,1)_100%)] pb-[120px]">

        
          <section className="flex flex-col items-center justify-center gap-12 lg:px-14 relative self-stretch w-[1440px] ">
          
            <img
              className="absolute left-[-45px] right-auto sm:left-auto sm:right-[-100px] bottom-[-100px] sm:bottom-[-100px] md:bottom-[-39px] md:right-[543px]  lg:top-[91px] lg:right-[15px] xl:right-[1px] w-[180px] h-[220px] lg:w-[269px] lg:h-[327px]"
              alt="Element illustration blue"
              src="/3d-illustration-blue-shape-fantastic-shape-simple-geometric-shap.png"
            />

          

            <div className="relative self-stretch w-full h-[20px] sm:h-[73px] px-20" />
            {/* WRAPPER TO ENABLE STAGGER ON SCROLL */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.3 }} // triggers on scroll
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.25, // delay between each child animation
                  },
                },
              }}
            >
              {/* SCROLL SLIDE-UP HEADING */}
              <motion.h1
                className="font-bold  text-[#dfe5f9]  mx-auto  w-[70%] lg:w-full text-[32px] sm:text-[24px] lg:text-[66px] text-center mb-[10px] sm:mb-[50px]"
                variants={{
                  hidden: { y: 60, opacity: 0 },
                  show: { y: 0, opacity: 1 },
                }}
                transition={{
                  duration: 1,
                  ease: "easeOut",
                }}
              >
                Join Brands That{" "}
                <span className="text-[#FFDD00] font-normal italic font-[Playfair]">
                  Grow
                </span>
              </motion.h1>
              <CardGrid />
            </motion.div>

            <img
              className="
    absolute
    w-[180px] h-[220px] 
    top-[59px] sm:top-[153px] -right-[60px] sm:right-[40px]
    md:top-[145px] md:right-[151px]

    lg:w-[269px] lg:h-[327px]
    xl:w-[269px] xl:h-[327px]
    lg:top-[1020px] lg:right-[757px]
    xl:top-[655px] xl:right-[1183px]
  "
              src="/3d-illustration-blue-shape-fantastic-shape-simple-geometric-shap-1.png"
              alt="3d illustration"
            />
            
          </section>
  </div>
    <div className="w-full max-w-[1440px] ">
          <FeaturesSection />

          <div className="relative self-stretch w-full h-0 sm:h-[150px]" />

          <GallerySection />

          <div className="relative self-stretch w-full h-0 sm:h-[150px]" />

          <HeroSection />

          <NavigationSection />

          <PricingSection />

          <ServicesSection />

          <TestimonialsSection />

        </div>

          <CallToActionSection />
  <FooterSection />
        
      </main>

    
    </div>
  );
};
