"use client";
import { CallToActionSection } from "./sections/CallToActionSection";
import { FeaturesSection } from "./sections/FeaturesSection";
import { GallerySection } from "./sections/GallerySection";
import { HeroSection } from "./sections/HeroSection";
import { IntroSection } from "./sections/IntroSection";
import { NavigationSection } from "./sections/NavigationSection";
import { PricingSection } from "./sections/PricingSection";
import { ServicesSection } from "./sections/ServicesSection";
import { TestimonialsSection } from "./sections/TestimonialsSection";
import { JoinBrand } from "./sections/JoinBrands/JoinBrands";

export const HomePage = (): JSX.Element => {
  return (
    <div className="bg-[#0c112a] overflow-hidden w-full flex items-center justify-center relative">
      <main className="flex flex-col w-full items-center relative pt-20">
        <IntroSection />

        <JoinBrand />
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
      </main>
    </div>
  );
};
